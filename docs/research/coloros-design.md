# ColorOS 17 官方设计语言与组件落地调研

> 调研日期：2026-12-14  
> 口径：**官方公开值 > 官方截图/视频测量 > 前端实施建议**。OPPO 未公开 ColorOS 17 系统 UI 的完整尺寸与 CSS token；除明确标注“官方”外，本文数值均为 2880×1620 官方素材按 390px 参考视口归一化后的近似测量值，或为实现建议。

## 1. 结论

ColorOS 17 不是“换一套颜色”，而是用**大圆角、无边框材质、动态光、连续形变和浮岛控件**重组界面层级。前端若只改色，无法得到 ColorOS 质感；必须同时改：

1. 取消 Material 式固定 Top App Bar / Navigation Bar，改为内容内大标题 + 悬浮玻璃圆形操作 + 浮岛导航。
2. 用“白卡/烟玻璃卡 + 大留白 + 弱分隔”替代 elevation 阴影体系。
3. 按钮、Tab、滑块统一胶囊化；按压必须产生压缩、拉伸、回弹。
4. 通知/流体云不是普通 toast，而是可从胶囊展开为卡片的连续容器。
5. 动效是空间连续的形变与光反馈，不是组件各自 fade/slide。

## 2. 官方设计关键词与证据

| 关键词 | 官方定义/可见证据 | 证据 URL |
|---|---|---|
| 流体设计 / Living Flow Design | “为流畅而生的全感官设计语言”；视效、动效、触控反馈全局一致 | https://www.coloros.com/version/coloros17/ · https://www.oppo.com/en/events/oppo-coloros17/ |
| 凝光视效 / Luminous Effect | 更柔和通透的材质、分层光、触控跟随光；光用于引导注意和表达状态 | https://www.oppo.com/en/newsroom/press/oppo-color-os-17/ |
| 流体动效 / Fluid Motion | 元素移动、合并、状态间连续变换；时钟在锁屏与桌面间连贯穿梭 | https://www.oppo.com/en/newsroom/stories/oppo-color-os-17-smooth/ |
| 柔性反馈 / Flexible Feedback | 按钮、工具栏、通知面板随点按/拖动压缩、拉伸、回弹；随手势速度与强度变化 | https://www.oppo.com/cn/newsroom/press/549/ |
| 极光引擎 / Unified Rendering Architecture | 统一渲染管线；官方称关键场景渲染负载最高降 30%、渲染内存最高降 25% | https://www.oppo.com/en/newsroom/press/oppo-color-os-17/ |
| 浮岛式导航栏 / 锁屏岛 | 导航与胶囊呈浮岛结构；锁屏通知和流体云可收纳为胶囊 | https://www.coloros.com/version/coloros17/ · https://www.coloros.com/manual/17/FDT083781.html |
| 流体云 / Fluid Cloud | 任务以“胶囊或卡片”呈现；胶囊点击展开卡片，空白处收起 | https://www.coloros.com/manual/17/DTO004244.html |
| 小布空间 | 个性化待办聚合成卡片；强调主动、情境化、一步直达 | https://www.coloros.com/manual/17/DTO085395.html |
| OPPO Sans 4.0 | 大字号强调表现力、中字号重阅读、小字号重可读性；数字圆润，支持 OpenType | https://www.coloros.com/article/A00000074 |

官方公开文档中心未提供系统级 UI Kit/token 文档；可见的设计/主题文档主要覆盖应用上架、字体、主题与 InstantWeb 卡片能力。因此组件尺寸必须以官方截图测量补齐，不能伪称官方 dp 值：  
https://developers.oppomobile.com/wiki/doc/index

## 3. 官方视觉证据

相对路径均以本文所在目录为基准。

