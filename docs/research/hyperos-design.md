# Xiaomi HyperOS 4 设计语言拆解

调研日期：2026-12-14

## 结论先行

HyperOS 4 不是“换色的 Material”。它的辨识度来自四件事：

1. **Soft Light Glass（柔光玻璃）**：半透明多层材质、内容感知通透度、漫射光而非高对比磨砂。
2. **生命感光效**：点按、拖拽、切换都有跟随轨迹的光，强调“有回应”，不是静态阴影。
3. **柔性空间**：大小文件夹、堆叠小部件、悬浮框架、可缩放锁屏时钟；布局本身可编排。
4. **MiSans 排版**：大字号、低字重、紧凑字距的标题，和全 bleed 列表形成强层级。

系统表面还存在明显的“应用级色彩”：电话/联系人用绿色，文件管理用黄绿色，控制中心用蓝色，天气用蓝色渐变。它们不是一套单色主色，而是按场景选择功能色。把 HyperOS 简化成“小米橙 + Material 组件”会丢掉这套语言。

## 官方来源

- Xiaomi HyperOS 4 官网：<https://hyperos.mi.com/>
- Xiaomi HyperOS Global：<https://www.mi.com/global/hyperos/>
- MiSans 字体：<https://hyperos.mi.com/font/zh/>
- HyperOS 小部件设计：<https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1664>
- HyperOS 小部件开发：<https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1584>
- 超级岛：<https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2131>
- HyperOS Compose 指引：<https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2047>

官方没有公开一套覆盖所有第三方应用的通用组件 token。本文件中的尺寸和色值是**官方页面截图/视频采样**，用于视觉预览；接入真实第三方应用时仍以 Android / Compose / AppWidget 的公开 API 为准。

## 视觉语言

### 材质

- 柔光玻璃由“漫射光 + 有机渐变 + 多层透明”组成，边缘不是硬描边，而是柔和的亮边。
- 控制中心、锁屏通知、桌面文件夹、小部件使用不同透明层级；内容越复杂，玻璃越实。
- 玻璃通常叠在彩色壁纸上，界面读取背景色并轻微染色，而不是固定灰白。

### 光

- 点按：局部亮斑或环形光晕。
- 拖拽：光沿拖拽路径流动。
- 切换：光效作为状态变化的引导，而不是长时间循环动画。
- 预览实现用静态高光 + 短时 transition 表达，避免持续闪烁。

### 形状

- 图标为接近 squircle 的超椭圆观感，不是正圆角矩形。
- 卡片、小部件、文件夹圆角明显大于 Material 默认值；大卡片常见 20–28px 观感。
- 底部导航不是通栏 Material NavigationBar，而是**悬浮胶囊 dock**；联系人等应用会在 dock 右侧挂一个独立圆形 FAB。
- 控制中心是大圆角玻璃面板，内部为大量圆形/胶囊开关。
- 锁屏通知是堆叠的玻璃卡片，可上滑浏览。

### 排版

- 字体：MiSans / MiSans Global；可变字重。
- 页面标题大而轻，常用 26–32px 级别；正文 13–15px；辅助信息 11–12px。
- 标题字距略收紧，行高紧凑；正文行高宽松。
- 大量使用“大标题 + 细分隔线 + 全宽行”的列表结构，而不是 Material 的卡片列表。

### 色彩

采样到的系统表面色：

- 控制中心 / 天气：蓝色系（约 `#0B6BFF` 到 `#53B8FF`，叠加玻璃透明度）。
- 联系人 / 电话：绿色系（约 `#00C853`，FAB 与选中态）。
- 文件管理：黄绿色（约 `#C6F24E`，选中态与 FAB）。
- 品牌展示：HyperOS 蓝 `#0A84FF` 附近；小米橙仅作为品牌色，不应覆盖全部系统表面。
- 背景：浅色 `#F7F7F9`，深色 `#101012`；玻璃白为半透明而非纯白。

## 组件结构

### 标题栏

HyperOS 应用标题栏更接近“内容页头”：

- 左侧大标题，无居中标题。
- 右侧 2–3 个无底色圆形图标按钮，或一个胶囊操作。
- 滚动后大标题收缩为小标题；搜索框可单独成为一行浅灰胶囊。
- 不使用 Material 的 tonal surface 或大阴影。

### 底部 dock

官方联系人/文件管理视频里，底部是独立悬浮区域：

- 白色/浅灰半透明胶囊，距屏幕底部约 8–12px。
- 内部 3–4 个图标 + 小字标签。
- 当前项用彩色图标或彩色胶囊强调，不做整条通栏。
- 右侧可以有独立圆形主操作（添加、搜索）。

