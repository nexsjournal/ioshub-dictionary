# vibe-hub.org 信息架构与视觉设计调研

> 调研方式：ego-browser（TaskSpace 35，已 finish），视口 1692×940，采集时间 2026-12-13。
> 数值来源：**实测** = `getComputedStyle` / `getBoundingClientRect`；**CSS** = 站点样式表原文。桌面数值均在 1692px 视口测得。
> 站点本体：Next.js App Router，中英双语（`/` 中文、`/en` 英文），开源仓库 `oil-oil/vibe-hub`。

---

## 0. 一句话结论

它不是"图片词典"，而是**用真实 HTML/CSS 迷你界面当缩略图**的术语图鉴：卡片 = 标题 + 一句口语需求 + 一块 demo；详情页 = 口语引用 → 定义 → 大号 demo → Agent 提示词 → 辨析 / 结构 / 变体 / 场景 / 练习题 / 参考出处。视觉极克制（白底 + 1px 灰边 + 单一品牌蓝），所有"动画"都是 CSS 过渡与 keyframes。

---

## 1. 首页结构（`/` = 前端分类页，8 个分类共用同一模板）

### 1.1 层级（自上而下）

```
nav.nav                     60px 吸顶，全局导航
aside.oss-banner            43px 开源公告条（可关闭，记 localStorage）
main
└─ .catalog-layout          max-width 1540px，grid: 156px | 1fr，gap 28px
   ├─ .catalog-finder       吸顶（top 60px）一级分类 chip 栏，高 60px
   ├─ aside.catalog-sidebar 吸顶（top 130px）二级分类竖排锚点，宽 156px
   └─ .grid-wrap
      ├─ header.catalog-heading  h1「前端 VibeCoding 术语」
      └─ section.cat-section ×N  每段：.cat-title + .grid（卡片网格）
footer.site-footer          94px，巨型字标 + 4 个链接卡
（浮层）aside.oil-book-promo 右下角推广卡，可折叠成书签
```

**没有营销 hero**：首屏直接是分类 chip 栏 + h1 + 卡片网格，h1 就是"XX VibeCoding 术语"。

### 1.2 关键 CSS 数值

| 元素 | 数值 |
| --- | --- |
| `.catalog-layout.catalog-directory-layout` | `max-width: 1540px; padding: 22px 32px 96px; grid-template-columns: 156px minmax(0,1fr); gap: 28px`（实测内容宽 1540，左右各留 76） |
| `nav.nav` | `position: sticky; top: 0; height: 60px; padding: 0 32px; background: rgba(255,255,255,.82)`；`--site-nav-height: 60px` |
| `.catalog-finder` | `position: sticky; top: 60px; z-index: 40; padding: 10px 14px; min-height: 60px`；`::before` 画 1px 底边 + `background: color-mix(in srgb, var(--bg) 94%, transparent)`，`.is-stuck` 加 `box-shadow: 0 8px 14px …` |
| `.catalog-sidebar` | `position: sticky; top: 130px; padding-top: 32px; width: 156px` |
| `.catalog-heading h1` | `font-size: clamp(28px, 2.35vw, 32px)`（实测 31px），`font-weight: 720`，`line-height: 1.15`，`letter-spacing: -0.035em`，`margin: 18px 0 16px` |
| `.cat-title` | `font-size: 20px`（大屏 21px），`font-weight: 600`，`line-height: 34px`，`margin: 18px 0 13px`，flex + `gap: 10px`；数量 `<span>` 12px `#686e79`；`::after` 1px 细线（目录页禁用） |
| `.grid` | `grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px`（大屏 24px） |
| `.grid-site-sections`（官网区块） | `repeat(2, minmax(0,1fr))`，卡片 636px |
| `.card` | `background: #fff; border: 1px solid #e4e4e7; border-radius: 12px; padding: 24px 24px 18px; display: flex; flex-direction: column; cursor: pointer; transition: transform .25s var(--ease), box-shadow .25s var(--ease), border-color .25s` |
| 卡片高度 | 不固定：实测 min 236 / 中位 267 / max 837（小程序类最高） |
| 页脚 | `background: linear-gradient(#fff, #fafafa)`，高 94px；内容 `grid: 310px 1182px; gap: 48px; padding: 6px 20px 26px` |

