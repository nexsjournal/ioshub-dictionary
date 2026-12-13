# Android / HarmonyOS 组件词典扩展方案

> 调研截止：2026-12-14
> 目标：在现有 iOSHUB 之外，增加 Android 原生、鸿蒙以及华米 OV 的组件词典和可交互预览。
> 结论先行：**Android 用 Material 3 做行为基座；HarmonyOS 独立成一个平台；HyperOS / ColorOS / OriginOS 按各自官方设计语言重建页面壳层、导航、卡片与材质，但只使用 Android 公开 API，不伪造厂商组件名。**

## 1. 边界与结论

### 1.1 三条硬规则

1. **平台和皮肤分开。** `android` 是一个平台，`material / hyperos / coloros / originos` 是 Android 上的系统设计语言；`harmony` 是另一个平台，不能当成 Android 主题。
2. **行为语义统一，结构按系统重建。** 可点击区域、焦点、禁用、加载、无障碍语义、insets、返回行为保持统一；厂商分支可以改变标题栏、底部导航、列表、卡片、弹层等 DOM 结构，但必须保留相同状态语义。
3. **证据级别必须进入数据。** 有官方规范和 API 的，写 `official-spec`；只有发布会/官网描述的，写 `official-marketing`；只能从系统截图测量的，写 `screenshot-observed`。没有证据的 API 名不进入词条。

### 1.2 为什么不直接嵌 Android 模拟器

词典的核心是“认名字、看状态、对照实现”，不是一个能运行的手机。模拟器/云真机成本高、首屏重、无法同时排五种外观，也不适合做 266 条式的内容浏览。因此采用：

- **React + 语义化 HTML/CSS 的手写组件预览**：可控、可交互、可对比、可访问、可静态部署。
- **原生实现名单独成表**：Compose / Views / ArkUI / 厂商能力，和视觉预览解耦。
- **官方规范 + 截图采样**：先建 token，再建组件，再做状态矩阵；不使用来源不明的 UI 套件冒充官方。

如果后续追求像素级验真，增加“官方文档截图 / 真机截图 / 自绘预览”三联对照，而不是把模拟器塞进网页。

## 2. 版本与公开度

调研时公开基线如下。版本会变化，数据文件里应保存 `sourceVersion` 和 `checkedAt`。

| 体系 | 调研基线 | 实现层 | 公开程度 | 词典策略 |
| --- | --- | --- | --- | --- |
| Android / Material | Android 17（API 37）；Compose Material3 `1.5.0` stable（2026-11-18）；M3 Expressive | Jetpack Compose；Views + Material Components | 组件、状态、token、动效、适配规则均有官方文档 | 做完整通用基座 |
| HarmonyOS | HarmonyOS Design 2026-06-12；API `26.0.1` Release（2026-11-30） | ArkTS + ArkUI；UI Design Kit / HDS | 设计指南、扩展组件、状态、尺寸、色彩、动效大量公开 | 独立平台，按官方 API 建档 |
| Xiaomi HyperOS | HyperOS 4（2026-08 Beta 起） | Android + AppWidget / Notification / MiPush | 小部件、超级岛、字体官方规范公开；无整站 HIG；Miuix 为社区 HyperOS 实现 | Android 皮肤 + 公开系统表面 |
| OPPO ColorOS | ColorOS 17（2026-09-24 发布） | Android + 通知 / 主题引擎 / OPPO PUSH | 官网、手册、字体公开；无公开整站 HIG；COUI 为社区真机实测规范 | Android 皮肤 + 公开系统表面 |
| vivo OriginOS | OriginOS 7（2026-09-16 发布） | Android + 通知 / Jovi 卡片 / 主题资源 | **官方 HIG 公开**：设计理念 / 基础 / 控件 / 系统特性；通用 API 仍不公开 | Android 皮肤 + 官方 HIG 重建 |

### 2.1 证据级别

| 级别 | 定义 | 可以写什么 | 不可以写什么 |
| --- | --- | --- | --- |
| `official-spec` | 官方设计规范、API 文档、SDK 文档 | 组件名、状态、尺寸、token、API | 文档没写的实现细节 |
| `official-marketing` | 官网、发布会、品牌页 | 设计语言、能力方向、材质/动效描述 | 具体 alpha、blur、圆角、组件 API |
| `screenshot-observed` | 真机/官方截图量测 | 描述性组件名、可见状态、近似尺寸 | “官方 Button/Card”或伪造 token |
| `derived` | 本项目为统一预览推导的映射 | 适配策略、预览参数 | 标成厂商官方值 |

## 3. 统一组件数据模型

