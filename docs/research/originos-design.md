# OriginOS 7 设计语言与组件实现调研

调研日期：2026-12-14  
范围：OriginOS 7 中国大陆版/全球版官网、vivo 开放平台文档、vivo 官网社区。目标不是复刻系统，而是提炼可用于 Web 前端的结构、材质和动效语言。

## 1. 结论：它是什么风格

OriginOS 7 的核心不是“毛玻璃 + 彩色渐变”，而是 **以光为线索、以内容背景为光源的动态材质系统**：

- **光影美学**：光随环境、时间和交互变化；白昼清晰，夜间柔和深邃。
- **动态透彩材质**：真实、自然、柔和三档；同一组件按背景明暗和场景切材质强度。
- **液态/弹性动效**：形变、聚合、分离、回弹，强调跟手和可打断，不只是入场淡入。
- **舒适智能**：状态表达统一、低刺激，AI（蓝心小V）以组件/卡片进入系统，而不是独立聊天壳。
- **原子化**：核心信息零层级前置为 2×2、4×2、4×4 组件；20dp 圆角、14dp 安全边距。

官方关键词证据：

| 关键词 | 官方表述 | 来源 |
|---|---|---|
| 光影美学 | “以光影为线索，重新塑造原系统的视觉与体验” | [OriginOS 7 简介](https://www.vivo.com.cn/service/questions/all?categoryId=170&questionId=2192) |
| 动态透彩材质 | “真实、自然、柔和，三档界面质感” | [OriginOS 7 中国官网](https://www.vivo.com.cn/originos) |
| 液态动效 | “材质在指尖流动，液态动效丝滑跟手” | [OriginOS 官方社区](https://bbs.vivo.com.cn/newbbs/thread/39780154) |
| 空间模糊/光学语言 | “空间体系模糊材质、光学设计语言、边缘光、细节弥散光” | [官方社区：内置应用设计升级](https://bbs.vivo.com.cn/newbbs/thread/39797725) |
| 原子动效 | “一镜到底”“交互可打断” | [OriginOS 7 简介](https://www.vivo.com.cn/service/questions/all?categoryId=170&questionId=2192)、官网 |
| 原子组件 | 2×2、4×2、4×4；20dp 圆角（平滑圆角 60%）；安全边距 14dp | [原子组件视觉规范](https://dev.vivo.com.cn/documentCenter/doc/835) |

## 2. 证据索引

截图位于 `../../.research/os-research/originos/`。官方值优先；标“测量”的数值来自 346×700 的官方 UI 截图，按约 360dp 宽屏估算，不应当作系统源码值。

| 证据 | 类型/来源 | 可证明内容 |
|---|---|---|
| `01-originos7-hero.png` | [全球官网首屏](https://www.vivo.com/en/originos) | 品牌基调、暗底光晕、细字标 |
| `31-cn-hero-screen-3.png` | [中国官网页面资产](https://www.vivo.com.cn/originos) | 主页、玻璃组件、图标、搜索胶囊、Dock |
| `29-cn-hero-screen-1.png` | 同上 | 浮动应用壳层、顶部操作区、底部 Tab、背后堆叠卡片 |
| `33-cn-hero-screen-5.png` | 同上 | 分段 Tab、内容卡、2-up 信息卡、蓝色强调卡 |
| `34/35/36-cn-material-*.png` | 同上 | 真实/自然/柔和三档透彩材质 |
| `37-cn-immersive-day.png`、`38-cn-immersive-night.png` | 同上 | 昼夜氛围、图标/组件层次 |
| `23-atomic-size-spec.png` 等 | [原子组件视觉规范](https://dev.vivo.com.cn/documentCenter/doc/835) | 20dp 圆角、14dp 安全边距、图标/标题规格 |
| `50-community-compass-ui.png` | [官方社区](https://bbs.vivo.com.cn/newbbs/thread/39797725) | 圆形仪器语言、浮动分段控件、弥散光 |
| `51-community-recorder-ui.png` | 同上 | 顶栏、下划线 Tab、圆形操作按钮 |
| `52-community-calculator-ui.png` | 同上 | 珠圆按钮、柔和投影、红色功能强调 |
| `53-community-phone-ui.png` | 同上 | 玻璃圆形按钮、半透明胶囊、边缘光 |
| `57/58-official-liquid-tab-*.png` | [官方液态动效视频抽帧](https://bbs.vivo.com.cn/newbbs/thread/39780154) | 底部 Tab 选中块形变、液态移动 |
| `59-official-context-menu-glass.png` | 同上 | 长按菜单、玻璃分层、图标列表 |
| `60/61/63-cn-light-*.png` | [官网动态光视频抽帧](https://www.vivo.com.cn/originos) | 点触光、媒体玻璃卡、滑块 |
| `64/65-official-*.png` | [OriginOS 7 通知体验视频抽帧](https://bbs.vivo.com.cn/newbbs/thread/39818660) | 锁屏通知、通知中心层级、时间/头像/折叠 |
| `67-official-notification-settings-dialog.png` | 同上 | 居中玻璃弹窗、全宽主/次按钮 |
| `68-official-settings-switches-list.png` | 同上 | 设置列表、分组卡、蓝色开关 |

![OriginOS 7 主页组件](../../.research/os-research/originos/31-cn-hero-screen-3.png)

![浮动应用壳层](../../.research/os-research/originos/29-cn-hero-screen-1.png)

![分段 Tab 与卡片](../../.research/os-research/originos/33-cn-hero-screen-5.png)

![动态透彩材质：真实/自然/柔和](../../.research/os-research/originos/34-cn-material-real.png)

## 3. 视觉参数

### 3.1 颜色：内容驱动，不是固定主题色

- 底色不是单一灰：浅色界面常用 `#F2F2F4` 附近的冷灰白；深色主屏接近 `#0A0C12`，局部被蓝紫/暖橙光晕染色。
- 强调色服务功能：System Blue `≈#008EFB`（开关/下载/主操作）、红 `≈#FF3B30`（录音/挂断/计算器 AC）、绿 `≈#22C55E`（通话）。
- 大面积彩色来自壁纸、动态光、AI 内容，而不是给所有组件都上高饱和底色。
- 文字保持中性黑/白；玻璃层上的白字加 1px 内高光，不能只靠阴影。
- 测量结论：浅色内容面约 92%–100% 不透明；玻璃导航/悬浮层约 18%–52% 不透明，强材质档更高。

### 3.2 圆角与形状

| 对象 | 建议 | 依据 |
|---|---|---|
| 原子组件 | `20dp`，平滑圆角 60% | **官方值**，视觉规范 |
| 普通卡/列表组 | `16–20px` | 截图测量 |
| 主卡/英雄卡 | `24px` | 截图测量 |
| 底部面板/弹窗 | `28–32px` | 截图测量 + 弹窗截图 |
| 胶囊按钮/Tab | `999px` | 截图 |
| 小图标底 | `10–12px`；图标本体圆角 `4dp` | 图标本体为官方值 |

实现上不要所有元素都 28px：OriginOS 的层级感来自 **大卡更圆、内层小块更小**，不是统一超大圆角。

### 3.3 间距与尺寸

- 8pt 主网格；常用 `4/8/12/16/20/24/32px`。
- 页面左右安全边距：`16–20px`；卡片内边距：`16px`，大卡 `20–24px`。
- 顶栏：`52–56px`；图标触控目标：Web 建议 `44px` 起。
- 底部浮动导航：`52–56px` 高，胶囊容器；系统 Dock 更高，约 `72–80px`。
- 列表行：`56px` 左右；通知卡：折叠约 `56–64px`，展开更高。
- 原子组件：安全边距 `14dp`；标题 12 字号、65 字重；图标 14×14dp、圆角 4dp、图标与标题间距 6dp（均官方）。

### 3.4 字体层级

系统中文观感是紧凑、低字重正文 + 高字重数字/标题对比。官网和组件中大量使用粗体大数字作为视觉锚点。

建议 Web 字体栈：`"vivo Sans", "vivo Sans EN", "PingFang SC", "Noto Sans CJK SC", system-ui, sans-serif`。官方未在本次资料中给出完整 Web 字体表，以下为组件实现建议：

| 角色 | 字号/行高 | 字重 |
|---|---|---|
| Display（时钟/大数字） | 32–48 / 1.05 | 700 |
| Page Title | 24–28 / 1.18 | 700 |
| Section Title | 20–22 / 1.25 | 650 |
| Card Title | 16–18 / 1.3 | 600 |
| Body | 14–15 / 1.55 | 400 |
| Label/Tab | 12–13 / 1.35 | 500–600 |
| Caption | 11–12 / 1.35 | 400 |
| 原子组件标题 | 12 / 1.3 | 65（官方，CSS 近似 650） |

### 3.5 材质：三层着色 + 光学边缘

官方描述集中在“空间体系模糊材质、光学设计语言、边缘光、点触光、弥散光、按钮投影”。可拆成四层：

1. **背景折射层**：`backdrop-filter: blur(20–32px) saturate(150%–180%)`。
2. **三层色调层**：高光色 + 中间透彩色 + 底部暗色调，使用 2–3 个 radial/linear gradient。
3. **边缘光层**：`inset 0 1px 0 rgba(255,255,255,.7)`，外加 1px 半透明描边；局部可叠加上缘亮线。
4. **弥散光层**：卡片后方大半径低透明 radial-gradient，或 `box-shadow` 与伪元素光斑；不要用硬阴影模拟玻璃厚度。

实测视觉规律：
- 非交互内容卡：高不透明度，优先保证文字可读性。
- 导航、Dock、弹窗、媒体卡：更高模糊、更低不透明度、明显边缘光。
- 深色背景上使用“亮边 + 暗底”，浅色背景上使用“白边 + 冷灰透彩”。

### 3.6 动效

**官方值**（原子组件动效规范）：

| 场景 | 参数 |
|---|---|
| 状态切换总时长 | 建议 `200–800ms` |
| 次级页 A 退出 | `scale 100%→65%`，`550ms`，`cubic-bezier(.25,.10,.25,1)` |
| A 页 alpha | `100%→0`，`250ms`，同上 |
| 次级页 B 进入 | `scale 145%→100%`，`550ms`，同上 |
| B 页 alpha | `0→100%`，`400ms`，`cubic-bezier(.54,0,.38,1)` |
| 同级状态切换 | alpha `300ms`，`cubic-bezier(.25,.10,.25,1)` |
| 新内容出现 | `scale 50%→100%`、alpha `300ms`，`cubic-bezier(.25,.10,.14,1)` |

官方还强调首帧可打断、跟手、聚合/分离、液体形变和弹性回弹。实现建议：
- 普通 UI 用 `transform`/`opacity`，不要动画 `backdrop-filter`。
- Tab 指示器用 FLIP 计算位置，再以“跟手位移 + 松手弹簧”结束。
- 页面进入不要只做 fade；主轴用 `scale(0.96→1) + translateY(8→0) + opacity`，时长 300–420ms。
- 复杂弹性可用 Web Animations API 的弹簧参数；建议起点 `mass=1, stiffness=260, damping=26`，按手势速度注入初速度。此为**实现建议，不是官方值**。
- 提供 `prefers-reduced-motion` 降级为 160–200ms 淡入/淡出。

## 4. 组件结构

| 组件 | 可见结构特征 | 前端实现建议 |
|---|---|---|
| 页面壳层 | 背景是完整壁纸/内容，前景像悬浮的圆角画布；顶栏、底部 Dock/Tab 不与内容同色 | `.os-shell` 保留 bleed 背景；主内容 `border-radius: 28px 28px 0 0` 或留 12–16px 外边距；玻璃层只用于壳层，不包整页 |
| 卡片 | 大卡 24px、小卡 16–20px；大数字 + 小标签；卡内可以有 2-up 子卡 | 2 级层级即可；标题 12–13px，主值 28–36px；避免每张卡都玻璃化 |
| 按钮 | 主要 CTA 是胶囊；工具按钮是 40–44px 圆形玻璃/白底；计算器按钮珠圆且带柔和投影 | `min-height:44px`；`border-radius:999px`；按下 `scale(.96)`；danger 用红，success 用绿，其余中性 |
| 顶栏导航 | 左返回圆钮 + 标题 + 右侧单/双圆钮；透明或玻璃底，不使用重阴影 | 48–56px；标题 18–20px；图标按钮 40–44px；滚动后只增加轻微 blur/描边，不做实心顶栏跳变 |
| Tab | 两套：灰色胶囊分段 Tab（白药丸选中）；文字下划线 Tab（红色短线选中） | 3–5 项优先；分段 Tab 用滑动白药丸；下划线 Tab 用滑动短线；点击/滑动均支持 |
| 列表 | 分组白卡；行高 56px；左图标、主标题、次文案、右侧开关/箭头；分隔线极轻 | 列表组 `radius:20px; overflow:hidden`；行间使用 `1px hairline` 或仅留白；开关右对齐 |
| 弹窗 | 居中浮层，28px 圆角，背景压暗并模糊；标题小、正文短；主次按钮都接近全宽 | 主按钮 44–48px 蓝胶囊；次按钮浅灰胶囊；圆角 28px；不要直角或窄按钮 |
| 底部面板 | 同一玻璃语法向底部展开；顶部拖拽条、分组区块、圆角顶边 | `border-radius:28px 28px 0 0`；`max-height:min(86vh,720px)`；使用 `sheet` 滑入 + scrim 淡入；拖拽把手 40×4px |
| 开关/滑块 | 开关是 44×26px 左右蓝色胶囊 + 白色圆钮；滑块是 48–56px 高玻璃胶囊 + 大圆钮，红色用于关机等破坏性操作 | 开关轨道 44×26、钮 22；滑块 `input[type=range]` 自定义 8px 轨 + 24px 钮，外层 48px 触控高；拖拽使用 pointer capture |
| Jovi/原子组件 | 2×2、4×2、4×4；标题在左上角；不加红点、不做广告；有加载/未授权/未登录/异常状态 | 用 CSS Grid `grid-template-columns: repeat(4,1fr)`；小卡 span 2、中卡 span 2、宽卡 span 4；卡片内只放一个核心动作 |
| 通知 | 锁屏/通知中心是半透明堆叠卡片；头像/应用图标 + 标题 + 正文 + 时间 + 展开/关闭；重要通知单独分组 | 卡片 16–20px 圆角；外层 1px 高光；分组标题 12px；列表支持堆叠、展开、左滑操作 |

![圆形仪器与浮动分段控件](../../.research/os-research/originos/50-community-compass-ui.png)

![Tab 与圆形操作按钮](../../.research/os-research/originos/51-community-recorder-ui.png)

![通知中心堆叠卡](../../.research/os-research/originos/65-official-notification-center-list.png)

![玻璃弹窗](../../.research/os-research/originos/67-official-notification-settings-dialog.png)

## 5. 与 Material 3 的结构性差异

这里只比较结构，不比较品牌色：

| 维度 | Material 3 | OriginOS 7 |
|---|---|---|
| 表面系统 | color roles + tonal elevation，组件有稳定的 surface/container 色 | 背景内容参与取色；玻璃层按背后明暗、时间、内容动态改变，属于“环境驱动 surface” |
| 层级/高度 | elevation 主要靠 tonal surface + shadow | 层级主要靠 blur、折射、边缘光、内外高光、弥散光；阴影是辅助 |
| 壳层 | 全宽 top app bar、navigation bar，结构边界清楚 | 浮动胶囊 Tab/Dock、圆角悬浮画布、顶栏常与背景融合，边界更软 |
| 形状 | shape scale 常见 4/8/12/16/28；标准圆角 | 连续圆角/平滑 60%；组件 20dp、卡 24px、面板 28–32px，胶囊占比更高 |
| 动效 | Material easing + enter/exit token，表达状态变化 | 液态形变/聚合分离/可打断/跟手回弹；强调材质和几何连续变化 |
| 导航 | Navigation bar、tabs 是相对固定的独立组件 | 浮动 Tab、Dock、下划线 Tab、分段 Tab 并存；导航常常是内容上的玻璃岛 |
| 弹层 | Dialog/bottom sheet 与内容边界较硬，遮挡关系明确 | 弹层像悬浮玻璃片，背景强模糊 + 压暗；弹层仍保持高可读的内容白面 |
| 信息密度 | 组件尺寸相对标准，留白规则统一 | 大数字/大标题更突出，辅助文字更小；一张卡只承载一个核心动作 |

## 6. CSS Design Tokens（6 组，light/dark）

> 使用方式：把 `:root` 放入全局样式，把 `[data-theme="dark"]` 放到根节点或主题容器。圆角/动效值可直接用；玻璃值为视觉建议，真实项目应按背景复杂度降级。

```css
:root {
  color-scheme: light;

  /* 1. COLOR */
  --os-bg: #F2F3F5;
  --os-surface: #FFFFFF;
  --os-surface-raised: #F7F8FA;
  --os-text: #111216;
  --os-text-secondary: #686C75;
  --os-accent: #008EFB;
  --os-danger: #FF3B30;
  --os-success: #22C55E;
  --os-hairline: rgba(18, 22, 30, .08);
  --os-scrim: rgba(12, 14, 20, .38);

  /* 2. RADIUS */
  --os-radius-xs: 12px;
  --os-radius-sm: 16px;
  --os-radius-md: 20px;
  --os-radius-lg: 24px;
  --os-radius-xl: 28px;
  --os-radius-2xl: 32px;
  --os-radius-pill: 999px;

  /* 3. SPACE & SIZE */
  --os-space-1: 4px;
  --os-space-2: 8px;
  --os-space-3: 12px;
  --os-space-4: 16px;
  --os-space-5: 20px;
  --os-space-6: 24px;
  --os-space-8: 32px;
  --os-gutter: 16px;
  --os-card-pad: 16px;
  --os-row-height: 56px;
  --os-bar-height: 56px;
  --os-control: 44px;
  --os-touch-min: 44px;
  --os-sheet-handle-w: 40px;
  --os-sheet-handle-h: 4px;

  /* 4. TYPE */
  --os-font-sans: "vivo Sans", "vivo Sans EN", "PingFang SC", "Noto Sans CJK SC", system-ui, sans-serif;
  --os-text-display: 700 32px/1.08 var(--os-font-sans);
  --os-text-page: 700 26px/1.18 var(--os-font-sans);
  --os-text-section: 650 21px/1.25 var(--os-font-sans);
  --os-text-card: 600 17px/1.3 var(--os-font-sans);
  --os-text-body: 400 15px/1.55 var(--os-font-sans);
  --os-text-label: 500 13px/1.35 var(--os-font-sans);
  --os-text-caption: 400 12px/1.35 var(--os-font-sans);

  /* 5. GLASS / OPTICAL MATERIAL */
  --os-glass-bg: linear-gradient(135deg, rgba(255,255,255,.74), rgba(249,250,252,.38));
  --os-glass-bg-soft: rgba(255,255,255,.54);
  --os-glass-blur: 24px;
  --os-glass-saturate: 165%;
  --os-glass-border: 1px solid rgba(255,255,255,.64);
  --os-glass-highlight: rgba(255,255,255,.82);
  --os-glass-inner: inset 0 1px 0 rgba(255,255,255,.84), inset 0 -1px 0 rgba(255,255,255,.18);
  --os-glass-shadow: 0 18px 44px rgba(17,22,34,.16), 0 2px 8px rgba(17,22,34,.08);
  --os-glass-glow: radial-gradient(80% 70% at 20% 0%, rgba(255,255,255,.46), transparent 68%);

  /* 6. MOTION */
  --os-ease-standard: cubic-bezier(.25,.10,.25,1);
  --os-ease-emphasized: cubic-bezier(.25,.10,.14,1);
  --os-ease-exit: cubic-bezier(.54,0,.38,1);
  --os-dur-fast: 180ms;
  --os-dur-standard: 300ms;
  --os-dur-spatial: 550ms;
  --os-dur-state-max: 800ms;
}

[data-theme="dark"] {
  color-scheme: dark;

  /* 1. COLOR */
  --os-bg: #090B11;
  --os-surface: #12151C;
  --os-surface-raised: #181C25;
  --os-text: #F7F8FA;
  --os-text-secondary: #A6AAB3;
  --os-accent: #58B7FF;
  --os-danger: #FF625B;
  --os-success: #35D46A;
  --os-hairline: rgba(255,255,255,.12);
  --os-scrim: rgba(0,0,0,.58);

  /* 2. RADIUS：形状不随主题变化 */
  --os-radius-xs: 12px;
  --os-radius-sm: 16px;
  --os-radius-md: 20px;
  --os-radius-lg: 24px;
  --os-radius-xl: 28px;
  --os-radius-2xl: 32px;
  --os-radius-pill: 999px;

  /* 3. SPACE & SIZE：尺寸不随主题变化 */
  --os-space-1: 4px;
  --os-space-2: 8px;
  --os-space-3: 12px;
  --os-space-4: 16px;
  --os-space-5: 20px;
  --os-space-6: 24px;
  --os-space-8: 32px;
  --os-gutter: 16px;
  --os-card-pad: 16px;
  --os-row-height: 56px;
  --os-bar-height: 56px;
  --os-control: 44px;
  --os-touch-min: 44px;
  --os-sheet-handle-w: 40px;
  --os-sheet-handle-h: 4px;

  /* 4. TYPE：字族与比例不随主题变化 */
  --os-font-sans: "vivo Sans", "vivo Sans EN", "PingFang SC", "Noto Sans CJK SC", system-ui, sans-serif;
  --os-text-display: 700 32px/1.08 var(--os-font-sans);
  --os-text-page: 700 26px/1.18 var(--os-font-sans);
  --os-text-section: 650 21px/1.25 var(--os-font-sans);
  --os-text-card: 600 17px/1.3 var(--os-font-sans);
  --os-text-body: 400 15px/1.55 var(--os-font-sans);
  --os-text-label: 500 13px/1.35 var(--os-font-sans);
  --os-text-caption: 400 12px/1.35 var(--os-font-sans);

  /* 5. GLASS / OPTICAL MATERIAL */
  --os-glass-bg: linear-gradient(135deg, rgba(48,54,68,.70), rgba(16,20,29,.48));
  --os-glass-bg-soft: rgba(28,32,43,.58);
  --os-glass-blur: 28px;
  --os-glass-saturate: 155%;
  --os-glass-border: 1px solid rgba(255,255,255,.22);
  --os-glass-highlight: rgba(255,255,255,.30);
  --os-glass-inner: inset 0 1px 0 rgba(255,255,255,.26), inset 0 -1px 0 rgba(255,255,255,.06);
  --os-glass-shadow: 0 22px 52px rgba(0,0,0,.50), 0 2px 10px rgba(0,0,0,.30);
  --os-glass-glow: radial-gradient(80% 70% at 18% 0%, rgba(139,166,255,.20), transparent 68%);

  /* 6. MOTION：与 light 共用同一套时空曲线 */
  --os-ease-standard: cubic-bezier(.25,.10,.25,1);
  --os-ease-emphasized: cubic-bezier(.25,.10,.14,1);
  --os-ease-exit: cubic-bezier(.54,0,.38,1);
  --os-dur-fast: 180ms;
  --os-dur-standard: 300ms;
  --os-dur-spatial: 550ms;
  --os-dur-state-max: 800ms;
}
```

## 7. 面向现有前端的落地建议

1. **先把“皮肤”拆成材质层级**：页面背景、内容面、浮动导航、弹层四层；只让后两层使用玻璃。
2. **建立 `.os-glass` 和 `.os-glass-soft`**：前者用于导航/弹窗，后者用于通知/媒体卡；业务内容卡默认用高不透明 `--os-surface`。
3. **用连续圆角统一卡片**：`border-radius: var(--os-radius-lg); corner-shape: squircle;`，不支持 `corner-shape` 的浏览器回退圆形圆角。
4. **做背景明暗适配**：在页面层计算背景图平均亮度，选择 `glass-on-light` / `glass-on-dark`；不要把文字透明度压到 4.5:1 以下。
5. **Tab 和 Dock 独立于路由内容**：使用 `position: fixed` 玻璃岛，增加顶部 1px 高光，滑动用 FLIP；不要复用 M3 navigation bar。
6. **弹窗/底部面板优先保留白面内容**：玻璃只做外框/标题区，正文用 `--os-surface` 提高可读性。
7. **动效分层**：微交互 160–220ms；同级状态 300ms；空间转场 420–550ms；手势驱动场景不用固定 duration，直接跟手并用弹簧收尾。
8. **性能边界**：大量 `backdrop-filter` 会掉帧；同一屏最多 2–3 个模糊层，其余用半透明渐变和边缘光模拟。
9. **无障碍**：提供 `prefers-reduced-motion` 和“低透明/柔和”质量档；开关、滑块和图标按钮触控最小 44px。

## 8. 高信息密度摘要

OriginOS 7 应该被实现成“**背景驱动的三层光学材质系统 + 浮动胶囊导航 + 大圆角模块 + 可打断弹簧动效**”，而不是把现有卡片改成半透明并染蓝。官方硬参数是：原子组件 20dp 圆角（平滑 60%）、14dp 安全边距、标题 12 字号/65 字重、图标 14dp/4dp 圆角、状态动画 200–800ms，以及 550ms 的 100%→65%/145%→100% 空间转场。截图建议采用 16–20px 列表卡、24px 主卡、28–32px 弹层、44px 触控目标和 999px 胶囊；材质采用 `blur 24–28px + saturate 155–165% + 1px 白色高光边 + 低透明径向辉光`。与 Material 3 的关键差异在结构：OriginOS 的层级来自背景、模糊、折射和边缘光，导航是浮岛，动效是连续形变而非标准 enter/exit。可直接从第 6 节 tokens 开始替换现有皮肤。

## 9. 图标语言

- 字形：1.5–1.6px 细线几何，圆头圆角；不使用实心块面或 Material 描边字形。
- 容器：菜单/列表内裸用；只有通话、工具等圆形玻璃按钮使用底座，且不加高饱和色块。
- 高频符号：更多为竖排三点，返回为细线箭头；原子组件图标 14dp / 圆角 4dp（官方规范）。
- 完整规范、证据与开源字形映射见 `docs/research/vendor-icon-language.md`。

## 10. 官方 HIG 校准（2026-12-14）

### 10.1 官方来源

vivo 开放平台提供了一套公开的 OriginOS HIG，而不是只有营销页：

- 设计理念：<https://developers.vivo.com/hig/639368ab6a764b429d001c3c93cf7e8b>
- 基础（色彩 / 字体 / 形状 / 深度 / 光效 / 材质 / vivo Symbols / 图标 / 动效 / 布局）
- 控件（标题栏 / 导航栏 / 页签 / 列表 / 菜单 / 弹出框 / 工具栏 / 面板 / 开关 / 单选与多选 / 滑动条 / 按钮 / 输入框 / 搜索框 / 进度指示 / 气泡 / 即时反馈 / 即时操作）
- 系统特性与能力（通知 / 原子通知 / 原子组件 / 蓝心小V / 小V建议）

本次抽取的正文、图片与来源 URL 保存在：

- `../../.research/os-research/originos/hig-extract.json`
- `../../.research/os-research/originos/hig-images/`

### 10.2 设计理念

官方把设计原则归纳为三项：

| 原则 | 官方解释 | 对组件的含义 |
|---|---|---|
| 简洁 | 对复杂深入理解后的最优简化，恰到好处的自然流畅 | 减少装饰性标签、编号、伪科技文案；一个组件只保留一个核心动作 |
| 直观 | 符合人的直觉和天性，易于理解和使用 | 返回用箭头、更多用竖排三点、选中用填充符号；不要把普通标题伪装成入口 |
| 优雅 | 理性与感性、功能和美学的完美融合 | 让圆角、材质、光效服务于层级，而不是到处叠加渐变和光斑 |

### 10.3 官方色彩

- 系统提供 12 种主题色，每种 10 个色阶；默认系统蓝是主交互色，不应把所有表面染成橙色或紫色。
- 中性色负责文本、背景、容器、卡片、分割线和非强调状态；强调色只用于主按钮、关键操作和选中态。
- 警示色分红色 / 橙色 / 绿色等语义；橙色属于 Delay 等功能语义，不是 OriginOS 品牌主色。
- 从官方截图 `33-cn-hero-screen-5.png` 抽样的主蓝约为 `#008EFB`–`#0092FE`；本次预览改用 `#008EFB`。

### 10.4 形状与层级

- 系统以圆角矩形、胶囊、圆形三类标准形状为核心；不自行创建异形轮廓。
- 重复排列的列表项、标签使用较小圆角；独立容器和面板使用较大圆角；弹层和底部面板使用最大圆角档位。
- 同屏只使用 2–3 个预设圆角；嵌套圆角保持同心关系。
- 本次预览采用：列表组 `20px`、主卡 `24px`、弹层 / 面板 `28px`、导航与分段控件 `999px` 胶囊。

### 10.5 材质与符号

- 材质分 L1–L4 四个等级，通过通透、模糊、折射强度区分层级；内容卡优先保证可读性，玻璃用于导航、弹层、Dock 和少量媒体卡。
- 轮廓与视觉分离依靠边缘光、阴影和光学折射，而不是硬描边或重阴影。
- 透彩色会根据背景内容动态调整前景色彩；浅色模式不应把背景做成单一纯色，否则材质失去意义。
- vivo Symbols 支持轮廓 / 填充 / 风格化三种变体；标题栏、工具栏、常规导航优先轮廓，底部导航选中态使用填充，更多使用竖排三点。
- 符号与相邻文字共享字重层级；线宽观感约 1.5–1.6px，不能混入 Material 的 2px 大圆角描边。

### 10.6 控件结构（官方 HIG + 截图）

| 控件 | 官方/截图可见结构 | 当前预览实现 |
|---|---|---|
| 标题栏 | 左侧圆形返回钮 + 页面标题 + 右侧圆形操作钮；不使用营销式副标题或编号 | 白色半透明圆形按钮；标题 24/32px、600 字重；移除 `ORIGIN MODULE / 01` |
| 导航栏 | 浅灰胶囊轨道，选中项是白色胶囊，图标/文字用主题色 | 外胶囊 + 白色 active 胶囊 + 蓝色图标 |
| 页签 | 顶部页签、分段控制、胶囊页签、下划线页签四种；分段控制为灰底 + 白色滑块 | 使用胶囊分段控制，移除编号与底部小圆点 |
| 列表 | 分组白卡，行间 hairline，右侧轻 chevron；设置页开关为蓝色胶囊 | 单个分组卡 + 1px hairline + 蓝色开关 |
| 菜单 | 圆角白卡 / 玻璃卡，行间 hairline，选中项用主题色 | 16px 圆角菜单，蓝色图标，删除项用红色 |
| 搜索 | 白色胶囊，左侧放大镜，右侧语音/关闭 | 白色胶囊搜索框，聚焦时 1.5px 蓝色描边 |
| 按钮 | 主按钮蓝色胶囊，次按钮浅蓝/白底，图标按钮圆形 | 蓝色实心 / 浅蓝 tonal / 白底 outlined / 文本按钮 |
| 原子组件 | 20dp 圆角、14dp 安全边距，内容直接铺在透彩材质上 | 白色/蓝色透彩卡；20px 圆角；标题 500–600 字重 |
| 原子通知 | 白色/玻璃卡，应用图标 + 标题 + 正文 + 时间；通知中心有重要通知分组 | 玻璃通知卡 + 蓝色进度条；移除伪编号头部 |

### 10.7 本次实现修正

1. 全局强调色从橙紫渐变改为 System Blue `#008EFB`，渐变使用 `#00A2FF → #007AFF`。
2. 删除 `ORIGIN MODULE / 01`、`OPTICAL SEARCH`、`ATOMIC LIST`、`IDENTITY MODULE`、`QUICK MODULES / 04` 等非官方装饰文案。
3. 标题栏、按钮、导航、页签、搜索、列表、菜单、弹层、通知、原子组件全部按官方 HIG 的结构重排。
4. 列表从“每行一张带阴影卡片”改为“单个分组白卡 + hairline”，与 OriginOS 设置页一致。
5. 原子组件和 Jovi 卡改为蓝色光学材质；橙色只保留在警示/功能色场景。
6. 所有数值仍按“官方值 / 官方截图测量 / 前端实现近似”分级记录，不把截图测量值宣称为官方源码 token。
