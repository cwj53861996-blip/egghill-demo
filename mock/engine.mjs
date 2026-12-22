import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MOCK_DIR = path.dirname(fileURLToPath(import.meta.url));
const STATE_FILE = path.join(MOCK_DIR, "state.json");
const SCENARIOS_FILE = path.join(MOCK_DIR, "scenarios.json");
const RECORDINGS_DIR = path.join(MOCK_DIR, "recordings");

const DEFAULT_STATE = {
  loggedIn: false,
  points: 22275,
  auth: "未认证",
  nickname: "程文军",
  voices: [],
  orders: []
};


function demoWorkspaceModel(id, modelType, modelCode, label, desc) {
  return {
    id,
    modelId: id,
    modelCode,
    model: modelCode,
    modelName: label,
    name: label,
    label,
    modelType,
    desc,
    description: desc,
    items: {}
  };
}

const DEMO_IMAGE_MODELS = [
  demoWorkspaceModel(9101, "image", "demo_gt_image_flare", "GT Image 2.6 flare", "创意表现力强，适合高质量视觉图。"),
  demoWorkspaceModel(9102, "image", "demo_gt_image_sunburst", "GT Image 2.6 sunburst", "光影氛围突出，适合海报和场景图。"),
  demoWorkspaceModel(9103, "image", "demo_nano_banana_2", "纳米蕉 2", "生成速度快，适合快速试稿和批量出图。"),
  demoWorkspaceModel(9104, "image", "demo_kling_o3_image", "Kling O3 Image", "细节修改和风格控制能力强。")
];

const DEMO_VIDEO_MODELS = [
  demoWorkspaceModel(9201, "video", "demo_happywan", "HappyWan", "支持 45 秒直出与全模态参考（图/视频/音频）"),
  demoWorkspaceModel(9202, "video", "demo_happywan_prime", "HappyWan-Prime", "HappyWan 高速版，支持 45 秒直出与全模态参考"),
  demoWorkspaceModel(9203, "video", "demo_seedance_2_5", "Seedance 2.5", "综合表现最强，支持长叙事、精准参考和原生音视频"),
  demoWorkspaceModel(9204, "video", "demo_pixverse_v7", "PixVerse V7", "支持文生视频、图生视频与参考生视频"),
  demoWorkspaceModel(9205, "video", "demo_magi_2", "Magi-2", "1080P 视频生成，支持文生、首尾帧与多模态参考"),
  demoWorkspaceModel(9206, "video", "demo_minimax_h3", "MiniMax H3", "支持文本、图片、视频和音频输入"),
  demoWorkspaceModel(9207, "video", "demo_wan_3", "Wan 3.0", "参考素材和视频编辑能力较强，适合 MV、产品周边和场景创作"),
  demoWorkspaceModel(9208, "video", "demo_kling_4", "Kling 4.0", "可灵 4.0 原生多模态：音画同出、智能分镜、主体参考"),
  demoWorkspaceModel(9209, "video", "demo_seedance_2", "Seedance 2.0", "运镜、动作和多模态理解能力突出，适合剧情和高动态视频。"),
  demoWorkspaceModel(9210, "video", "demo_seedance_2_fast", "Seedance 2.0 Fast", "快速生成视频，适合高效创作与批量试稿。")
];

