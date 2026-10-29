import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TEXT_EXT = new Set(["js", "css", "html", "svg", "json", "txt"]);

const ASSET_RE = /(?:\.\/|\/|(?<=["']))static\/[A-Za-z0-9_\-./]+\.(?:js|css|png|jpe?g|svg|webp|gif|ico|mp3|mp4|wav|woff2?|ttf|otf|eot)/g;
const CSS_URL_RE = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
const HTML_REF_RE = /(?:src|href)=["']([^"']+)["']/g;

function resolveRef(ref, fromWebPath) {
  if (/^(data:|https?:|#)/i.test(ref)) return null;
  if (ref.startsWith("/")) return ref.slice(1);
  if (ref.startsWith("static/")) return ref;
  return path.posix.normalize(path.posix.join(path.posix.dirname(fromWebPath), ref)).replaceAll("\\", "/");
}

async function collectFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await collectFiles(full)));
    else files.push(full);
  }
  return files;
}

const files = await collectFiles(ROOT);
const webPaths = new Set(files.map((file) => path.relative(ROOT, file).replaceAll("\\", "/")));
const missing = new Map();

for (const file of files) {
  const webPath = path.relative(ROOT, file).replaceAll("\\", "/");
  const ext = path.extname(webPath).slice(1).toLowerCase();
  if (!TEXT_EXT.has(ext)) continue;
  const text = await fs.readFile(file, "utf8");
  const refs = new Set();
  if (ext === "css") {
    for (const match of text.matchAll(CSS_URL_RE)) refs.add(match[2]);
  } else if (ext === "html") {
    for (const match of text.matchAll(HTML_REF_RE)) {
      if (match[1].startsWith("/") || match[1].startsWith("static/")) refs.add(match[1]);
    }
  } else {
    for (const match of text.matchAll(ASSET_RE)) refs.add(match[0].replace(/^\.?\//, ""));
  }
  for (const ref of refs) {
    const resolved = resolveRef(ref.split("?")[0].split("#")[0], webPath);
    if (resolved && !webPaths.has(resolved)) missing.set(resolved, webPath);
  }
}

console.log(`local files: ${files.length}`);
if (missing.size === 0) {
  console.log("all local references resolve inside the mirror");
} else {
  console.log(`missing ${missing.size}:`);
  for (const [target, from] of missing) console.log(`  ${target} (from ${from})`);
}