### 列表

- 全宽行，左右 16–20px 内边距；行高约 52–60px。
- 行间用极细 hairline 或留白分隔，不使用卡片包裹。
- 头像/功能图标为圆角方形或圆形，尺寸 36–44px。
- 右侧 chevron 很轻，层级靠字号和留白而不是边框。

### 卡片 / 小部件

- 大圆角（20–28px）、无边框、柔和投影。
- 允许玻璃质感、彩色渐变、内容直接铺满。
- 小部件有 2×2、4×2、4×4 等尺寸，内容密度低，强调一眼可读。
- 堆叠小部件是 HyperOS 的空间特征，可在预览里用层叠边缘表达。

### 按钮

- 主按钮多为胶囊或大圆角矩形，彩色底、白字。
- 次按钮常用浅色玻璃底、无描边。
- 图标按钮为圆形，按下有光晕/缩放。
- FAB 为圆形，颜色跟应用功能色，而不是统一主题色。

### 输入

- 搜索框为浅灰胶囊，高约 40–44px，无描边。
- 表单输入常为浅灰填充 + 大圆角，聚焦时用细彩色描边或底部高亮。

### 弹层

- 对话框：大圆角、浅色玻璃/白底、按钮为胶囊。
- 底部面板：顶部大圆角，背景玻璃化，拖拽把手短而轻。
- 控制中心：整块玻璃面板 + 大圆角 + 圆形开关矩阵。

### 系统表面

- 锁屏：超大可变时钟，通知为可堆叠玻璃卡；底部有手电筒/相机圆形按钮。
- 超级岛：顶部黑色胶囊，展开后成为白色/玻璃大胶囊；有波形、图标、进度。
- 通知：圆角玻璃卡，应用图标为小圆角方形；标题和正文层级紧凑。

## 与 Material 的结构差异

| 结构 | Material 3 | HyperOS 4 |
| --- | --- | --- |
| 底部导航 | 通栏 NavigationBar，active indicator 胶囊 | 悬浮胶囊 dock，可外挂独立 FAB |
| 标题栏 | 小标题/居中，surface 着色 | 左侧大标题，透明背景，圆形动作 |
| 列表 | 卡片或 tonal surface | 全宽行 + hairline |
| 卡片 | tonal/elevated，边框语义 | 柔光玻璃/彩色渐变，大圆角，少边框 |
| FAB | 统一 primary container | 应用功能色，圆形 |
| 弹层 | surface container + scrim | 玻璃面板 + 柔光边缘 |
| 动效 | 标准 easing + state layer | 光效跟随、弹性缩放、路径光 |

## 前端实现映射

预览中的 CSS token 建议：

```css
[data-skin="hyperos"] {
  --ad-font: "MiSans", "Noto Sans SC", "PingFang SC", sans-serif;
  --ad-primary: #0a84ff;
  --ad-func-green: #00c853;
  --ad-func-lime: #c6f24e;
  --ad-bg: #f6f7f9;
  --ad-surface: #ffffff;
  --ad-surface-2: #f0f1f4;
  --ad-radius-lg: 26px;
  --ad-glass: rgba(255, 255, 255, 0.66);
  --ad-glass-border: rgba(255, 255, 255, 0.72);
  --ad-shadow-glass: 0 18px 40px -28px rgba(20, 32, 60, 0.38);
}
```

结构建议：

- `app-bar`：大标题 + 右圆按钮，无底色。
- `bottom-nav`：独立定位的胶囊 dock，`inset-inline: 16px; bottom: 8px`，`backdrop-filter: blur(24px)`。
- `list`：`display: grid;` 行背景透明，`border-bottom: 1px solid hairline`。
- `card`：玻璃渐变 + 大圆角 + 高光伪元素。
- `fab`：圆形，功能色。
- `dialog` / `sheet`：玻璃底 + 24–30px 圆角 + 柔光阴影。
- `control-center` / `lock-screen` / `super-island`：作为独立场景渲染，不复用 Material 弹层结构。

## 预览验收要点

- 与 Material 并排时，底部导航必须是悬浮 dock，而不是同一根通栏。
- 标题必须明显更大、更靠左，动作按钮无 tonal 背景。
- 列表必须是全宽 hairline 行；不能和 ColorOS 的分组卡片列表相同。
- 至少一个场景出现柔光玻璃大面板（控制中心/锁屏/小部件）。
- 使用蓝/绿/黄绿的功能色，不要全站统一橙色。

## 图标语言