function readJSON(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJSON(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

export function getState() {
  return { ...DEFAULT_STATE, ...readJSON(STATE_FILE, {}) };
}

function saveState(state) {
  writeJSON(STATE_FILE, state);
}

export function resetState() {
  writeJSON(STATE_FILE, DEFAULT_STATE);
  return getState();
}

export function getScenarios() {
  return readJSON(SCENARIOS_FILE, { active: { global: "normal" }, definitions: {} });
}

export function setScenario(flow, scenario) {
  const config = getScenarios();
  config.active[flow] = scenario;
  writeJSON(SCENARIOS_FILE, config);
  return getScenarios();
}

export function detectFlow(urlPath) {
  const p = urlPath.toLowerCase();
  if (/(captcha|sendPhoneCode|sendBindPhoneCode|sendCode)/.test(p)) return "generic";
  if (/(login|logout|sso|token|register)/.test(p)) return "login";
  if (/(pay|recharge|wallet|point|member|vip|price|trade)/.test(p)) return "pay";
  if (/(certif|company|enterprise|realname)/.test(p)) return "auth";
  if (/voice/.test(p)) return "voice";
  if (/auth/.test(p)) return "auth";
  return "generic";
}

const MOCK_READ_PATTERNS = [
  "/voiceLibrary/square", "/voiceLibrary/personal", "/voiceLibrary/official", "/voiceLibrary/groups", "/voiceLibrary/detail",
  "/music/config/list", "/config/", "/menu/list", "/recommendSquare/", "/baiyinWorkspace/list",
  "/user/im/getUserImSign", "/auth/getInfo", "/baiyinLyricsMetatag"
];

export function isMockReadPath(urlPath) {
  return MOCK_READ_PATTERNS.some((pattern) => urlPath.includes(pattern));
}

function scenarioFor(flow) {
  const { active, definitions } = getScenarios();
  const name = active[flow] ?? active.global ?? "normal";
  const def = definitions[name];
  if (!def || name === "normal") return null;
  if (def.appliesTo && !def.appliesTo.includes(flow) && !def.appliesTo.includes("*")) return null;
  return def;
}

function respondJSON(res, payload) {
  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function interceptWrite(req, res) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const flow = detectFlow(req.url);
  const failure = scenarioFor(flow);
  await sleep(250);
  if (failure) {
    respondJSON(res, failure.response);
    return;
  }
  const state = getState();
  const p = req.url.toLowerCase();
  if (p.includes("/auth/captcha")) {
    respondJSON(res, {
      code: 200,
      message: "ok",
      data: {
        code: `mock-captcha-${Date.now()}`,
        svgCode: '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="32"><text x="12" y="22" font-size="18" fill="#666">MOCK</text></svg>'
      }
    });
    return;
  }
  if (flow === "login") {
    state.loggedIn = true;
    saveState(state);
    respondJSON(res, {
      code: 200,
      message: "登录成功",
      data: { token: `mock-token-${Date.now()}`, userId: "mock-user-001", nickname: state.nickname, points: state.points }
    });
    return;
  }
  if (flow === "voice" && (p.includes("create") || p.includes("source-audio"))) {
    if (state.points < 300) {
      respondJSON(res, { code: 400, message: "积分不足，请充值", data: null });
      return;
    }
    state.points -= 300;
    const voice = { id: `mock-voice-${Date.now()}`, name: `演示音色 ${state.voices.length + 1}`, createdAt: new Date().toISOString() };
    state.voices.unshift(voice);
    saveState(state);
    respondJSON(res, { code: 200, message: "创建成功", data: { voiceId: voice.id, points: state.points } });
    return;
  }
  if (flow === "pay") {
    state.points += 5000;
    state.orders.unshift({ id: `mock-order-${Date.now()}`, title: "演示套餐", createdAt: new Date().toISOString() });
    saveState(state);
    respondJSON(res, { code: 200, message: "支付成功（模拟，未产生真实扣费）", data: { points: state.points } });
    return;
  }
  if (flow === "auth") {
    state.auth = "审核中";
    saveState(state);
    respondJSON(res, { code: 200, message: "提交成功，等待审核", data: { status: "审核中" } });
    return;
  }
  respondJSON(res, { code: 200, message: "操作成功（mock，未提交线上）", data: {} });
}

export async function handleControl(req, res) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}") : {};
  if (req.url === "/__mock__/state") {
    respondJSON(res, { state: getState(), scenarios: getScenarios() });
    return;
  }
  if (req.url === "/__mock__/scenario" && body.flow) {
    const scenarios = setScenario(body.flow, body.scenario ?? "normal");
    respondJSON(res, { code: 200, message: "场景已切换", scenarios });
    return;
  }
  if (req.url === "/__mock__/reset") {
    respondJSON(res, { code: 200, message: "演示数据已重置", state: resetState() });
    return;
  }
  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ code: 404, message: "unknown mock endpoint" }));
}

export function fixtureFor(urlPath) {
  const key = urlPath.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 90);
  const file = path.join(RECORDINGS_DIR, `${key}.json`);
  const record = readJSON(file, null);
  return record ? record.body : null;
}


export function demoModelCatalogFixture() {
  return {
    code: 200,
    message: "ok",
    data: [...DEMO_IMAGE_MODELS, ...DEMO_VIDEO_MODELS].map((model) => ({ ...model, items: { ...model.items } }))
  };
}

