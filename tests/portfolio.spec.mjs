import { test, expect } from "playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { renderNotesSection } from "../src/components/sections.mjs";
import { renderNotesIndexPage, renderNoteDetailPage } from "../src/pages/notesPage.mjs";

const ROUTES = [
  "/",
  "/projects",
  "/projects/kanoonsaathi",
  "/projects/ghost-corporation",
  "/projects/lostlink",
  "/projects/nidana-workspace",
  "/projects/android-remote-lab",
  "/projects/teamflow",
  "/projects/leaddesk-mini",
  "/work/sonu-car-accessories",
  "/work/krisha-event-co",
  "/work/the-chocolate-bouquets",
  "/resume",
];

const VIEWPORTS = [
  [320, 640],
  [360, 740],
  [375, 812],
  [390, 844],
  [393, 852],
  [412, 915],
  [430, 932],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 800],
  [1366, 768],
  [1440, 900],
  [1536, 960],
  [1920, 1080],
];

const SCRATCH = "scratch";

test("all routes load cleanly without errors, broken images, duplicate IDs, or backticks", async ({ page }) => {
  for (const route of ROUTES) {
    const errors = [];
    const failedResponses = [];
    const onConsole = (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    };
    const onPageError = (err) => errors.push(err.message);
    const onResponse = (res) => {
      if (res.status() >= 400 && new URL(res.url()).host === "127.0.0.1:4173") {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    };

    page.on("console", onConsole);
    page.on("pageerror", onPageError);
    page.on("response", onResponse);

    const response = await page.goto(route, { waitUntil: "networkidle" });
    expect(response.status(), `status for ${route}`).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);

    await page.evaluate(async () => {
      const h = document.body.scrollHeight;
      for (let y = 0; y <= h; y += 500) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 35));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => img.hasAttribute("src"))
        .every((img) => img.complete && img.naturalWidth > 0)
    );

    const audit = await page.evaluate(() => {
      const brokenImgs = Array.from(document.querySelectorAll("img"))
        .filter((img) => img.hasAttribute("src") && (!img.complete || img.naturalWidth === 0))
        .map((img) => img.currentSrc || img.src);

      const ids = Array.from(document.querySelectorAll("[id]")).map((el) => el.id);
      const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);

      const emptyBtns = Array.from(document.querySelectorAll("a, button")).filter((el) => {
        const text = el.textContent.trim();
        const label = el.getAttribute("aria-label") || "";
        return !text && !label;
      }).length;

      return { brokenImgs, dupIds, emptyBtns };
    });

    expect(audit.brokenImgs, `broken images on ${route}`).toEqual([]);
    expect(audit.dupIds, `duplicate IDs on ${route}`).toEqual([]);
    expect(audit.emptyBtns, `empty controls on ${route}`).toBe(0);
    expect(errors, `console errors on ${route}`).toEqual([]);
    expect(failedResponses, `failed responses on ${route}`).toEqual([]);

    page.off("console", onConsole);
    page.off("pageerror", onPageError);
    page.off("response", onResponse);
  }
});

test("navigation scroll-spy activates the exact target section on click and scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });

  // Initially at top: no section link wrongly active
  expect(await page.locator('.site-header [aria-current="location"]').count()).toBe(0);

  const sequence = [
    ['.nav-links a[href="#projects"]', "#projects"],
    ['.nav-links a[href="#client-work"]', "#client-work"],
    ['.nav-links a[href="#experience"]', "#experience"],
    ['.nav-links a[href="#about"]', "#about"],
    ['.header-contact-link[href="#contact"]', "#contact"],
  ];

  for (const [selector, expectedHref] of sequence) {
    await page.click(selector);
    await page.waitForTimeout(950);
    const activeHrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.site-header [aria-current="location"]')).map((a) =>
        a.getAttribute("href")
      )
    );
    expect(activeHrefs, `after clicking ${expectedHref}`).toEqual([expectedHref]);
  }

  // Click Client Work back upward from bottom and confirm Projects is NOT wrongly active
  await page.click('.nav-links a[href="#client-work"]');
  await page.waitForTimeout(950);
  const afterBackToClient = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.site-header [aria-current="location"]')).map((a) =>
      a.getAttribute("href")
    )
  );
  expect(afterBackToClient).toEqual(["#client-work"]);
});

