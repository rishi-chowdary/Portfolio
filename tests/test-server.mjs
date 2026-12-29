import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PORT = Number(process.env.PORT || 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const safeRel = path.normalize(clean).replace(/^(\.\.[/\\])+/, "").replace(/^\/+/, "");
  const candidates = [
    path.join(ROOT, safeRel),
    path.join(ROOT, `${safeRel}.html`),
    path.join(ROOT, safeRel, "index.html"),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return { filePath: candidate, status: 200 };
    }
  }
  return { filePath: path.join(ROOT, "404.html"), status: 404 };
}

const server = http.createServer((req, res) => {
  const { filePath, status } = resolveFile(req.url || "/");
  const ext = path.extname(filePath);
  res.writeHead(status, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Static preview server running at http://127.0.0.1:${PORT}`);
});