export function demoMusicCapabilitiesFixture() {
  return {
    code: 200,
    message: "ok",
    data: {
      defaultModelVersionCode: "chirp-hawk",
      modelVersions: [
        {
          createPrice: 0,
          modelCode: "music_model_suno",
          modelName: "Suno",
          modelVersionCode: "chirp-hawk",
          modelVersionName: "Suno V6",
          modelVersionDescription: "演示音乐模型",
          providerCode: "suno",
          providerModelCode: "chirp-hawk",
          supportsFixedVoice: false,
          supportsCover: true,
          supportsReferenceAudio: true,
          voiceModes: ["custom"]
        },
        {
          createPrice: 0,
          modelCode: "music_model_mureka",
          modelName: "Mureka",
          modelVersionCode: "mureka-v9.5",
          modelVersionName: "Mureka V9.5",
          modelVersionDescription: "演示音乐模型",
          providerCode: "mureka",
          providerModelCode: "mureka-v9.5",
          supportsFixedVoice: true,
          supportsCover: false,
          supportsReferenceAudio: true,
          voiceModes: ["custom"]
        }
      ],
      fixedVoices: []
    }
  };
}


const DEMO_WORKSPACE_ID = 1;
const DEMO_MUSIC_PREVIEW_URL = "/assets/demo/music/demo-preview.wav";

const DEMO_MUSIC_WORKS = [
  {
    id: 9701,
    workspaceId: DEMO_WORKSPACE_ID,
    providerCode: "suno",
    modelCode: "music_model_suno",
    modelVersionCode: "chirp-hawk",
    status: 2,
    title: "晚风说晚安",
    prompt: "海边的晚风轻轻吹过，温柔女声唱一首写给夏夜的抒情流行歌",
    tags: "流行 抒情 治愈",
    createdAt: "2026-12-22 09:42:18",
    isFavorite: 1,
    isAgreed: 1,
    isCollect: 1,
    isPublished: true,
    children: [
      {
        id: "demo-track-9701",
        title: "晚风说晚安",
        audioUrl: DEMO_MUSIC_PREVIEW_URL,
        coverUrl: "/assets/demo/music/cover-evening.svg",
        durationSeconds: 180,
        durationText: "03:00",
        lyric: "晚风把云吹成信，月光落在海岸线。"
      }
    ]
  },
  {
    id: 9702,
    workspaceId: DEMO_WORKSPACE_ID,
    providerCode: "suno",
    modelCode: "music_model_suno",
    modelVersionCode: "chirp-hawk",
    status: 2,
    title: "星河入梦",
    prompt: "安静梦幻的氛围音乐，像在星河下慢慢入睡",
    tags: "氛围 治愈 梦境",
    createdAt: "2026-12-22 09:18:06",
    isFavorite: 0,
    isAgreed: 0,
    isCollect: 0,
    children: [
      {
        id: "demo-track-9702",
        title: "星河入梦",
        audioUrl: DEMO_MUSIC_PREVIEW_URL,
        coverUrl: "/assets/demo/music/cover-starry.svg",
        durationSeconds: 180,
        durationText: "03:00",
        lyric: "穿过安静的星群，去遇见发光的梦。"
      }
    ]
  },
  {
    id: 9703,
    workspaceId: DEMO_WORKSPACE_ID,
    providerCode: "suno",
    modelCode: "music_model_suno",
    modelVersionCode: "chirp-hawk",
    status: 2,
    title: "橘子汽水",
    prompt: "阳光、操场和冰镇汽水，轻快明亮的夏日流行歌",
    tags: "流行 轻快 夏日",
    createdAt: "2026-12-22 08:56:32",
    isFavorite: 1,
    isAgreed: 1,
    isCollect: 1,
    children: [
      {
        id: "demo-track-9703",
        title: "橘子汽水",
        audioUrl: DEMO_MUSIC_PREVIEW_URL,
        coverUrl: "/assets/demo/music/cover-soda.svg",
        durationSeconds: 180,
        durationText: "03:00",
        lyric: "气泡跳进阳光里，今天是橘色的晴天。"
      }
    ]
  },
  {
    id: 9704,
    workspaceId: DEMO_WORKSPACE_ID,
    providerCode: "mureka",
    modelCode: "music_model_mureka",
    modelVersionCode: "mureka-v9.5",
    status: 2,
    title: "霓虹街角",
    prompt: "赛博城市夜景，复古电子节奏和朦胧人声",
    tags: "电子 复古 城市",
    createdAt: "2026-12-22 08:31:47",
    isFavorite: 0,
    isAgreed: 0,
    isCollect: 0,
    children: [
      {
        id: "demo-track-9704",
        title: "霓虹街角",
        audioUrl: DEMO_MUSIC_PREVIEW_URL,
        coverUrl: "/assets/demo/music/cover-neon.svg",
        durationSeconds: 180,
        durationText: "03:00",
        lyric: "霓虹落在玻璃窗，城市还在轻轻哼唱。"
      }
    ]
  },
  {
    id: 9705,
    workspaceId: DEMO_WORKSPACE_ID,
    providerCode: "mureka",
    modelCode: "music_model_mureka",
    modelVersionCode: "mureka-v9.5",
    status: 2,
    title: "云端漫步",
    prompt: "轻盈透明的梦幻电子纯音乐，适合放空和发呆",
    tags: "梦幻 纯音乐 电子",
    createdAt: "2026-12-22 08:12:03",
    isFavorite: 0,
    isAgreed: 0,
    isCollect: 0,
    children: [
      {
        id: "demo-track-9705",
        title: "云端漫步",
        audioUrl: DEMO_MUSIC_PREVIEW_URL,
        coverUrl: "/assets/demo/music/cover-cloud.svg",
        durationSeconds: 180,
        durationText: "03:00",
        lyric: "纯音乐"
      }
    ]
  },
  {
    id: 9706,
    workspaceId: DEMO_WORKSPACE_ID,
    providerCode: "mureka",
    modelCode: "music_model_mureka",
    modelVersionCode: "mureka-v9.5",
    status: 2,
    title: "雨后书店",
    prompt: "雨后的小巷和旧书店，温暖木吉他的叙事民谣",
    tags: "民谣 叙事 温暖",
    createdAt: "2026-12-22 07:48:25",
    isFavorite: 1,
    isAgreed: 1,
    isCollect: 1,
    children: [
      {
        id: "demo-track-9706",
        title: "雨后书店",
        audioUrl: DEMO_MUSIC_PREVIEW_URL,
        coverUrl: "/assets/demo/music/cover-bookshop.svg",
        durationSeconds: 180,
        durationText: "03:00",
        lyric: "雨停以后翻开旧书，故事从扉页慢慢醒来。"
      }
    ]
  }
];

