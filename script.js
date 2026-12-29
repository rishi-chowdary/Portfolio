const $ = (id) => document.getElementById(id);
const modal = document.querySelector("dialog");
const categories = {
  all: "All Projects",
  full: "Full Stack",
  backend: "Backend",
  ai: "AI & Machine Learning",
  saas: "SaaS",
  commerce: "E-Commerce",
  clients: "Client Work",
};
const headings = {
  engineering: "Engineering projects",
  clients: "Client Work",
  building: "Currently Building",
  nextGroup: "What’s Next",
};
let visible = portfolio;
let current;
const statusOf = (p) =>
  p.status || (p.group === "building" ? "In Development" : "Completed");
function links(p) {
  return (
    (p.repo
      ? `<a href="https://github.com/rishi-chowdary/${p.repo}" aria-label="${p.name} on GitHub">GitHub</a>`
      : "") +
    (p.url
      ? `<a href="${p.url}" aria-label="Live website for ${p.name}">Live website</a>`
      : "")
  );
}
function diagram(p) {
  return `<div class="diagram ${p.id}"><span>System flow</span><ol>${p.flow.map((node) => `<li>${node}</li>`).join("")}</ol></div>`;
}
function preview(p) {
  return `<img width="1440" height="900" loading="lazy" decoding="async" src="preview-${p.image}.webp" alt="${p.name} ${p.id === "legal" ? "sample clause analysis" : p.id === "ghost" ? "public sign-in page" : "home page"}">`;
}
function article(p) {
  const meta = `<div class="meta">${p.category} <span>${statusOf(p)}</span></div><h3>${p.name}</h3><p>${p.summary}</p>`;
  if (p.group === "nextGroup") return `<article>${meta}</article>`;
  const stack = `<div class="tech">${p.stack
    .split(", ")
    .map((item) => `<span>${item}</span>`)
    .join("")}</div>`;
  if (p.group === "building")
    return `<article>${meta}${stack}<h4>${p.built ? "Implemented" : "Product scope"}</h4><p>${p.built || p.scope}</p><h4>Planned</h4><p>${p.plan}</p></article>`;
  const art = p.featured
    ? `<button class="visual" data-id="${p.id}" aria-haspopup="dialog" ${p.id === "ghost" ? "" : `aria-label="Explore ${p.name}"`}>${p.id === "ghost" ? `<span class="sr">Explore Ghost Corporation</span>${diagram(p)}` : preview(p)}</button>`
    : "";
  return `<article class="${p.featured ? "feature" : "row"} ${p.id}">${art}<div class="copy">${meta}${stack}</div><div class="links"><button data-id="${p.id}" aria-haspopup="dialog" aria-label="View case study for ${p.name}">View case study</button>${links(p)}</div></article>`;
}
function filter(key) {
  visible = portfolio.filter(
    (p) => key === "all" || p.group === key || p.tags.includes(key),
  );
  for (const button of $("filters").children)
    button.setAttribute("aria-pressed", String(key === button.value));
  $("results").innerHTML = Object.entries(headings)
    .map(([group, label]) => {
      const items = visible.filter((p) => p.group === group);
      if (!items.length) return "";
      return `<section id="${group}" aria-label="${label}"><h2>${label}<span>.</span></h2><div class="collection">${items.map(article).join("")}</div></section>`;
    })
    .join("");
  $("count").textContent = visible.length + " projects shown";
}
for (const [key, label] of Object.entries(categories)) {
  const button = document.createElement("button");
  button.value = key;
  button.textContent = label;
  button.onclick = () => {
    filter(key);
    highlight();
  };
  $("filters").append(button);
}
filter("all");
document
  .querySelector('a[href="#clients"]')
  .addEventListener("click", () => filter("all"));
function openProject(p) {
  current = p;
  $("type").textContent = p.category + " · Completed";
  const mobile = p.image && p.id !== "legal";
  const gallery = p.image
    ? `<figure class="${mobile ? "pair" : ""}">${preview(p)}${mobile ? `<img src="preview-${p.image}-m.webp" alt="${p.name} on mobile" width="780" height="1688">` : ""}<figcaption>${mobile ? "Desktop and mobile previews" : "Sample document from the KanoonSaathi repository"}</figcaption></figure>`
    : "";
  $("story").innerHTML =
    `<h2 id="name">${p.name}</h2><p>${p.summary}</p>${gallery}
 <h3>The problem</h3><p>${p.problem}</p><h3>My contribution</h3><p>${p.contribution}</p>
 <h3>Architecture and features</h3>${diagram(p)}<p>${p.approach}</p>
 <h3>Technical challenge</h3><p>${p.challenge}</p><h3>Solution</h3><p>${p.solution}</p>
 <h3>Technology</h3><p>${p.stack}</p><div class="links">${links(p)}</div>`;
  for (const img of $("story").querySelectorAll("figure img")) {
    const link = document.createElement("a");
    link.href = img.src;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute(
      "aria-label",
      "Open full-size " + img.alt + " in a new tab",
    );
    img.replaceWith(link);
    link.append(img);
  }
  const studies = visible.filter((item) => item.flow);
  $("next").hidden = studies.length < 2;
  $("next").onclick = () =>
    openProject(studies[(studies.indexOf(current) + 1) % studies.length]);
  if (!modal.open) modal.showModal();
  $("close").focus();
  modal.scrollTop = 0;
}
$("results").onclick = (e) => {
  const button = e.target.closest("[data-id]");
  if (button) openProject(portfolio.find((p) => p.id === button.dataset.id));
};
$("close").onclick = () => modal.close();
modal.onclick = (e) => {
  const box = modal.getBoundingClientRect();
  if (
    e.target === modal &&
    (e.clientX < box.left ||
      e.clientX > box.right ||
      e.clientY < box.top ||
      e.clientY > box.bottom)
  )
    modal.close();
};
function menu(open) {
  $("nav").classList.toggle("open", open);
  if (open) $("nav").firstElementChild.focus();
  $("menu").setAttribute("aria-expanded", String(open));
}
$("menu").onclick = () => menu(!$("nav").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("nav").classList.contains("open")) {
    menu(false);
    $("menu").focus();
  }
});
const navLinks = [...$("nav").children];
function highlight() {
  const bottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  const active = bottom
    ? null
    : navLinks
        .filter((a) => {
          const section = $(a.hash.slice(1));
          if (!section) return false;
          const box = section.getBoundingClientRect();
          return (
            box.top < 150 && (section.id !== "clients" || box.bottom > 150)
          );
        })
        .pop();
  navLinks.forEach((a) =>
    a === active
      ? a.setAttribute("aria-current", "location")
      : a.removeAttribute("aria-current"),
  );
}
addEventListener("scroll", highlight, { passive: true });
highlight();

function theme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  $("theme").setAttribute("aria-pressed", String(dark));
}
$("theme").onclick = () => {
  const dark = !document.documentElement.classList.contains("dark");
  theme(dark);
  try {
    localStorage.setItem("dark", String(dark));
  } catch {}
};
try {
  theme(localStorage.getItem("dark") === "true");
} catch {}
const time = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
});
function clock() {
  $("clock").textContent = time.format(new Date()) + " IST";
}
clock();
setInterval(clock, 10000);