- 字形：圆润实心的超椭圆轮廓，线性符号用 2px 圆头，避免 Material 细描边字形。
- 容器：应用内操作图标裸用；柔光 squircle 只用于应用图标、列表头像与控制中心圆形瓦片。
- 高频符号：更多为竖排三点，搜索/返回为实心或圆头箭头；不使用 Material 的横排三点与汉堡。
- 完整规范、证据与开源字形映射见 `docs/research/vendor-icon-language.md`。

## 9. 设计文档校准（2026-12-14）

### 9.1 官方公开了什么

小米没有公开一套类似 vivo HIG 的全量系统 HIG，但有可用的官方设计/开发资料：

- HyperOS 小部件设计规范：<https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1664>
- HyperOS 小部件开发：<https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1584>
- 超级岛：<https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2131>
- HyperOS Compose 指引：<https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2047>
- MiSans 字体：<https://hyperos.mi.com/font/zh/>

社区实现参考 **Miuix** 明确声明“strictly follow Xiaomi HyperOS Design Guidelines”，覆盖 TopAppBar、NavigationBar、TabRow、Card、Button、Switch、SearchBar、Glass 组件与 BottomSheet：

- 组件总览：<https://compose-miuix-ui.github.io/miuix/components/>
- TopAppBar：<https://compose-miuix-ui.github.io/miuix/components/basic/topappbar>
- NavigationBar：<https://compose-miuix-ui.github.io/miuix/components/basic/navigationbar>
- TabRow：<https://compose-miuix-ui.github.io/miuix/components/basic/tabrow>
- Glass 组件：<https://compose-miuix-ui.github.io/miuix/components/glass/>

### 9.2 官方小部件数值

以下值来自小米官方《Xiaomi HyperOS 小部件设计规范》：

| 项目 | 官方值 | 说明 |
|---|---|---|
| 手机小部件圆角 | 55px @1080p / 73px @2K，平滑圆角 | 系统会裁剪；开发者预览图需为直角 |
| 折叠屏小部件圆角 | 50px / 42px | 1916×2160 屏幕 |
| Pad 小部件圆角 | 36px / 30px | 平板适配 |
| 手机安全区 | ≥42px @1080p / ≥55px @2K | 主要内容不可进入 |
| 折叠屏安全区 | ≥38px | 主要内容不可进入 |
| Pad 安全区 | ≥27px | 主要内容不可进入 |
| 字体 | MiSans | 推荐系统字体 |
| 主信息字重 | MiSans Demibold | 文字型小部件 |
| 次信息字重 | MiSans Medium，40% 透明度 | 文字型小部件 |
| 标题字重 | MiSans Medium，40% 黑/白 | 小部件标题 |

这些是小部件专用值，不能直接套到全部应用控件；但它们解释了为什么 HyperOS 预览必须使用“大圆角 + MiSans + 40% 次级信息”的结构。

### 9.3 Miuix 结构结论

- `TopAppBar` 同时支持小标题与大标题；大标题可随滚动折叠，标题、导航图标和 actions 分区明确。
- `NavigationBar` 支持 2–5 项；`FloatingNavigationBar` 是独立悬浮形态，图标选中时换色，不是 Material 的实心 active indicator。
- `TabRow` 提供标准与 contour 两种；标准高 42dp、圆角 12dp，contour 高 45dp、圆角 8dp，item spacing 分别为 9dp / 5dp。
- `FloatingToolbar` 默认圆角 50dp；`OverlayBottomSheet` 默认顶部圆角 28dp。
- Glass 组件族包含 GlassTopAppBar、GlassNavigationBar、GlassTabRow、GlassCard、GlassDialog、GlassBottomSheet，说明 HyperOS 的玻璃是独立材质族，不是给每个普通组件加 `backdrop-filter`。

### 9.4 本次实现修正

1. 删除顶栏 `HYPEROS` 字标与光点；HyperOS 系统应用标题栏不靠品牌字标识别。
2. 大标题改为 32px / 600 字重，正文和卡片标题统一 500–600，避免过度使用 690–740 的粗字重。
3. 顶部操作按钮保持裸图标，不强行加 Material tonal 底；玻璃只用于 Dock、控制中心、弹层和小部件。
4. 底部导航保持悬浮胶囊 dock + 独立圆形 FAB；选中项用浅蓝底或功能色图标，不改成 Material NavigationBar。
5. 小部件标题从 `SOFT-LIGHT WIDGET` 改为实际的 `WEATHER`；副信息使用 40% 左右的透明度。
6. 移除 `SOFT ACTIONS`、`SOFT-LIGHT PANEL` 等营销式标签；保留功能性标题（CONNECTIVITY / SHARE）。
7. 仍保留“官方截图测量 / 社区实现近似”的证据分级；除官方小部件数值外，不把 Miuix 默认值宣称为系统源码 token。