export function demoWorkspaceListFixture() {
  return {
    code: 200,
    message: "ok",
    data: [
      {
        id: String(DEMO_WORKSPACE_ID),
        numericId: DEMO_WORKSPACE_ID,
        name: "默认工作台",
        description: "进入工作台后，可进行图片、视频、音乐等 AI 创作。",
        avatarText: "默",
        isDefault: true
      }
    ]
  };
}

export function demoMusicWorksFixture() {
  const records = DEMO_MUSIC_WORKS.map((work) => ({ ...work, children: work.children.map((child) => ({ ...child })) }));
  return {
    code: 200,
    message: "ok",
    data: { records, total: records.length, count: records.length, page: 1 }
  };
}

export function demoMusicWorkDetailFixture() {
  return demoMusicWorksFixture();
}


const DEMO_MEDIA_ASSETS = {
  image: [
    "/assets/demo/generated/image-mountain.jpg",
    "/assets/demo/generated/image-desert.jpg",
    "/assets/demo/generated/image-cat.jpg",
    "/assets/demo/generated/image-forest.jpg"
  ],
  video: [
    { url: "/assets/demo/generated/video-flower.mp4", poster: "/assets/demo/generated/image-forest.jpg" },
    { url: "/assets/demo/generated/video-friday.mp4", poster: "/assets/demo/generated/image-cat.jpg" }
  ]
};

const demoGeneratedMediaTasks = [];
const demoMediaCursor = { image: 0, video: 0 };
let demoMediaTaskId = 781001;

function demoMediaModel(modelId) {
  return [...DEMO_IMAGE_MODELS, ...DEMO_VIDEO_MODELS].find((model) => Number(model.id) === Number(modelId));
}

