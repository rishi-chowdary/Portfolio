import { renderNidanaPreview } from "../components/nidanaPreview.mjs";
import { site } from "../data/site.mjs";
import { allCaseStudies } from "../data/projects.mjs";
import { icons } from "../components/icons.mjs";
import { renderCaseStudyArchitectureSvg } from "../components/diagrams.mjs";
import { escapeHtml, renderLayout, renderRichText } from "../components/layout.mjs";
import { renderInteractiveMedia, renderTechList } from "../components/sections.mjs";

export function renderCaseStudyPage(project, index) {
  const nextProject = allCaseStudies[(index + 1) % allCaseStudies.length];
  const isClient = Boolean(project.clientType);
  const category = project.category || project.industry;
  const cs = project.caseStudy;
  const hasPreview = project.slug === "nidana-workspace";
  const archSvg = renderCaseStudyArchitectureSvg(project.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": project.repoUrl ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: project.homeSummary,
    url: `${site.siteUrl}${project.route}`,
    author: {
      "@type": "Person",
      name: site.name,
      url: site.siteUrl,
    },
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
  };

  // For KanoonSaathi case study hero, show the complete document analysis view directly
  const caseHeroMedia = project.media
    ? project.slug === "kanoonsaathi"
      ? {
          ...project.media,
          base: "/assets/projects/kanoonsaathi-clauses",
          widths: [480, 720, 1280],
          width: 1280,
          height: 800,
        }
      : project.media
    : null;

  const heroMedia = caseHeroMedia
    ? `
    <div class="wide-media case-media-stage">
      ${renderInteractiveMedia(caseHeroMedia, "(max-width: 1120px) 92vw, 1060px", `Enlarge ${project.title} screenshot`)}
      ${caseHeroMedia.caption ? `<p class="case-media-caption">${renderRichText(caseHeroMedia.caption)}</p>` : ""}
    </div>`
    : "";

  const galleryBlock =
    project.gallery && project.gallery.length
      ? `
    <div class="wide-media case-gallery-grid">
      ${project.gallery
        .map(
          (shot) => `
        <figure>
          ${renderInteractiveMedia(shot, "(max-width: 767px) 92vw, 520px", `Enlarge ${project.title} preview`)}
          <figcaption class="case-media-caption">${renderRichText(shot.caption || shot.alt)}</figcaption>
        </figure>`
        )
        .join("\n")}
    </div>`
      : "";

  const clientDevicePair = project.mobileMedia
    ? `
    <div class="wide-media case-device-pair">
      <figure>
        ${renderInteractiveMedia(project.media, "(max-width: 767px) 92vw, 760px", `Enlarge ${project.title} desktop view`)}
        <figcaption class="case-media-caption">${renderRichText(project.media.caption)}</figcaption>
      </figure>
      <figure>
        <button type="button" class="media-trigger mobile-shot-frame" data-lightbox-src="${project.mobileMedia.base}-${project.mobileMedia.widths[0]}.webp" data-lightbox-alt="${escapeHtml(project.mobileMedia.alt)}" data-lightbox-caption="${escapeHtml(project.mobileMedia.caption)}" aria-label="Enlarge ${escapeHtml(project.title)} mobile view">
          <span class="media-frame mobile-shot-frame">
            <picture>
              <source type="image/avif" srcset="${project.mobileMedia.base}-420.avif">
              <source type="image/webp" srcset="${project.mobileMedia.base}-420.webp">
              <img src="${project.mobileMedia.base}-420.webp" width="${project.mobileMedia.width}" height="${project.mobileMedia.height}" alt="${escapeHtml(project.mobileMedia.alt)}" loading="lazy">
            </picture>
            <span class="zoom-hint" aria-hidden="true">${icons.maximize} Enlarge</span>
          </span>
        </button>
        <figcaption class="case-media-caption">${renderRichText(project.mobileMedia.caption)}</figcaption>
      </figure>
    </div>`
    : "";

  const bodyContent = `
  <section class="case-hero">
    <div class="container">
      <div class="reading-container">
        <a class="back-link" href="${isClient ? "/projects?filter=clients" : "/projects"}">
          ${icons.arrowLeft} Back to ${isClient ? "client work" : "projects"}
        </a>
        <div class="project-meta-row">
          <span class="category-label">${escapeHtml(category)}</span>
          <span class="year-label">${escapeHtml(project.year)}</span>
        </div>
        <h1 class="case-title">${escapeHtml(project.title)}</h1>
        <p class="case-intro">${renderRichText(project.homeSummary)}</p>

        <div class="action-links" style="margin-top: var(--space-5);">
          ${hasPreview ? '<a href="#sample" class="btn btn-primary">Explore sample workspace</a> ' : ""}${project.liveUrl ? `<a class="btn ${hasPreview ? "btn-secondary" : "btn-primary"}" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.liveLabel || (isClient ? "Visit website" : "Live deployment"))} ${icons.arrowUpRight}</a>` : ""}
          ${project.repoUrl ? `<a class="btn btn-secondary" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">View source on GitHub ${icons.arrowUpRight}</a>` : ""}
        </div>

        <dl class="case-facts">
          <div class="case-fact">
            <dt>Role</dt>
            <dd>${escapeHtml(project.clientType ? "Lead Freelance Developer" : cs.teamAndTimeline || "Full-Stack Developer")}</dd>
          </div>
          <div class="case-fact">
            <dt>Category</dt>
            <dd>${escapeHtml(category)}</dd>
          </div>
          <div class="case-fact">
            <dt>Year</dt>
            <dd>${escapeHtml(project.year)}</dd>
          </div>
        </dl>
      </div>

      ${hasPreview ? renderNidanaPreview() : project.mobileMedia ? clientDevicePair : heroMedia}
      ${galleryBlock}
    </div>
  </section>

  <article class="case-article">
    <div class="container">
      <div class="reading-container">
        <section class="case-section">
          <h2>Overview</h2>
          <p>${renderRichText(cs.overview)}</p>
        </section>

        <section class="case-section">
          <h2>Problem</h2>
          <p>${renderRichText(cs.problem)}</p>
        </section>

        <section class="case-section">
          <h2>My contribution</h2>
          <p>${renderRichText(cs.role)}</p>
        </section>

        ${
          archSvg
            ? `
        <section class="case-section">
          <h2>Architecture</h2>
          <div class="diagram-panel wide-media">${archSvg}</div>
        </section>`
            : ""
        }

        <section class="case-section">
          <h2>How it works</h2>
          <ul>
            ${cs.functionality.map((item) => `<li>${renderRichText(item)}</li>`).join("\n            ")}
          </ul>
        </section>

        ${
          cs.technicalDecisions && cs.technicalDecisions.length
            ? `
        <section class="case-section">
          <h2>Technical decisions</h2>
          <ul>
            ${cs.technicalDecisions.map((item) => `<li>${renderRichText(item)}</li>`).join("\n            ")}
          </ul>
        </section>`
            : ""
        }

        <section class="case-section">
          <h2>Challenges &amp; solutions</h2>
          ${cs.challengesAndSolutions.map((p) => `<p>${renderRichText(p)}</p>`).join("\n          ")}
        </section>

        ${
          cs.codeSnippet
            ? `
        <section class="case-section">
          <h2>Implementation detail</h2>
          <div class="code-panel">
            <div class="code-panel-head">${escapeHtml(cs.codeSnippet.title)}</div>
            <pre><code>${escapeHtml(cs.codeSnippet.code)}</code></pre>
          </div>
        </section>`
            : ""
        }

        <section class="case-section">
          <h2>Testing</h2>
          <p>${renderRichText(cs.testing)}</p>
        </section>

        ${
          cs.limitations && cs.limitations.length
            ? `
        <section class="case-section">
          <h2>Known limitations</h2>
          <ul>
            ${cs.limitations.map((item) => `<li>${renderRichText(item)}</li>`).join("\n            ")}
          </ul>
        </section>`
            : ""
        }

        <section class="case-section">
          <h2>What I learned</h2>
          <p>${renderRichText(cs.learned)}</p>
        </section>

        <section class="case-section">
          <h2>Technologies used</h2>
          ${renderTechList(project.stack)}
        </section>

        <nav class="case-next-nav" aria-label="Next case study">
          <a class="text-link" href="/projects">${icons.arrowLeft} All projects</a>
          <a class="case-next-link" href="${nextProject.route}">
            <span class="case-next-label">Next case study</span>
            <span class="case-next-title">${escapeHtml(nextProject.title)} ${icons.arrowRight}</span>
          </a>
        </nav>
      </div>
    </div>
  </article>`;

  return renderLayout({
    title: `${project.title} — Case Study | ${site.displayName}`,
    description: project.homeSummary,
    canonicalPath: project.route,
    activeNav: isClient ? "clients" : "projects",
    extraStyles: ["/styles/case-study.min.css", ...(hasPreview ? ["/styles/nidana.css"] : [])],
    structuredData: schema,
    ogType: "article",
    bodyContent,
  });
}