| 文件 | 可见内容 | 来源 |
|---|---|---|
| [`01-coloros17-official-hero.png`](../../.research/os-research/coloros/01-coloros17-official-hero.png) | 三机首页/锁屏、流体时钟、桌面卡片与 Dock | ColorOS 17 官网首屏 |
| [`07-official-living-flow-overview.png`](../../.research/os-research/coloros/07-official-living-flow-overview.png) | 大圆角媒体卡、凝光团块、悬浮轮播控制 | ColorOS 17 官网 |
| [`08-official-fluid-motion.png`](../../.research/os-research/coloros/08-official-fluid-motion.png) | 锁屏→桌面流体时钟、首页层级 | ColorOS 17 官网 |
| [`11-official-fluid-cloud.png`](../../.research/os-research/coloros/11-official-fluid-cloud.png) | 流体云导航卡片、车载/出行场景 | ColorOS 17 官网 |
| [`12-official-accessibility.png`](../../.research/os-research/coloros/12-official-accessibility.png) | 关怀模式/无障碍场景的留白与大字层级 | ColorOS 17 官网 |
| [`19-official-ai-mind-space.webp`](../../.research/os-research/coloros/19-official-ai-mind-space.webp) | 悬浮圆形操作、主/次胶囊按钮、待办卡、底部浮动创建胶囊 | ColorOS 17 官网 |
| [`21-official-ai-notes.png`](../../.research/os-research/coloros/21-official-ai-notes.png) | 顶部悬浮按钮、标签 chips、音频滑块、底部大面板、卡片入口 | ColorOS 17 官网 |
| [`24-official-travel-plan.webp`](../../.research/os-research/coloros/24-official-travel-plan.webp) | 分段 Tab、地图卡、列表卡、状态竖线、次操作 chips | ColorOS 17 官网 |
| [`25-official-fluid-cloud-cards-3d.png`](../../.research/os-research/coloros/25-official-fluid-cloud-cards-3d.png) | 流体云卡片族的深色烟玻璃、点状分隔、彩色状态、内嵌胶囊操作 | 官方视频 `module2/亮点抢先看流畅.mp4` 00:03.0 帧 |
| [`26-official-fluid-cloud-pill.png`](../../.research/os-research/coloros/26-official-fluid-cloud-pill.png) | 动态岛/音乐胶囊、外围圆形操作、底部透光 | 官方视频 `module2/亮点抢先看流畅.mp4` 00:07.0 帧 |

## 4. 页面壳层与组件结构

### 4.1 页面壳层

- **全幅内容 + 内容内标题**：不保留 M3 式 64dp 实体 Top App Bar。返回、目录、分享、更多等操作是 40–44px 悬浮圆形玻璃按钮。
- **顶部安全区**：按钮距左右约 20–24px，距状态栏下缘约 12–16px；大标题在操作区下方进入滚动内容。
- **底部安全区**：主操作可以是贴底的白色浮动胶囊，而非 FAB；需要预留 `72–88px + safe-area`。
- **层级来源**：背景明度、留白、圆角、局部模糊与光，而非常规 elevation。
- 桌面/大屏可把底部导航转为**左侧浮动玻璃 Rail**，但形态仍应是独立圆角岛，而不是整高实体侧栏。

### 4.2 卡片

- 主卡为近白/纯白大面积、几乎无边框、极弱阴影；暗色或媒体场景使用**烟玻璃**。
- 卡片内部不再套多层同质卡片；列表项本身可直接成为独立卡。
- 状态色以左侧 2–3px 竖线、图标或小面积 chip 出现，不做整卡染色。
- 推荐半径分级：列表/小卡 16–20px，功能卡 24–28px，Hero/弹层 28–32px。
- 官方 3D 卡片还使用：点状分隔线、彩色内发光、半透明操作胶囊、深色高亮边缘。

### 4.3 按钮

- 主按钮：高 40–44px 的实色胶囊，截图中高频蓝色像素约为 `#1C99FE`。
- 次按钮：浅灰填充胶囊，不使用 M3 Outlined 作为默认层级。
- 图标按钮：40–44px 圆形；浅色场景为半透明白玻璃，暗色场景为烟玻璃 + 内高光。
- 小操作 chips：高 30–34px，浅灰胶囊，图标与文字同排。
- 按压：横向轻微拉伸、纵向压缩，释放回弹；避免仅改变背景色。

### 4.4 导航栏与 Tab

