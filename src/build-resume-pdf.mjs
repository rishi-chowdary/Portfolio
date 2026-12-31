import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { site } from "./data/site.mjs";
import { experience } from "./data/experience.mjs";
import { nidanaWorkspace } from "./data/projects.mjs";

const ROOT = process.cwd();
const OUT_PDF = path.join(ROOT, "assets/resume/Rishi-Chowdary-Resume.pdf");

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildResumeHtml() {
  const projects = [
    {
      name: "Nidana Workspace — Team Collaboration Platform",
      url: site.siteUrl + nidanaWorkspace.route,
      stack: nidanaWorkspace.stack.slice(0, 5).join(", "),
      points: [nidanaWorkspace.resumeSummary],
    },
    {
      name: "KanoonSaathi — Offline Legal Document Assistant",
      stack: "Python, Flask, NLP, BM25, Sentence Embeddings, RAG",
      points: [
        "Led architecture and local NLP pipeline in a four-member team for contract clause extraction, risk detection and hybrid BM25 + SBERT retrieval without external model APIs.",
      ],
    },
    {
      name: "Ghost Corporation — Discord Admin Platform",
      stack: "TypeScript, Node.js, Express, Next.js, MongoDB, Redis, Socket.IO",
      points: [
        "Structured a multi-package TypeScript monorepo linking Discord moderation, verification and ticket workflows with a real-time Socket.IO dashboard.",
      ],
    },
    {
      name: "LostLink — Campus Lost & Found Platform",
      stack: "Java, Servlets, JDBC, MySQL, JavaScript, Supabase",
      points: [
        "Designed the relational schema and item reporting workflow across an initial Java Servlets/MySQL backend and a live JavaScript + Supabase deployment.",
      ],
    },
    {
      name: "Sonu Car Accessories — Automotive E-Commerce Platform",
      stack: "Next.js, TypeScript, Supabase, Razorpay, Tailwind CSS",
      points: [
        "Built a production automotive storefront with vehicle-fitment filtering, Razorpay and cash-on-delivery checkout, inventory controls and GST invoices.",
      ],
    },
    {
      name: "Android Remote Lab — Device Diagnostics & Testing Platform",
      stack: "Android, Kotlin, Python, FastAPI, SQLite, Pytest",
      points: [
        "Built a privacy-focused Android diagnostics client and localhost FastAPI backend with SHA-256 duplicate checks and 85 automated Python tests plus 3 JVM unit tests.",
      ],
    },
  ];

  const expRows = experience.map((item) => {
    const rolesHtml = item.roles
      .map(
        (r) => `
        <div class="role-block">
          <div class="row-head">
            <strong>${escapeHtml(item.organization)} — ${escapeHtml(r.title)}</strong>
            <span class="meta">${escapeHtml(r.dates)}</span>
          </div>
          <ul>
            ${r.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </div>`
      )
      .join("");
    return rolesHtml;
  });

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(site.name)} — Resume</title>
  <style>
    @page { size: A4; margin: 11mm 13mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Liberation Sans", Arial, Helvetica, sans-serif;
      color: #171717;
      font-size: 10pt;
      line-height: 1.34;
    }
    header {
      border-bottom: 1.5px solid #171717;
      padding-bottom: 7px;
      margin-bottom: 9px;
    }
    h1 {
      font-size: 17pt;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .subtitle {
      font-size: 10pt;
      font-weight: 600;
      color: #444444;
      margin-top: 1px;
    }
    .contact {
      margin-top: 4px;
      font-size: 8pt;
      color: #333333;
      white-space: nowrap;
    }
    .role-block { break-inside: avoid; }
    .role-block a { color: inherit; text-underline-offset: 2px; }
    .contact a { color: #171717; text-decoration: none; }
    section { margin-top: 8px; }
    h2 {
      font-size: 10pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      border-bottom: 1px solid #cccccc;
      padding-bottom: 2px;
      margin-bottom: 5px;
    }
    .row-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
      margin-top: 4px;
    }
    .meta {
      font-size: 8.5pt;
      color: #444444;
      white-space: nowrap;
    }
    .sub {
      font-size: 9.3pt;
      color: #333333;
      margin-top: 1px;
    }
    ul {
      padding-left: 14px;
      margin-top: 2px;
    }
    li {
      text-wrap: pretty;
      margin-bottom: 2px;
    }
    .skills-line {
      margin-top: 1px;
      font-size: 9.3pt;
    }
    .role-block + .role-block {
      margin-top: 6px;
    }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(site.name)}</h1>
    <div class="subtitle">${escapeHtml(site.title)}</div>
    <div class="contact">
      Noida, India &nbsp;|&nbsp;
      <a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a> &nbsp;|&nbsp;
      <a href="${site.social.github}">github.com/rishi-chowdary</a> &nbsp;|&nbsp;
      <a href="${site.social.linkedin}">linkedin.com/in/rishi-chowdary2803</a> &nbsp;|&nbsp;
      <a href="${site.siteUrl}">rishi-chowdary-portfolio.vercel.app</a>
    </div>
  </header>

  <section>
    <h2>Education</h2>
    <div class="row-head">
      <strong>${escapeHtml(site.education.institution)}</strong>
      <span class="meta">Expected Graduation: June 2027 · CGPA: ${escapeHtml(site.education.cgpa)}</span>
    </div>
    <div class="sub">${escapeHtml(site.education.degree)} (${escapeHtml(site.education.programme)}) — ${escapeHtml(site.education.location)}</div>
    <div class="sub">Coursework: ${escapeHtml(site.education.coursework.join(", "))}</div>
  </section>

  <section>
    <h2>Experience</h2>
    ${expRows.join("")}
  </section>

  <section>
    <h2>Selected Projects</h2>
    ${projects
      .map(
        (p) => `
      <div class="role-block">
        <div class="row-head">
          <strong>${p.url ? `<a href="${p.url}">${escapeHtml(p.name)}</a>` : escapeHtml(p.name)}</strong>
          <span class="meta">${escapeHtml(p.stack)}</span>
        </div>
        <ul>${p.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
      </div>`
      )
      .join("")}
  </section>

  <section>
    <h2>Technical Skills</h2>
    ${site.skills
      .map(
        (s) =>
          `<div class="skills-line"><strong>${escapeHtml(s.category)}:</strong> ${escapeHtml(s.items.join(", "))}</div>`
      )
      .join("")}
  </section>
</body>
</html>`;
}

async function generatePdf() {
  fs.mkdirSync(path.dirname(OUT_PDF), { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
    headless: true,
    args: ["--no-sandbox"],
  });
  const page = await browser.newPage();
  await page.setContent(buildResumeHtml(), { waitUntil: "load" });
  await page.pdf({
    path: OUT_PDF,
    format: "A4",
    printBackground: false,
    margin: { top: "10mm", right: "12mm", bottom: "10mm", left: "12mm" },
  });
  await browser.close();
  console.log("Generated ATS resume PDF at", OUT_PDF);
}

generatePdf().catch((err) => {
  console.error(err);
  process.exit(1);
});
