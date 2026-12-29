import { site } from "../data/site.mjs";
import { icons } from "./icons.mjs";

export function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Safely render inline technical terms marked with single backticks into semantic <code> elements
 * after full HTML escaping so zero literal backticks or unsanitized HTML ever render.
 */
export function renderRichText(str) {
  const escaped = escapeHtml(str);
  return escaped.replace(/`([^`]+)`/g, "<code>$1</code>");
}

const inlineThemeInit = `<script>(function(){var t="light";try{var s=localStorage.getItem("theme");if(s==="light"||s==="dark")t=s;else if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)t="dark";}catch(e){}document.documentElement.setAttribute("data-theme",t);document.documentElement.classList.add("js-enabled");})();</script>`;

export function renderLayout({
  title,
  description,
  canonicalPath = "/",
  activeNav = "",
  extraStyles = [],
  extraScripts = [],
  structuredData = null,
  isHome = false,
  ogType = "website",
  bodyContent,
}) {
  const canonicalUrl = `${site.siteUrl}${canonicalPath === "/" ? "/" : canonicalPath}`;
  const ogImageUrl = `${site.siteUrl}${site.seo.ogImage}`;

  const navItems = [
    { key: "projects", label: "Projects", href: isHome ? "#projects" : "/projects" },
    { key: "clients", label: "Client Work", href: isHome ? "#client-work" : "/#client-work" },
    { key: "experience", label: "Experience", href: isHome ? "#experience" : "/#experience" },
    { key: "about", label: "About", href: isHome ? "#about" : "/#about" },
  ];

  const defaultLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: site.displayName,
    jobTitle: site.title,
    url: site.siteUrl,
    image: `${site.siteUrl}/assets/profile/rishi-portrait-740.webp`,
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: site.education.institution,
    },
    sameAs: [site.social.github, site.social.linkedin],
  };

  const ldJson = JSON.stringify(structuredData || defaultLd);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta name="theme-color" content="#FAFAF8" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#111110" media="(prefers-color-scheme: dark)">

  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="${escapeHtml(ogType)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImageUrl)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Rishi Chowdary — Full-Stack Software Engineer">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}">

  <link rel="icon" type="image/svg+xml" href="/icon.svg">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/assets/fonts/geist-sans-variable.woff2" as="font" type="font/woff2" crossorigin>

  ${inlineThemeInit}
  <link rel="stylesheet" href="/styles/bundle.css">
  ${extraStyles.map((href) => `<link rel="stylesheet" href="${href}">`).join("\n  ")}

  <script type="application/ld+json">${ldJson}</script>
</head>
<body id="top">
  <a class="skip-link" href="#main-content">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-mark" href="/" aria-label="RC. Rishi Chowdary home">RC<span class="accent-dot">.</span></a>

      <nav class="nav-links" aria-label="Primary">
        ${navItems
          .map(
            (item) =>
              `<a href="${item.href}"${activeNav === item.key ? ' aria-current="page"' : ""}>${item.label}</a>`
          )
          .join("\n        ")}
      </nav>

      <div class="header-actions">
        <button id="theme-toggle" class="icon-btn" type="button" aria-label="Switch to dark mode" aria-pressed="false">
          ${icons.moon}
          ${icons.sun}
        </button>
        <a class="header-contact-link" href="${isHome ? "#contact" : "/#contact"}">Contact</a>
        <a class="nav-resume-btn" href="/resume"${activeNav === "resume" ? ' aria-current="page"' : ""}>
          <span>Resume</span>
          ${icons.arrowUpRight}
        </a>
        <button id="menu-toggle" class="icon-btn menu-toggle" type="button" aria-controls="mobile-menu" aria-expanded="false" aria-label="Open navigation menu">
          ${icons.menu}
        </button>
      </div>
    </div>
  </header>

  <div id="mobile-menu" class="mobile-drawer" role="dialog" aria-modal="true" aria-label="Site navigation" hidden>
    <div>
      <div class="mobile-drawer-nav">
        ${navItems.map((item) => `<a href="${item.href}">${item.label}${icons.arrowRight}</a>`).join("\n        ")}
        <a href="${isHome ? "#contact" : "/#contact"}">Contact${icons.arrowRight}</a>
        <a href="/projects">All Projects Archive${icons.arrowRight}</a>
      </div>
    </div>
    <div class="mobile-drawer-footer">
      <a class="btn btn-primary" href="/resume">View resume ${icons.arrowUpRight}</a>
      <a class="btn btn-secondary" href="${site.resumePdfPath}" download="Rishi-Chowdary-Resume.pdf">Download resume PDF</a>
      <button id="mobile-menu-close" class="btn btn-secondary" type="button">${icons.close} Close menu</button>
    </div>
  </div>

  <div id="theme-status" class="sr-only" role="status" aria-live="polite"></div>

  <main id="main-content">
    ${bodyContent}
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>&copy; <span id="copyright-year">2026</span> ${escapeHtml(site.name)}</p>
      <div class="footer-links">
        <a href="${site.social.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${site.social.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="/resume">Resume</a>
        <a href="#top">Back to top ${icons.arrowUp}</a>
      </div>
    </div>
  </footer>

  <dialog id="image-lightbox" class="lightbox-dialog" aria-labelledby="lightbox-caption" aria-modal="true">
    <div class="lightbox-toolbar">
      <p id="lightbox-caption" class="lightbox-caption"></p>
      <button id="lightbox-close" class="icon-btn" type="button" aria-label="Close enlarged image">
        ${icons.close}
      </button>
    </div>
    <div class="lightbox-body">
      <img id="lightbox-img" alt="">
    </div>
  </dialog>

  <script defer src="/js/main.js"></script>
  ${extraScripts.map((src) => `<script defer src="${src}"></script>`).join("\n  ")}
</body>
</html>`;
}