### 1.3 栅格实测（同一页面改视口宽度）

| 视口 | 列数 × 卡宽 | 侧栏 |
| --- | --- | --- |
| 1692 | 3 × 417px | 156px |
| 1280 | 3 × 326px | 156px |
| 1024 | 2 × 391px | 140px |
| 760 | 2 × 339px | 折叠为横向 chip（697px） |
| 420 | 1 × 373px | 横向 chip |

断点集合（样式表内）：1440 / 1320 / 1240 / 1140 / 1100 / 1023 / 960 / 920 / 860 / 820 / 760 / 720 / 700 / 680 / 640 / 620 / 600 / 560 / 520 / 480 / 460 / 430 / 400 / 380。≤960px 侧栏变横向 chip；≤720px 网格单列。

---

## 2. 词条卡片里放的是什么

### 2.1 DOM 结构

```html
<article class="card" data-id="frontend">
  <div class="card-head">
    <a class="card-title-group card-title-link" href="/frontend" aria-label="前端">
      <h3>前端<span>Frontend</span></h3>
    </a>
    <button class="favorite-button" aria-pressed="false">★(svg)</button>
  </div>
  <div class="card-tagline card-quote">老听人说前端、后端，这两个到底有什么区别？</div>
  <div class="card-demo …" aria-hidden="true">
    <div class="card-demo-mount"> …真实 HTML 迷你界面… </div>
  </div>
</article>
```

### 2.2 文字字段（只有 3 个）

| 字段 | 样式 |
| --- | --- |
| 中文名 `h3` | 22px / 600 / `#18181b`（小屏 16→19px 逐级放大） |
| 英文名 `h3 > span` | 17px / 500 / **品牌蓝 `#3559d8`**，`margin-left: 6px`（179 张卡中 170 张有） |
| 口语需求 `.card-tagline.card-quote` | 16px / 400 / `#52525b`，`line-height: 26.4px`，`padding-left: 22px`，`margin-bottom: 16px`；`::before` 是一个 `“` 字符，22–24px / 700 / 品牌蓝 |
| 收藏按钮 | 36×36 圆形，`margin-left: auto`，星形 svg 19px 描边 `#686e79`；`.is-saved` 填充品牌蓝 |

**卡片上没有**：分类标签、代码片段、标签 chips、日期、作者。分类靠分 section 表达。

### 2.3 缩略图 / 动画呈现方式（重点）

**不是 SVG、不是图片、不是视频**。179 张卡实测：`img` 0、`video` 0、`canvas` 0、`iframe` 0，demo 内 `svg` 仅 7 处（且是小图标，如 42×42 环形进度）。

demo 是一段**真实 HTML + CSS 的迷你界面**（真实 `<button>`、`<input>`、表格等），放在 `.card-demo` 里居中显示：

- `.card-demo`：`background: #fafafa; border: 1px solid #f0f0f2; border-radius: 8px; min-height: 108px; padding: 16px; overflow: hidden; display: flex; center; gap: 10px; flex-wrap: wrap`
- **懒挂载**：`.card-demo-mount` 里的内容在卡片滚入视口后才注入（实测首屏 179 张里 136 张 demo 为空，滚完整页后 144 张已挂载）。
- **三种呈现模式**：

| 模式 | 类名 | 规格 |
| --- | --- | --- |
| 普通（131 张） | `.card-demo` | 高度随内容，min 108px |
| 紧凑（15+3 张） | `.card-demo.compact-preview` | 固定 `height: 148px; flex: 0 0 148px; padding: 16px 18px` |
| 等比缩放（21+9 张） | `.card-demo.scaled-preview`（`.diagram-preview` / `.site-preview` / `.style-preview`） | 容器 `aspect-ratio: 16/9`；内部 `.scaled-preview-canvas` 固定画布（diagram 400×225、site 560×315、style 640×360），`position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%) scale(var(--preview-scale))`；`--preview-scale` 由 JS 按容器宽度逐卡内联计算（实测 0.7672 / 0.8333 / 0.6642）；`pointer-events: none` |

