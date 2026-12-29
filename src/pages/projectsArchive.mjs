import { site } from "../data/site.mjs";
import {
  featuredEngineering,
  additionalEngineering,
  featuredClients,
  additionalClients,
  currentlyBuilding,
  ideasAndResearch,
} from "../data/projects.mjs";
import { icons } from "../components/icons.mjs";
import { escapeHtml, renderLayout } from "../components/layout.mjs";
import { renderTechList } from "../components/sections.mjs";

const filters = [
  { key: "all", label: "All" },
  { key: "full", label: "Full Stack" },
  { key: "backend", label: "Backend" },
  { key: "ai", label: "AI & Data" },
  { key: "clients", label: "Client Work" },
  { key: "building", label: "In Development" },
];

export function renderProjectsArchivePage() {
  const engineeringAll = [...featuredEngineering, ...additionalEngineering];
  const clientsAll = [...featuredClients, ...additionalClients];
  const totalCount =
    engineeringAll.length +
    clientsAll.length +
    currentlyBuilding.length +
    ideasAndResearch.length;

  const bodyContent = `
  <section class="case-hero">
    <div class="container">
      <a class="back-link" href="/">${icons.arrowLeft} Back to homepage</a>
      <h1 class="case-title">Project archive<span class="accent-dot">.</span></h1>
      <p class="case-intro">Complete index of engineering applications, commercial websites, products in active development and early-stage research proposals.</p>

      <div id="archive-filters" class="filter-bar" role="group" aria-label="Filter projects by category">
        ${filters
          .map(
            (f) =>
              `<button type="button" class="filter-pill" data-filter="${f.key}" aria-pressed="${f.key === "all" ? "true" : "false"}">${escapeHtml(f.label)}</button>`
          )
          .join("\n        ")}
      </div>
      <p id="archive-status" class="archive-count" role="status" aria-live="polite">${totalCount} items shown</p>
    </div>
  </section>

  <div class="container" style="padding-bottom: var(--space-20);">
    <div id="archive-empty" class="empty-state" hidden>
      <p>No projects match the selected filter.</p>
      <button id="archive-reset-btn" type="button" class="btn btn-secondary">Reset filter</button>
    </div>

    <section class="page-section" data-archive-group="engineering" aria-labelledby="group-engineering" style="border-top: 0; padding-top: 0;">
      <h2 id="group-engineering" class="section-heading">Engineering projects<span class="accent-dot">.</span></h2>
      <div class="editorial-rows" style="margin-top: var(--space-6);">
        ${engineeringAll
          .map(
            (p) => `
          <article class="editorial-row" data-archive-item data-tags="${escapeHtml(p.filterTags.join(" "))}">
            <div class="editorial-row-main">
              <div class="editorial-row-header">
                <h3 class="editorial-row-title"><a href="${p.route}">${escapeHtml(p.title)}</a></h3>
                <span class="category-label">${escapeHtml(p.category)}</span>
                <span class="year-label">${escapeHtml(p.year)}</span>
              </div>
              <p class="editorial-row-summary">${escapeHtml(p.homeSummary)}</p>
              <div class="editorial-row-meta">${renderTechList(p.stack)}</div>
            </div>
            <div class="editorial-row-actions">
              <a class="text-link" href="${p.route}">Case study ${icons.arrowRight}</a>
              ${p.repoUrl ? `<a class="text-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ${icons.arrowUpRight}</a>` : ""}
              ${p.liveUrl ? `<a class="text-link" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Live demo ${icons.arrowUpRight}</a>` : ""}
            </div>
          </article>`
          )
          .join("\n")}
      </div>
    </section>

    <section class="page-section" data-archive-group="clients" aria-labelledby="group-clients">
      <h2 id="group-clients" class="section-heading">Commercial work<span class="accent-dot">.</span></h2>
      <div class="editorial-rows" style="margin-top: var(--space-6);">
        ${clientsAll
          .map(
            (c) => `
          <article class="editorial-row" data-archive-item data-tags="${escapeHtml(c.filterTags.join(" "))}">
            <div class="editorial-row-main">
              <div class="editorial-row-header">
                <h3 class="editorial-row-title">${c.route ? `<a href="${c.route}">${escapeHtml(c.title)}</a>` : escapeHtml(c.title)}</h3>
                <span class="category-label">${escapeHtml(c.industry || c.category)}</span>
                <span class="year-label">${escapeHtml(c.year)}</span>
              </div>
              <p class="editorial-row-summary">${escapeHtml(c.homeSummary || c.summary)}</p>
              <div class="editorial-row-meta">${renderTechList(c.stack)}</div>
            </div>
            <div class="editorial-row-actions">
              <a class="text-link" href="${c.liveUrl}" target="_blank" rel="noopener noreferrer">Visit website ${icons.arrowUpRight}</a>
              ${c.route ? `<a class="text-link" href="${c.route}">Case study ${icons.arrowRight}</a>` : ""}
              ${c.repoUrl ? `<a class="text-link" href="${c.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ${icons.arrowUpRight}</a>` : ""}
            </div>
          </article>`
          )
          .join("\n")}
      </div>
    </section>

    <section class="page-section" data-archive-group="building" aria-labelledby="group-building">
      <h2 id="group-building" class="section-heading">Currently building<span class="accent-dot">.</span></h2>
      <div class="editorial-rows" style="margin-top: var(--space-6);">
        ${currentlyBuilding
          .map(
            (b) => `
          <article class="editorial-row" data-archive-item data-tags="${escapeHtml(b.filterTags.join(" "))}">
            <div class="editorial-row-main">
              <div class="editorial-row-header">
                <h3 class="editorial-row-title">${escapeHtml(b.title)}</h3>
                <span class="category-label">${escapeHtml(b.category)}</span>
                <span class="building-status"><span class="status-dot" aria-hidden="true"></span>${escapeHtml(b.status)}</span>
              </div>
              <p class="editorial-row-summary">${escapeHtml(b.problem)}</p>
              <p class="editorial-row-summary" style="margin-top: 6px;"><strong>Implemented:</strong> ${escapeHtml(b.implemented[0])}</p>
              <p class="editorial-row-summary" style="margin-top: 4px;"><strong>Planned:</strong> ${escapeHtml(b.nextMilestone)}</p>
              <div class="editorial-row-meta">${renderTechList(b.stack)}</div>
            </div>
          </article>`
          )
          .join("\n")}
      </div>
    </section>

    <section class="page-section" data-archive-group="ideas" aria-labelledby="group-ideas">
      <h2 id="group-ideas" class="section-heading">Ideas &amp; research<span class="accent-dot">.</span></h2>
      <p class="section-lead">Early architectural specifications and research proposals—distinct from implemented software above.</p>
      <div class="editorial-rows" style="margin-top: var(--space-6);">
        ${ideasAndResearch
          .map(
            (idea) => `
          <article class="editorial-row" data-archive-item data-tags="${escapeHtml(idea.filterTags.join(" "))}">
            <div class="editorial-row-main">
              <div class="editorial-row-header">
                <h3 class="editorial-row-title">${escapeHtml(idea.title)}</h3>
                <span class="category-label">${escapeHtml(idea.category)}</span>
                <span class="year-label">${escapeHtml(idea.status)}</span>
              </div>
              <p class="editorial-row-summary">${escapeHtml(idea.summary)}</p>
            </div>
          </article>`
          )
          .join("\n")}
      </div>
    </section>
  </div>`;

  return renderLayout({
    title: `Projects Archive | ${site.displayName}`,
    description:
      "Complete index of engineering case studies, commercial client websites, products in development and research notes by Rishi Chowdary.",
    canonicalPath: "/projects",
    activeNav: "projects",
    extraStyles: ["/styles/case-study.css"],
    extraScripts: ["/js/projects-filter.js"],
    bodyContent,
  });
}

