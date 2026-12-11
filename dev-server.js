// Local preview: serves public/ and runs api/enquiry.js on http://localhost:3000.
// Without SMTP settings, start it with MAIL_TRANSPORT=mock to write enquiries to .mail-outbox/ instead of sending.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const handler = require("./api/enquiry.js");

const ROOT = path.join(__dirname, "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
const REDIRECTS = { "/warning": "/qualified-valuer/", "/testimonial": "/testimonials/" };
const PORT = Number(process.env.PORT || 3000);

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    let p = decodeURIComponent(url.pathname);
    const bare = p.replace(/\/$/, "");
    if (REDIRECTS[bare]) return res.writeHead(301, { Location: REDIRECTS[bare] }).end();
    if (bare === "/api/enquiry") return handler(req, res);
    let file = path.join(ROOT, p);
    if (!file.startsWith(ROOT)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!p.endsWith("/")) return res.writeHead(308, { Location: p + "/" + url.search }).end();
      file = path.join(file, "index.html");
    }
    if (!fs.existsSync(file)) {
      res.writeHead(404, { "Content-Type": TYPES[".html"] });
      return fs.createReadStream(path.join(ROOT, "404.html")).pipe(res);
    }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  })
  .listen(PORT, () => console.log(`http://localhost:${PORT}`));