- **动画**：CSS keyframes + transition。实测约 12 张卡默认有 running 动画、43 张有 transition；全站 keyframes 约 60 个（`mex-*`、`wf-*`、`anim-demo-move`、`spring-demo-pop`、`cursor-caret-blink` 等）。
- **省性能策略**：重的 demo 加 `.preview-animations-paused`（`animation-play-state: paused !important`），**hover 时移除该类**（实测 `mini-program` 卡 hover 后类名消失、11 个动画开始运行）。
- **hover 反馈**：`.card:hover { transform: translateY(-3px); box-shadow: var(--shadow-card); border-color: var(--border-hover) }`，同时 demo 内容 `opacity: .8 → 1`、`filter: grayscale(.1) → none`。
- **点击反馈**：`.card.is-opening`（`translateY(-1px) scale(.994)` + 2px 品牌色描边 `::after` + `cursor: progress`）。

---

## 3. 详情页（`/<id>`，例 `/button`）

### 3.1 版心

`.detail { max-width: 980px; margin: 0 auto; padding: 28px 32px 80px }` → 正文宽 916px（单栏，无侧栏）。

### 3.2 自上而下区块（实测顺序与高度）

| # | 区块 | 结构与样式 |
| --- | --- | --- |
| 1 | `.detail-topbar` | 吸顶 `top: 60px; z-index: 45; background: rgba(255,255,255,.88); padding: 6px 12px; margin: 0 -12px 12px`；左：返回按钮 30×30（1px 边、radius 8px，hover 变品牌蓝）+ 面包屑「术语图鉴 › 按钮」（13px `#686e79`，gap 8px）；右：收藏 36×36 + 「复制为 Markdown」按钮 136×30（radius 7px，11.5px/600） |
| 2 | `.detail-entry-navigation` | 上一条 / 下一条：`.float-nav` `position: fixed; top: 470px`，88×46 胶囊（radius 999px，1px 边，`--shadow-card`），左右各一 |
| 3 | `.detail-hero` | 见 3.3 |
| 4 | `.agent-prompt-card` | `border: 1px solid #e4e4e7; border-radius: 14px; box-shadow: var(--shadow-card); margin: 8px 0 28px`；头部：标题「你可以这样告诉 AI Agent」15.5px/700 + 语言切换（中文 / EN，84×28 分段控件）+ 「复制」按钮（品牌蓝底白字 72×32，radius 8px）；正文 `blockquote` 15px/25.5px；底部 skill bar（12.5px `#686e79`，`padding: 10px 20px`）「免费安装 VibeHub Skill →」 |
| 5 | `.distinctions` | 标题「容易混淆？这样区分」；`.distinction-card` 无边框，`padding: 2px 0 10px`；头部「按钮 Button ≠ 分段控件 Segmented」，正文内嵌 `a.c-ref` 词条链接 |
| 6 | 组成结构 · Anatomy | `.anat-stage`（`#fafafa` 底、1px `#f0f0f2` 边、radius 8px、`padding: 36px 28px`，居中放真实组件，部件带 `data-ap` 标注）+ `.anat-parts` 行列表（`padding: 9px 12px; radius: 8px`）：序号徽标 + 中文名 + 英文名 + 右侧说明 |
| 7 | 常见变体 · Variants | `.variant-grid` 4 列（218.5px）gap 14px；`.variant-card`（1px 边、radius 8px、hover 加 `--shadow-card`）= 名称 13px/600 + 英文 + `.variant-demo`（`#fafafa`、radius 9px、`padding: 14px 10px`、高 72）+ `.variant-when`（12px `#686e79`） |
| 8 | 典型使用场景 `.scenes` | `.scene-list` 纵向 flex gap 36px；每项 = `.scene-cap`（14px/600 小标题）+ `.scene-shot`（916px 满宽真实 mock） |
| 9 | `.lesson-practice` | 单选题卡：`background: #fcfcfc; border: 1px solid #e4e4e7; border-radius: 15px; padding: 22px`；kicker「选择题」+ 提示；题干 h2 18px/700；选项 `grid: 28px 1fr 24px; gap: 11px; padding: 13px 14px; border: 1px solid #e4e4e7; border-radius: 11px; font: 14px/580` |
| 10 | `.oil-ui-pro-recommendation` | 560×197 图片横幅（推广位） |
| 11 | `.references-section` | 「延伸阅读 · 权威出处」；`.reference-link` 行：`#fafafa` 底、1px `#f0f0f2` 边、radius 8px、`padding: 10px 14px`、916×45，左标题右来源 ↗ |

