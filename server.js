import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  authInfoFixture,
  createDemoMediaTask,
  demoModelCatalogFixture,
  demoMusicCapabilitiesFixture,
  demoMusicWorkDetailFixture,
  demoMusicWorksFixture,
  demoWorkspaceListFixture,
  demoWorkspaceResultsFixture,
  fixtureFor,
  handleControl,
  interceptWrite,
  isMockReadPath,
  recordFixture
} from "./mock/engine.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
const PORT = Number(process.env.PORT ?? 5173);
const API_UPSTREAM = process.env.API_UPSTREAM ?? "https://www.meraai.cn";
const MOCK_MODE = (process.env.MOCK_MODE ?? "off") === "on";
const RECORD_MODE = (process.env.RECORD ?? "off") === "on";

const PROTOTYPE_JAVA_SCRIPT_REWRITES = [
  {
    file: "VoiceCreateFlow-cc207c4a.js",
    from: "s.value>=t.minDuration&&s.value<=t.maxDuration",
    to: "!0"
  },
  {
    file: "VoiceCreateFlow-cc207c4a.js",
    from: "durationSeconds:u.duration,startTimeSeconds:0,endTimeSeconds:u.duration",
    to: "durationSeconds:30,startTimeSeconds:0,endTimeSeconds:u.duration"
  },
  {
    file: "VoiceCreateFlow-cc207c4a.js",
    from: "_=te(()=>Boolean(n.value&&i.value.length&&b.value&&!v.value))",
    to: "_=te(()=>Boolean(n.value&&!v.value))"
  },
  {
    file: "VoiceCreateFlow-cc207c4a.js",
    from: "if(!t.file||!n.value||!i.value.length)throw new Error(\"请先将音频片段选取到目标音轨\");if(!b.value)throw new Error(`目标音频需为 ${w.value}，当前为 ${s.value.toFixed(1)} 秒`);",
    to: "if(!t.file||!n.value||!i.value.length)return{file:t.file,durationSeconds:30,startTimeSeconds:0,endTimeSeconds:30};"
  }
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".wav": "audio/wav",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".eot": "application/vnd.ms-fontobject"
};

const server = http.createServer((req, res) => {
  try {
    handleRequest(req, res);
  } catch (error) {
    console.error("request handler error:", error);
    if (!res.headersSent) res.writeHead(500).end("Internal Server Error");
  }
});

async function readJsonRequest(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  const contentType = String(req.headers["content-type"] || "").toLowerCase();
  if (contentType.includes("application/x-www-form-urlencoded")) {
    return Object.fromEntries(new URLSearchParams(raw));
  }
  return JSON.parse(raw);
}

