# 产品规划：iOSHUB（ioshub-web）

> 目标：把「iOS 27 里这个东西叫什么」这件事做成一本站得住的词典。遇到不知道的东西，直接从这里查。
> 核心逻辑对标 [vibe-hub.org](https://vibe-hub.org/)：每个词条配一个前端手写的迷你界面演示，而不是截图。

## 1. 产品定位

| 维度 | 决定 |
| --- | --- |
| 用户 | 写 iOS 原生 App 的人、跟 AI Builder 沟通界面需求的人、做设计走查的人 |
| 使用场景 | 「脑子里有画面，但叫不出名字」时来查；写 prompt 前先对齐术语 |
| 核心差异 | **三层名字对照**：组件名（它是什么）→ 外观状态（同一个东西拨开关后的样子）→ 实现名（SwiftUI / UIKit 里叫什么） |
| 内容形态 | 词条正文 + 可交互 mini UI 演示（前端手写，非官方截图） |
| 视觉参考 | vibe-hub 的信息架构与克制感；主题色换成橙 `#f75c03` |

为什么不是「截图图鉴」：截图无法表达状态差异，而 iOS 27 里"看起来像 5 个不同控件"的东西，往往是同一个组件的 4 个变量。演示用真实 HTML/CSS 画，才能把状态逐个拨给用户看。

## 2. 信息架构

```
首页 /                         全部词条，按「分类 › 子类」分 section
  /c/:categoryId               一级分类页（8 个）
  /categories                  分类总览
  /saved                       本地收藏
  /entry/:entryId              词条详情页
  /?q=关键词                    搜索结果（按分类分组）
/en                          英文首页
/en/c/:categoryId            英文分类页
/en/entry/:entryId           英文词条详情
/en/saved                    英文收藏
/en/categories               英文分类总览
```

八个一级分类（覆盖用户要求的"不只是控件"）：

| 分类 | 收什么 | 词条量级 |
| --- | --- | --- |
| 系统组件 Components | HIG Components 里支持 iOS 的 46 个组件及其外观状态 | 45+ |
| 布局结构 Layout | ZStack / VStack / Grid / alignment guide / safe area 等框架术语 | 25+ |
| 页面切换 Navigation | NavigationStack / TabView / Sheet / 转场 / 深链 / 状态恢复 | 20+ |
| 交互方式 Interaction | 手势、触觉、拖拽、编辑态、列表交互、无障碍 | 25+ |
| 动画与过渡 Animation | Spring / PhaseAnimator / Keyframe / Transition / 转场 | 30+ |
| 图标与符号 Icons | SF Symbols 体系、渲染模式、变体、动效、应用图标 | 20+ |
| 底层架构 Architecture | 状态管理、并发、内存、持久化、生命周期、工程化 | 50+ |
| 前后端通信 Networking | URLSession、Codable、WebSocket、分页、缓存、推送、离线同步 | 25+ |

当前已落地 **266 个词条 / 266 个演示**，每个词条 1 个演示。

### 词条字段（`src/data/types.ts`）

`id` `name` `zh` `quote`（你可能会说）`aliases` `category` `sub` `summary` `detail[]` `states[]` `api[]` `prompt`（给 AI Builder 的写法）`confusable[]` `related[]` `pitfalls[]` `refs[]` `demo` `tags` `tier`

详情页顺序：面包屑 → 标题 → 「你可能会说」引用 → 定义 → 别名 → 大号演示 → 展开说明 → AI Builder 提示词卡 → 外观与状态表 → 实现名表 → 易混淆 → 注意 → 相关词条 → 权威出处。

## 3. 视觉与交互

沿用 vibe-hub 的骨架与节奏，主题色换成橙：

- 一个 sticky 磨砂玻璃容器：`58px` 导航 + `48px` 分类 chip 栏，中间仅一条分隔线 → 左侧 `168px` 二级锚点 → `repeat(auto-fill, minmax(340px, 1fr))` 卡片网格。
- 卡片：白底 + `1px #e4e4e7` + `12px` 圆角，静态无阴影，hover 抬 `3px`。文字只有三行：中文名 / 品牌橙英文名 / 口语需求（左侧橙色引号）。
- demo 舞台：`#fafafa` 底 + `1px #f0f0f2` + `8px` 圆角；360px 设计宽度等比缩放；卡片里 `pointer-events: none` 且循环动画暂停，hover 才播放；详情页放大到 1.6× 并可交互。
- 详情页单栏 `980px`，左右浮动「上一条 / 下一条」胶囊。
- 字体：系统字体栈（`SF Pro` / `PingFang SC`），大标题负字距；正文 15px / 1.7。
- 环境色：页面顶部两侧很淡的橙色径向渐变，让玻璃有东西可折射；卡片仍是不透明白底，保住阅读观感。

## 4. 液态玻璃（Liquid Glass）

结论来自 `.research/liquid-glass.md`（24 个开源库实测）。方案取舍：

| 选项 | 结论 |
| --- | --- |
| `liquid-glass-react`（rdev，6.9k star） | ❌ 移动端 48 面板 2fps，且 2025-06 后停更 |
| `feTurbulence` 水波纹方案 | ❌ 各向同性噪声，不是真折射 |
| WebGL 方案（`glisse` / `apple-liquid-glass-webgl`） | ⏸ 全浏览器真折射，但 context 上限 ~16、`auto` 重绘不还原阴影/伪元素 |
| **自研 SVG 位移贴图（采用）** | ✅ 零依赖、物理正确（Snell + squircle）、贴图 LRU 缓存；Chromium 真折射，Safari / Firefox 加厚磨砂 + 高光兜底 |

落地约束：`color-interpolation-filters="sRGB"`、data URL 贴图、零尺寸 `<svg>`、玻璃不嵌套、滚动时关折射、入场动画用 `transform`、四个无障碍媒体查询全处理。详见 `README.md` 与 `src/components/LiquidGlass.tsx` 文件头注释。

词条 `liquid-glass` 的详情页额外挂一个调参台（bezel / ior / 色散 / 高光 / 模糊 / 圆角），让用户自己拨。

## 5. 内容生产管线

- 数据与 demo 都是「按文件自动收集」（`import.meta.glob`），加词条不用改索引。
- `src/demos/kit.tsx` 是唯一的 mini UI 积木库（Screen / NavBar / TabBar / Btn 12 种外观 / List / Sheet / Alert / ActionSheet / Popover / Menu / SearchField / Glass / Layer / Code…），保证所有演示风格一致。
- 动画类名约定：`demo-in-*` 入场播一次；`demo-loop-*` 循环、卡片里默认暂停。
- `docs/authoring.md` 是写作契约（字段含义、口吻、demo 规范）。
- `scripts/check-content.mjs` 校验：id 唯一且 kebab-case、demo 存在、无孤儿 demo、跨词条引用有效。

## 6. 分期路线

### P0 — 骨架与样板（已完成）

- [x] Vite + React 19 + TS + Tailwind v4 工程
- [x] 设计令牌、目录页 / 分类页 / 详情页 / 收藏页 / 搜索
- [x] `LiquidGlass` 自研实现 + 词条调参台；站点导航与分类条使用半透明磨砂玻璃
- [x] mini UI 积木库 + 缩放舞台 + 动画约定
- [x] 词条数据契约 + 自动收集 + 内容校验脚本
- [x] 编写规范 `docs/authoring.md`

### P1 — 内容铺满（已完成）

- [x] 八大分类词条与 demo 全部落地：266 词条 / 266 演示
- [x] 补齐跨词条引用，`check-content --strict` 零警告
- [x] 逐条复核 API 名（以 iOS 26/27 SDK 与 Apple 文档为准；拿不准的 API 已留空或只在正文说明）

### P2 — 体验增强

- [ ] 移动端：底部玻璃 Tab bar、单列卡片、演示可点
- [ ] 演示可交互化：把 tier A 词条的演示做成真的能点（Sheet 拖拽、Tab 切换、Picker 选值）
- [ ] 词条内嵌对比视图：同一组件的状态矩阵一键切换
- [ ] 收藏导出 / 分享链接（URL 即词条）
- [ ] 暗色模式（demo 保持亮色）

### P3 — 增长

- [ ] Android / HarmonyOS / 华米 OV 组件词典：见 `docs/platform-plan.md`
- [ ] `llms.txt` 与 Agent API：让 AI Builder 直接查词典（对标 vibe-hub 的 `/api/agent/v1/lessons/{id}`）
- [ ] 每个词条「复制为 Markdown」（已实现）与「复制为 prompt」
- [ ] 练习题：每个词条一道辨析选择题（vibe-hub 有此形态）
- [ ] 英文版（`/en`）
- [ ] 贡献入口：GitHub 仓库提词条 PR

## 7. 风险与对策

| 风险 | 对策 |
| --- | --- |
| API 名写错，误导读者 | 拿不准就留空；`pitfalls` 里写明不确定处；P1 结束做一次全量复核 |
| demo 数量大导致首屏卡 | 懒挂载（IntersectionObserver）+ 卡片内动画暂停 + 贴图 LRU 缓存 |
| Safari 无折射 | 明确降级为磨砂 + 高光，并在调参台说明当前引擎 |
| 内容与官方文档漂移 | 每条词条带 `refs` 官方出处；详情页底部统一给 HIG 链接 |
| 词条越加越乱 | `sub` 子类 + 侧栏锚点 + 搜索权重（名称 > 别名 > 正文） |