- 系统导航表现为**浮岛式**结构，视觉上脱离页面底边，依赖模糊和圆角形成悬浮感。
- 全局 Tab 优先用分段胶囊：灰底凹槽 + 白色滑块 + 深色文字；高约 40px，无下划线。
- 页面内分类使用横向滚动 chips；激活态为高对比填充，不做 M3 的 3dp 底边指示条。
- 图标不能依赖普通底栏 active 椭圆；更接近“白色/彩色圆角方块图标漂浮在 Dock 上”。

### 4.5 列表

- 列表不是全宽行 + 分隔线，而是 8–12px 间隔的独立圆角卡。
- 单卡结构：左侧状态竖线/图标 → 主标题 → 次级元信息 → 可选操作 chips；右侧放圆形复选/进入箭头。
- 列表卡内部 padding 约 16–20px；标题 16–18px/600，元信息 13–14px/400。
- 复杂信息可用点状分隔线，不使用高对比实线。

### 4.6 弹窗

> 未取得 ColorOS 17 标准确认框的正面官方截图。以下是按同一材质体系给出的实现规范，不是官方尺寸。

- 居中卡宽 `calc(100% - 40px)`，最大 360px；内边距 24px；圆角 28px。
- 标题 20–22px/700，正文 14–16px/400；按钮为底部两枚等宽胶囊。
- 遮罩为低饱和黑 + 8–12px 模糊；弹窗本体不靠重阴影，靠材质白和背景失焦分层。

### 4.7 底部面板

- 顶部圆角 28–32px，几乎贴满宽度，顶部留 8–12px 让下层可见。
- 32×4px 拖拽柄；内容区沿用 16–28px 卡片和胶囊按钮。
- 关闭/设置可为面板底部的悬浮圆形按钮；背景使用 20–32px 模糊。
- 打开动效以底部为锚点连续上移，避免“渐显一个已经画好的整页”。

### 4.8 开关

> 官方素材未给出可量测的正视开关；以下按 ColorOS 胶囊/柔性语言推导。

- 尺寸建议 52×32px，thumb 26px；触控命中区至少 44×44px。
- 开启：主题色轨道 + 白色 thumb + 轻微内高光；关闭：低对比灰轨道。
- 按压时 thumb 横向拉伸至约 1.12–1.18 倍，释放回弹；不做 M3 水波纹 state layer。

### 4.9 滑块

- 轨道 4–6px，thumb 18–20px；有效触控高度 44px。
- 音频进度常用“胶囊容器包住轨道”的形态，而不是裸露直线。
- 已填充段使用主题色，thumb 外围可有 8–16px 柔光；拖拽时 thumb 轻微放大。
- 系统控制中心的亮度/音量是纵向控制条，前端若模拟系统面板应支持竖直方向。

### 4.10 通知与流体云

- 收起态是动态胶囊，展开态是大圆角卡片；结构连续，不是两个互不相关组件。
- 深色场景：半透明黑/紫烟玻璃、内容色溢出、1px 内侧高光、底部或边缘彩光。
- 卡片内常见三层：状态/图标与标题 → 时间/地点/进度 → 1–2 个内嵌胶囊操作。
- 官方行为：点击胶囊展开卡片，点击空白收起；锁屏上可收纳、横滑切换、上滑成列表。
- 前端可用固定顶部的 `island` 容器 + `grid-template-rows: 0fr → 1fr`/WAAPI 高度动画；展开时同步做圆角从 999px 到 28px 的插值。

## 5. 可量测参数

### 5.1 明确官方值

| 项目 | 值 | 说明 |
|---|---|---|
| 字体 | OPPO Sans 4.0 | 官方字体文章；大字号重表现、中字号重阅读、小字号重识别 |
| 官网浅色背景 | `#F0F1F2` | ColorOS 17 官网内联 CSS 明示 |
| 渲染优化 | 负载最高 -30%，渲染内存最高 -25% | 官方全球新闻稿 |
| 文本基色 | 约 `rgba(0,0,0,.95)` | 官网 Logo/正文使用的黑色透明度 |

### 5.2 截图测量（近似，非官方 token）

按手机屏宽归一化到 390px：

