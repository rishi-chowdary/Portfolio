import { site } from "../data/site.mjs";
import { experience } from "../data/experience.mjs";
import {
  featuredEngineering,
  additionalEngineering,
  featuredClients,
  additionalClients,
  currentlyBuilding,
} from "../data/projects.mjs";
import { icons } from "./icons.mjs";
import { renderGhostThumbnailSvg } from "./diagrams.mjs";
import { escapeHtml } from "./layout.mjs";

export function renderPicture(media, sizes, eager = false) {
  const avifSet = media.widths.map((w) => `${media.base}-${w}.avif ${w}w`).join(", ");
  const webpSet = media.widths.map((w) => `${media.base}-${w}.webp ${w}w`).join(", ");
  const fallbackSrc = `${media.base}-${media.widths[media.widths.length - 1]}.webp`;

  return `<picture>
    <source type="image/avif" srcset="${avifSet}" sizes="${escapeHtml(sizes)}">
    <source type="image/webp" srcset="${webpSet}" sizes="${escapeHtml(sizes)}">
    <img src="${fallbackSrc}" width="${media.width}" height="${media.height}" alt="${escapeHtml(media.alt)}"${eager ? ' fetchpriority="high" decoding="sync"' : ' loading="lazy" decoding="async"'}>
  </picture>`;
}

export function renderTechList(items) {
  return `<ul class="tech-list">${items
    .map((item) => `<li class="tech-tag">${escapeHtml(item)}</li>`)
    .join("")}</ul>`;
}

export function renderInteractiveMedia(media, sizes, labelPrefix = "Enlarge screenshot") {
  const fullSrc = `${media.base}-${media.widths[media.widths.length - 1]}.webp`;
  return `<button type="button" class="media-trigger" data-lightbox-src="${fullSrc}" data-lightbox-alt="${escapeHtml(media.alt)}" data-lightbox-caption="${escapeHtml(media.caption || media.alt)}" aria-label="${escapeHtml(labelPrefix)}: ${escapeHtml(media.alt)}">
    <span class="media-frame">
      ${renderPicture(media, sizes, false)}
      <span class="zoom-hint" aria-hidden="true">${icons.maximize} Enlarge</span>
    </span>
  </button>`;
}