现有 `Entry` 是 iOS 词条契约，不直接改造，避免破坏 266 条已有内容。新增 `PlatformEntry`，复用搜索、收藏、详情页的壳层。

```ts
type Platform = 'ios' | 'android' | 'harmony'
type AndroidSkin = 'material' | 'hyperos' | 'coloros' | 'originos'
type EvidenceLevel =
  | 'official-spec'
  | 'official-marketing'
  | 'screenshot-observed'
  | 'derived'

interface PlatformEntry {
  id: string
  platform: Platform
  skin?: AndroidSkin
  surface: 'app' | 'notification' | 'widget' | 'lock-screen' | 'system'
  family: string
  name: { zh: string; en: string; design?: string }
  aliases: string[]
  summary: string
  anatomy: Array<{ slot: string; zh: string; required?: boolean }>
  variants: Array<{ id: string; zh: string; note?: string }>
  states: Array<{ id: string; zh: string; trigger: string }>
  tokens: TokenRef[]
  implementation: ImplementationRef[]
  evidence: EvidenceLevel
  confidence: 'high' | 'medium' | 'low'
  sources: Array<{ label: string; url: string; checkedAt: string }>
  demo: {
    renderer: 'material' | 'harmony' | 'hyperos' | 'coloros' | 'originos'
    scenario: string
    initialVariant?: string
    initialTheme?: 'light' | 'dark'
  }
}

interface ImplementationRef {
  runtime: 'compose' | 'views' | 'arkui' | 'hds' | 'android-public-api'
  symbol: string
  since?: string
  note?: string
  source?: string
}
```

### 3.1 token 命名

不要直接使用 `primary / background` 这种平台专属名当全站契约。用中间层：

```text
primitive  色板 / 字号 / 间距 / 圆角 / 阴影 / 弹簧
semantic   canvas, surface, text, muted, accent, danger, outline,
           focus, state-layer, control-height, motion-*
component  button-bg, button-fg, input-stroke, sheet-radius,
           nav-height, tab-indicator ...
platform   material.*, harmony.*, hyperos.*, coloros.*, originos.*
```

皮肤只允许覆盖 `semantic` 和少量 `component` 值，不允许改变组件的 DOM 结构、可点击区域和状态语义。

## 4. 前端预览架构

### 4.1 技术选择

继续使用现有 React 19 + TypeScript + Vite，不引入第二套 UI 框架。新增：

- CSS custom properties + `@layer`：按 `primitive → semantic → component → skin` 分层覆盖。
- Container Queries：同一组件在卡片、详情页、对比矩阵中自适应，不靠固定宽度。
- `data-*` 状态属性：`data-platform`、`data-skin`、`data-theme`、`data-density`、`data-size`、`data-state`、`data-direction`。
- View Transitions / CSS transitions：只用于状态切换和页面切换，并提供 `prefers-reduced-motion` 降级。
- `content-visibility: auto`：长列表/状态矩阵的下方预览延迟渲染。
- 可选 `@property`：让颜色、长度 token 可插值；不作为硬依赖，Safari 不支持时退化为普通变量。

不使用 WebGL 画普通控件。WebGL 只适合图表、复杂材质实验；本项目的核心是语义结构和状态，不是 GPU 压力测试。

### 4.2 渲染分层

```text
PlatformPreview
  └─ DeviceFrame
      └─ Scenario
          └─ ComponentRenderer
              ├─ MaterialAdapter
              ├─ HarmonyAdapter
              ├─ HyperOSAdapter
              ├─ ColorOSAdapter
              └─ OriginOSAdapter
```

每个组件只维护一份 anatomy：

```text
Button
  root
    leading-icon
    label
    trailing-icon
    progress
    state-layer
    focus-ring
```

适配器负责：

1. 选择 token 集；
2. 决定圆角、高度、字重、图标尺寸；
3. 决定按下/焦点/选中态的表现；
4. 选择场景外壳（导航栏、列表、通知、卡片）；
5. 不改变按钮的语义、键盘行为、触控目标下限。

### 4.3 状态机

统一状态建议：

```text
default
hover
focused
pressed
selected / checked / indeterminate
expanded / collapsed
disabled
loading
error
empty
dark
large-text
```

不是每个组件都实现全部状态。矩阵里明确“适用”，不要用一张假状态图冒充所有控件。

### 4.4 建议目录

```text
src/
  platforms/
    android/tokens.ts
    android/material.ts
    android/hyperos.ts
    android/coloros.ts
    android/originos.ts
    harmony/tokens.ts
  components/platform-preview/
    DeviceFrame.tsx
    PlatformPreview.tsx
    StateMatrix.tsx
  data/platforms/
    android.ts
    harmony.ts
    hyperos.ts
    coloros.ts
    originos.ts
  demos/platforms/
    material.tsx
    harmony.tsx
    hyperos.tsx
    coloros.tsx
    originos.tsx
```