| 项目 | 建议值 |
|---|---|
| 页面左右 inset | 20–24px |
| 圆形图标按钮 | 40–44px |
| 主/次按钮高度 | 40–44px |
| 小 chips 高度 | 30–34px |
| 卡片间距 | 10–12px |
| 卡片内边距 | 16–20px |
| 列表卡圆角 | 16–20px |
| 功能卡圆角 | 24–28px |
| Hero/面板圆角 | 28–32px |
| 分段 Tab 高度 | 40px |
| 顶部标题 | 28–32px / 34–38px line-height / 700 |
| 卡片标题 | 18–22px / 24–30px / 700 |
| 正文 | 15–16px / 22–24px / 400 |
| 次级信息 | 13–14px / 18–20px / 400 |

### 5.3 色彩抽样

- 主蓝：`#1C99FE`（官方 AI 空间截图高频蓝色像素）。
- 成功绿：`#40B24E`（官方行程卡按钮抽样）。
- 行动橙：`#FF6400`（官方行程卡按钮抽样）。
- 浅灰底：`#F0F1F2`（官方网页 CSS）。
- 浅色卡：接近 `#FFFFFF`，靠背景灰与 1px 内高光分层。
- 暗色不是纯黑平铺：推荐 `#09090B` 基底 + 紫/蓝/橙环境光 + `rgba(24,22,31,.62)` 烟玻璃。

### 5.4 材质与光影

- 浅色普通卡：不透明白，阴影极弱：`0 1px 0 rgba(255,255,255,.7) inset, 0 8px 24px rgba(16,24,40,.06)`。
- 浅色悬浮控件：`rgba(255,255,255,.70)` + `blur(18–24px)` + 1px 白边。
- 暗色烟玻璃：`rgba(24,22,31,.62)` + `blur(24–32px) saturate(1.15)` + `rgba(255,255,255,.10)` 边。
- 凝光：用伪元素径向渐变、`filter: blur()`、低透明度彩色 shadow 实现；不要给文字加光。
- 玻璃只用于顶部浮动控件、底部面板、流体云和少量媒体卡；正文列表保持不透明以保证可读性与滚动性能。

### 5.5 动效节奏

> 官方只给出行为原则，没有公开毫秒值；下表是前端建议值。

| 场景 | 时长 | 曲线/行为 |
|---|---|---|
| 按压反馈 | 90–140ms | 快速压缩；释放 180–260ms 回弹 |
| Switch / chip | 160–220ms | 弹性 cubic-bezier + 小幅过冲 |
| 胶囊展开卡片 | 260–360ms | 宽、高、圆角同步插值 |
| Bottom Sheet | 320–420ms | 底部锚点 + 轻微过冲 |
| 页面形态切换 | 360–480ms | 共享元素/位置连续，不做纯 fade |

- 按压可用 `scaleX(1.03) scaleY(.94)`；回弹不宜超过 2–4% 过冲。
- 手势驱动动画应读取 pointer 速度，映射到展开距离/时长并设上限，避免机械固定时长。
- 必须提供 `prefers-reduced-motion`：关闭位移与过冲，仅保留 100–150ms 透明度变化。

## 6. 与 Material 3 的结构性差异

| 结构维度 | Material 3 | ColorOS 17 | 前端含义 |
|---|---|---|---|
| 顶部层级 | 固定 Small/Medium Top App Bar，标题与操作在同一容器 | 无固定实体栏；圆形玻璃操作悬浮，标题进入滚动内容 | 不要给 Header 永久背景和底边 |
| 底部导航 | 80dp Navigation Bar，固定容器 + active indicator | 浮岛/漂浮图标，脱离页面底边 | 改成悬浮胶囊或 Dock，保留 safe-area |
| 卡片 | Elevated/Filled/Outlined，默认 12dp，靠 tonal/elevation 分层 | 16–32px 无边框卡，靠白度、留白、模糊、光分层 | 删除统一 12px 半径和 elevation 阶梯 |
| 按钮 | Filled/Tonal/Outlined/Text 四类语义 | 主/中性胶囊 + 圆形玻璃图标，默认不用 outline | 建立 solid/neutral/glass 三类即可 |
| Tab | 文本 Tab + 底边 indicator | 分段胶囊 + 滑动白色 thumb；分类用 chips | 将 underline Tab 改成 segment |
| 列表 | 通常全宽 row + divider | 独立圆角卡 + 状态竖线 + chips | 不要全宽下划线列表 |
| FAB | 独立 56/80/96dp 形状 | 贴底浮动胶囊、可展开为面板/操作组 | FAB 应参与形变，不是圆点悬浮物 |
| 弹层 | Dialog 28dp；Bottom Sheet 常带标准 scrim | 同样大圆角，但更强调烟玻璃、浮圆按钮、内容卡 | 材质与控件关系要重写 |
| 状态反馈 | 水波纹/state layer 覆盖透明度 | 几何压缩、拉伸、回弹 + 触控光 | 必须改交互形变 |
| 动效语法 | 标准化 duration/easing token，组件各自过渡 | 连续空间形变，跟手势速度/强度响应 | 用 FLIP/共享元素/速度映射 |
| 颜色体系 | 动态 tonal palette，容器色明确分角色 | 内容色从壁纸/图片/状态溢出，强调凝光与通透 | 需要区分“主题色”和“内容环境色” |