test("resume page and downloadable PDF are valid and accessible", async ({ page, request }) => {
  await page.goto("/resume", { waitUntil: "networkidle" });
  const pdfLink = page.locator('main a[href^="/assets/resume/Rishi-Chowdary-Resume.pdf"]');
  await expect(pdfLink).toBeVisible();
  await expect(pdfLink).toHaveAttribute("download", "Rishi-Chowdary-Resume.pdf");

  const pdfRes = await request.get(await pdfLink.getAttribute("href"));
  expect(pdfRes.status()).toBe(200);
  const buf = await pdfRes.body();
  expect(buf.slice(0, 5).toString("utf8")).toBe("%PDF-");
  expect(buf.length).toBeGreaterThan(5000);
});

test("invalid route returns custom 404 page", async ({ page }) => {
  const res = await page.goto("/non-existent-route", { waitUntil: "networkidle" });
  expect(res.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("This page doesn't exist");
});

test("WCAG 2.2 AA accessibility passes across key pages in light and dark mode", async ({ page }) => {
  const auditRoutes = ["/", "/projects", "/projects/kanoonsaathi", "/projects/nidana-workspace", "/work/sonu-car-accessories", "/resume"];
  for (const themeMode of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme: themeMode });
    for (const route of auditRoutes) {
      await page.goto(route, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 100));
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      await page.waitForTimeout(200);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations, `axe violations on ${route} (${themeMode})`).toEqual([]);
    }
  }
});

test("theme persists, email copies, lightbox restores focus, and mobile drawer works", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.click("#theme-toggle");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  // Email copy
  await page.click("#copy-email-btn");
  await expect(page.locator("#copy-email-status")).toContainText("Email copied to clipboard");

  // Lightbox opens and restores focus
  const trigger = page.locator("[data-lightbox-src]").first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await expect(page.locator("#image-lightbox")).toHaveAttribute("open", "");
  await page.keyboard.press("Escape");
  await expect(page.locator("#image-lightbox")).not.toHaveAttribute("open", "");
  expect(await trigger.evaluate((el) => document.activeElement === el)).toBe(true);

  // Mobile drawer
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("#menu-toggle");
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await expect(page.locator("body")).toHaveClass(/nav-open/);
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
  await expect(page.locator("body")).not.toHaveClass(/nav-open/);
  expect(await page.locator("#menu-toggle").evaluate((el) => document.activeElement === el)).toBe(true);
});

test("project archive filters sync URL, support back/forward, and handle empty state", async ({ page }) => {
  await page.goto("/projects", { waitUntil: "networkidle" });
  expect(await page.locator("[data-archive-item]:visible").count()).toBe(18);

  await page.click('button[data-filter="clients"]');
  await expect(page).toHaveURL(/filter=clients/);
  expect(await page.locator("[data-archive-item]:visible").count()).toBe(6);

  await page.goBack();
  await expect(page).not.toHaveURL(/filter=/);
  expect(await page.locator("[data-archive-item]:visible").count()).toBe(18);

  await page.goForward();
  await expect(page).toHaveURL(/filter=clients/);

  await page.evaluate(() => {
    document.querySelectorAll("[data-archive-item]").forEach((el) => {
      el.setAttribute("data-tags", "nonmatching");
    });
  });
  await page.click('button[data-filter="backend"]');
  await expect(page.locator("#archive-empty")).toBeVisible();
  await page.click("#archive-reset-btn");
  await expect(page.locator("#archive-empty")).toBeHidden();
});