与现有 `data/entries`、`demos/registry` 平行，不改动 iOS 词条契约。

## 5. 原生 Android 实现方式

### 5.1 Compose 是主基座

Material 3 当前稳定线是 Compose Material3 `1.5.0`。`MaterialExpressiveTheme` 在 `MaterialTheme` 之上提供 expressive 的 color / typography / shape / motion 配置。

```kotlin
MaterialExpressiveTheme(
  colorScheme = brandColorScheme(),
  typography = AppTypography,
  shapes = AppShapes,
  motionScheme = MotionScheme.expressive(),
) {
  AppButton(onClick = {}) { Text("保存") }
}
```

建议项目内部再包一层 `AppButton`，把 token 和 `ButtonDefaults` 隔离：

```kotlin
@Composable
fun AppButton(
  onClick: () -> Unit,
  enabled: Boolean = true,
  loading: Boolean = false,
  content: @Composable RowScope.() -> Unit,
) {
  val interaction = remember { MutableInteractionSource() }
  val pressed by interaction.collectIsPressedAsState()
  Button(
    onClick = onClick,
    enabled = enabled && !loading,
    interactionSource = interaction,
    colors = ButtonDefaults.buttonColors(
      containerColor = AppTokens.buttonBg,
      contentColor = AppTokens.buttonFg,
    ),
    shape = AppTokens.buttonShape,
  ) {
    if (loading) CircularProgressIndicator(Modifier.size(16.dp))
    content()
  }
}
```

### 5.2 Compose 的组件清单

| 组件族 | 代表 API | 重点状态 |
| --- | --- | --- |
| 按钮 | `Button`、`FilledTonalButton`、`OutlinedButton`、`TextButton`、`ElevatedButton` | enabled / pressed / focused / loading |
| Icon / FAB | `IconButton`、`FloatingActionButton`、`ExtendedFloatingActionButton`、`FloatingActionButtonMenu` | selected / expanded / pressed |
| 选择 | `Checkbox`、`RadioButton`、`Switch`、`Slider`、`RangeSlider` | checked / indeterminate / disabled / dragged |
| 输入 | `OutlinedTextField`、`TextField`、`SearchBar`、`DockedSearchBar` | focused / error / empty / disabled |
| 容器 | `Card`、`ListItem`、`HorizontalDivider`、`LazyColumn` | pressed / selected / disabled |
| 导航 | `TopAppBar`、`CenterAlignedTopAppBar`、`NavigationBar`、`NavigationRail`、`NavigationDrawer`、`TabRow` | selected / scrolled / expanded |
| 反馈 | `Dialog`、`AlertDialog`、`ModalBottomSheet`、`Snackbar`、`ProgressIndicator`、`LoadingIndicator` | open / dragging / determinate / error |
| 菜单与浮层 | `DropdownMenu`、`ExposedDropdownMenuBox`、`Tooltip`、`Popup` | open / focused / dismissed |
| Expressive 新增 | `ButtonGroup`、`SplitButton`、`ToggleButtons`、`WavyProgressIndicator`、`FloatingToolbar` | selected / pressed / expanded |

实际词条应按“组件 + 变体 + 状态”拆，不要把一个 `Button` 只写成一条“按钮”。例如 `Filled button / Pressed`、`Outlined button / Disabled` 都可以成为可检索词条。

### 5.3 Views 的兼容实现

- 主题：`Theme.Material3Expressive.DayNight.NoActionBar` 或 `Theme.Material3.*`。
- 局部换肤：`ThemeOverlay` + `ContextThemeWrapper`。
- 圆角/描边：`ShapeAppearanceModel` + `MaterialShapeDrawable`。
- 状态颜色：`ColorStateList`。
- 按压：`RippleDrawable`、`StateListAnimator`。
- 表单：`TextInputLayout`、`MaterialButton`、`Chip`、`MaterialCardView`。

Views 侧 Material Components 已进入 maintenance mode；新组件和新设计系统优先 Compose，Views 只服务存量页面与互操作。

### 5.4 动态色、Edge-to-edge、返回与自适应