M3 对照来源：  
https://m3.material.io/components/navigation-bar/overview · https://m3.material.io/components/cards/overview · https://m3.material.io/components/buttons/overview · https://m3.material.io/components/tabs/overview · https://m3.material.io/components/bottom-sheets/overview · https://m3.material.io/styles/motion/easing-and-duration/overview

## 7. CSS Design Tokens（6 组，light/dark）

```css
/* 1. Color */
:root {
  color-scheme: light;
  --cos-bg: #f0f1f2;
  --cos-bg-deep: #e8e9eb;
  --cos-surface: #ffffff;
  --cos-surface-muted: #f3f4f6;
  --cos-text: rgba(0, 0, 0, .95);
  --cos-text-secondary: #6e7075;
  --cos-text-tertiary: #9a9ca1;
  --cos-accent: #1c99fe;
  --cos-accent-pressed: #087fe3;
  --cos-success: #40b24e;
  --cos-warning: #ff6400;
  --cos-danger: #ff453a;
  --cos-on-accent: #ffffff;
}
.theme-dark {
  color-scheme: dark;
  --cos-bg: #09090b;
  --cos-bg-deep: #111116;
  --cos-surface: #17161d;
  --cos-surface-muted: #211f28;
  --cos-text: rgba(255, 255, 255, .95);
  --cos-text-secondary: #a6a4ad;
  --cos-text-tertiary: #74727c;
  --cos-accent: #53b5ff;
  --cos-accent-pressed: #2b9df2;
  --cos-success: #57c86a;
  --cos-warning: #ff7b2e;
  --cos-danger: #ff5a52;
  --cos-on-accent: #071018;
}

/* 2. Typography */
:root {
  --cos-font-sans: "OPPO Sans 4.0", "OPPOSans", -apple-system, BlinkMacSystemFont, sans-serif;
  --cos-font-display: 700 clamp(40px, 10vw, 56px)/1.04 var(--cos-font-sans);
  --cos-font-h1: 700 32px/1.16 var(--cos-font-sans);
  --cos-font-h2: 700 24px/1.25 var(--cos-font-sans);
  --cos-font-title: 600 18px/1.33 var(--cos-font-sans);
  --cos-font-body: 400 16px/1.5 var(--cos-font-sans);
  --cos-font-label: 500 14px/1.4 var(--cos-font-sans);
  --cos-font-caption: 400 12px/1.33 var(--cos-font-sans);
  --cos-tracking-display: -.025em;
  --cos-tracking-body: 0;
}

/* 3. Spacing & Shape */
:root {
  --cos-space-1: 4px;
  --cos-space-2: 8px;
  --cos-space-3: 12px;
  --cos-space-4: 16px;
  --cos-space-5: 20px;
  --cos-space-6: 24px;
  --cos-space-8: 32px;
  --cos-space-10: 40px;
  --cos-page-x: 20px;
  --cos-section-gap: 32px;
  --cos-card-gap: 10px;
  --cos-radius-xs: 12px;
  --cos-radius-sm: 16px;
  --cos-radius-md: 20px;
  --cos-radius-lg: 28px;
  --cos-radius-xl: 32px;
  --cos-radius-pill: 999px;
  --cos-radius-sheet: 32px 32px 0 0;
}

/* 4. Material, Border & Light */
:root {
  --cos-material-thin: rgba(255, 255, 255, .62);
  --cos-material: rgba(255, 255, 255, .78);
  --cos-material-thick: rgba(255, 255, 255, .92);
  --cos-blur-sm: 12px;
  --cos-blur-md: 20px;
  --cos-blur-lg: 30px;
  --cos-border: rgba(15, 18, 25, .06);
  --cos-border-glass: rgba(255, 255, 255, .62);
  --cos-highlight: inset 0 1px 0 rgba(255, 255, 255, .72);
  --cos-shadow-card: 0 8px 24px rgba(16, 24, 40, .06);
  --cos-shadow-float: 0 10px 30px rgba(16, 24, 40, .10);
  --cos-focus: 0 0 0 2px var(--cos-bg), 0 0 0 4px var(--cos-accent);
  --cos-glass-saturate: 1.18;
}
.theme-dark {
  --cos-material-thin: rgba(24, 22, 31, .50);
  --cos-material: rgba(24, 22, 31, .64);
  --cos-material-thick: rgba(32, 29, 40, .82);
  --cos-border: rgba(255, 255, 255, .08);
  --cos-border-glass: rgba(255, 255, 255, .12);
  --cos-highlight: inset 0 1px 0 rgba(255, 255, 255, .12);
  --cos-shadow-card: 0 10px 32px rgba(0, 0, 0, .24);
  --cos-shadow-float: 0 14px 40px rgba(0, 0, 0, .32);
}

/* 5. Motion */
:root {
  --cos-dur-instant: 80ms;
  --cos-dur-fast: 140ms;
  --cos-dur-base: 220ms;
  --cos-dur-slow: 360ms;
  --cos-dur-sheet: 420ms;
  --cos-ease-flow: cubic-bezier(.22, 1, .36, 1);
  --cos-ease-soft: cubic-bezier(.2, .8, .2, 1);
  --cos-ease-spring: linear(0, .18 7%, .48 15%, .75 24%, .92 36%, 1.02 50%, 1.01 65%, 1 100%);
  --cos-press-x: 1.035;
  --cos-press-y: .94;
  --cos-motion-lift: 8px;
}
@media (prefers-reduced-motion: reduce) {
  :root {
    --cos-dur-fast: 100ms;
    --cos-dur-base: 140ms;
    --cos-dur-slow: 150ms;
    --cos-dur-sheet: 150ms;
    --cos-press-x: 1;
    --cos-press-y: 1;
    --cos-motion-lift: 0px;
  }
}

/* 6. Component Metrics */
:root {
  --cos-control-sm: 32px;
  --cos-control-md: 40px;
  --cos-control-lg: 48px;
  --cos-icon-btn: 44px;
  --cos-nav-h: 64px;
  --cos-tab-h: 40px;
  --cos-card-pad: 18px;
  --cos-list-row-min: 72px;
  --cos-switch-w: 52px;
  --cos-switch-h: 32px;
  --cos-switch-thumb: 26px;
  --cos-slider-track: 5px;
  --cos-slider-thumb: 20px;
  --cos-sheet-handle: 32px 4px;
  --cos-safe-bottom: calc(12px + env(safe-area-inset-bottom));
  --cos-content-bottom: calc(80px + env(safe-area-inset-bottom));
}
```

