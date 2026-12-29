import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const KANOON_IMG_DIR = "/home/rishichowdary/Documents/Kanoon Saathi/report_images";
const SCRATCH_DIR =
  "/home/rishichowdary/.gemini/antigravity/brain/80b3bd57-4cb8-417a-b642-95ee55a5f343/scratch";

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

async function emitResponsive(inputPath, outDir, baseName, widths, cropRatio16x10 = false) {
  ensureDir(outDir);
  const meta = await sharp(inputPath).metadata();
  const srcW = meta.width;
  const srcH = meta.height;

  for (const w of widths) {
    const targetW = Math.min(w, srcW);
    let pipeline = sharp(inputPath);
    if (cropRatio16x10) {
      const targetH = Math.round((targetW * 10) / 16);
      pipeline = pipeline.resize(targetW, targetH, {
        fit: "cover",
        position: "top",
      });
    } else {
      pipeline = pipeline.resize(targetW);
    }
    await pipeline
      .clone()
      .webp({ quality: 84, effort: 5 })
      .toFile(path.join(outDir, `${baseName}-${w}.webp`));
    await pipeline
      .clone()
      .avif({ quality: 68, effort: 5 })
      .toFile(path.join(outDir, `${baseName}-${w}.avif`));
  }

  const finalW = Math.min(widths[widths.length - 1], srcW);
  const finalH = cropRatio16x10
    ? Math.round((finalW * 10) / 16)
    : Math.round((srcH * finalW) / srcW);
  return { width: finalW, height: finalH };
}

async function buildPortrait() {
  const outDir = path.join(ROOT, "assets/profile");
  ensureDir(outDir);
  const src = path.join(ROOT, "Rishi.png");
  const meta = await sharp(src).metadata();
  // Preserve 100% of head, hair, face, and jacket shoulders in 4:5 editorial crop from top
  const cropW = meta.width; // 1023
  const cropH = Math.round((cropW * 5) / 4); // 1279
  const croppedBuffer = await sharp(src)
    .extract({ left: 0, top: 0, width: cropW, height: cropH })
    .toBuffer();

  for (const w of [410, 820]) {
    const h = Math.round((w * 5) / 4);
    const resized = sharp(croppedBuffer).resize(w, h);
    await resized.clone().webp({ quality: 88, effort: 5 }).toFile(path.join(outDir, `rishi-portrait-${w}.webp`));
    await resized.clone().avif({ quality: 72, effort: 5 }).toFile(path.join(outDir, `rishi-portrait-${w}.avif`));
  }
  console.log("Portrait assets generated (410x513, 820x1025)");
}

async function buildOgImage() {
  const src = path.join(ROOT, "Rishi.png");
  const portraitCard = await sharp(src)
    .extract({ left: 0, top: 0, width: 1023, height: 1279 })
    .resize(360, 450)
    .composite([
      {
        input: Buffer.from(
          `<svg width="360" height="450"><rect x="0" y="0" width="360" height="450" rx="18" ry="18" fill="none" stroke="#E3E3DE" stroke-width="2"/></svg>`
        ),
        blend: "over",
      },
    ])
    .png()
    .toBuffer();

  // Round corners mask for portrait
  const mask = Buffer.from(
    `<svg width="360" height="450"><rect x="0" y="0" width="360" height="450" rx="18" ry="18" fill="#fff"/></svg>`
  );
  const roundedPortrait = await sharp(portraitCard)
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();

  const svgOverlay = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#FAFAF8"/>
      <rect x="36" y="36" width="1128" height="558" rx="16" fill="none" stroke="#E3E3DE" stroke-width="1.5"/>
      <text x="84" y="128" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="#181818" letter-spacing="-1.5">RC<tspan fill="#C2410C">.</tspan></text>
      <text x="84" y="218" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600" fill="#C2410C" letter-spacing="0.5">Full-Stack Software Engineer</text>
      <text x="84" y="294" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="700" fill="#181818" letter-spacing="-2.5">Rishi Chowdary<tspan fill="#C2410C">.</tspan></text>
      <text x="84" y="360" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="400" fill="#525250">Web applications, backend systems, local AI tools</text>
      <text x="84" y="398" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="400" fill="#525250">and commercial software built in Noida, India.</text>
      <line x1="84" y1="476" x2="700" y2="476" stroke="#E3E3DE" stroke-width="1.5"/>
      <text x="84" y="526" font-family="monospace" font-size="20" fill="#686865">Java · Python · TypeScript · Next.js · PostgreSQL</text>
    </svg>
  `);

  await sharp(svgOverlay)
    .composite([{ input: roundedPortrait, left: 760, top: 90 }])
    .png({ quality: 92, compressionLevel: 9 })
    .toFile(path.join(ROOT, "og-image.png"));

  console.log("OG image generated (1200x630)");
}

async function main() {
  await buildPortrait();
  await buildOgImage();

  const projectDir = path.join(ROOT, "assets/projects");
  const clientDir = path.join(ROOT, "assets/clients");

  // Engineering screenshots (16:10 clean desktop ratios)
  await emitResponsive(path.join(ROOT, "preview-legal.webp"), projectDir, "kanoonsaathi-clauses", [720, 1280], true);
  await emitResponsive(path.join(KANOON_IMG_DIR, "fig_7_2_studio.png"), projectDir, "kanoonsaathi-studio", [720, 1280], true);
  await emitResponsive(path.join(KANOON_IMG_DIR, "fig_7_5_doc_detail.png"), projectDir, "kanoonsaathi-summary", [720, 1280], true);
  await emitResponsive(path.join(ROOT, "preview-ghost.webp"), projectDir, "ghost-shield", [720, 1280], true);
  await emitResponsive(path.join(SCRATCH_DIR, "lostlink-postlost-clean.png"), projectDir, "lostlink-report", [720, 1280], true);
  await emitResponsive(path.join(ROOT, "preview-lost.webp"), projectDir, "lostlink-home", [720, 1280], true);
  await emitResponsive(path.join(ROOT, "preview-lost-m.webp"), projectDir, "lostlink-mobile", [420], false);
  await emitResponsive(path.join(ROOT, "preview-lead.webp"), projectDir, "leaddesk-desktop", [720, 1280], true);
  await emitResponsive(path.join(ROOT, "preview-lead-m.webp"), projectDir, "leaddesk-mobile", [420], false);

  // Client screenshots (16:10 desktop + crisp mobile previews)
  const clients = [
    ["sonu", true],
    ["krisha", true],
    ["bouquet", true],
    ["drip", false],
    ["bina", false],
    ["sai", false],
  ];

  for (const [slug, hasMobile] of clients) {
    await emitResponsive(path.join(ROOT, `preview-${slug}.webp`), clientDir, `${slug}-desktop`, [640, 1280], true);
    if (hasMobile) {
      await emitResponsive(path.join(ROOT, `preview-${slug}-m.webp`), clientDir, `${slug}-mobile`, [420], false);
    }
  }

  console.log("All responsive WebP & AVIF assets generated.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