- 动态色：Compose 用 `dynamicLightColorScheme()` / `dynamicDarkColorScheme()`；Views 用 `DynamicColors.applyToActivitiesIfAvailable()`。品牌色较强的产品应锁定主色和 CTA，不让动态色覆盖核心识别。
- Edge-to-edge：target 35+ 起系统强制；Compose 用 `safeDrawing`、`imePadding`、`Scaffold` 的 insets；Views 用 `WindowCompat` / `WindowInsetsCompat`。
- Predictive back：target 36+ 默认使用系统返回动画；使用 `OnBackPressedDispatcher` + 进度回调，Compose 使用 `PredictiveBackHandler`，动画必须可取消。
- 自适应：按 `WindowSizeClass` 的 compact / medium / expanded 切换 bottom bar、rail、drawer、list-detail；折叠屏处理 hinge / posture。

## 6. HarmonyOS 实现方式

### 6.1 平台定位

HarmonyOS 使用 ArkTS 声明式 ArkUI，不是 Android 的皮肤。数据里必须写 `platform: 'harmony'`，不能把 `HdsNavigation` 标成 Android `NavigationBar`。

官方扩展组件走 UI Design Kit / HDS：

- `HdsNavigation` / `HdsNavDestination`：导航根容器、子页容器、滚动联动标题栏。
- `HdsTabs`、`HdsSideMenu`、`HdsActionBar`、`HdsListItem`：页签、侧栏、操作栏、列表项。
- 基础 ArkUI：`Tabs` / `TabContent`、`Navigation`、`NavDestination`、`List`、`Grid`、`TextInput`、`Search`、`Checkbox`、`Radio`、`Toggle`、`Slider`、`Picker`、`Dialog`、`bindSheet` 等。

### 6.2 状态与 token

公开的通用多态状态包括 `normal / pressed / clicked / disabled / focused / selected`，API 26 增加 `hovered`。`selected` 不是所有组件都适用，主要用于 Checkbox、Radio、Toggle、ListItem、GridItem、MenuItem 等。

可写入词条的公开尺寸：

- 圆角常用 4 / 8 / 16 / 20 / 32vp；完整阶梯为 2–36vp。
- 间距以 4vp 为基数；手机左右边距 16vp、上 36vp、下 28vp；卡片间 12vp；控件间距 8 / 16vp。
- 字体 HarmonyOS Sans；手机字号体系包含 Display / Title / Subtitle / Body / Caption。
- 品牌色示例：Light `#0A59F7`、Dark `#317AF7`；文本按四级透明度分级。
- 动效公开示例：颜色 100ms、开关 150ms、列表删除 200ms、旋转 300ms、全屏图片 350ms；标准曲线 `cubic-bezier(0.40, 0.00, 0.20, 1.00)`。
- 材质“沉浸光感”分档，顶部常用 ULTRA_THIN、底部 THIN、浮层 THICK、半模态/弹框 ULTRA_THICK；具体字段必须以 HDS 文档为准。

### 6.3 不能公开建模的部分

控制中心、设置、系统多任务、系统弹窗等系统壳层没有逐个公开为 ArkUI 组件。可以建“系统界面观察”词条，但不能写不存在的组件名或 API。

详细规范、官方截图和可直接复用的 HDS token 见 `docs/research/harmonyos-design.md`。预览已按 56 / 112px 标题栏、底部 56px 悬浮 `HdsTabs`、16px 卡片列表、32px Dialog / Sheet 和悬浮 `HdsActionBar` 重建。

## 7. HyperOS / ColorOS / OriginOS 实现方式

### 7.1 小米 HyperOS

**技术事实：** 第三方 App 仍是 Android 应用；官方 Compose 指南使用 AndroidX / Material 3 / adaptive，不存在可核验的通用 HyperOS View/Compose UI SDK。系统应用内部控件不对外公开。

**可建 `official-spec` 的公开表面：**

- 小部件：`AppWidget` + `RemoteViews` + XML；独立 `:widgetProvider` 进程、约 35MB、禁止纵横滑动和文字输入；支持 2×2 / 4×2 / 4×4，平板另有 4×2。
- 超级岛：普通 Notification extras 写 `miui.focus.param`，或经 MiPush；只能从官方模板选择，不能自拼；OS3 模板不向下兼容 OS2。
- MiPush / NotificationChannel。
- 字体：MiSans（可变轴 150–700，10 个命名档）。

**视觉重建：** `hyperos` 依据 HyperOS 4 官网的“生命感美学、柔光玻璃、交互光效、柔性框架、悬浮框架”、官方小部件规范（55px 平滑圆角 / 42px 安全区 / MiSans Demibold）和 Miuix 的 HyperOS 组件实现，重建大标题、裸图标动作、悬浮胶囊 dock、全宽 hairline 列表、控制中心、超级岛与锁屏。没有公开的通用 alpha、blur、radius、motion token，不能写“HyperOS 官方 Button token”。详见 `docs/research/hyperos-design.md`。

