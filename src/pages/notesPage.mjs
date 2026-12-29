import { site } from "../data/site.mjs";
import { icons } from "../components/icons.mjs";
import { escapeHtml, renderLayout } from "../components/layout.mjs";

export function renderNotesIndexPage(notes) {
  const bodyContent = `
  <section class="case-hero">
    <div class="container">
      <a class="back-link" href="/">${icons.arrowLeft} Back to homepage</a>
      <h1 class="case-title">Engineering notes<span class="accent-dot">.</span></h1>
      <p class="case-intro">Technical write-ups on architecture decisions, local document retrieval and production web engineering.</p>

      <div class="editorial-rows" style="margin-top: var(--space-10);">
        ${notes
          .map(
            (note) => `
          <article class="editorial-row">
            <div class="editorial-row-main">
              <div class="editorial-row-header">
                <h2 class="editorial-row-title"><a href="/notes/${escapeHtml(note.slug)}">${escapeHtml(note.title)}</a></h2>
                <span class="year-label">${escapeHtml(note.date)} · ${escapeHtml(note.readingTime)}</span>
              </div>
              <p class="editorial-row-summary">${escapeHtml(note.intro)}</p>
            </div>
            <div class="editorial-row-actions">
              <a class="text-link" href="/notes/${escapeHtml(note.slug)}">Read article ${icons.arrowRight}</a>
            </div>
          </article>`
          )
          .join("\n")}
      </div>
    </div>
  </section>`;

  return renderLayout({
    title: `Engineering Notes | ${site.displayName}`,
    description: "Technical notes and architecture articles by Rishi Chowdary.",
    canonicalPath: "/notes",
    extraStyles: ["/styles/case-study.css"],
    bodyContent,
  });
}

export function renderNoteDetailPage(note) {
  const bodyContent = `
  <article class="case-hero">
    <div class="container">
      <div class="reading-container">
        <a class="back-link" href="/notes">${icons.arrowLeft} Back to notes</a>
        <div class="project-meta-row">
          <span class="category-label">${escapeHtml(note.date)}</span>
          <span class="year-label">${escapeHtml(note.readingTime)}</span>
        </div>
        <h1 class="case-title">${escapeHtml(note.title)}</h1>
        <p class="case-intro">${escapeHtml(note.intro)}</p>

        <div class="case-article" style="margin-top: var(--space-8);">
          ${note.sections
            .map(
              (sec) => `
            <section class="case-section">
              <h2>${escapeHtml(sec.heading)}</h2>
              ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n")}
            </section>`
            )
            .join("\n")}
        </div>
      </div>
    </div>
  </article>`;

  return renderLayout({
    title: `${note.title} | ${site.displayName}`,
    description: note.intro,
    canonicalPath: `/notes/${note.slug}`,
    extraStyles: ["/styles/case-study.css"],
    ogType: "article",
    bodyContent,
  });
}