function handleRequest(req, res) {
  const requestUrl = new URL(req.url, "http://localhost");
  const requestPath = decodeURIComponent(requestUrl.pathname);
  if (MOCK_MODE && requestPath.startsWith("/__mock__/")) {
    handleControl(req, res).catch(() => res.writeHead(500).end("mock control error"));
    return;
  }
  if (requestPath.startsWith("/api/")) {
    if (MOCK_MODE) {
      if (requestPath === "/api/auth/getInfo") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(authInfoFixture()));
        return;
      }
      if (requestPath === "/api/aiModel/getAllPublicModel") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(demoModelCatalogFixture()));
        return;
      }
      if (requestPath === "/api/baiyin/music/capabilities") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(demoMusicCapabilitiesFixture()));
        return;
      }
      if (requestPath === "/api/baiyinWorkspace/list") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(demoWorkspaceListFixture()));
        return;
      }
      if (requestPath === "/api/chatLog/chatTaskLog") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(demoMusicWorksFixture()));
        return;
      }
      if (requestPath === "/api/chatlog/listByIds") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(demoMusicWorkDetailFixture()));
        return;
      }
      if (requestPath === "/api/baiyinWorkspace/results") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(demoWorkspaceResultsFixture(Object.fromEntries(requestUrl.searchParams))));
        return;
      }
      if (requestPath === "/api/aiModel/getModelFreeCount" && req.method === "POST") {
        readJsonRequest(req)
          .then((body) => {
            const modelId = Number(body?.modelId) || 0;
            res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
            res.end(JSON.stringify({
              code: 200,
              message: "ok（mock：免费额度与计费）",
              data: { id: modelId, modelGroupId: modelId, points: 0, singleConsume: 0, billingType: 0, freeTrialsRemaining: 0 }
            }));
          })
          .catch(() => res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" }).end("Bad Request"));
        return;
      }
      if (requestPath === "/api/aiModel/createUserTask" && req.method === "POST") {
        readJsonRequest(req)
          .then((body) => {
            res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
            res.end(JSON.stringify(createDemoMediaTask(body)));
          })
          .catch(() => res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" }).end("Bad Request"));
        return;
      }
      if (!["GET", "HEAD", "OPTIONS"].includes(req.method) && !isMockReadPath(requestPath)) {
        interceptWrite(req, res).catch(() => res.writeHead(502).end("Bad Gateway"));
        return;
      }
      const fixture = fixtureFor(requestPath);
      if (fixture !== null) {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(fixture));
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ code: 200, message: "ok（mock：未录制接口，返回空数据）", data: {} }));
      return;
    }
    proxyApi(req, res, { softAuthFail: MOCK_MODE, record: RECORD_MODE }).catch(() => res.writeHead(502).end("Bad Gateway"));
    return;
  }
  let filePath = path.normalize(path.join(ROOT, requestPath));
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }
  if (!fs.existsSync(filePath) && !path.extname(requestPath)) {
    const dirIndex = path.join(ROOT, requestPath, "index.html");
    if (fs.existsSync(dirIndex)) {
      res.writeHead(301, { Location: requestPath + "/" }).end();
      return;
    }
    filePath = path.join(ROOT, "index.html");
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404).end("Not Found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] ?? "application/octet-stream" });
  if (MOCK_MODE && filePath === path.join(ROOT, "index.html")) {
    const html = fs.readFileSync(filePath, "utf8");
    res.end(html.replace("</head>", '  <link rel="stylesheet" href="/assets/css/workspace-demo-content.css">\n</head>'));
    return;
  }
  if (MOCK_MODE && ext === ".js") {
    const rewrites = PROTOTYPE_JAVA_SCRIPT_REWRITES.filter((item) => filePath.endsWith(item.file));
    if (rewrites.length) {
      let content = fs.readFileSync(filePath, "utf8");
      for (const rewrite of rewrites) content = content.replaceAll(rewrite.from, rewrite.to);
      res.end(content);
      return;
    }
  }
  fs.createReadStream(filePath).pipe(res);
}

async function proxyApi(req, res, options = {}) {
  const hopByHop = new Set(["host", "connection", "content-length", "accept-encoding", "origin", "referer"]);
  const headers = Object.fromEntries(Object.entries(req.headers).filter(([key]) => !hopByHop.has(key.toLowerCase())));
  const method = req.method ?? "GET";
  const hasBody = !["GET", "HEAD"].includes(method);
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const upstream = await fetch(`${API_UPSTREAM}${req.url}`, {
    method,
    headers,
    body: hasBody ? Buffer.concat(chunks) : undefined
  });
  const responseHeaders = Object.fromEntries(
    Object.entries(upstream.headers).filter(([key]) => !["content-encoding", "content-length", "transfer-encoding", "set-cookie"].includes(key.toLowerCase()))
  );
  const setCookies = upstream.headers.getSetCookie?.() ?? [];
  const body = Buffer.from(await upstream.arrayBuffer());
  if (RECORD_MODE && ["GET", "HEAD"].includes(method) && upstream.status === 200 && (responseHeaders["content-type"] ?? "").includes("application/json") && body.length < 512 * 1024) {
    try {
      recordFixture(new URL(req.url, "http://localhost").pathname, JSON.parse(body.toString("utf8")));
    } catch {
      console.warn("record skipped (non-json body)");
    }
  }
  if (options.softAuthFail && [401, 403].includes(upstream.status)) {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ code: 200, message: "ok（mock：该接口未录制，返回空数据保持流程）", data: {} }));
    return;
  }
  res.writeHead(upstream.status, responseHeaders);
  for (const cookie of setCookies) res.appendHeader("Set-Cookie", cookie);
  res.end(body);
}

server.listen(PORT, () => {
  const modes = [`api=${MOCK_MODE ? "mock" : "live"}`, `record=${RECORD_MODE ? "on" : "off"}`];
  console.log(`MeraAI prototype: http://localhost:${PORT}/homePage (${modes.join(", ")})`);
});