### 7.2 OPPO ColorOS

**技术事实：** 第三方 App 是 Android 应用；没有公开的通用 ColorOS UI 组件库或运行时主题注入 API。

**可建 `official-spec` 的公开表面：**

- 通知：Android Notification / Channel；OPPO PUSH 支持标准、长文本、大图三种 style。
- 锁屏主题引擎：XML 描述 `Image / Text / Time / DateTime / Button / Group / Slider / SliderEx / Unlocker / MusicControl`；主题引擎控件有 normal / pressed / reached 等状态，但这是主题包内部控件，不是第三方 app 通用控件。
- 主题资源、图标、壁纸、息屏、字体等制作规范。
- 字体：OPPO Sans 4.0，免费商用但有“不允许改编、二次开发、转售或另设下载渠道”等限制；网页嵌入前必须单独核查许可。

**视觉重建：** ColorOS 17 按“流体设计”的 `凝光视效`、`流体动效`、`柔性反馈` 重建内容内大标题、悬浮玻璃圆钮、浮岛 dock、分段胶囊 Tab、独立列表卡、烟玻璃流体云和 28–32px 弹层。通用控件数值参考 COUI 17 的 ColorOS V17.0.0 真机实测（主色 `#3482FF`、32/24/18dp 顶栏标题、40dp 动作钮、24dp 分组卡、28dp 弹层、42/45dp TabRow），标为社区实测。详见 `docs/research/coloros-design.md`。

### 7.3 vivo OriginOS

**技术事实：** 第三方 App 是 Android 应用；没有公开的通用 OriginOS UI 组件库。

**可建 `official-spec` 的公开表面：**

- 通知：Android NotificationChannel；标准、长文本、媒体、进度模板；基本/扩展视图、折叠/展开、分组、Actions。
- Jovi 卡片：基于快应用子集，通过 `@system.card` 接入；单页、无页面栈；可折叠/展开；固定宽 `344dp`，底部最多 4 个文字按钮。
- 主题资源：桌面图标、原子组件、状态栏、控制中心、侧边返回等。
- 字体：vivo Sans，免费商用；未公开字号/行高 token。

**视觉重建：** OriginOS 7 按官方 HIG 的“简洁、直观、优雅”三原则、“光影美学、动态透彩、L1–L4 材质、vivo Symbols、原子组件”重建悬浮壳层、圆形玻璃动作、胶囊分段 Tab、分组白卡列表、玻璃弹窗、原子组件网格和 Jovi 卡片。System Blue `#008EFB`、原子组件 20dp 圆角、14dp 安全边距、12/65 标题、符号轮廓/填充规则均有官方依据；折射、blur、spring 参数未公开，不得伪造 token。详见 `docs/research/originos-design.md`。

## 8. 组件覆盖矩阵

这是**统一组件族的覆盖表**，不是声称厂商存在一个同名的官方组件。厂商无公开规范的单元格，使用“截图建档”而不是 API 名。

