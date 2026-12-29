import { site } from "../data/site.mjs";
import { notes } from "../data/notes.mjs";
import { renderLayout } from "../components/layout.mjs";
import {
  renderHero,
  renderFeaturedProjects,
  renderClientWork,
  renderExperience,
  renderCurrentlyBuilding,
  renderMoreEngineering,
  renderAbout,
  renderSkills,
  renderEducation,
  renderNotesSection,
  renderContact,
} from "../components/sections.mjs";

export function renderHomePage() {
  const bodyContent = [
    renderHero(),
    renderFeaturedProjects(),
    renderClientWork(),
    renderExperience(),
    renderCurrentlyBuilding(),
    renderMoreEngineering(),
    renderAbout(),
    renderSkills(),
    renderEducation(),
    renderNotesSection(notes),
    renderContact(),
  ].join("\n");

  return renderLayout({
    title: site.seo.homeTitle,
    description: site.seo.homeDescription,
    canonicalPath: "/",
    isHome: true,
    bodyContent,
  });
}

