# iOSHUB（ioshub-web）

一个给移动端开发 / AI Builder 用的**跨平台组件词典**：把「组件名 · 状态 · 实现名 · 证据」拆开对照，每个词条配一个前端手写的可交互演示（不是截图）。iOS 侧收录 **266 个词条 / 266 个演示**，Android 70 条（每个皮肤展示 64 条：Material 3 基座 + 该厂商系统表面），HarmonyOS 38 条，覆盖中文与英文两个版本。

- 视觉语言参考 [coss.com/ui](https://coss.com/ui)：中性画布、细线框、技术网格、克制的微圆角，橙色只作为品牌强调。
- 主题支持 Light / Dark，默认跟随系统并记住用户选择；全站通过 `--ds-*` semantic token 切换。
- 设计规范页：仅本地开发环境可访问 `/design`，包含基础 token、组件、模块模板、空状态、深色模式与 Token 总表，不进入生产站点。
- 液态玻璃（Liquid Glass）：自研零依赖实现，见 `src/components/LiquidGlass.tsx`；站点导航与分类条使用半透明磨砂玻璃。
- 国际化：使用 `i18next` + `react-i18next`，中文在 `/`，英文在 `/en`，语言选择会写入 `localStorage`。

## 快速开始

```bash
pnpm install
pnpm dev          # http://127.0.0.1:5173
pnpm build        # tsc -b && vite build → dist/
pnpm preview      # 本地预览产物
pnpm typecheck
pnpm check:content   # 词条 / demo 完整性校验
pnpm check:i18n      # 266 条词条的英文内容契约校验
pnpm check:demo-i18n # demo 内全部界面文案的英文覆盖校验
pnpm gen:skill-index # 生成 Agent Skill 的公开搜索索引
pnpm check:skill     # Skill 文件、索引与 resolver 联调校验
```

Node ≥ 20，pnpm ≥ 9。

## 目录

```
src/
  components/      LiquidGlass、导航、chip 栏、侧栏、卡片、玻璃调参台
  data/
    types.ts       Entry 数据结构（唯一契约）
    categories.ts  八个一级分类
    designTokens.ts  设计系统 token 对照数据
    entries/*.ts   词条内容，按分类分文件，自动收集
    i18n/          英文词条正文、分类与 demo 文案映射（demo.ts + demo-extras/）
  i18n/            i18next 初始化与中英文 UI 文案
  pages/SkillPage.tsx  Agent Skill 落地页（/skill、/en/skill）
  demos/
    kit.tsx        iOS mini UI 积木库（所有 demo 共用）
    anim.css       demo 动画类（demo-in-* 入场 / demo-loop-* 循环）
    DemoStage.tsx  缩放舞台（卡片缩小 + 暂停动画，详情页放大 + 可交互）
    generated.ts   懒加载注册表（由 scripts/gen-demo-registry.mjs 生成）
    *.tsx          各分类 demo，key = 词条 id，自动收集
  pages/           目录页、分类页、详情页、收藏页、设计规范页
  styles/
    index.css      全局 semantic token 与站点骨架
    design-system.css  设计规范页样式
docs/
  article.md       公众号原文（内容与口吻来源）
  authoring.md     词条与 demo 编写规范（加词条前必读）
  skill.md         Agent Skill 的包结构、索引与 resolver 说明
  platform-plan.md Android / HarmonyOS / 华米 OV 扩展方案
  android-platform-research.md  Android / HarmonyOS 前端实现调研
  research/hyperos-design.md    HyperOS 4 设计语言拆解
  research/coloros-design.md    ColorOS 17 流体设计拆解
  research/originos-design.md   OriginOS 7 光影与原子组件拆解
  research/harmonyos-design.md  HarmonyOS 7 / HDS 组件规范拆解
scripts/check-content.mjs   内容校验
scripts/gen-skill-index.mjs Agent Skill 索引生成
skills/ioshub/              可安装的 iOSHUB Skill
public/ioshub-skill-index.json  构建时生成的公开索引（不提交）
.research/        调研产物（vibe-hub 结构、liquid glass 方案、截图）
```

## 加词条

1. 读 `docs/authoring.md`。
2. 在 `src/data/entries/<分类>.ts` 加一个 `Entry` 对象，`id` 用 kebab-case。
3. 在 `src/data/i18n/entries/<分类>.ts` 加同 id 的英文内容。
4. 在 `src/demos/<分类>.tsx` 加 `'entry-id': () => (...)`，用 `kit.tsx` 的积木拼，设计宽度 360px。
5. 若新增 demo 文案，在 `src/data/i18n/demo.ts` 或 `src/data/i18n/demo-extras/<分类>.ts` 补充映射。
6. 跑 `pnpm gen:skill-index` 更新 Skill 索引，再跑 `pnpm typecheck && pnpm check:content && pnpm check:i18n && pnpm check:demo-i18n && pnpm check:skill`。

数据与 demo 都通过 `import.meta.glob` 自动收集，不需要改索引文件。

## 跨平台扩展

- Android：`/android`（英文 `/en/android`），70 条 Android 词条，每个皮肤展示 64 条；`?skin=hyperos|coloros|originos` 切换按官方设计语言重建的壳层、组件与图标字形（HyperOS 圆润实心 / ColorOS 几何实心 / OriginOS 细线），含 HyperOS 控制中心、ColorOS 流体云、OriginOS 原子组件。
- HarmonyOS：`/harmony`（英文 `/en/harmony`），38 个 HDS / ArkUI 词条（含 HdsActionBar），独立于 Android 皮肤体系。
- 平台页与 Android / HarmonyOS 数据按路由懒加载，不增加 iOS 首页首包；卡片与详情共用 `PlatformPreview` 渲染器。
- 每条平台词条包含 anatomy、variants、states、token、Compose / Views / ArkUI 实现名、`evidence`、`confidence` 与官方 `sources`。
- 调研与技术边界见 `docs/android-platform-research.md`；总体契约与分期见 `docs/platform-plan.md`。
- Agent Skill 索引覆盖 374 条词条（iOS 266 + Android 70 + HarmonyOS 38），resolver 返回 `platform` 与各平台真实 URL；`/skill` 页面与 `skills/ioshub` 均按跨平台说明维护。

## 国际化

- 英文路由：`/en`、`/en/c/:categoryId`、`/en/entry/:entryId`、`/en/categories`、`/en/saved`、`/en/skill`。
- UI 文案在 `src/i18n/resources.ts`；词条正文在 `src/data/i18n/entries/*.ts`；demo 界面文案在 `src/data/i18n/demo.ts` 与 `src/data/i18n/demo-extras/*.ts`。
- API 代码片段中的中文示例与注释在 `src/data/i18n/code.ts` 统一映射，英文页由 `localizeEntry` 自动替换。
- 中文页显示「中文名 + 英文小字」；英文页只显示英文标题，不重复中文小字。
- `pnpm check:i18n` 会校验 266 条词条的 quote / summary / detail / states / API / prompt / pitfalls / confusable 覆盖与英文完整性。
- `pnpm check:demo-i18n` 会扫描全部 demo 源码中的中文文案，确保每一条都有英文映射；动态数字（页码、层级、开关值）由 `src/lib/demoText.ts` 统一处理。

## Agent Skill

- 站点入口：`/skill`（中文）、`/en/skill`（英文），导航栏的 `Skill` 链接进入。
- 安装：把仓库地址和 `skills/ioshub` 路径发给 Agent，或按 `/skill` 页面上的安装指令执行。
- 能力：把模糊的 iOS UI 描述映射为「组件名 · 外观状态 · 实现名」，返回 iOSHUB 词条链接与 demo 参考；resolver 首次拉取公开索引后在本地搜索。
- 索引由 `scripts/gen-skill-index.mjs` 在每次 `pnpm build` 前自动生成；新增词条后无需改 Skill 代码，但需要重新生成索引并跑 `pnpm check:skill`。
- Skill 是术语与 demo 参考，不是可直接 import 的 UI 组件库。详细说明见 `docs/skill.md`。

## 液态玻璃实现要点

调研结论在 `.research/liquid-glass.md`（24 个开源库实测对比）。本项目采用 **SVG 位移贴图折射 + 色散 + 烘焙高光 + 弹簧形变**，零运行时依赖：

| 层 | 手段 |
| --- | --- |
| 折射 | Snell 定律算「离边缘距离 → 横向偏移」曲线 → 烘焙位移贴图 → `feImage` + `feDisplacementMap` 接到 `backdrop-filter` |
| 色散 | R/G/B 三通道不同 `scale` 位移，`feComposite arithmetic` 合并 |
| 高光 | 按法线·光向烘焙 specular 贴图，`mix-blend-mode: plus-lighter` |
| 形变 | 按压 `scale` + 过冲 `cubic-bezier(.2,1.6,.35,1)` |

硬约束（踩过的坑）：

- `backdrop-filter: url(#svg)` **只有 Chromium 生效**，用 UA 嗅探判断，`@supports` 会误报 true；Safari / Firefox 降级为加厚磨砂 + 高光。
- 滤镜必须 `color-interpolation-filters="sRGB"`，否则 128 中性灰被映射成 0.216，整面出现幽灵位移。
- 位移贴图用 **data URL**（`feImage` 引用文档元素会被判 tainted）。
- `<svg>` 零尺寸绝对定位，不能 `display:none`。
- 玻璃不能嵌套：自身/祖先出现 `filter`、`opacity<1`、`mask`、`clip-path`、`mix-blend-mode`、另一个 `backdrop-filter`、`isolation` 都会切断 backdrop root。
- 贴图按 `(w,h,radius,bezel,…)` 做 LRU 缓存；页面滚动时关折射只留磨砂 + 高光。
- 入场动画用 `transform` 不用 `opacity`；不要对玻璃本身做 `scale` 动画。

无障碍：`prefers-reduced-transparency` / `prefers-contrast` / `forced-colors` / `prefers-reduced-motion` 都有降级。

## 设计系统

- 全局颜色、边框、排版、圆角与阴影统一在 `src/styles/index.css` 的 `:root` / `[data-theme="dark"]` 中定义。
- 组件与页面只使用 `--ds-*` semantic token，不在业务代码里直接写浅色或深色值。
- `/design` 是本地活文档：修改 token 时同步更新 `src/data/designTokens.ts`；该路由和样式只在开发环境加载，生产构建会排除。
- iOS 组件 demo 的舞台固定使用浅色预览底，目的是保留 iOS Light 外观的可读性；页面框架、导航、详情与控件全部跟随主题。

## 部署

纯静态站点，`pnpm build` 后把 `dist/` 丢到任何静态托管即可。SPA 路由需要把未知路径回退到 `index.html`：

- Vercel：`vercel.json` 已配好 rewrite。
- Netlify：`public/_redirects` 已配好。
- Nginx：`try_files $uri $uri/ /index.html;`

访问统计已同时接入 Vercel Web Analytics 和 Google Analytics 4，并覆盖 React Router 的 SPA 路由切换：

- Vercel：在项目 Dashboard 的 Analytics 中启用 Web Analytics，部署后自动收集。
- Google Analytics：在 Vercel 项目的 Production 环境变量中设置 `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX`，然后重新部署。GA4 页面浏览请求通过 Vercel 的 `/_metrics/event` 同域代理转发，避免浏览器直接访问 Google 域名。

## 已知边界

- Safari / Firefox（以及所有 iOS 浏览器）目前只显示磨砂玻璃，没有真折射——WebKit 的 backdrop SVG filter 仍在实现中。
- 演示是前端手写还原，用于「认名字」，不是官方像素级复刻。
