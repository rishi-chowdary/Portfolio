import { site } from "../data/site.mjs";
import { icons } from "../components/icons.mjs";
import { renderLayout } from "../components/layout.mjs";

export function renderNotFoundPage() {
  const bodyContent = `
  <section class="case-hero" style="padding-block: var(--space-24);">
    <div class="container">
      <div class="reading-container">
        <p class="category-label">404 · Page not found</p>
        <h1 class="case-title" style="margin-top: var(--space-2);">This page doesn't exist<span class="accent-dot">.</span></h1>
        <p class="case-intro">The link may have moved during the portfolio redesign. Browse the homepage or project archive instead.</p>
        <div class="action-links" style="margin-top: var(--space-8);">
          <a class="btn btn-primary" href="/">${icons.arrowLeft} Return home</a>
          <a class="btn btn-secondary" href="/projects">Browse projects ${icons.arrowRight}</a>
        </div>
      </div>
    </div>
  </section>`;

  return renderLayout({
    title: `Page Not Found | ${site.displayName}`,
    description: "Requested page could not be found on Rishi Chowdary's portfolio.",
    canonicalPath: "/404",
    extraStyles: ["/styles/case-study.css"],
    bodyContent,
  });
}