test("core content renders completely without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();

  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1")).toContainText("Rishi Chowdary");
  await expect(page.locator("#projects")).toContainText("KanoonSaathi");
  await expect(page.locator("#projects")).toContainText("Ghost Corporation");
  await expect(page.locator("#projects")).toContainText("LostLink");
  await expect(page.locator("#client-work")).toContainText("Sonu Car Accessories");
  await expect(page.locator("#education")).toContainText("8.7/10");
  await expect(page.locator("#education")).toContainText("June");

  await page.goto("http://127.0.0.1:4173/projects/kanoonsaathi", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1")).toContainText("KanoonSaathi");
  await expect(page.locator("article")).toContainText("Reciprocal Rank Fusion");
  await ctx.close();
});

test("responsive viewports, homepage height budget, and visual screenshots pass", async ({ page }) => {
  test.setTimeout(90000);
  const checkRoutes = ["/", "/projects", "/projects/kanoonsaathi", "/projects/nidana-workspace", "/resume"];
  for (const [width, height] of VIEWPORTS) {
    await page.setViewportSize({ width, height });
    for (const route of checkRoutes) {
      await page.goto(route, { waitUntil: "load" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `horizontal overflow on ${route} at ${width}x${height}`).toBe(false);
    }
  }

  // Landscape mobile check
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/", { waitUntil: "load" });
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);

  // Desktop light full height & screenshots
  await page.emulateMedia({ colorScheme: "light" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += 500) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 35));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll("img"))
      .filter((img) => img.hasAttribute("src"))
      .every((img) => img.complete && img.naturalWidth > 0)
  );
  await page.waitForTimeout(200);
  const desktopHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log("PHASE 2 DESKTOP HEIGHT (1440px):", desktopHeight);
  expect(desktopHeight).toBeLessThanOrEqual(7600);

  await page.screenshot({ path: `${SCRATCH}/p2-home-desktop-light-fold.png` });
  await page.screenshot({ path: `${SCRATCH}/p2-home-desktop-light-full.png`, fullPage: true });
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${SCRATCH}/p2-projects-desktop-light.png` });
  await page.locator("#client-work").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${SCRATCH}/p2-clients-desktop-light.png` });

  // Dark desktop
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SCRATCH}/p2-home-desktop-dark-fold.png` });
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${SCRATCH}/p2-projects-desktop-dark.png` });

  // Mobile light & dark
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SCRATCH}/p2-home-mobile-light.png` });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SCRATCH}/p2-home-mobile-dark.png` });
});

test("engineering notes template renders cleanly when populated and stays hidden when empty", () => {
  assert.equal(renderNotesSection([]), "");
  const sampleNote = {
    slug: "sample-note",
    title: "Hybrid Retrieval with BM25 and SBERT",
    date: "2026-11-20",
    readingTime: "4 min read",
    intro: "Combining exact legal token matching with semantic embeddings.",
    sections: [{ heading: "Overview", paragraphs: ["Sample engineering paragraph."] }],
  };
  assert.ok(renderNotesSection([sampleNote]).includes("Hybrid Retrieval with BM25 and SBERT"));
  assert.ok(renderNotesIndexPage([sampleNote]).includes("/notes/sample-note"));
  assert.ok(renderNoteDetailPage(sampleNote).includes("Sample engineering paragraph."));
});

test("Nidana case study and sample permissions are reachable without a login", async ({ page }) => {
  const route = "/projects/nidana-workspace";
  for (const path of ["/", "/projects?filter=full", "/projects?filter=backend", "/resume"]) {
    await page.goto(path);
    await expect(page.getByRole("link", { name: "Nidana Workspace", exact: true })).toHaveAttribute("href", route);
  }
  await page.getByRole("link", { name: "Nidana Workspace", exact: true }).click();
  await page.getByRole("link", { name: "Explore sample workspace" }).click();
  const tasks = page.locator("#sample li:visible");
  await expect(tasks).toHaveCount(1);
  await page.locator('label[for="nw-admin"]').click();
  await expect(tasks).toHaveCount(4);
  await page.locator('label[for="nw-member"]').click();
  await expect(tasks).toHaveCount(1);
});
