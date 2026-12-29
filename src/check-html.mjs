import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BANNED_PHRASES = [
  "passionate developer crafting digital experiences",
  "turning ideas into reality",
  "building the future one line of code at a time",
  "creating innovative and scalable solutions",
  "where creativity meets technology",
  "let's build something amazing together",
  "transforming complex challenges into seamless experiences",
  "code. create. innovate.",
  "made with love",
  "built with coffee",
  "designed by ai",
  "powered by chatgpt",
  "lorem ipsum",
  "coming soon",
  "verified http 200",
  "verified live static routes",
  "verified across typescript project builds",
  "web resume view built from",
  "verified successful deployment",
  "verified from repository evidence",
  "repository inspection confirms",
  "automatically generated",
  "based on verified implementation",
];

function collectHtmlFiles(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git", "assets", "src", "tests", "playwright-report", "test-results"].includes(entry.name)) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(full, results);
    } else if (entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

const files = collectHtmlFiles(ROOT);
let failures = 0;

for (const file of files) {
  const rel = path.relative(ROOT, file);
  const html = fs.readFileSync(file, "utf8");
  const lower = html.toLowerCase();

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) {
    console.error(`[FAIL] ${rel}: expected exactly 1 <h1>, found ${h1Count}`);
    failures++;
  }

  if (!/<title>.+<\/title>/.test(html)) {
    console.error(`[FAIL] ${rel}: missing <title>`);
    failures++;
  }

  if (!/<meta\s+name="description"\s+content="[^"]+">/.test(html)) {
    console.error(`[FAIL] ${rel}: missing meta description`);
    failures++;
  }

  if (!/<link\s+rel="canonical"\s+href="https:\/\/[^"]+">/.test(html)) {
    console.error(`[FAIL] ${rel}: missing canonical URL`);
    failures++;
  }

  // Check duplicate IDs
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const seenIds = new Set();
  for (const id of ids) {
    if (seenIds.has(id)) {
      console.error(`[FAIL] ${rel}: duplicate id="${id}"`);
      failures++;
    }
    seenIds.add(id);
  }

  // Strip <script> and <pre><code> blocks before checking for literal Markdown backticks
  const visibleHtml = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<pre[\s\S]*?<\/pre>/gi, "");
  if (visibleHtml.includes("`")) {
    console.error(`[FAIL] ${rel}: literal backtick character found in visible HTML`);
    failures++;
  }

  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) {
      console.error(`[FAIL] ${rel}: banned or automated phrase "${phrase}"`);
      failures++;
    }
  }

  // Verify local asset/CSS/JS references resolve on disk
  const assetRefs = [...html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)].map((m) => m[1]);
  for (const ref of assetRefs) {
    const clean = ref.replace(/^\/+/, "");
    const direct = path.join(ROOT, clean);
    const dirIndex = path.join(ROOT, clean, "index.html");
    if (!fs.existsSync(direct) && !fs.existsSync(dirIndex)) {
      console.error(`[FAIL] ${rel}: unresolved local path "${ref}"`);
      failures++;
    }
  }
}

if (failures > 0) {
  process.exit(1);
}
console.log(`Static HTML validation passed across ${files.length} pages.`);