`.section-title` 统一 19px / 600 / `margin-bottom: 14px`；`.detail section + section { margin-top: 8px }`，各大区块 `margin-bottom: 28–40px`。

### 3.3 Hero 字段（`.detail-hero`）

| 字段 | 样式 |
| --- | --- |
| 中文名 `h1` | 30px / 700 / `letter-spacing: -0.3px`（大屏 34→36px） |
| 英文名 `h1 > span` | 22px / 500 / 品牌蓝，`margin-left: 8px` |
| 发音按钮 `.pronunciation-button` | 32×32 圆形，背景 `brand-light`（≈`#EDEFFB`），图标品牌蓝 |
| 「你可能会说」引用 `.dh-quote` | 背景 `brand-light`（`color-mix(brand 9%, #fff)` ≈ `#EDEFFB`），radius 8px，`padding: 12px 16px 12px 42px`，`margin: 10px 0 14px`；label 12px/600 品牌蓝；正文 15px |
| 定义 `.dh-tagline` | 16px / `line-height: 28.8px` / `#52525b`；首句 `<strong>` 16px/600 `#18181b`，中间 `·` 分隔，后接补充说明；`margin-bottom: 24px` |
| 「先知道」`.prerequisite-row` | 前置词条链接（`a.c-ref`），仅部分词条有 |
| 「也常被叫作」`.alias-row` | 12px `#686e79` 标签 + 若干 `<em>` 胶囊（`padding: 3px 8px; border: 1px solid #f0f0f2; border-radius: 999px; background: #fafafa; 12px`） |
| 大号 demo `.dh-demo` | `#fafafa` 底、1px `#f0f0f2` 边、radius 8px、`padding: 28px`，居中；与卡片同源的 HTML 演示但更大、可交互 |

> 部分词条（如 `/state`）没有 anatomy / variants，而是 `.special-detail` 长图文模块；hero 里也可能没有 demo。

### 3.4 详情页没有的东西

没有代码块展示区、没有"相关词条"卡片网格（相关词条以正文内 `c-ref` 链接 + 底部左右浮动导航呈现）、没有评论区。

### 3.5 数据模型（站点公开 Agent API `/api/agent/v1/lessons/{id}`，可作字段参考）

```
id, title, secondaryTitle, category, macroCategory, tagline, aliases[],
path, url, learningOutcome, prerequisites[], description, learning,
distinctions[{label, explanation, target{id,title,url}}], prerequisiteLessons[],
usage{use[], avoid[], scenarios[]}, explanation[], boundary, flowLesson,
lessonPractice{title, options[{label, feedback, correct}]},
agentPrompt, nextLessons[], relatedLessons[],
visualCapabilities[], references[{title, source, url}]
```

页面另有 JSON-LD：`BreadcrumbList` + `DefinedTerm`（`name` / `alternateName` / `description` / `termCode` / `inDefinedTermSet`）+ `LearningResource`。

---

## 4. 分类体系与搜索 / 筛选

### 4.1 两级分类

- **一级（macro）8 个 + 收藏**：前端 179、后端 80、产品 30、测试 20、技术栈 25、AI 48、Git 20、设计风格 28、收藏（本地）。全站 430 词条 / 39 个二级分类（`llms.txt`）。
- 路由：前端 = `/`，其余 = `/topics/{backend|product|testing|technology|ai|git|design}`；英文加 `/en` 前缀。
- **二级（category）**：
  - 前端 14 个：网页基础 16、小程序 6、按钮与链接 2、表单 19、内容展示 26、弹窗与提示 13、导航 11、官网区块 10、页面布局 15、CSS 布局 13、文字 4、外观 17、动画 19、鼠标 8
  - 后端 6 个：网络与地址 13、接口与数据 10、数据库 11、后端开发 15、账号与权限 7、上线与排错 24
  - 产品 3 个：用户与需求、产品规划、数据与验证
  - 技术栈 5 个：开发工具、技术栈、编程语言、前端框架、CSS 与组件
  - AI 8 个：AI 基础、上下文、请求与输出、Agent 与工具、连接与配置、规则与扩展、权限与运行、性能与成本
  - 测试 / Git / 设计风格：无二级（单 section）

### 4.2 交互

