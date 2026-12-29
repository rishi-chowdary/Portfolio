import fs from "node:fs";
import path from "node:path";
import { site } from "./data/site.mjs";
import { allCaseStudies } from "./data/projects.mjs";
import { notes } from "./data/notes.mjs";
import { renderHomePage } from "./pages/homePage.mjs";
import { renderProjectsArchivePage } from "./pages/projectsArchive.mjs";
import { renderCaseStudyPage } from "./pages/caseStudy.mjs";
import { renderResumePage } from "./pages/resumePage.mjs";
import { renderNotesIndexPage, renderNoteDetailPage } from "./pages/notesPage.mjs";
import { renderNotFoundPage } from "./pages/notFoundPage.mjs";

const ROOT = process.cwd();

function writePage(relativePath, html) {
  const fullPath = path.join(ROOT, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, html.trimEnd() + "\n", "utf8");
}

function build() {
  const urls = ["/"];

  // Homepage
  writePage("index.html", renderHomePage());

  // Archive
  writePage("projects/index.html", renderProjectsArchivePage());
  urls.push("/projects");

  // Engineering & Client case studies
  allCaseStudies.forEach((project, idx) => {
    const cleanRoute = project.route.replace(/^\/+/, "");
    writePage(path.join(cleanRoute, "index.html"), renderCaseStudyPage(project, idx));
    urls.push(project.route);
  });

  // Resume
  writePage("resume/index.html", renderResumePage());
  urls.push("/resume");

  // Notes (only emitted when genuine articles exist)
  if (notes.length > 0) {
    writePage("notes/index.html", renderNotesIndexPage(notes));
    urls.push("/notes");
    for (const note of notes) {
      writePage(path.join("notes", note.slug, "index.html"), renderNoteDetailPage(note));
      urls.push(`/notes/${note.slug}`);
    }
  } else {
    const notesDir = path.join(ROOT, "notes");
    if (fs.existsSync(notesDir)) {
      fs.rmSync(notesDir, { recursive: true, force: true });
    }
  }

  // Custom 404
  writePage("404.html", renderNotFoundPage());

  // robots.txt & sitemap.xml
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`;
  writePage("robots.txt", robots);

  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${site.siteUrl}${u}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>`;
  writePage("sitemap.xml", sitemap);

  console.log(`Built ${urls.length} static routes + 404.html, robots.txt, sitemap.xml`);
}

build();