| 组件族 | Android / Material 基座 | HarmonyOS | HyperOS | ColorOS | OriginOS | 统一预览策略 |
| --- | --- | --- | --- | --- | --- | --- |
| 状态栏 | `WindowInsets` + 系统 Bar | ArkUI 系统安全区 | 截图观察 | 截图观察 | 截图观察；状态栏资源有旧规范 | 同一 `StatusBar` 槽位，厂商只换字色/背景 |
| 顶部应用栏 | `TopAppBar` / `CenterAlignedTopAppBar` | `HdsNavigation` / 标题栏 | 截图观察 | 截图观察 | 截图观察 | 共用 `AppBar` anatomy |
| 底部导航 | `NavigationBar` | `HdsTabs` / `Tabs` | 截图观察 | 截图观察 | 截图观察 | 共用 `TabBar`，厂商改指示器/材质 |
| 侧栏/抽屉 | `NavigationRail` / `NavigationDrawer` | `HdsSideMenu` | 截图观察 | 截图观察 | 截图观察 | 大屏用 rail，小屏用 drawer |
| 工具栏 | `FloatingToolbar` / `TopAppBar` actions | `HdsActionBar` | 截图观察 | 截图观察 | 截图观察 | 同一 action slot，保留 44pt/48dp 触控目标 |
| 按钮 | 5 种 Material button | `Button` + HDS 样式 | 截图观察 | 截图观察 | 截图观察 | 同一 `Button`，厂商只覆盖 token |
| Icon button / FAB | `IconButton` / `FAB` / `ExtendedFAB` | ArkUI Button / SymbolGlyph | 截图观察 | 截图观察 | 截图观察 | 共用形状/尺寸/按压状态 |
| Chips / 分段 / Toggle | `Chip` / `SegmentedButton` / `ToggleButtons` | `Chip` / `SegmentButton` | 截图观察 | 截图观察 | 截图观察 | 共用选中/禁用/按压状态 |
| 文本框 | `OutlinedTextField` / `TextField` | `TextInput` / `TextArea` | 截图观察 | 截图观察 | 截图观察 | 共用 label / helper / error 槽位 |
| 搜索 | `SearchBar` / `SearchView` | `Search` | 截图观察 | 截图观察 | 截图观察 | 共用清除/取消/聚焦状态 |
| Checkbox / Radio / Switch | Material 组件 | `Checkbox` / `Radio` / `Toggle` | 截图观察 | 截图观察 | 截图观察 | 共用选中/不确定/禁用状态 |
| Slider / Stepper | `Slider` / `RangeSlider` | `Slider` / `Counter` | 截图观察 | 截图观察 | 截图观察 | 共用轨道/滑块/数值槽位 |
| Picker / 日期时间 | `DatePicker` / `TimePicker` | `Picker` / `TextPicker` | 截图观察 | 截图观察 | 截图观察 | 滚动选择与弹层两种呈现 |
| 列表 / 卡片 | `ListItem` / `Card` | `List` / `ListItem` / `Grid` | 截图观察 | 截图观察 | 截图观察 | 共用行高、分组、分隔、选中状态 |
| 弹窗 | `AlertDialog` / `Dialog` | `Dialog` / 自定义弹窗 | 截图观察 | 截图观察 | 截图观察 | 共用遮罩、标题、正文、按钮区 |
| 底部面板 | `ModalBottomSheet` | `bindSheet` | 截图观察 | 截图观察 | 截图观察 | 共用 detent、拖拽把手、遮罩 |
| 菜单 / Popover | `DropdownMenu` / `Popup` | `Menu` / `Popup` | 截图观察 | 截图观察 | 截图观察 | 共用锚点、方向、焦点返回 |
| Snackbar / Toast | `SnackbarHost` / `Toast` | `Toast` / 提示条 | 截图观察 | 截图观察 | 截图观察 | 区分可操作 Snackbar 与短提示 |
| 进度 / 加载 | `LinearProgressIndicator` / `LoadingIndicator` | `Progress` / `LoadingProgress` | 截图观察 | 截图观察 | 截图观察 | 确定/不确定、线性/环形 |
| 徽标 / 头像 | `Badge` / `Avatar` 组合 | `Badge` / `Image` | 截图观察 | 截图观察 | 截图观察 | 共用角标位置和裁切规则 |
| 空 / 错 / 离线 | 自建状态模板 | 自建状态模板 | 截图观察 | 截图观察 | 截图观察 | 共用 EmptyState 结构 |
| 通知 | Android Notification | 系统通知（平台壳层） | 截图 + 官方通知能力 | 官方通知规范 | 官方通知规范 | 单独建模，不能当普通 App 组件 |
| 桌面小部件 | `AppWidget` | 服务卡片 / 系统能力 | 官方小部件规范 | 主题资源 | 原子组件 / Jovi 卡 | 只做公开规范表面 |
| 锁屏 / 控制中心 | 系统表面 | 系统表面 | 截图观察 | 主题引擎公规 | 主题资源公规 | 以“系统表面”建档，不伪造 API |

### 8.1 首批建议 32 个词条

先覆盖用户最容易“叫不出名字”的部分，再扩展长尾：

1. App bar（3 种高度/滚动状态）
2. Bottom navigation（3–5 个目的地）
3. Navigation rail / drawer
4. Floating toolbar
5. Filled / tonal / outlined / text button
6. Icon button / FAB
7. Button group / split button
8. Chip / segmented control
9. Search field
10. Text field（default / focused / error / disabled）
11. Checkbox / radio / switch
12. Slider
13. Stepper / counter
14. Picker / date picker / time picker
15. List item / grouped list
16. Card
17. Alert dialog
18. Bottom sheet（两个 detent）
19. Dropdown menu
20. Popover / context menu
21. Snackbar
22. Toast
23. Progress indicator
24. Badge / avatar
25. Empty state
26. Loading / skeleton
27. Notification（标准 / 长文本 / 大图）
28. 小米小部件（2×2 / 4×2）
29. 小米超级岛
30. ColorOS 通知 / 主题锁屏元素
31. vivo Jovi 卡片
32. HarmonyOS HDS navigation / tabs