export function renderHero() {
  return `
  <section class="hero-section" aria-label="Introduction">
    <div class="container hero-grid">
      <div class="hero-content">
        <div class="hero-main">
          <p class="hero-role">${escapeHtml(site.hero.role)}</p>
          <h1 class="hero-title">${escapeHtml(site.hero.name)}<span class="accent-dot">.</span></h1>
          <p class="hero-description">${escapeHtml(site.hero.description)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#projects">
              <span>View my work</span>
              ${icons.arrowDown}
            </a>
            <a class="btn btn-secondary" href="/resume">
              <span>View resume</span>
              ${icons.arrowUpRight}
            </a>
          </div>
        </div>

        <div class="hero-meta">
          <p class="hero-education-note">${escapeHtml(site.hero.educationLine)}</p>
          <div class="hero-status-row">
            <span class="availability-inline">
              <span class="status-dot" aria-hidden="true"></span>
              <span>${escapeHtml(site.hero.locationLine)}</span>
            </span>
            <div class="hero-social-links">
              <a class="social-text-link" href="${site.social.github}" target="_blank" rel="noopener noreferrer" aria-label="Rishi Chowdary on GitHub">
                ${icons.github}
                <span>GitHub</span>
              </a>
              <a class="social-text-link" href="${site.social.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="Rishi Chowdary on LinkedIn">
                ${icons.linkedin}
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-portrait-wrap">
        <div class="hero-portrait-frame">
          <picture>
            <source type="image/avif" srcset="/assets/profile/rishi-portrait-410.avif 410w, /assets/profile/rishi-portrait-820.avif 820w" sizes="(max-width: 860px) 280px, 390px">
            <source type="image/webp" srcset="/assets/profile/rishi-portrait-410.webp 410w, /assets/profile/rishi-portrait-820.webp 820w" sizes="(max-width: 860px) 280px, 390px">
            <img src="/assets/profile/rishi-portrait-820.webp" width="820" height="1025" alt="Portrait of Pusuluri Rishi Chowdary" fetchpriority="high" decoding="sync">
          </picture>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderFeaturedProjects() {
  const lead = featuredEngineering[0];
  const pair = featuredEngineering.slice(1);

  return `
  <section id="projects" class="page-section" aria-labelledby="heading-projects">
    <div class="container">
      <div class="section-header">
        <div class="section-header-copy">
          <h2 id="heading-projects" class="section-heading">Featured projects<span class="accent-dot">.</span></h2>
          <p class="section-lead">A selection of applications and systems I've worked on, from document intelligence to real-time platforms.</p>
        </div>
        <a class="text-link" href="/projects">
          <span>View all projects</span>
          ${icons.arrowRight}
        </a>
      </div>

      <article class="featured-lead" data-reveal>
        <div class="featured-lead-copy">
          <div class="project-meta-row">
            <span class="category-label">${escapeHtml(lead.category)}</span>
            <span class="year-label">${escapeHtml(lead.year)}</span>
          </div>
          <h3 class="featured-lead-title">
            <a href="${lead.route}">${escapeHtml(lead.title)}</a>
          </h3>
          <p class="project-summary">${escapeHtml(lead.homeSummary)}</p>
          <p class="project-contribution">${escapeHtml(lead.contribution)}</p>
          ${renderTechList(lead.stack.slice(0, 6))}
          <div class="action-links">
            <a class="text-link" href="${lead.route}">Read case study ${icons.arrowRight}</a>
            <a class="text-link" href="${lead.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ${icons.arrowUpRight}</a>
          </div>
        </div>

        <div class="featured-lead-visual">
          ${renderInteractiveMedia(lead.media, "(max-width: 1040px) 92vw, 640px", `Enlarge ${lead.title} screenshot`)}
        </div>
      </article>

      <div class="featured-pair">
        ${pair
          .map((project) => {
            const visualBlock = project.diagramThumb
              ? `<a class="media-link" href="${project.route}" aria-label="Read ${escapeHtml(project.title)} architecture and case study">
                  <span class="media-frame">${renderGhostThumbnailSvg()}</span>
                </a>`
              : renderInteractiveMedia(
                  project.media,
                  "(max-width: 860px) 92vw, 540px",
                  `Enlarge ${project.title} screenshot`
                );

            return `
            <article class="project-card" data-reveal>
              ${visualBlock}
              <div class="project-meta-row">
                <span class="category-label">${escapeHtml(project.category)}</span>
                <span class="year-label">${escapeHtml(project.year)}</span>
              </div>
              <h3 class="project-title">
                <a href="${project.route}">${escapeHtml(project.title)}</a>
              </h3>
              <p class="project-summary">${escapeHtml(project.homeSummary)}</p>
              <p class="project-contribution">${escapeHtml(project.contribution)}</p>
              ${renderTechList(project.stack.slice(0, 6))}
              <div class="action-links">
                <a class="text-link" href="${project.route}">Read case study ${icons.arrowRight}</a>
                ${project.repoUrl ? `<a class="text-link" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ${icons.arrowUpRight}</a>` : ""}
                ${project.liveUrl ? `<a class="text-link" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Live site ${icons.arrowUpRight}</a>` : ""}
              </div>
            </article>`;
          })
          .join("\n")}
      </div>
    </div>
  </section>`;
}

export function renderClientWork() {
  return `
  <section id="client-work" class="page-section" aria-labelledby="heading-client-work">
    <div class="container">
      <div class="section-header">
        <div class="section-header-copy">
          <h2 id="heading-client-work" class="section-heading">Client work<span class="accent-dot">.</span></h2>
          <p class="section-lead">Websites and applications I've developed for businesses in automotive retail, events, gifting and other industries.</p>
        </div>
        <a class="text-link" href="/projects?filter=clients">
          <span>All commercial work</span>
          ${icons.arrowRight}
        </a>
      </div>

      <div class="client-grid">
        ${featuredClients
          .map(
            (client) => `
          <article class="client-card" data-reveal>
            <a class="media-link" href="${client.route}" aria-label="Read ${escapeHtml(client.title)} case study">
              <span class="media-frame">
                ${renderPicture(client.media, "(max-width: 680px) 92vw, (max-width: 1040px) 45vw, 370px", false)}
              </span>
            </a>
            <div class="project-meta-row">
              <span class="category-label">${escapeHtml(client.industry)}</span>
            </div>
            <h3 class="client-title">
              <a href="${client.route}">${escapeHtml(client.title)}</a>
            </h3>
            <p class="project-summary">${escapeHtml(client.homeSummary)}</p>
            <p class="client-responsibilities"><strong>Responsibilities:</strong> ${escapeHtml(client.responsibilities)}</p>
            ${renderTechList(client.stack.slice(0, 4))}
            <div class="action-links">
              <a class="text-link" href="${client.liveUrl}" target="_blank" rel="noopener noreferrer">Visit website ${icons.arrowUpRight}</a>
              <a class="text-link" href="${client.route}">Case study ${icons.arrowRight}</a>
            </div>
          </article>`
          )
          .join("\n")}
      </div>

      <h3 class="sub-block-heading">Additional commercial &amp; client websites</h3>
      <div class="editorial-rows">
        ${additionalClients
          .map(
            (item) => `
          <article class="editorial-row" data-reveal>
            <div class="editorial-row-main">
              <div class="editorial-row-header">
                <h4 class="editorial-row-title">${escapeHtml(item.title)}</h4>
                <span class="category-label">${escapeHtml(item.category)}</span>
              </div>
              <p class="editorial-row-summary">${escapeHtml(item.summary)}</p>
              <div class="editorial-row-meta">${renderTechList(item.stack)}</div>
            </div>
            <div class="editorial-row-actions">
              <a class="text-link" href="${item.liveUrl}" target="_blank" rel="noopener noreferrer">Visit website ${icons.arrowUpRight}</a>
              ${item.repoUrl ? `<a class="text-link" href="${item.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ${icons.arrowUpRight}</a>` : ""}
            </div>
          </article>`
          )
          .join("\n")}
      </div>
    </div>
  </section>`;
}

export function renderExperience() {
  return `
  <section id="experience" class="page-section" aria-labelledby="heading-experience">
    <div class="container editorial-split">
      <div class="editorial-split-aside">
        <h2 id="heading-experience" class="section-heading">Experience<span class="accent-dot">.</span></h2>
        <p class="section-lead">Commercial freelance work alongside data analytics and visualization internships.</p>
      </div>
      <div class="editorial-split-body">
        <div class="experience-list">
          ${experience
            .map(
              (entry) => `
            <article class="experience-item" data-reveal>
              <div>
                <div class="experience-org">${escapeHtml(entry.organization)}</div>
                <div class="experience-dates">${escapeHtml(entry.type)} · ${escapeHtml(entry.dates)}</div>
              </div>
              <div>
                <h3 class="experience-role">${escapeHtml(entry.role)}</h3>
                <ul class="experience-bullets">
                  ${entry.highlights.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}
                </ul>
              </div>
            </article>`
            )
            .join("\n")}
        </div>
      </div>
    </div>
  </section>`;
}

export function renderCurrentlyBuilding() {
  return `
  <section id="building" class="page-section" aria-labelledby="heading-building">
    <div class="container">
      <div class="section-header">
        <div class="section-header-copy">
          <h2 id="heading-building" class="section-heading">Currently building<span class="accent-dot">.</span></h2>
          <p class="section-lead">Two products I'm actively developing and learning from.</p>
        </div>
      </div>

      <div class="building-grid">
        ${currentlyBuilding
          .map(
            (product) => `
          <article class="building-item" data-reveal>
            <div class="building-header">
              <span class="category-label">${escapeHtml(product.category)}</span>
              <span class="building-status"><span class="status-dot" aria-hidden="true"></span>${escapeHtml(product.status)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(product.title)}</h3>
            <p class="project-summary">${escapeHtml(product.problem)}</p>
            <div>
              <h4 class="building-subhead">Current implementation</h4>
              <ul class="building-list">
                ${product.implemented.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
              </ul>
            </div>
            <div>
              <h4 class="building-subhead">Next milestone (planned)</h4>
              <p class="building-next">${escapeHtml(product.nextMilestone)}</p>
            </div>
            ${renderTechList(product.stack.slice(0, 6))}
          </article>`
          )
          .join("\n")}
      </div>
    </div>
  </section>`;
}

export function renderMoreEngineering() {
  return `
  <section id="more-projects" class="page-section" aria-labelledby="heading-more-projects">
    <div class="container">
      <div class="section-header">
        <div class="section-header-copy">
          <h2 id="heading-more-projects" class="section-heading">More engineering projects<span class="accent-dot">.</span></h2>
          <p class="section-lead">Focused systems covering Android diagnostics, real-time task boards and lead workflows.</p>
        </div>
        <a class="text-link" href="/projects">Browse archive ${icons.arrowRight}</a>
      </div>

      <div class="editorial-rows">
        ${additionalEngineering
          .map(
            (project) => `
          <article class="editorial-row" data-reveal>
            <div class="editorial-row-main">
              <div class="editorial-row-header">
                <h3 class="editorial-row-title"><a href="${project.route}">${escapeHtml(project.title)}</a></h3>
                <span class="category-label">${escapeHtml(project.category)}</span>
                <span class="year-label">${escapeHtml(project.year)}</span>
              </div>
              <p class="editorial-row-summary">${escapeHtml(project.homeSummary)}</p>
              <div class="editorial-row-meta">${renderTechList(project.stack)}</div>
            </div>
            <div class="editorial-row-actions">
              <a class="text-link" href="${project.route}">Case study ${icons.arrowRight}</a>
              ${project.repoUrl ? `<a class="text-link" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ${icons.arrowUpRight}</a>` : ""}
              ${project.liveUrl ? `<a class="text-link" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Live demo ${icons.arrowUpRight}</a>` : ""}
            </div>
          </article>`
          )
          .join("\n")}
      </div>
    </div>
  </section>`;
}

export function renderAbout() {
  return `
  <section id="about" class="page-section" aria-labelledby="heading-about">
    <div class="container editorial-split">
      <div class="editorial-split-aside">
        <h2 id="heading-about" class="section-heading">${escapeHtml(site.about.heading)}<span class="accent-dot">.</span></h2>
      </div>
      <div class="editorial-split-body about-copy" data-reveal>
        ${site.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n        ")}
      </div>
    </div>
  </section>`;
}

export function renderSkills() {
  return `
  <section id="skills" class="page-section" aria-labelledby="heading-skills">
    <div class="container editorial-split">
      <div class="editorial-split-aside">
        <h2 id="heading-skills" class="section-heading">Technical skills<span class="accent-dot">.</span></h2>
        <p class="section-lead">Technologies used across coursework, production websites and backend systems.</p>
      </div>
      <div class="editorial-split-body">
        <div class="skills-table">
          ${site.skills
            .map(
              (row) => `
            <div class="skill-row" data-reveal>
              <div class="skill-category">${escapeHtml(row.category)}</div>
              <div class="skill-items">${escapeHtml(row.items.join(" · "))}</div>
            </div>`
            )
            .join("\n")}
        </div>
      </div>
    </div>
  </section>`;
}

export function renderEducation() {
  const ed = site.education;
  return `
  <section id="education" class="page-section" aria-labelledby="heading-education">
    <div class="container editorial-split">
      <div class="editorial-split-aside">
        <h2 id="heading-education" class="section-heading">Education<span class="accent-dot">.</span></h2>
      </div>
      <div class="editorial-split-body education-card" data-reveal>
        <div>
          <h3 class="education-school">${escapeHtml(ed.institution)}</h3>
          <p class="education-degree">${escapeHtml(ed.degree)} — ${escapeHtml(ed.programme)}</p>
        </div>
        <div class="education-facts">
          <span>${escapeHtml(ed.location)}</span>
          <span>${escapeHtml(ed.graduation)}</span>
          <span>CGPA: ${escapeHtml(ed.cgpa)}</span>
        </div>
        <div>
          <p class="coursework-label">Relevant coursework</p>
          <p class="coursework-list">${escapeHtml(ed.coursework.join(" · "))}</p>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderNotesSection(notes) {
  if (!notes || notes.length === 0) return "";
  return `
  <section id="notes" class="page-section" aria-labelledby="heading-notes">
    <div class="container">
      <div class="section-header">
        <div class="section-header-copy">
          <h2 id="heading-notes" class="section-heading">Engineering notes<span class="accent-dot">.</span></h2>
          <p class="section-lead">Write-ups on architecture trade-offs, local NLP retrieval and client engineering.</p>
        </div>
        <a class="text-link" href="/notes">All notes ${icons.arrowRight}</a>
      </div>
      <div class="editorial-rows">
        ${notes
          .map(
            (note) => `
          <article class="editorial-row">
            <div class="editorial-row-main">
              <div class="editorial-row-header">
                <h3 class="editorial-row-title"><a href="/notes/${escapeHtml(note.slug)}">${escapeHtml(note.title)}</a></h3>
                <span class="year-label">${escapeHtml(note.date)} · ${escapeHtml(note.readingTime)}</span>
              </div>
              <p class="editorial-row-summary">${escapeHtml(note.intro)}</p>
            </div>
            <div class="editorial-row-actions">
              <a class="text-link" href="/notes/${escapeHtml(note.slug)}">Read note ${icons.arrowRight}</a>
            </div>
          </article>`
          )
          .join("\n")}
      </div>
    </div>
  </section>`;
}

export function renderContact() {
  return `
  <section id="contact" class="page-section" aria-labelledby="heading-contact">
    <div class="container editorial-split">
      <div class="editorial-split-aside">
        <h2 id="heading-contact" class="section-heading">${escapeHtml(site.contact.heading)}<span class="accent-dot">.</span></h2>
      </div>
      <div class="editorial-split-body contact-body" data-reveal>
        <p>${escapeHtml(site.contact.intro)}</p>
        <p>${escapeHtml(site.contact.locationNote)}</p>
        <div class="contact-email-group">
          <a class="contact-email-link" href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a>
          <button id="copy-email-btn" class="copy-email-btn" type="button" data-email="${escapeHtml(site.email)}">
            ${icons.copy}
            <span data-copy-label>Copy email</span>
          </button>
        </div>
        <p id="copy-email-status" class="copy-status" role="status" aria-live="polite"></p>
        <div class="action-links">
          <a class="text-link" href="${site.social.github}" target="_blank" rel="noopener noreferrer">GitHub ${icons.arrowUpRight}</a>
          <a class="text-link" href="${site.social.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ${icons.arrowUpRight}</a>
          <a class="text-link" href="/resume">Resume ${icons.arrowUpRight}</a>
          <a class="text-link" href="#top">Back to top ${icons.arrowUp}</a>
        </div>
      </div>
    </div>
  </section>`;
}

