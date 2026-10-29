import fs from "node:fs/promises";
import path from "node:path";

import { fileURLToPath } from "node:url";

const ORIGIN = "https://www.meraai.cn";
const OUT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const queue = [];
const seen = new Set();
const failures = [];

function enqueue(webPath, source) {
  const clean = webPath.split("?")[0].split("#")[0];
  if (!clean || seen.has(clean)) return;
  seen.add(clean);
  queue.push({ webPath: clean === "/" ? "index.html" : clean, source });
}

function resolveRef(ref, fromWebPath) {
  if (/^(data:|https?:|#)/i.test(ref)) return null;
  if (ref.startsWith("/")) return ref.slice(1);
  if (ref.startsWith("static/")) return ref;
  const baseDir = path.posix.dirname(fromWebPath);
  return path.posix.normalize(path.posix.join(baseDir, ref)).replaceAll("\\", "/");
}

const TEXT_EXT = new Set(["js", "css", "html", "svg", "json", "txt"]);
const ASSET_RE = /(?:\.\/|\/|(?<=["']))static\/[A-Za-z0-9_\-./]+\.(?:js|css|png|jpe?g|svg|webp|gif|ico|mp3|mp4|wav|woff2?|ttf|otf|eot)/g;
const CSS_URL_RE = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
const HTML_REF_RE = /(?:src|href)=["']([^"']+)["']/g;

function extractRefs(text, webPath) {
  const refs = new Set();
  if (webPath.endsWith(".css")) {
    for (const match of text.matchAll(CSS_URL_RE)) refs.add(match[2]);
  } else if (webPath.endsWith(".html")) {
    for (const match of text.matchAll(HTML_REF_RE)) {
      const ref = match[1];
      if (ref.startsWith("/static/") || ref.startsWith("static/")) refs.add(ref.replace(/^\//, ""));
    }
  } else {
    for (const match of text.matchAll(ASSET_RE)) refs.add(match[0].replace(/^\.?\//, ""));
  }
  return refs;
}

async function download(item) {
  const { webPath, source } = item;
  const url = `${ORIGIN}/${encodeURI(webPath)}`;
  let res;
  try {
    res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (prototype mirror)" } });
  } catch (error) {
    failures.push({ webPath, source, error: String(error) });
    return;
  }
  if (!res.ok) {
    failures.push({ webPath, source, status: res.status });
    return;
  }
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.includes("text/html") && !webPath.endsWith(".html")) {
    failures.push({ webPath, source, status: res.status, note: "spa-fallback-html" });
    return;
  }
  const rawExt = path.extname(webPath).slice(1).toLowerCase();
  const ext = rawExt === "" ? "html" : rawExt;
  if (!webPath.startsWith("static/") && webPath !== "index.html") return;
  const target = path.join(OUT_DIR, webPath);
  await fs.mkdir(path.dirname(target), { recursive: true });
  if (TEXT_EXT.has(ext)) {
    const text = await res.text();
    await fs.writeFile(target, text, "utf8");
    for (const ref of extractRefs(text, webPath)) {
      const resolved = resolveRef(ref, webPath);
      if (resolved) enqueue(resolved, webPath);
    }
  } else {
    const buffer = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(target, buffer);
  }
}

enqueue("/", "seed");

const concurrency = 12;
let active = 0;
await new Promise((resolve) => {
  function next() {
    if (queue.length === 0 && active === 0) return resolve();
    while (active < concurrency && queue.length > 0) {
      const item = queue.shift();
      active += 1;
      download(item)
        .catch((error) => failures.push({ webPath: item.webPath, source: item.source, error: String(error) }))
        .finally(() => {
          active -= 1;
          process.nextTick(next);
        });
    }
  }
  next();
});

console.log(`downloaded/seen: ${seen.size}, failures: ${failures.length}`);
for (const failure of failures) console.log(`FAIL ${failure.status ?? ""} ${failure.webPath} (from ${failure.source})`);