| 交互 | 行为 |
| --- | --- |
| 一级 chip（`.catalog-filter-chip`） | 点击 = 跳转 `/topics/<slug>`。`min-height: 32px; padding: 5px 10px; border-radius: 8px; font-size: 12.5px; gap: 6px`，数量 11px；激活态 `color: brand; background: brand-light; font-weight: 650`；`:active { transform: translateY(1px) }` |
| 二级 chip（`.cat-chips button`） | 点击 = 锚点滚动到 `#cat-<名称>`（`scroll-margin-top: calc(60px + 12px)`），并把自身 `aria-pressed` 置 true。样式 `width: 100%; min-height: 36px; padding: 7px 11px; border-radius: 8px; text-align: left; 15px`；激活态品牌蓝 + `brand-light` 底 + 650 |
| 搜索 | 导航栏输入框（360×36 胶囊，placeholder「搜索术语：试试「按钮」「登录弹窗」「返回顶部」…」）。**输入时不实时过滤**，按 Enter 跳转 `/?q=按钮`，标题变「「按钮」的搜索结果」，命中卡片仍按分类分组（"按钮" 命中 87 张，匹配范围含标题、英文名、口语需求、demo 文本）。`/`、`Ctrl/⌘+K` 聚焦，`×` 清除，focus 态 `border-color: brand + box-shadow: 0 0 0 3px brand 10%` |
| 收藏 | 卡片 / 详情页星标；存 `localStorage["vibehub:favorites"] = {version, items:[{termId, createdAt, updatedAt}]}`；一级 chip「收藏」计数实时更新 |
| 详情导航 | 详情页左右固定胶囊跳上一条 / 下一条；顶部「复制为 Markdown」导出整条词条 |

---

## 5. 配色 / 字体 / 阴影 / 动效

### 5.1 设计令牌（`:root`，亮色）

```
--bg #ffffff        --bg-soft #fafafa      --bg-hover #f4f4f5
--text #18181b      --text-2 #52525b       --text-3 #686e79
--border #e4e4e7    --border-hover #d9dbe0 --border-light #f0f0f2
--brand #3559d8     --brand-hover #2a46b4  --brand-light = color-mix(brand 9%, #fff) ≈ #EDEFFB
--accent #3559d8    --accent-light 同上
--green #287947 / --green-light #e8ffea
--red #b94046   / --red-light #ffece8
--warning #925318 / --warning-light #fbefe1
--info #35679d  / --info-light #eaf1f9
--inverse-bg #30343c / --inverse-text #f1f2f4
--code-keyword #7440bb / --code-muted #9aa3b2
--radius 8px    --radius-lg 12px
--shadow-card  0 1px 2px rgba(0,0,0,.04), 0 4px 14px rgba(0,0,0,.05)
--shadow-float 0 8px 30px rgba(0,0,0,.12)
--ease cubic-bezier(.2,.8,.2,1)
--site-nav-height 60px
--font-serif Georgia, "Songti SC", "Noto Serif SC", SimSun, serif
```

暗色（`:root[data-color-mode="dark"]`）：`--bg #1b1d21`、`--bg-soft #22252a`、`--bg-hover #2c3036`、`--text #d9dce2`、`--text-2 #b3b9c4`、`--text-3 #949da9`、`--border #3e444e`、`--border-light #30353d`、`--brand #7b93ea`。**暗色下所有 demo 预览强制 `color-scheme: light` 并回写亮色变量**（截图 `09` 可见：卡片外壳变深、demo 仍白底）。模式存 `localStorage["vibehub-color-mode"]`。

### 5.2 字体

- 正文栈：`-apple-system, "system-ui", "PingFang SC", "Helvetica Neue", "Microsoft YaHei", sans-serif`
- 基准字号 15px / `line-height: 25.5px`（1.7）
- 另加载 `Manrope Variable`（字标 / 英文）与 `tabler-icons` 图标字体
- 字重阶梯：400 正文 / 500 英文名 / 600 卡片标题与 section 标题 / 650–720 导航与 h1 / 840 页脚字标
- 大标题统一负字距：h1 `-0.035em`，详情 h1 `-0.3px`，页脚字标 `-0.05em`

### 5.3 阴影与边框

