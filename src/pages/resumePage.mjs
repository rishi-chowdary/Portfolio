import { site } from "../data/site.mjs";
import { experience } from "../data/experience.mjs";
import {
  featuredEngineering,
  additionalEngineering,
  featuredClients,
} from "../data/projects.mjs";
import { icons } from "../components/icons.mjs";
import { escapeHtml, renderLayout } from "../components/layout.mjs";

export function renderResumePage() {
  const resumeProjects = [
    featuredEngineering[0],
    featuredEngineering[1],
    featuredEngineering[2],
    additionalEngineering[0],
    featuredClients[0],
    featuredClients[1],
  ];

  const bodyContent = `
  <div class="container">
    <div class="resume-toolbar">
      <a class="back-link" style="margin-bottom: 0;" href="/">${icons.arrowLeft} Back to portfolio</a>
      <div class="action-links" style="margin-top: 0;">
        <button id="print-resume-btn" type="button" class="btn btn-primary">
          ${icons.printer}
          <span>Print / Save as PDF</span>
        </button>
        <a class="btn btn-secondary" href="mailto:${escapeHtml(site.email)}?subject=Resume%20Request">Request latest PDF</a>
      </div>
    </div>

    <p class="section-lead resume-note" style="margin-top: var(--space-5); max-width: 820px; margin-inline: auto;">
      Web resume view built from verified project and academic records (personal phone number omitted for privacy; use <strong>Print / Save as PDF</strong> to save a clean copy or email for direct contact).
    </p>

    <article class="resume-sheet">
      <header class="resume-header">
        <h1>${escapeHtml(site.name)}</h1>
        <p class="resume-subtitle">${escapeHtml(site.title)}</p>
        <div class="resume-contact-line">
          <span>${escapeHtml(site.location)}</span>
          <a class="inline-link" href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a>
          <a class="inline-link" href="${site.social.github}" target="_blank" rel="noopener noreferrer">github.com/rishi-chowdary</a>
          <a class="inline-link" href="${site.social.linkedin}" target="_blank" rel="noopener noreferrer">linkedin.com/in/rishi-chowdary2803</a>
        </div>
      </header>

      <section class="resume-block">
        <h2>Education</h2>
        <div class="resume-entry">
          <div class="resume-entry-top">
            <h3>${escapeHtml(site.education.institution)}</h3>
            <span class="resume-entry-meta">2023 – June 2027 · CGPA ${escapeHtml(site.education.cgpa)}</span>
          </div>
          <p>${escapeHtml(site.education.degree)} in ${escapeHtml(site.education.programme)} · ${escapeHtml(site.education.location)}</p>
          <p style="margin-top: 4px;"><strong>Coursework:</strong> ${escapeHtml(site.education.coursework.join(", "))}</p>
        </div>
      </section>

      <section class="resume-block">
        <h2>Experience</h2>
        ${experience
          .map(
            (e) => `
          <div class="resume-entry">
            <div class="resume-entry-top">
              <h3>${escapeHtml(e.organization)} — ${escapeHtml(e.role)}</h3>
              <span class="resume-entry-meta">${escapeHtml(e.dates)}</span>
            </div>
            <ul>
              ${e.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </div>`
          )
          .join("\n")}
      </section>

      <section class="resume-block">
        <h2>Selected Engineering &amp; Client Projects</h2>
        ${resumeProjects
          .map(
            (p) => `
          <div class="resume-entry">
            <div class="resume-entry-top">
              <h3><a class="inline-link" href="${p.route}">${escapeHtml(p.title)}</a></h3>
              <span class="resume-entry-meta">${escapeHtml(p.stack.slice(0, 5).join(", "))}</span>
            </div>
            <p>${escapeHtml(p.homeSummary)}</p>
          </div>`
          )
          .join("\n")}
      </section>

      <section class="resume-block">
        <h2>Technical Skills</h2>
        ${site.skills
          .map(
            (row) =>
              `<p style="margin-top: 6px;"><strong>${escapeHtml(row.category)}:</strong> ${escapeHtml(row.items.join(", "))}</p>`
          )
          .join("\n")}
      </section>
    </article>
  </div>`;

  return renderLayout({
    title: `Resume | ${site.displayName}`,
    description:
      "Printer-ready curriculum vitae for Pusuluri Rishi Chowdary — Full-Stack Software Engineer graduating June 2027 (CGPA 8.7/10).",
    canonicalPath: "/resume",
    activeNav: "resume",
    extraStyles: ["/styles/case-study.css"],
    bodyContent,
  });
}