function demoMediaType(body, model) {
  if (model?.modelType === "video" || model?.modelType === "image") return model.modelType;
  const hint = String(body?.params?.workspaceResultType || body?.params?.type || body?.type || "").toLowerCase();
  if (hint.includes("video") || hint.includes("lip_sync")) return "video";
  return Number(body?.modelId) >= 9200 ? "video" : "image";
}

export function createDemoMediaTask(body = {}) {
  const model = demoMediaModel(body.modelId);
  const type = demoMediaType(body, model);
  const count = Math.max(1, Math.min(4, Number.parseInt(body.count, 10) || 1));
  const prompt = String(body.prompt || "").trim() || (type === "video" ? "一段电影感演示视频" : "一张电影感演示图片");
  const workspaceId = Number(body.workspaceId) || DEMO_WORKSPACE_ID;
  const incomingParams = body.params && typeof body.params === "object" && !Array.isArray(body.params) ? body.params : {};
  const modelName = model?.label || incomingParams.modelName || incomingParams.modelCode || (type === "video" ? "HappyWan" : "GT Image 2.6 flare");
  const ids = [];
  const assets = [];

  for (let index = 0; index < count; index += 1) {
    const id = demoMediaTaskId++;
    const asset = type === "video"
      ? DEMO_MEDIA_ASSETS.video[demoMediaCursor.video++ % DEMO_MEDIA_ASSETS.video.length]
      : DEMO_MEDIA_ASSETS.image[demoMediaCursor.image++ % DEMO_MEDIA_ASSETS.image.length];
    const resultUrl = type === "video" ? asset.url : asset;
    const posterUrl = type === "video" ? asset.poster : asset;
    const record = {
      id,
      taskId: id,
      sourceId: String(id),
      workspaceId,
      type,
      status: 2,
      prompt,
      resultUrl,
      coverUrl: posterUrl,
      thumbUrl: posterUrl,
      createdAt: new Date().toISOString(),
      isFavorite: false,
      params: {
        ...incomingParams,
        modelId: Number(body.modelId) || incomingParams.modelId,
        modelName,
        count: 1,
        aspect_ratio: incomingParams.aspect_ratio || incomingParams.ratio || (type === "video" ? "16:9" : "1:1")
      }
    };
    demoGeneratedMediaTasks.unshift(record);
    ids.push(id);
    assets.push(resultUrl);
  }

  return {
    code: 200,
    message: "ok（mock：演示任务已生成）",
    data: { id: ids[0], taskId: ids[0], ids, assets }
  };
}

export function demoWorkspaceResultsFixture(params = {}) {
  const requestedTypes = String(params.types || params.type || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const workspaceId = Number(params.workspaceId) || 0;
  const page = Math.max(1, Number.parseInt(params.page, 10) || 1);
  const pageSize = Math.max(1, Math.min(50, Number.parseInt(params.pageSize, 10) || 10));
  const filtered = demoGeneratedMediaTasks.filter((record) => {
    const matchesWorkspace = !workspaceId || Number(record.workspaceId) === workspaceId;
    const matchesType = !requestedTypes.length || requestedTypes.includes(record.type);
    return matchesWorkspace && matchesType;
  });
  const start = (page - 1) * pageSize;
  const rows = filtered.slice(start, start + pageSize).map((record) => ({
    ...record,
    params: { ...record.params },
    children: undefined
  }));
  return {
    code: 200,
    message: "ok",
    data: { rows, total: filtered.length, count: filtered.length, page, pageSize }
  };
}

export function authInfoFixture() {
  const state = getState();
  return {
    code: 200,
    message: "ok",
    data: {
      userInfo: {
        userId: "mock-user-001",
        username: "mock-13800000000",
        nickname: state.nickname,
        phone: "138****0000",
        email: null,
        avatar: "",
        auditStatus: 1,
        companyId: 10001,
        companyName: "演示科技有限公司",
        lifetimeVip: true,
        vipExpire: null
      },
      userBalance: { points: state.points, balance: state.points },
      hasCompanyApply: false
    }
  };
}

export function recordFixture(urlPath, body) {
  const key = urlPath.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 90);
  if (!key) return;
  fs.mkdirSync(RECORDINGS_DIR, { recursive: true });
  writeJSON(path.join(RECORDINGS_DIR, `${key}.json`), { path: urlPath, recordedAt: new Date().toISOString(), body });
}