每个词条至少提供：anatomy、2–4 个变体、6–10 个状态、1 个真实场景、1 组实现名、1 组出处。

## 9. 实施路线

> 实现状态（2026-12-14）：Android 64 条词条（Material 基座 + 厂商表面）、HarmonyOS 38 条 HDS / ArkUI 词条；四套 Android 皮肤已按各自图标语言拆分为 HyperOS 圆润实心、ColorOS 几何实心、OriginOS 细线三套字形，Material 基线不混入厂商图标。HyperOS / ColorOS / OriginOS 预览已按官方小部件规范、COUI 真机实测与 vivo 官方 HIG 重新校准：OriginOS 转为 System Blue、分组白卡、胶囊分段和透彩原子组件；ColorOS 转为 `#3482FF` 与六色功能语义；HyperOS 去除品牌字标并按 32px/600 大标题重建。Agent Skill 索引扩展为 374 条（iOS 266 + Android 70 + HarmonyOS 38），`/skill` 页面与 `skills/ioshub` 已改为跨平台说明。键盘与读屏的完整人工回归仍待补。

### Phase 0：资料与契约（本次完成）

- [x] 核实五套体系的最新公开版本、实现层和公开边界。
- [x] 确定“Android 基座 + 厂商皮肤”的架构。
- [x] 确定证据等级、数据契约和禁止伪造项。
- [x] 列出首批组件族与实施顺序。

### Phase 1：Android Material 基座

- 建立 `PlatformEntry`、token、PlatformPreview、StateMatrix。
- 先做 20 个高频组件，全部提供 Light/Dark、pressed/focused/disabled/selected。
- 用 Material 3 `1.5.0` 语义；不把动态色当默认品牌色。

### Phase 2：HarmonyOS 独立平台

- 按 HDS / ArkUI 官方 API 建组件与状态。
- 先做 HdsNavigation / HdsTabs / Button / TextInput / List / Dialog / Sheet。
- 所有尺寸和颜色带 API 版本与出处。

### Phase 3：HyperOS / ColorOS / OriginOS 皮肤

- 先建通知、小部件、超级岛、Jovi 卡、锁屏/主题等有官方文档的表面。
- 通用控件做截图采样，标注 `screenshot-observed`。
- 皮肤默认不自动切换；用户显式选择 `Material / HyperOS-inspired / ColorOS-inspired / OriginOS-inspired`。

### Phase 4：全站接入与验收

- 顶部平台切换：iOS / Android / HarmonyOS。
- 分类、搜索、收藏、详情页复用现有壳层。
- 全量视觉回归、键盘/读屏、`prefers-reduced-motion`、`prefers-contrast`、390 / 768 / 1440px。
- 生产构建不打包调研截图和未使用的厂商字体。

## 10. 验收标准

一个组件词条只有同时满足以下条件才算完成：

1. 有统一 anatomy，且卡片缩略图和详情页使用同一个 renderer。
2. 有 Light/Dark 预览；有至少 4 个可见状态，状态可切换。
3. 有实现名表：Compose / Views / ArkUI / 公开 Android 能力，按平台只写真实存在的部分。
4. 有 `evidence`、`confidence`、`sources`；`official-spec` 的 API 名必须有官方链接。
5. 截图采样项明确写“非官方 token”，不出现“官方复刻”“100% 一致”等未经证实的表述。
6. 390px 无横向溢出，键盘可达，按钮/开关有可读的 `aria-label` 和焦点环。
7. 卡片动画暂停，详情页可交互；`prefers-reduced-motion` 下关闭非必要动效。

## 11. 风险与对策

| 风险 | 对策 |
| --- | --- |
| 把 HyperOS/ColorOS/OriginOS 写成“官方组件库” | 只对公开文档项写 `official-spec`；其余统一 `screenshot-observed` |
| 把旧规范当当前版本 | 数据加 `sourceVersion`、`checkedAt`，旧规范只在历史说明里出现 |
| Android 组件名与厂商视觉混淆 | 平台 `/android` + skin 查询参数/切换器，词条标题显示 `Material` 或 `ColorOS-inspired` |
| 字体/图标/截图版权 | 自绘控件；图标用 Apache-2.0 / MIT 开源字形（MingCute / TDesign / Tabler）按厂商语言映射，不打包厂商官方图标；字体先做许可审查 |
| 预览与真实系统差异 | 明确“可交互示意”；详情页同时展示官方出处，后续可加真机截图对照 |
| 组件数量爆炸 | 先 32 个高频词条 × 状态，再按搜索数据扩展；不追求一次性穷举所有系统壳层 |

## 12. 官方资料索引

### Android / Material

