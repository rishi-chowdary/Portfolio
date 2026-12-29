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

const SCRATCH =
  "/home/rishichowdary/.gemini/antigravity/brain/80b3bd57-4cb8-417a-b642-95ee55a5f343/scratch";

test("all routes load without console, page, or network errors and have loaded images", async ({ page }) => {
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

    // Scroll stepwise instantaneously so every lazy image enters viewport and loads
    await page.evaluate(async () => {
      const h = document.body.scrollHeight;
      for (let y = 0; y <= h; y += 500) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 40));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => img.hasAttribute("src"))
        .every((img) => img.complete && img.naturalWidth > 0)
    );

    const brokenImgs = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => img.hasAttribute("src") && (!img.complete || img.naturalWidth === 0))
        .map((img) => img.currentSrc || img.src)
    );
    expect(brokenImgs, `broken images on ${route}`).toEqual([]);
    expect(errors, `console errors on ${route}`).toEqual([]);
    expect(failedResponses, `failed responses on ${route}`).toEqual([]);

    page.off("console", onConsole);
    page.off("pageerror", onPageError);
    page.off("response", onResponse);
  }
});

test("invalid route returns custom 404 page", async ({ page }) => {
  const res = await page.goto("/non-existent-route", { waitUntil: "networkidle" });
  expect(res.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("This page doesn't exist");
});

test("WCAG 2.2 AA accessibility passes across key pages in light and dark mode", async ({ page }) => {
  const auditRoutes = ["/", "/projects", "/projects/kanoonsaathi", "/work/sonu-car-accessories", "/resume"];
  for (const themeMode of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme: themeMode });
    for (const route of auditRoutes) {
      await page.goto(route, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        window.scrollTo(0, document.body.scrollHeight);
        await new Promise((r) => setTimeout(r, 150));
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(250);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations, `axe violations on ${route} (${themeMode})`).toEqual([]);
    }
  }
});

test("theme respects system preference, toggles, and persists across navigation", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("#theme-toggle")).toHaveAttribute("aria-pressed", "true");

  await page.click("#theme-toggle");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("#theme-toggle")).toHaveAttribute("aria-pressed", "false");

  await page.goto("/projects/kanoonsaathi", { waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("email copy, lightbox focus restoration, and mobile drawer work", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/", { waitUntil: "networkidle" });

  // Email copy status region
  await page.click("#copy-email-btn");
  await expect(page.locator("#copy-email-status")).toContainText("Email copied to clipboard");

  // Lightbox opens and restores focus on Escape
  const trigger = page.locator("[data-lightbox-src]").first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await expect(page.locator("#image-lightbox")).toHaveAttribute("open", "");
  await page.keyboard.press("Escape");
  await expect(page.locator("#image-lightbox")).not.toHaveAttribute("open", "");
  const isSameFocus = await trigger.evaluate((el) => document.activeElement === el);
  expect(isSameFocus).toBe(true);

  // Mobile drawer opens, locks body scroll, closes on Escape and restores focus
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("#menu-toggle");
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await expect(page.locator("body")).toHaveClass(/nav-open/);
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
  await expect(page.locator("body")).not.toHaveClass(/nav-open/);
  const menuFocused = await page.locator("#menu-toggle").evaluate((el) => document.activeElement === el);
  expect(menuFocused).toBe(true);
});

test("project archive filters sync URL, support browser back/forward, and handle empty state", async ({ page }) => {
  await page.goto("/projects", { waitUntil: "networkidle" });
  const initialCount = await page.locator("[data-archive-item]:visible").count();
  expect(initialCount).toBe(17);

  await page.click('button[data-filter="clients"]');
  await expect(page).toHaveURL(/filter=clients/);
  const clientCount = await page.locator("[data-archive-item]:visible").count();
  expect(clientCount).toBe(6);

  await page.goBack();
  await expect(page).not.toHaveURL(/filter=/);
  expect(await page.locator("[data-archive-item]:visible").count()).toBe(17);

  await page.goForward();
  await expect(page).toHaveURL(/filter=clients/);
  expect(await page.locator("[data-archive-item]:visible").count()).toBe(6);

  // Verify empty state & reset button behaviour when no item matches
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

test("core content renders completely when JavaScript is disabled", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();

  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1")).toContainText("Rishi Chowdary");
  await expect(page.locator("#projects")).toContainText("KanoonSaathi");
  await expect(page.locator("#projects")).toContainText("Ghost Corporation");
  await expect(page.locator("#projects")).toContainText("LostLink");
  await expect(page.locator("#client-work")).toContainText("Sonu Car Accessories");
  await expect(page.locator("#education")).toContainText("8.7/10");
  await expect(page.locator("#education")).toContainText("June 2027");

  await page.goto("http://127.0.0.1:4173/projects/kanoonsaathi", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1")).toContainText("KanoonSaathi");
  await expect(page.locator("article")).toContainText("Reciprocal Rank Fusion");
  await ctx.close();
});

test("responsive viewports have zero horizontal overflow and capture visual audit screenshots", async ({ page }) => {
  test.setTimeout(90000);
  const checkRoutes = ["/", "/projects", "/projects/kanoonsaathi", "/resume"];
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

  // Capture representative screenshots in light & dark mode for visual review
  await page.emulateMedia({ colorScheme: "light" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SCRATCH}/home-desktop-light-fold.png` });
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += 500) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll("img"))
      .filter((img) => img.hasAttribute("src"))
      .every((img) => img.complete && img.naturalWidth > 0)
  );
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${SCRATCH}/home-desktop-light-full.png`, fullPage: true });
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${SCRATCH}/projects-desktop-light.png` });
  await page.locator("#client-work").scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${SCRATCH}/clients-desktop-light.png` });
  await page.goto("/resume", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SCRATCH}/resume-desktop-light.png` });

  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SCRATCH}/home-desktop-dark-fold.png` });
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${SCRATCH}/projects-desktop-dark.png` });
  await page.goto("/projects/kanoonsaathi", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SCRATCH}/case-study-dark.png` });

  await page.emulateMedia({ colorScheme: "light" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SCRATCH}/home-mobile-light-fold.png` });
  await page.goto("/projects", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SCRATCH}/archive-mobile-light.png` });

  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SCRATCH}/home-mobile-dark-fold.png` });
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
  const sectionHtml = renderNotesSection([sampleNote]);
  assert.ok(sectionHtml.includes("Hybrid Retrieval with BM25 and SBERT"));
  const indexHtml = renderNotesIndexPage([sampleNote]);
  assert.ok(indexHtml.includes("/notes/sample-note"));
  const detailHtml = renderNoteDetailPage(sampleNote);
  assert.ok(detailHtml.includes("Sample engineering paragraph."));
});

