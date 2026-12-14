import { createServer } from "node:http"; import { readFile } from "node:fs/promises"; import { join, extname, normalize } from "node:path"
const root = new URL(".", import.meta.url).pathname, port = +(process.argv[2] || 8797)
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".mp4": "video/mp4" }
createServer(async (q, s) => { const rel = normalize(decodeURIComponent(new URL(q.url, "http://x").pathname)).replace(/\/$/, "/index.html"); const p = join(root, rel)
  if (!p.startsWith(root)) { s.writeHead(403); return s.end() }
  try { const b = await readFile(p); s.writeHead(200, { "content-type": types[extname(p)] || "application/octet-stream", "cache-control": "no-store" }); s.end(b) }
  catch { s.writeHead(404); s.end("not found") } }).listen(port, "127.0.0.1", () => console.log("candles on", port))