## 8. 组件实现建议

### 8.1 基础卡与按钮

```css
.cos-card {
  background: var(--cos-surface);
  border-radius: var(--cos-radius-lg);
  padding: var(--cos-card-pad);
  box-shadow: var(--cos-highlight), var(--cos-shadow-card);
}
.cos-glass {
  background: var(--cos-material);
  border: 1px solid var(--cos-border-glass);
  -webkit-backdrop-filter: blur(var(--cos-blur-md)) saturate(var(--cos-glass-saturate));
  backdrop-filter: blur(var(--cos-blur-md)) saturate(var(--cos-glass-saturate));
  box-shadow: var(--cos-highlight);
}
.cos-btn {
  min-height: var(--cos-control-md);
  padding-inline: 20px;
  border: 0;
  border-radius: var(--cos-radius-pill);
  font: 600 15px/1 var(--cos-font-sans);
  transition: transform var(--cos-dur-fast) var(--cos-ease-spring),
              background-color var(--cos-dur-fast) var(--cos-ease-soft);
}
.cos-btn:active { transform: scaleX(var(--cos-press-x)) scaleY(var(--cos-press-y)); }
.cos-btn--primary { background: var(--cos-accent); color: var(--cos-on-accent); }
.cos-btn--neutral { background: var(--cos-surface-muted); color: var(--cos-text); }
```

