# EGGHILL / MeraAI 原型项目（mera-prototype）

本项目将最新 EGGHILL 前端构建产物镜像到本地，作为原型开发和评审的基础。当前同步来源为 `pcWeb` 仓库 `test_new` 分支的 `b040814e`，编译后的 SPA 资源保存在 `static/`，入口为根目录 `index.html`。

## 快速开始

```bash
cd mera-prototype
npm start          # 真实高保真模式：api 直连官网（默认）
npm run mock       # mock 演示模式：提交类请求全部拦截到本地，线上零触达
npm run record     # 录制模式：登录并浏览页面，自动录制 GET 接口返回供 mock 回放
```

浏览器访问 `http://localhost:5173/homePage` 即可看到与线上一致的首页（SPA 路由会自动回退到 index.html）。

### Mock 演示模式（给开发评审用）

```bash
npm run mock
```

- 所有提交类请求（登录/认证/创建音色/支付等）**不会触达线上**，按场景返回成功或异常，账号状态（积分、认证、已创建音色）在 `mock/state.json` 本地流转。
- 打开 **`http://localhost:5173/mock/console.html`** 切换演示场景：正常流程 / 积分不足 / 审核驳回 / 支付失败 / 网络异常 / 登录态失效；每个场景标注了对应的需求条目，可配合需求文档演示。
- mock 模式**完全离线**：未录制的读接口统一返回空数据（页面显示为空态，不报错）；已录制接口自动回放。想给某个页面补上真实形状的假数据：用 `npm run record` 登录浏览一遍该页面，返回会自动录制到 `mock/recordings/`。

> 注意：必须在本地服务器（web 根目录）中打开，不能直接双击 index.html，SPA 的模块脚本与 chunk 依赖 http 服务。
>
> `server.js` 内置透明接口代理：页面发出的 `/api/*` 请求会转发到 `https://www.meraai.cn`（可用环境变量 `API_UPSTREAM` 覆盖），因此公告、内容流等数据区域与线上一致；需要登录态的接口返回 401 属正常现象。

### 整站模块

镜像包含官网 SPA 全部路由的前端产物（工作台、资产中心、音色库、词曲库、工具箱、商业中心、发行中心等），本地直接访问对应路由即可。需要登录的模块（如音色库 `/digital-singer-voice-library`）：在本地站点点击侧边栏“登录”完成登录，代理会透传登录态，之后与线上体验一致。模块与路由对照见 `docs/组件说明.md`。

## 目录结构

```
mera-prototype/
├─ README.md            # 新人入口文档（重点！）
├─ docs/                # 原型文档：需求清单 / 变更记录 / 组件说明
├─ assets/              # 原型自有资源：全局样式 / 公共脚本 / 图片
├─ mock/api/            # mock JSON，模拟接口返回
├─ pages/               # 所有页面原型，按模块分组
├─ index.html           # 原型首页 / 复刻站点入口（超级关键）
├─ static/              # 官网编译产物 1:1 镜像（js / css / 字体 / 图片）
├─ server.js            # 零依赖本地静态服务器（含 SPA 回退）
└─ tools/               # 镜像同步与校验脚本
```

## 原型协作规范

- **需求**：每次迭代先在 `docs/需求清单.md` 登记需求与 PRD 链接。
- **变更**：改动后在 `docs/变更记录.md` 追加版本、改动点、评审人。
- **组件**：弹窗、菜单、分页等通用交互写在 `docs/组件说明.md`。
- **主题**：全局颜色 / 字体 token 放 `assets/css/global.css`，不要每页各写一套。
- **Mock**：接口返回样例放 `mock/api/*.json`，公共读取逻辑放 `assets/js/common.js`。
- **页面**：新页面放 `pages/<模块>/xxx.html`，公共入口仍是根目录 `index.html`。
- **修改原则（重要）**：`static/` 是官网压缩镜像，**只看不改**；所有页面级 / 逻辑级修改在 `pages/` 中的干净原型页进行（参考 `pages/voice-library/` 示例），数据用 `mock/api/` 假数据驱动。工作流详见 `docs/组件说明.md` 的「原型页修改工作流」。

## 镜像维护

```bash
npm run sync      # 重新从 www.meraai.cn 同步 static/ 与 index.html
npm run verify    # 校验本地所有资源引用是否齐全
```

- `static/` 内容来自官网编译产物，**请勿手工修改**；需要定制样式时在 `assets/` 中覆盖或用新原型页承接。
- 上游 6 张 `static/back_link_*.png` 在官网本身就是缺失资源（服务端返回 HTML 回退），校验脚本会提示，可忽略。

## 已知限制

1. **两种模式请分清**：`npm start`（真实模式）下提交类操作走真实官网流程，**会真实影响账号**（扣积分、真实支付），演示请用测试账号；`npm run mock`（mock 模式）下提交类操作全部本地模拟，线上零触达。给开发演示交互与异常场景，**一律用 mock 模式**。
2. **上游缺失资源**：6 张 `static/back_link_*.png` 在官网本身就是缺失资源（服务端返回 HTML 回退），校验脚本会提示，可忽略。
3. **外部依赖**：Google Fonts、微信 jweixin 等远程脚本仍从线上加载，离线环境下载会失败但不影响整体渲染。