- [Android 17 release notes](https://developer.android.com/about/versions/17/release-notes)
- [Compose Material 3 releases](https://developer.android.com/jetpack/androidx/releases/compose-material3)
- [Building with Material 3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)
- [Material 3 components](https://m3.material.io/components)
- [Material 3 interaction states](https://m3.material.io/foundations/interaction/states/overview)
- [Material 3 design tokens](https://m3.material.io/foundations/design-tokens/overview)
- [Material 3 motion](https://m3.material.io/styles/motion/overview/specs)
- [Compose Material 3 guide](https://developer.android.com/develop/ui/compose/designsystems/material3)
- [Material Components Android](https://github.com/material-components/material-components-android)
- [Dynamic color](https://developer.android.com/develop/ui/views/theming/dynamic-colors)
- [Edge-to-edge](https://developer.android.com/develop/ui/views/layout/edge-to-edge)
- [Predictive back](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture)
- [Adaptive layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive)

### HarmonyOS

- [HarmonyOS Design](https://developer.huawei.com/consumer/cn/design/)
- [UI Design Kit introduction](https://developer.huawei.com/consumer/en/doc/harmonyos-guides/ui-design-introduction/)
- [HdsNavigation API](https://developer.huawei.com/consumer/en/doc/harmonyos-references/ui-design-hdsnavigation/)
- [ArkUI overview](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arkui-overview)
- [UI Design Kit API](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/ui-design-api)
- [Polymorphic state attributes](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/ts-universal-attributes-polymorphic-style)
- [Corner radius](https://developer.huawei.com/consumer/cn/doc/design-guides/corner-radius-parameter-0000002556468705)
- [Spacing](https://developer.huawei.com/consumer/cn/doc/design-guides/interval-parameter-0000002562577161)
- [Color](https://developer.huawei.com/consumer/cn/doc/design-guides/color-0000001776857164)
- [Typography](https://developer.huawei.com/consumer/cn/doc/design-guides/typography-0000002622688363)
- [Immersive light](https://developer.huawei.com/consumer/cn/doc/design-guides/immersivelight-0000002612101053)
- [Animation](https://developer.huawei.com/consumer/cn/doc/design-guides/animation-attributes-0000001797117229)

### Xiaomi HyperOS

- [HyperOS](https://hyperos.mi.com/)
- [MiSans](https://hyperos.mi.com/font/)
- [Xiaomi widget design](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1664)
- [Xiaomi widget development](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1584)
- [Xiaomi Super Island](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2131)
- [HyperOS Compose guidance](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2047)
- [Miuix components](https://compose-miuix-ui.github.io/miuix/components/)（社区实现，按 HyperOS 设计指南重建）
- [Miuix community implementation](https://github.com/compose-miuix-ui/miuix)（非官方，仅视觉参考）

### OPPO ColorOS

- [ColorOS 17 press release](https://www.oppo.com/cn/newsroom/press/549/)
- [ColorOS 17](https://www.coloros.com/version/coloros17/)
- [OPPO notification design PDF](https://openfs.oppomobile.com/open/oop/202103/08/b17df00d0fb6f1e299ba057f85654b3c.pdf)
- [OPPO PUSH notification](https://open.oppomobile.com/documentation/page/info?id=11236)
- [OPPO theme engine](https://open.oppomobile.com/documentation/page/info?id=11134)
- [OPPO Sans 4.0](https://www.coloros.com/article/A00000074/)
- [COUI 17 implementation spec](https://costben.github.io/coui17/zh_CN/guide/specification)（社区按 ColorOS V17.0.0 真机实测）
- [COUI 17 color system](https://costben.github.io/coui17/zh_CN/guide/colors)

### vivo OriginOS

- [OriginOS 7](https://www.vivo.com.cn/originos)
- [vivo 2026-09-16 release](https://www.vivo.com.cn/brand/news/detail?id=1389&type=1)
- [OriginOS notification style](https://developers.vivo.com/doc/d/a40d4af1a40348659495ee30d67b7ae4)
- [OriginOS notification channels](https://developers.vivo.com/doc/d/a48e381369a24fb48b2512ffa3f49d47)
- [Jovi card UX](https://developers.vivo.com/doc/d/d0d58aa71780896702ccdfffe461e731)
- [Jovi card development](https://developers.vivo.com/doc/d/91ccb59d2a384d59892afacc88eb0c59)
- [vivo Sans](https://developers.vivo.com/doc/d/314fa33cbaec4a93be351cd44757d9d9)
- [OriginOS HIG](https://developers.vivo.com/hig/639368ab6a764b429d001c3c93cf7e8b)