### 8.2 分段 Tab

```css
.cos-tabs {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 2px;
  height: var(--cos-tab-h);
  padding: 3px;
  border-radius: var(--cos-radius-pill);
  background: var(--cos-surface-muted);
}
.cos-tab[aria-selected="true"] {
  background: var(--cos-surface);
  border-radius: var(--cos-radius-pill);
  box-shadow: 0 1px 3px rgba(0, 0, 0, .08);
}
```

### 8.3 流体云

```css
.cos-island {
  position: fixed;
  inset-block-start: calc(10px + env(safe-area-inset-top));
  inset-inline: 0;
  margin-inline: auto;
  width: min(320px, calc(100% - 40px));
  border-radius: var(--cos-radius-pill);
  background: var(--cos-material-thick);
  -webkit-backdrop-filter: blur(var(--cos-blur-lg)) saturate(1.2);
  backdrop-filter: blur(var(--cos-blur-lg)) saturate(1.2);
  box-shadow: var(--cos-highlight), var(--cos-shadow-float);
  transition: width var(--cos-dur-slow) var(--cos-ease-flow),
              border-radius var(--cos-dur-slow) var(--cos-ease-flow);
}
.cos-island[data-expanded="true"] {
  width: min(360px, calc(100% - 32px));
  border-radius: var(--cos-radius-lg);
}
```

实现时优先使用 FLIP 或 Web Animations API 记录胶囊/卡片的起止矩形，避免同时触发布局、模糊和滤镜的大面积重绘。

### 8.4 风险与取舍

- `backdrop-filter` 在低端 Android WebView 上开销高：只对固定层和弹层使用，不用于长列表内每张卡。
- 深色烟玻璃必须保证正文对比度；画面复杂时增加 `rgba(0,0,0,.35–.5)` 底层，不用纯模糊硬扛。
- 动效不能全量套 spring；仅按压、弹层、流体云使用回弹，页面导航保持方向和连续。
- 不以“玻璃”替代信息层级：普通设置页、表单页仍以白卡和留白为主。
- 首屏落地的优先级应为：卡/按钮/分段 Tab → 页面壳层 → 开关和滑块 → 流体云/底部面板 → 全站动效。

### 8.5 图标语言

- 字形：几何实心为主，勾/叉/箭头用 2–2.3px 圆头描边；不使用 Material 的细线图标。
- 容器：顶栏动作用 40–44px 白色玻璃圆钮；chips 内图标裸用，不加彩色胶囊底座。
- 高频符号：菜单为两条不等长横线（上长下短），更多为竖排三点；关闭/返回为圆头粗线。
- 完整规范、证据与开源字形映射见 `docs/research/vendor-icon-language.md`。

## 9. 实现规范校准（2026-12-14）

### 9.1 OPPO 是否有公开 HIG

截至本次调研，OPPO 没有像 vivo 那样公开一套覆盖全部系统控件的 HIG / UI Kit 站点：

- 官方公开内容主要是 ColorOS 17 官网、使用手册、OPPO Sans 4.0 字体说明、开发者文档中心和主题/InstantWeb 能力文档。
- 官方设计中心未公开系统组件的完整 dp、字号、色值表；因此不能把网上流传的数值直接称为“OPPO 官方 token”。
- 但社区项目 **COUI 17** 明确按真机 ColorOS V17.0.0（OnePlus PLK110，1272×2772）反推系统组件，并给出了资源名、密度、像素测量与 Compose 实现，可信度高于凭空猜测，仍应标注为社区实测而非官方规范。

