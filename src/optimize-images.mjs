import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = process.cwd();

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function gitAssetBuffer(filePath) {
  return execFileSync("git", ["show", `5628a1d:${filePath}`], { maxBuffer: 20 * 1024 * 1024 });
}

async function emitResponsive(input, outDir, baseName, widths, cropRatio16x10 = false) {
  ensureDir(outDir);
  const meta = await sharp(input).metadata();
  const srcW = meta.width;

  for (const w of widths) {
    const targetW = Math.min(w, srcW);
    let pipeline = sharp(input);
    if (cropRatio16x10) {
      const targetH = Math.round((targetW * 10) / 16);
      pipeline = pipeline.resize(targetW, targetH, {
        fit: "cover",
        position: "top",
      });
    } else {
      pipeline = pipeline.resize(targetW);
    }
    await pipeline.clone().webp({ quality: 86, effort: 5 }).toFile(path.join(outDir, `${baseName}-${w}.webp`));
    await pipeline.clone().avif({ quality: 70, effort: 5 }).toFile(path.join(outDir, `${baseName}-${w}.avif`));
  }
}

async function buildPortrait() {
  const outDir = path.join(ROOT, "assets/profile");
  ensureDir(outDir);
  const origBuf = gitAssetBuffer("Rishi.png");
  const meta = await sharp(origBuf).metadata();
  // Hair top sits at y=325 in 1023x1537. Starting 4:5 crop at y=195 leaves ~10.2% headroom
  // while keeping full hair, facial proportions, shirt collar, and blazer shoulders intact.
  const cropW = meta.width; // 1023
  const cropH = Math.round((cropW * 5) / 4); // 1279
  const topY = Math.min(195, meta.height - cropH);

  const croppedBuffer = await sharp(origBuf)
    .extract({ left: 0, top: topY, width: cropW, height: cropH })
    .toBuffer();

  for (const w of [370, 560, 740]) {
    const h = Math.round((w * 5) / 4);
    const resized = sharp(croppedBuffer).resize(w, h);
    await resized.clone().webp({ quality: 88, effort: 5 }).toFile(path.join(outDir, `rishi-portrait-${w}.webp`));
    await resized.clone().avif({ quality: 74, effort: 5 }).toFile(path.join(outDir, `rishi-portrait-${w}.avif`));
  }

  // Update OG image (1200x630) with the improved headroom portrait as well
  const portraitCard = await sharp(croppedBuffer).resize(360, 450).png().toBuffer();
  const mask = Buffer.from(
    `<svg width="360" height="450"><rect x="0" y="0" width="360" height="450" rx="18" ry="18" fill="#fff"/></svg>`
  );
  const border = Buffer.from(
    `<svg width="360" height="450"><rect x="1" y="1" width="358" height="448" rx="17" ry="17" fill="none" stroke="#E3E3DE" stroke-width="2"/></svg>`
  );
  const roundedPortrait = await sharp(portraitCard)
    .composite([
      { input: mask, blend: "dest-in" },
      { input: border, blend: "over" },
    ])
    .png()
    .toBuffer();

  const svgOverlay = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#FAFAF8"/>
      <rect x="36" y="36" width="1128" height="558" rx="16" fill="none" stroke="#E3E3DE" stroke-width="1.5"/>
      <text x="84" y="128" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="#171717" letter-spacing="-1.5">RC<tspan fill="#C2410C">.</tspan></text>
      <text x="84" y="218" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600" fill="#C2410C" letter-spacing="0.3">Full-Stack Software Engineer</text>
      <text x="84" y="294" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="700" fill="#171717" letter-spacing="-2.5">Rishi Chowdary<tspan fill="#C2410C">.</tspan></text>
      <text x="84" y="360" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="400" fill="#50504D">Backend systems, web applications, local AI tools</text>
      <text x="84" y="398" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="400" fill="#50504D">and commercial websites built in Noida, India.</text>
      <line x1="84" y1="476" x2="700" y2="476" stroke="#E3E3DE" stroke-width="1.5"/>
      <text x="84" y="526" font-family="monospace" font-size="20" fill="#686864">Java · Python · TypeScript · Next.js · PostgreSQL</text>
    </svg>
  `);

  await sharp(svgOverlay)
    .composite([{ input: roundedPortrait, left: 760, top: 90 }])
    .png({ quality: 92, compressionLevel: 9 })
    .toFile(path.join(ROOT, "og-image.png"));

  console.log("Refined portrait (10.2% headroom) + OG image updated.");
}

async function buildKanoonFocusedCrop() {
  const outDir = path.join(ROOT, "assets/projects");
  const legalBuf = gitAssetBuffer("preview-legal.webp");
  // Focused 16:10 crop framing one_sided_agreement.pdf header, tabs,
  // Section 3 Uncapped Indemnification (High risk) and Simple English rewrite cleanly.
  const focused = await sharp(legalBuf)
    .extract({ left: 150, top: 122, width: 1120, height: 700 })
    .toBuffer();

  await emitResponsive(focused, outDir, "kanoonsaathi-focus", [480, 720, 1120], false);
  await emitResponsive(legalBuf, outDir, "kanoonsaathi-clauses", [480, 720, 1280], true);
  console.log("Refined KanoonSaathi focus crop + full screenshot widths.");
}

async function main() {
  await buildPortrait();
  await buildKanoonFocusedCrop();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