- 静态卡片**无阴影**，只有 `1px solid #e4e4e7`；阴影只在 hover（`--shadow-card`）和浮层（`--shadow-float`）出现
- demo 容器统一 `#fafafa` 底 + `1px solid #f0f0f2` + 8px 圆角，形成"卡片里的灰底舞台"
- 圆角体系：8px（按钮 / chip / demo）、10–11px（选项 / 页脚卡）、12px（卡片）、14–15px（提示词卡 / 练习卡）、999px（搜索框 / 别名 / 浮动导航）

### 5.4 动效风格

- 缓动统一 `--ease: cubic-bezier(.2,.8,.2,1)`，时长 .18–.25s；细节：chip 按下 `translateY(1px)`，返回按钮 hover `translateY(-1px)` + 图标 `translateX(-2px)`
- 卡片 hover 抬升 3px；demo 内容 hover 去灰度 + 满不透明度
- 页面切换用 View Transitions（keyframes：`vt-fade-in`、`vt-slide-in-l/r`、`vt-detail-body-in`）
- 自定义光标：`.cursor-fx`（22×22，fixed，z 99999，品牌蓝箭头 / 圆环 / 文本竖线三种形态），开启时 `html.has-cursor-fx { cursor: none }`
- 有 `prefers-reduced-motion` 降级（过渡时长压到 0.01ms）
- 全站约 60 个 keyframes，多为 demo 内部示意动画（`mex-*`、`wf-*`、`anim-demo-move`、`spring-demo-pop`、`skeleton-wave`、`cursor-caret-blink` 等）

---

## 6. 复刻建议（针对"组件/术语词典 + 手写 SVG 动画/图片"）

1. **骨架**：`sticky nav(60)` → `sticky 一级 chip 栏(60)` → `左 156px sticky 二级锚点 + 右 auto-fill minmax(300px,1fr) 卡片网格` → 页脚。
2. **卡片公式**：22px/600 中文名 + 17px/500 品牌蓝英文名 + 16px `#52525b` 口语需求（左侧品牌蓝引号）+ 灰底 demo 舞台（`#fafafa` / 1px `#f0f0f2` / 8px）。整卡 12px 圆角、1px `#e4e4e7`、无阴影、hover 抬 3px。
3. **SVG 动画放在 `.card-demo` 位置**：用它的 `scaled-preview` 方案——固定画布 + `transform: scale()` 等比缩放，容器 `aspect-ratio: 16/9`，`pointer-events: none`；重动画默认 `animation-play-state: paused`，hover 再播放。
4. **详情页公式**：h1 + 发音 → 品牌浅蓝「你可能会说」引用块 → 定义（首句加粗 + `·` + 补充）→ 别名胶囊 → 大号 demo 舞台 → 提示词卡 → 辨析 / 结构 / 变体 / 场景 / 练习题 / 参考出处。单栏 916px。
5. **性能**：demo 内容懒挂载（滚入视口再注入），这是它 179 张卡仍流畅的关键。

---

## 7. 截图清单（`.research/shots/`）

| 文件 | 内容 |
| --- | --- |
| `01-home-top.png` | 首页首屏：导航 + 开源公告 + 一级 chip + 二级侧栏 + h1 + 前 6 张卡 |
| `02-home-cards-scrolled.png` | 首页滚动中段：表单分类卡片（sticky chip 栏吸顶态） |
| `03-category-backend.png` | 后端分类页 `/topics/backend` |
| `04-search-suggest.png` | 搜索框聚焦并输入「按钮」（未提交） |
| `04-search-result.png` | 搜索结果页 `/?q=按钮`（87 条命中，按分类分组） |
| `05-detail-top.png` | 详情页首屏 `/button`：面包屑 + hero + demo + Agent 提示词卡 |
| `06-detail-mid.png` | 详情页中段：辨析 + 组成结构 + 常见变体 |
| `07-detail-variants.png` | 详情页后段：变体 / 场景 / 练习题 |
| `08-topic-design.png` | 设计风格分类页 `/topics/design`（28 张 style-preview 卡） |
| `09-topic-design-dark.png` | 同页暗色模式（demo 仍为亮色） |
| `10-detail-state.png` | 详情页 `/state`：多别名 + 先知道 + 特殊模块 |
| `11-home-animations.png` | 首页「外观」分类卡片（阴影 / 渐变 / 圆角等 demo） |
| `12-mobile-home.png` | 390px 移动端首页（单列，侧栏变横向 chip） |