COUI 参考：

- 实现规范：<https://costben.github.io/coui17/zh_CN/guide/specification>
- 颜色系统：<https://costben.github.io/coui17/zh_CN/guide/colors>
- 文本样式：<https://costben.github.io/coui17/zh_CN/guide/textstyles>
- 圆角与形状：<https://costben.github.io/coui17/zh_CN/guide/squircle>

### 9.2 可直接采用的实测值

| 项目 | COUI 记录 / 实测值 | 用途 |
|---|---|---|
| 主色 primary | `#3482FF`（浅色）；`#277AF7`（深色） | 主按钮、选中态、进度 |
| 页面背景 background | `#FFFFFF`（浅色）；`#242424`（深色） | Scaffold / 页面底色 |
| 表面 surface | `#F7F7F7`（浅色）；`#000000`（深色） | 次级表面 |
| 卡片 surfaceContainer | `#FFFFFF`（浅色）；`#242424`（深色） | 设置卡、列表卡 |
| 次级文本 | `#8C93B0`（浅色） | 元信息 |
| 分割线 | `#E0E0E0`（浅色） | 行分隔 |
| 一级页大标题 | `32dp` 展开 / `24dp` 折叠 / 有副标题时 `18dp`，Semibold 600 | TopAppBar |
| 二级页小标题 | `18dp`，Medium 550 | SmallTopAppBar |
| 顶栏动作按钮 | `40dp`；相册密度 3.53125 px/dp 下约 141px | 圆形图标按钮 |
| 底部悬浮导航 | `56dp` 胶囊 | 主 Tab 页 |
| 分组卡圆角 | `24dp`，Lp 超椭圆 n≈2.5 | 设置列表 / 卡片 |
| 弹出面板圆角 | `28dp`，Lp 超椭圆 | 菜单 / 级联面板 |
| TabRow | 标准 42dp 高 / 12dp 圆角；Contour 45dp 高 / 8dp 圆角 | 页签 / 分段控制 |
| 开关轨道 | 约 46×27px，thumb 19px（预览按 44–52px 胶囊实现） | 设置开关 |

注意：顶栏标题使用固定 dp，不跟随系统字体缩放；正文才跟随 sp。预览是 Web 组件，不能直接复用 sp/dp，但应保持相对比例。

### 9.3 六色功能语义

ColorOS 17 设置页与一级入口采用 6 组功能色，而不是全站紫色：

| 色系 | 语义 | 浅色 |
|---|---|---|
| Blue | 核心主干、连接流转、账号身份 | `#0080FF` |
| Orange | 外观个性化、交互体验、创作与正向反馈 | `#FF7700` |
| Yellow | 光感显示、星标珍藏、热点与特色探索 | `#FFB200` |
| Green | 应用行为、对话通信、空间定位、资源状态 | `#00BD13` |
| Red | 强情感 / 高警示，极度克制 | `#EB3B2F` |
| Neutral | 系统更新、关于本机、杂项兜底 | `#5C6066` |

预览中的功能色使用这一套；紫色不再作为品牌主色或默认渐变。

### 9.4 本次实现修正

1. ColorOS 主色从 `#1C99FE` / 紫色副色统一为 `#3482FF`，功能色按六色语义使用。
2. 删除顶栏 `COLOROS 17` 胶囊 kicker、`Fluid workspace` 等营销式副标题。
3. 大标题按 32dp / 600 字重实现；二级页标题按 18dp / 550 字重实现。
4. 顶栏操作钮统一为 40px 白色玻璃圆形按钮；底部 Dock 为悬浮胶囊，选中态为白色胶囊 + 蓝色图标。
5. 列表卡按 24px 圆角；原每张卡的左侧彩色竖线保留，但改用蓝 / 绿 / 橙功能色。
6. 分段 Tab 改为标准灰底胶囊 + 白色滑块；取消原先的紫色液体尾巴。
7. 深色模式改用 `#1E1E1E` 级背景与烟玻璃，而不是紫色暗底。
8. 隐私/风险提示：COUI 是社区实测项目，不是 OPPO 官方设计系统；页面标注仍应使用“实现近似 / 社区实测”而非“官方 token”。
