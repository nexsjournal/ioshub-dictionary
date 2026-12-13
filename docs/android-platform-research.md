# Android / HarmonyOS 组件词典前端实现调研

> 调研截止：2026-12-13  
> 范围：Android / Material 3 Expressive、Jetpack Compose、Views + Material Components、HarmonyOS ArkUI / HDS，以及 HyperOS、ColorOS、OriginOS 可公开引用的系统表面。  
> 结论：继续使用现有 **React 19 + TypeScript + Vite + 原生 CSS** 实现可交互预览；以 Material 3 作为 Android 行为基座；HarmonyOS 独立建模；HyperOS / ColorOS / OriginOS 按官方设计语言重建结构、材质和系统表面，但仍使用 Android 公开 API，不伪造厂商通用组件 API。
>
> 2026-12-13 补充：四套系统的完整视觉拆解见 `docs/research/hyperos-design.md`、`coloros-design.md`、`originos-design.md`、`harmonyos-design.md`。

---

## 1. 结论先行

| 决策 | 结论 | 理由 |
| --- | --- | --- |
| 预览载体 | 浏览器内 React 组件，不嵌 Android 模拟器/WebView | 首屏可控、可检索、可并排比较、可无障碍、可静态部署 |
| Android 基座 | Material 3 / Compose Material3 语义 | 组件、变体、状态、token、无障碍和自适应规则公开完整 |
| 主实现层 | Compose | Google 已明确 Android UI 为 Compose-first；Views Material Components 处于 maintenance mode |
| 兼容层 | Views API 单独列实现名，不驱动视觉结构 | 方便存量项目检索，不让预览被两套 API 分裂 |
| HarmonyOS | 独立平台，不放进 Android 皮肤 | 使用 ArkTS / ArkUI / HDS，组件名与行为均不同 |
| 厂商皮肤 | `material / hyperos / coloros / originos` 四种外观预设 | 只覆盖颜色、圆角、字体、阴影、材质节奏；不改变控件语义和 DOM |
| 厂商专属词条 | 只收公开系统表面 | 小部件、通知、超级岛、Jovi 卡、主题锁屏等有官方文档；通用控件无公开 API |
| 证据 | 每个词条保存 `evidence / confidence / sources / checkedAt` | 区分官方规范、营销描述、截图观察和本项目推导 |
| 渲染技术 | CSS custom properties + `@layer` + data 属性 + Container Queries | 同一组件适配卡片、详情、状态矩阵；皮肤切换不改结构 |
| 高级 CSS | View Transitions、`content-visibility`、可选 `@property` | 用于路由/状态过渡和长页面性能；都有降级路径 |
| 不采用 | WebGL 画普通控件、第二套 UI 框架、厂商字体打包 | 控件核心是语义和状态，不是 GPU 材质演示；字体许可需单独审查 |

---

## 2. 版本与公开度基线

| 体系 | 调研基线 | 实现层 | 词典策略 |
| --- | --- | --- | --- |
| Android | Android 17 / API 37；Compose Material3 `1.5.0` stable | Compose；Views + Material Components | 完整通用基座 |
| HarmonyOS | HarmonyOS Design / UI Design Kit / HDS；ArkUI API 26 基线 | ArkTS + ArkUI；HDS 扩展组件 | 独立平台，按官方 API 建档 |
| Xiaomi HyperOS | HyperOS 4 公开设计语言；小部件与超级岛有开发文档 | Android + AppWidget / Notification / MiPush | Android 皮肤 + 官方系统表面 |
| OPPO ColorOS | ColorOS 17；通知与主题资源有公开规范 | Android + Notification / 主题引擎 / OPPO PUSH | Android 皮肤 + 官方系统表面 |
| vivo OriginOS | OriginOS 7；Jovi 卡片、通知、主题资源有公开文档 | Android + Notification / 快应用子集 | Android 皮肤 + 官方系统表面 |

### 2.1 Compose 1.5.0 的稳定性边界

以下按官方 release notes 归类：

**已稳定，可作为词条主线**

- Expressive Buttons、ButtonGroup、SplitButton、ToggleButton 系列。
- Expressive TextField / OutlinedTextField 的 shape、tonal colors、inside/cutout label。
- FilterChip / InputChip 的 shape-morphing。
- SelectableDropdownMenuItem、CheckableDropdownMenuItem。
- VibrantTimePickerDialog、ScrollField、可滚动 TimePicker。
- WavyLinearProgressIndicator / WavyCircularProgressIndicator。
- FloatingToolbar / HorizontalFloatingToolbar。
- Expressive / Segmented ListItem。
- BottomAppBar、TopAppBar 变体、SearchBarState、Slider/RangeSlider、Carousel 基础 API、BasicAlertDialog。

**仍为 experimental，词条应标 `since` 与 experimental**

- `LoadingIndicator`、`ContainedLoadingIndicator`、`LoadingIndicatorDefaults`。
- `MaterialShapes` 和 `RoundedPolygon.toShape / toPath`。
- `AppBarWithSearch`、`AppBarWithSearchColors`。
- Carousel 的 parallax / multi-aspect 扩展。
- 独立静态 `Sheet`。

### 2.2 Views 的现实边界

Material Components for Android（MDC-Android）官方 README 已写明：

- Google I/O 2026 后 Android UI 进入 **Compose-first**。
- MDC-Android 进入 **maintenance mode**。
- 新界面优先 Compose；Views 只服务存量页面和互操作。

因此词典里仍应列 `MaterialButton`、`TextInputLayout`、`MaterialCardView` 等 Views 实现名，但：

1. 预览结构以 Compose / Material 3 为准。
2. 不为了 Views 维护第二套状态机。
3. 新 Expressive 组件若只有 Compose API，Views 列写“通过 `ComposeView` 互操作”，不伪造 View 类名。

---

## 3. 前端技术选型

### 3.1 为什么不用模拟器或 WebView

| 方案 | 问题 |
| --- | --- |
| Android 模拟器 / 云真机 | 首屏重、启动慢、无法同时排布多种厂商外观、截图和文本无法语义检索 |
| WebView 包 Compose / 原生页面 | 仍是外部运行时，状态联动和布局比较困难，无法在卡片中轻量渲染 |
| 引入第二套 Web UI 框架 | 与现有站点视觉、i18n、路由、收藏和搜索壳层冲突 |
| WebGL 绘制普通控件 | 可访问性、文本选择、焦点、键盘行为都更难；成本与收益不匹配 |
| **React + CSS 手写预览** | 可控、可状态化、可访问、可搜索、支持静态部署，与现有系统一致 |

### 3.2 预览的渲染分层

```text
PlatformCatalog / PlatformEntry
  └─ PlatformPreview
      ├─ SkinProvider        material | hyperos | coloros | originos
      ├─ DeviceFrame         status bar + content + gesture hint
      ├─ Scenario            真实页面外壳（列表、设置页、通知中心、桌面）
      └─ ComponentRenderer
          ├─ MaterialRenderer
          ├─ HarmonyRenderer
          ├─ HyperOSRenderer
          ├─ ColorOSRenderer
          └─ OriginOSRenderer
```

### 3.3 关键前端技术

- **CSS custom properties**：`primitive → semantic → component → platform` 四层 token。
- **`@layer`**：保证皮肤覆盖顺序稳定，避免厂商样式污染结构。
- **`data-*` 属性**：`data-platform`、`data-skin`、`data-theme`、`data-density`、`data-size`、`data-state`、`data-direction`。
- **Container Queries**：同一个 renderer 在卡片、详情页、状态矩阵中自适应。
- **View Transitions**：只用于页面与状态切换，`prefers-reduced-motion` 下降级。
- **`content-visibility: auto`**：长列表和状态矩阵延迟渲染，避免首屏一次挂载全部预览。
- **`@property`（可选）**：让颜色、长度 token 可插值；不支持时退化为普通变量。
- **`color-mix()`**：只用于主题混合，不把计算结果当官方 token。

### 3.4 状态机

建议统一状态集合，但每个词条只声明适用状态：

```text
default
hover
focused
pressed
selected / checked / indeterminate
expanded / collapsed
dragged
disabled
loading
error
empty
dark
large-text
```

状态切换必须同时服务于三种消费者：

1. 用户：点击按钮切换状态；
2. 搜索：状态名进入搜索索引；
3. 测试：可枚举、可截图、可做视觉回归。

---

## 4. Android / Material 组件族完整清单

> “视图层”一列是 MDC Views 对应的公开类或能力；写“—”表示没有等价的官方通用 View 组件，不能硬造。  
> Compose API 以 `androidx.compose.material3` 包为准，组件链接统一指向官方 API 总索引。

### 4.1 按钮、操作与选择

| 组件族 | Compose API | Views API（MDC） | 变体 / 关键状态 | 官方依据 |
| --- | --- | --- | --- | --- |
| Common buttons | `Button`、`FilledButton`、`ElevatedButton`、`FilledTonalButton`、`OutlinedButton`、`TextButton` | `MaterialButton` | filled / elevated / tonal / outlined / text；enabled / pressed / focused / disabled / loading | [M3 Buttons](https://m3.material.io/components/buttons/overview) · [Compose API](https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#button) |
| Icon buttons | `IconButton`、`FilledIconButton`、`FilledTonalIconButton`、`OutlinedIconButton`、`IconToggleButton` | `MaterialButton`（icon + `iconGravity`） | standard / filled / tonal / outlined；toggle / disabled / focus | [M3 Icon buttons](https://m3.material.io/components/icon-buttons/overview) |
| FAB | `FloatingActionButton` | `FloatingActionButton` | small / medium / large；pressed / disabled / focused | [M3 FAB](https://m3.material.io/components/floating-action-button/overview) |
| Extended FAB | `ExtendedFloatingActionButton` | `ExtendedFloatingActionButton` | collapsed / expanded / loading / disabled | [M3 Extended FAB](https://m3.material.io/components/extended-fab/overview) |
| FAB menu | `FloatingActionButtonMenu` | 通过 `ComposeView` 互操作 | closed / open / expanded / pressed | [M3 FAB menu](https://m3.material.io/components/fab-menu/overview) |
| Button group | `ButtonGroup` | `MaterialButtonGroup` | connected / standard / overflow；pressed / disabled | [M3 Button groups](https://m3.material.io/components/button-groups/overview) |
| Split button | `SplitButton` | `MaterialSplitButton` | filled / tonal；main pressed / trailing expanded / disabled | [M3 Split button](https://m3.material.io/components/split-button/overview) |
| Toggle buttons | `ToggleButton`、`ElevatedToggleButton`、`FilledTonalToggleButton`、`OutlinedToggleButton` | `MaterialButtonToggleGroup` + `MaterialButton` | unchecked / checked / indeterminate / disabled | [M3 Toggle buttons](https://m3.material.io/components/toggle-buttons/overview) |
| Segmented buttons | `SingleChoiceSegmentedButtonRow`、`MultiChoiceSegmentedButtonRow`、`SegmentedButton` | `MaterialButtonToggleGroup`（视觉近似，不是同名 API） | single / multi；selected / pressed / disabled | [M3 Segmented buttons](https://m3.material.io/components/segmented-buttons/overview) |
| Chips | `AssistChip`、`FilterChip`、`InputChip`、`SuggestionChip` | `Chip`、`ChipGroup` | assist / filter / input / suggestion；selected / pressed / disabled / error | [M3 Chips](https://m3.material.io/components/chips/overview) |
| Checkbox | `Checkbox`、`TriStateCheckbox` | `MaterialCheckBox` | unchecked / checked / indeterminate / disabled / error | [M3 Checkbox](https://m3.material.io/components/checkbox/overview) |
| Radio button | `RadioButton` | `MaterialRadioButton` | selected / unselected / disabled / focus | [M3 Radio button](https://m3.material.io/components/radio-button/overview) |
| Switch | `Switch` | `MaterialSwitch` | on / off / disabled / focus / pressed | [M3 Switch](https://m3.material.io/components/switch/overview) |
| Slider | `Slider`、`RangeSlider` | `Slider`、`RangeSlider` | continuous / discrete / ranged；dragged / focused / disabled | [M3 Slider](https://m3.material.io/components/sliders/overview) |

### 4.2 输入、搜索与选择器

| 组件族 | Compose API | Views API（MDC） | 变体 / 关键状态 | 官方依据 |
| --- | --- | --- | --- | --- |
| Filled text field | `TextField`、`BasicTextField`、`SecureTextField` | `TextInputLayout` + `TextInputEditText` | single-line / multi-line / prefix / suffix / leading / trailing / error | [M3 Text fields](https://m3.material.io/components/text-fields/overview) |
| Outlined text field | `OutlinedTextField`、`OutlinedSecureTextField` | `TextInputLayout`（`OutlinedBox`） | label inside / cutout / focused / error / disabled | [M3 Text fields](https://m3.material.io/components/text-fields/overview) |
| Search bar | `SearchBar`、`DockedSearchBar`、`ExpandedFullScreenSearchBar`、`ExpandedDockedSearchBar` | `SearchBar`、`SearchView` | collapsed / expanded / docked / focused / empty / query | [M3 Search](https://m3.material.io/components/search/overview) |
| Search app bar | `AppBarWithSearch`（experimental） | `SearchBar` 放入 `AppBarLayout`，配合 `ThemeOverlay.Material3Expressive.AppBarWithSearch` | small / lifted / expanded / scrolled | [MDC Search](https://github.com/material-components/material-components-android/blob/master/docs/components/Search.md) |
| Date picker | `DatePicker`、`DateRangePicker`、`DatePickerDialog` | `MaterialDatePicker` | docked / modal / input / range；selected / error / disabled | [M3 Date pickers](https://m3.material.io/components/date-pickers/overview) |
| Time picker | `TimePicker`、`TimeInput`、`TimePickerDialog`、`VibrantTimePickerDialog` | `MaterialTimePicker` | dial / input / scroll；12h / 24h；focused / error | [M3 Time pickers](https://m3.material.io/components/time-pickers/overview) |
| Menus | `DropdownMenu`、`ExposedDropdownMenuBox`、`SelectableDropdownMenuItem`、`CheckableDropdownMenuItem` | `PopupMenu`、`ThemeOverlay.Material3` 的 popup styles、`TextInputLayout` exposed dropdown | open / focused / selected / checked / submenu / disabled | [M3 Menus](https://m3.material.io/components/menus/overview) |
| Tooltip | `TooltipBox`、`PlainTooltip`、`RichTooltip` | `TooltipCompat` / `TooltipDrawable`（按官方 MDC Tooltip 文档） | plain / rich；hover / focused / dismissed | [M3 Tooltips](https://m3.material.io/components/tooltips/overview) |

### 4.3 容器与内容

| 组件族 | Compose API | Views API（MDC） | 变体 / 关键状态 | 官方依据 |
| --- | --- | --- | --- | --- |
| Cards | `Card`、`ElevatedCard`、`OutlinedCard` | `MaterialCardView` | elevated / filled / outlined；pressed / selected / checkable / disabled | [M3 Cards](https://m3.material.io/components/cards/overview) |
| Lists | `ListItem`（expressive / segmented） | `RecyclerView` + `ListItemLayout` / `ListItemCardView` | one-line / two-line / three-line；selected / pressed / disabled / swipe | [M3 Lists](https://m3.material.io/components/lists/overview) |
| Dividers | `HorizontalDivider`、`VerticalDivider` | `MaterialDivider`、`MaterialDividerItemDecoration` | full-width / inset / vertical | [M3 Divider](https://m3.material.io/components/divider/overview) |
| Badges | `Badge`、`BadgedBox` | `BadgeDrawable` | small / large / dot；max count / hidden / selected context | [M3 Badge](https://m3.material.io/components/badges/overview) |
| Carousel | `HorizontalMultiBrowseCarousel`、`HorizontalUncontainedCarousel`、`HorizontalCenteredHeroCarousel` | `CarouselLayoutManager` + `RecyclerView` + strategies | multi-browse / uncontained / hero / full-screen；dragged / snapped | [M3 Carousel](https://m3.material.io/components/carousel/overview) |
| Progress indicators | `LinearProgressIndicator`、`CircularProgressIndicator`、`WavyLinearProgressIndicator`、`WavyCircularProgressIndicator` | `LinearProgressIndicator`、`CircularProgressIndicator` | determinate / indeterminate / wavy / error / disabled | [M3 Progress](https://m3.material.io/components/progress-indicators/overview) |
| Loading indicators | `LoadingIndicator`、`ContainedLoadingIndicator`（experimental） | `LoadingIndicator` | uncontained / contained / determinate / indeterminate / delay | [M3 Loading indicator](https://m3.material.io/components/loading-indicator/overview) |
| Pull to refresh | `PullToRefreshBox` | AndroidX `SwipeRefreshLayout` | idle / pulling / refreshing / error | [Compose API](https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#PullToRefreshBox) |
| Avatars | 无单独 Material 组件；用 `Box` / `Surface` / `Image` 组合 | `ShapeableImageView` / `ImageView` | image / initials / icon；sizes / badge / group | 本项目 `derived` 映射，不标 official component |

### 4.4 导航、外壳与工具栏

| 组件族 | Compose API | Views API（MDC） | 变体 / 关键状态 | 官方依据 |
| --- | --- | --- | --- | --- |
| Top app bar | `TopAppBar`、`CenterAlignedTopAppBar`、`MediumTopAppBar`、`LargeTopAppBar`、`MediumFlexibleTopAppBar`、`LargeFlexibleTopAppBar`、`TwoRowsTopAppBar` | `MaterialToolbar`、`AppBarLayout`、`CollapsingToolbarLayout` | small / medium / large / flexible / two-row；scrolled / collapsed / pinned | [M3 Top app bar](https://m3.material.io/components/top-app-bar/overview) |
| Bottom app bar | `BottomAppBar`、`FlexibleBottomAppBar` | `BottomAppBar` | standard / flexible；actions / fab slot / scrolled | [M3 Bottom app bar](https://m3.material.io/components/bottom-app-bar/overview) |
| Navigation bar | `NavigationBar`、`NavigationBarItem` | `NavigationBarView`、`BottomNavigationView` | 3–5 destinations；selected / unselected / badge | [M3 Navigation bar](https://m3.material.io/components/navigation-bar/overview) |
| Navigation rail | `NavigationRail`、`NavigationRailItem` | `NavigationRailView` | collapsed / expanded；selected / badge / header / fab | [M3 Navigation rail](https://m3.material.io/components/navigation-rail/overview) |
| Navigation drawer | `ModalNavigationDrawer`、`ModalDrawerSheet`、`PermanentNavigationDrawer`、`DismissibleNavigationDrawer` | `NavigationView` + `DrawerLayout` | modal / standard / dismissible / permanent；open / closed / selected | [M3 Navigation drawer](https://m3.material.io/components/navigation-drawer/overview) |
| Tabs | `PrimaryTabRow`、`SecondaryTabRow`、`PrimaryScrollableTabRow`、`SecondaryScrollableTabRow` | `TabLayout` | primary / secondary / fixed / scrollable；selected / pressed / focused | [M3 Tabs](https://m3.material.io/components/tabs/overview) |
| Floating toolbar | `FloatingToolbar`、`HorizontalFloatingToolbar` | `FloatingToolbarLayout` | collapsed / expanded / fab-equipped / overflow / scrolled | [M3 Floating toolbar](https://m3.material.io/components/floating-toolbar/overview) |
| Docked toolbar | Compose 以 `ButtonGroup` / 自定义容器组合 | `DockedToolbarLayout` | standard / expressive；pressed / disabled / overflow | [MDC Docked toolbar](https://github.com/material-components/material-components-android/blob/master/docs/components/DockedToolbar.md) |
| Adaptive navigation | `NavigationSuiteScaffold`（adaptive navigation suite） | `NavigationBarView` / `NavigationRailView` / `NavigationView` 按窗口切换 | compact / medium / expanded；selected / open | [Adaptive apps](https://developer.android.com/develop/ui/compose/layouts/adaptive/get-started-with-adaptive-apps) |

### 4.5 反馈、浮层与系统表面

| 组件族 | Compose API | Views API（MDC / Android） | 变体 / 关键状态 | 官方依据 |
| --- | --- | --- | --- | --- |
| Alert dialog | `AlertDialog`、`BasicAlertDialog` | `MaterialAlertDialogBuilder` | basic / confirmation / destructive / custom content；open / dismissed | [M3 Dialog](https://m3.material.io/components/dialogs/overview) |
| Bottom sheet | `ModalBottomSheet`、`BottomSheetScaffold` | `BottomSheetDialog`、`BottomSheetDialogFragment`、`BottomSheetBehavior`、`BottomSheetDragHandleView` | modal / standard；partial / expanded / dragging / dismissed | [M3 Bottom sheet](https://m3.material.io/components/bottom-sheets/overview) |
| Static sheet | `Sheet`（experimental） | `SideSheetDialog`、`SideSheetBehavior`（Views 公开 API） | anchored / side / static；open / dragging / dismissed | [M3 Side sheets](https://m3.material.io/components/side-sheets/overview) |
| Snackbar | `SnackbarHost`、`Snackbar` | `Snackbar` | short / long / action / dismiss / error | [M3 Snackbar](https://m3.material.io/components/snackbar/overview) |
| Toast | 无 Material 组件；Android 平台 `Toast` | `Toast` | short / long；仅短提示，不承载动作 | [Android Toast](https://developer.android.com/guide/topics/ui/notifiers/toasts) |
| Scrim | 与 `ModalBottomSheet` / `Dialog` 组合；1.5 新增独立 scrim | Dialog / BottomSheet 内部 | visible / animated / dismissed | [Compose release notes](https://developer.android.com/jetpack/androidx/releases/compose-material3#1.5.0) |
| Notification | Android `NotificationCompat` / `NotificationChannel` | `NotificationCompat`、`Notification.Builder` | standard / big text / big picture / messaging / progress / media | [Notifications](https://developer.android.com/develop/ui/views/notifications) |
| App widget | `Glance` / `GlanceAppWidget` | `AppWidgetProvider` + `RemoteViews` | information / collection / control / hybrid；resize / preview | [App widgets](https://developer.android.com/develop/ui/views/appwidgets/overview) |

---

## 5. Android 平台能力与实现

| 能力 | Compose | Views | 词典中的建模 |
| --- | --- | --- | --- |
| 动态色 | `dynamicLightColorScheme()` / `dynamicDarkColorScheme()` | `DynamicColors.applyToActivitiesIfAvailable()` | `official-spec`；品牌 CTA 应锁定，不让动态色覆盖核心识别 |
| Edge-to-edge | `Scaffold` + `WindowInsets.safeDrawing` + `imePadding()` | `WindowCompat` + `WindowInsetsCompat` | 建“状态栏/系统栏”槽位，展示 insets 而非伪造系统控件 |
| Predictive back | `PredictiveBackHandler` | `OnBackPressedCallback`；Android 16+ 关注 `OnBackInvokedCallback` | 做可取消进度动画词条，不画成普通页面跳转 |
| 自适应布局 | `currentWindowAdaptiveInfo()`、WindowSizeClass、`NavigationSuiteScaffold` | `WindowSizeClass` + 资源限定符 + 自适应布局 | 同一内容展示 compact / medium / expanded 三态 |
| 动效 | `MaterialTheme.motionScheme`、Expressive motion | MotionLayout / 动画资源 | 只表现节奏和状态，不伪造厂商专有 spring 参数 |
| 无障碍 | semantics、`contentDescription`、最小触控目标 | `contentDescription`、`ViewCompat`、TalkBack | 所有预览有键盘焦点、可读标签和禁用状态 |

---

## 6. HarmonyOS：独立平台

HarmonyOS 不是 Android 皮肤。UI Design Kit / HDS 使用 ArkTS + ArkUI，词条必须写 `platform: 'harmony'`。

### 6.1 公开组件入口

- 导航：`HdsNavigation`、`HdsNavDestination`；自 5.1.0(18) 起提供，标题栏支持随滚动动态模糊。
- 页签：`HdsTabs`、`Tabs` / `TabContent`；`HdsTabs` 自 6.0.0(20) 起提供。
- 侧栏：`HdsSideBar`、`HdsSideMenu`。
- 操作栏：`HdsActionBar`。
- 列表：`HdsListItem`、`HdsListItemCard`、`List`、`Grid`。
- 轻提示：`HdsSnackBar`。
- 基础 ArkUI：`Button`、`TextInput`、`Search`、`Checkbox`、`Radio`、`Toggle`、`Slider`、`Picker`、`Dialog`、`bindSheet`。

### 6.2 公开状态与 token

- 通用状态：`normal / pressed / clicked / disabled / focused / selected`；API 26 基线增加 `hovered`。
- `selected` 只用于适用的可选项，不是所有控件都有。
- 已公开的间距与圆角可按 4vp 基数和 4 / 8 / 16 / 20 / 32vp 常用档建模。
- 字体为 HarmonyOS Sans；颜色、动效和材质以官方文档版本为准。
- 系统控制中心、设置、系统弹窗等壳层没有逐个公开为 ArkUI 组件，只能做“系统界面观察”，不能编造组件名。

> 官方入口：[HarmonyOS Design](https://developer.huawei.com/consumer/cn/design/) · [UI Design Kit](https://developer.huawei.com/consumer/en/doc/harmonyos-guides/ui-design-introduction/) · [HdsNavigation](https://developer.huawei.com/consumer/en/doc/harmonyos-references/ui-design-hdsnavigation/) · [HdsTabs](https://developer.huawei.com/consumer/en/doc/harmonyos-references/ui-design-hdstabs/) · [ArkUI](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arkui-overview) · [多态状态属性](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/ts-universal-attributes-polymorphic-style)

---

## 7. HyperOS / ColorOS / OriginOS：证据边界

本节保留厂商公开能力与 API 边界。实际预览已从“仅换 token”升级为独立结构分支：HyperOS 的悬浮 dock / 柔光玻璃、ColorOS 的浮岛 / 流体云、OriginOS 的原子组件 / 透彩材质分别建模；通用行为仍由 React 状态与 Android 语义承载。

### 7.1 Xiaomi HyperOS

**可标 `official-spec` 的表面**

- 小部件：Android `AppWidgetProvider` + `RemoteViews` + XML。
- 手机尺寸支持 `2x2 / 4x2 / 4x4`；平板另有 `Pad 4x2`。
- Widget 进程名 `:widgetProvider`，不能拉起其它进程；技术文档限制进程内存不超过 35MB，审核规范另有 40M 表述，发布前应以最新官方页面和设备实测为准。
- 小部件内禁止上下/左右滑动和文字输入。
- 超级岛：普通 Notification extras 写 `miui.focus.param`，或经 MiPush 接入；使用官方模板。
- MiSans：HyperOS 系统字体，官方页面说明其为全球字体家族，小部件规范推荐使用 MiSans。

**只能标 `official-marketing` / `screenshot-observed` 的表面**

- HyperOS 4 的“生命感美学”、柔光玻璃、交互光效、悬浮框架等设计方向。
- 通用 Button / Card / TextField 的厂商 token 和 API 未公开，不能写成“HyperOS 官方按钮”。

> 官方入口：[HyperOS](https://hyperos.mi.com/) · [小部件设计规范](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1664) · [小部件开发](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1584) · [超级岛开发指南](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2131) · [MiSans](https://hyperos.mi.com/font/)

### 7.2 OPPO ColorOS

**可标 `official-spec` 的表面**

- Android Notification / NotificationChannel。
- OPPO 通知设计规范：文字通知构成、单行/双行、图片通知、下载进度、通知类别命名。
- 主题引擎 XML 控件：`Image / Text / Time / DateTime / Button / Group / Slider / SliderEx / Unlocker / MusicControl`。这些是主题包内部控件，不是第三方 app 的通用 UI 组件。
- OPPO PUSH 标准、长文本、大图通知。

**皮肤边界**

- ColorOS 17 的“流体设计 / 凝光视效 / 流体动效 / 柔性反馈”可作为视觉方向。
- 没有公开的通用 ColorOS UI SDK、Compose 组件库或运行时主题注入 API。
- 通用控件只能用截图采样，标 `screenshot-observed`；不能写“ColorOS 官方 Button token”。

> 官方入口：[ColorOS 17](https://www.coloros.com/version/coloros17/) · [OPPO 通知设计规范 PDF](https://openfs.oppomobile.com/open/oop/202103/08/b17df00d0fb6f1e299ba057f85654b3c.pdf) · [OPPO PUSH 通知](https://open.oppomobile.com/documentation/page/info?id=11236)

### 7.3 vivo OriginOS

**可标 `official-spec` 的表面**

- Android Notification / NotificationChannel：标准、长文本、媒体、进度模板。
- Jovi 卡片基于快应用子集，通过 `@system.card` 接入；公开 UX 文档口径为单页、无页面栈、支持折叠/展开、固定宽度 344dp、底部最多 4 个文字按钮。发布前需在登录态复核当前文档版本。
- 主题资源：桌面图标、原子组件、状态栏、控制中心、侧边返回等。

**皮肤边界**

- OriginOS 7 的“光影美学 / 动态透彩 / 液态弹性动效”只能作为材质与动效方向。
- 没有公开的通用 OriginOS UI 组件库；通用控件做“OriginOS-inspired”视觉，不伪造 API。

> 官方入口：[OriginOS 7](https://www.vivo.com.cn/originos) · [vivo 通知样式](https://developers.vivo.com/doc/d/a40d4af1a40348659495ee30d67b7ae4) · [Jovi 卡片 UX](https://developers.vivo.com/doc/d/d0d58aa71780896702ccdfffe461e731) · [Jovi 卡片开发](https://developers.vivo.com/doc/d/91ccb59d2a384d59892afacc88eb0c59)

---

## 8. 前端数据与路由设计

### 8.1 数据契约

现有 `Entry` 不改造，新增平行契约：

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
  name: { zh: string; en: string }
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
```

### 8.2 路由

保持现有 iOS 路径不变，平台扩展使用平行路径：

```text
/                               iOS 词典
/android                        Android Material 词典
/android?skin=hyperos           HyperOS 皮肤
/android?skin=coloros           ColorOS 皮肤
/android?skin=originos          OriginOS 皮肤
/android/entry/:id?skin=...     Android 词条详情
/harmony                        HarmonyOS 独立词典
/harmony/entry/:id              HarmonyOS 词条详情
/en/...                         现有英文前缀继续生效
```

皮肤用查询参数而不是复制页面：同一词条、同一状态、同一实现名，只换视觉 token 与场景外壳。

### 8.3 Token 分层

```text
primitive   色板 / 字号 / 间距 / 圆角 / 阴影 / 弹簧
semantic    canvas, surface, text, muted, accent, danger, outline,
            focus, state-layer, control-height, motion-*
component   button-bg, button-fg, input-stroke, sheet-radius,
            nav-height, tab-indicator
platform    material.*, harmony.*, hyperos.*, coloros.*, originos.*
```

皮肤只允许覆盖 `semantic` 和少量 `component` 值，不允许改变 DOM 结构、点击区域和可访问性语义。

### 8.4 建议目录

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
    SkinProvider.tsx
    StateMatrix.tsx
  data/platforms/
    android/
      navigation.ts
      actions.ts
      inputs.ts
      content.ts
      feedback.ts
      system.ts
      oem.ts
    harmony.ts
  demos/platforms/
    material.tsx
    harmony.tsx
    hyperos.tsx
    coloros.tsx
    originos.tsx
```

---

## 9. 首批词条建议

目标不是一次性穷举系统壳层，而是先覆盖用户“叫不出名字”的高频部分。以下 69 条可直接映射为 `PlatformEntry`。

### 9.1 导航与外壳（12）

| id | 名称 | 主要实现名 | 证据 |
| --- | --- | --- | --- |
| `top-app-bar` | Top app bar / 顶部应用栏 | `TopAppBar`、`MaterialToolbar` | official-spec |
| `bottom-app-bar` | Bottom app bar / 底部应用栏 | `BottomAppBar` | official-spec |
| `navigation-bar` | Navigation bar / 底部导航 | `NavigationBar`、`BottomNavigationView` | official-spec |
| `navigation-rail` | Navigation rail / 侧边导航 | `NavigationRail`、`NavigationRailView` | official-spec |
| `navigation-drawer` | Navigation drawer / 抽屉 | `ModalNavigationDrawer`、`NavigationView` | official-spec |
| `tabs-primary` | Primary tabs / 一级页签 | `PrimaryTabRow`、`TabLayout` | official-spec |
| `tabs-secondary` | Secondary tabs / 二级页签 | `SecondaryTabRow` | official-spec |
| `floating-toolbar` | Floating toolbar / 浮动工具栏 | `FloatingToolbar`、`FloatingToolbarLayout` | official-spec |
| `search-app-bar` | Search app bar / 搜索应用栏 | `AppBarWithSearch`（experimental） | official-spec |
| `adaptive-navigation` | Adaptive navigation / 自适应导航 | `NavigationSuiteScaffold` | official-spec |
| `status-bar` | Status bar / 状态栏 | `WindowInsets` / 系统 Bar | official-spec |
| `predictive-back` | Predictive back / 预测式返回 | `PredictiveBackHandler` | official-spec |

### 9.2 操作与按钮（12）

| id | 名称 | 主要实现名 | 证据 |
| --- | --- | --- | --- |
| `button-filled` | Filled button / 实心按钮 | `Button`、`FilledButton` | official-spec |
| `button-tonal` | Filled tonal button / 色调按钮 | `FilledTonalButton` | official-spec |
| `button-outlined` | Outlined button / 描边按钮 | `OutlinedButton` | official-spec |
| `button-text` | Text button / 文字按钮 | `TextButton` | official-spec |
| `icon-button` | Icon button / 图标按钮 | `IconButton` | official-spec |
| `fab` | FAB / 浮动操作按钮 | `FloatingActionButton` | official-spec |
| `extended-fab` | Extended FAB | `ExtendedFloatingActionButton` | official-spec |
| `fab-menu` | FAB menu / 浮动按钮菜单 | `FloatingActionButtonMenu` | official-spec |
| `button-group` | Button group / 按钮组 | `ButtonGroup`、`MaterialButtonGroup` | official-spec |
| `split-button` | Split button / 分裂按钮 | `SplitButton`、`MaterialSplitButton` | official-spec |
| `toggle-button` | Toggle button / 切换按钮 | `ToggleButton` | official-spec |
| `segmented-button` | Segmented button / 分段按钮 | `SegmentedButton` | official-spec |

### 9.3 输入与选择（12）

| id | 名称 | 主要实现名 | 证据 |
| --- | --- | --- | --- |
| `chip` | Chips / 标签片 | `AssistChip`、`FilterChip`、`Chip` | official-spec |
| `text-field-filled` | Filled text field / 填充文本框 | `TextField`、`TextInputLayout` | official-spec |
| `text-field-outlined` | Outlined text field / 描边文本框 | `OutlinedTextField` | official-spec |
| `search-bar` | Search bar / 搜索栏 | `SearchBar`、`SearchBar`（Views） | official-spec |
| `checkbox` | Checkbox / 复选框 | `Checkbox`、`MaterialCheckBox` | official-spec |
| `radio-button` | Radio button / 单选按钮 | `RadioButton`、`MaterialRadioButton` | official-spec |
| `switch` | Switch / 开关 | `Switch`、`MaterialSwitch` | official-spec |
| `slider` | Slider / 滑块 | `Slider` | official-spec |
| `range-slider` | Range slider / 范围滑块 | `RangeSlider` | official-spec |
| `date-picker` | Date picker / 日期选择器 | `DatePicker`、`MaterialDatePicker` | official-spec |
| `time-picker` | Time picker / 时间选择器 | `TimePicker`、`MaterialTimePicker` | official-spec |
| `stepper` | Stepper / 数量步进器 | `IconButton` 组合；无同名 Material 组件 | derived |

### 9.4 内容与容器（8）

| id | 名称 | 主要实现名 | 证据 |
| --- | --- | --- | --- |
| `card` | Card / 卡片 | `Card`、`MaterialCardView` | official-spec |
| `list-item` | List item / 列表项 | `ListItem`、`ListItemLayout` | official-spec |
| `grouped-list` | Grouped list / 分组列表 | `ListItem` segmented / section container | derived |
| `divider` | Divider / 分割线 | `HorizontalDivider`、`MaterialDivider` | official-spec |
| `badge` | Badge / 徽标 | `Badge`、`BadgeDrawable` | official-spec |
| `avatar` | Avatar / 头像 | 无独立 Material 组件；组合实现 | derived |
| `carousel` | Carousel / 轮播 | `HorizontalMultiBrowseCarousel` | official-spec |
| `empty-state` | Empty state / 空状态 | 自建模板 | derived |

### 9.5 反馈、浮层与进度（9）

| id | 名称 | 主要实现名 | 证据 |
| --- | --- | --- | --- |
| `dialog-alert` | Alert dialog / 对话框 | `AlertDialog`、`MaterialAlertDialogBuilder` | official-spec |
| `bottom-sheet` | Bottom sheet / 底部面板 | `ModalBottomSheet`、`BottomSheetDialog` | official-spec |
| `side-sheet` | Side sheet / 侧边面板 | `SideSheetDialog`；Compose `Sheet` experimental | official-spec |
| `menu-dropdown` | Dropdown menu / 下拉菜单 | `DropdownMenu`、`PopupMenu` | official-spec |
| `tooltip` | Tooltip / 提示浮层 | `TooltipBox` | official-spec |
| `snackbar` | Snackbar / 底部提示条 | `SnackbarHost`、`Snackbar` | official-spec |
| `toast` | Toast / 轻提示 | Android `Toast` | official-spec |
| `progress-indicator` | Progress indicator / 进度条 | `LinearProgressIndicator`、`CircularProgressIndicator` | official-spec |
| `loading-indicator` | Loading indicator / 加载指示器 | `LoadingIndicator`（experimental） | official-spec |

### 9.6 系统能力与自适应（5）

| id | 名称 | 主要实现名 | 证据 |
| --- | --- | --- | --- |
| `notification` | Notification / 通知 | `NotificationCompat`、`NotificationChannel` | official-spec |
| `app-widget` | App widget / 桌面小部件 | `AppWidgetProvider`、`RemoteViews`、`Glance` | official-spec |
| `dynamic-color` | Dynamic color / 动态色 | `dynamicLightColorScheme`、`DynamicColors` | official-spec |
| `edge-to-edge` | Edge-to-edge / 沉浸式边缘 | `WindowInsets.safeDrawing` | official-spec |
| `window-size-class` | Window size class / 窗口尺寸类 | `currentWindowAdaptiveInfo` | official-spec |

### 9.7 厂商公开表面（6）

| id | 名称 | 平台 / 皮肤 | 主要实现名 | 证据 |
| --- | --- | --- | --- | --- |
| `hyperos-widget` | HyperOS widget / 小米小部件 | Android / hyperos | `AppWidgetProvider` + `RemoteViews` | official-spec |
| `hyperos-super-island` | Super Island / 小米超级岛 | Android / hyperos | Notification extras `miui.focus.param` | official-spec |
| `coloros-notification` | ColorOS notification / ColorOS 通知 | Android / coloros | Android NotificationChannel + OPPO 通知规范 | official-spec |
| `coloros-lock-screen-elements` | ColorOS lock-screen elements / 锁屏元素 | Android / coloros | 主题引擎 XML 控件 | official-spec（仅主题包内部） |
| `originos-jovi-card` | Jovi card / Jovi 卡片 | Android / originos | `@system.card`（快应用子集） | official-spec |
| `originos-notification` | OriginOS notification / OriginOS 通知 | Android / originos | Android NotificationChannel | official-spec |

### 9.8 HarmonyOS 独立词条（5）

| id | 名称 | 主要实现名 | 证据 |
| --- | --- | --- | --- |
| `harmonyos-hds-navigation` | HDS Navigation / 鸿蒙导航 | `HdsNavigation` / `HdsNavDestination` | official-spec |
| `harmonyos-hds-tabs` | HDS Tabs / 鸿蒙页签 | `HdsTabs`、`Tabs` | official-spec |
| `harmonyos-hds-list-item` | HDS List item / 鸿蒙列表项 | `HdsListItem` | official-spec |
| `harmonyos-text-input` | HarmonyOS TextInput / 鸿蒙输入框 | `TextInput` | official-spec |
| `harmonyos-sheet` | HarmonyOS Sheet / 鸿蒙半模态 | `bindSheet` | official-spec |

---

## 10. 前端实现规格

### 10.1 渲染器职责

每个 renderer 只做四件事：

1. 读取语义 props（variant、state、size、density、theme）；
2. 选择对应平台 token；
3. 输出语义 HTML 与状态属性；
4. 使用统一事件、焦点和 ARIA 规则。

不允许：

- 为每个厂商复制一份组件实现；
- 用皮肤切换改变点击区域、DOM 层级或读屏文本；
- 把截图观察值标成官方 token；
- 在卡片预览里放真实输入或可导航控件（详情页才允许交互）。

### 10.2 卡片与详情复用

同一个 `PlatformEntry`：

- 卡片：`compact`，固定浅色 Material 预览底，禁用交互，展示 1 个代表变体。
- 详情：完整 `DeviceFrame` + 状态切换 + 变体切换 + skin/theme 切换。
- 状态矩阵：多实例并排，每个实例只渲染一个状态，带可读标签。

### 10.3 性能

- 卡片预览懒挂载；长分类列表启用 `content-visibility: auto`。
- 只把当前 skin 的 token CSS 注入到预览根节点，避免全站切换。
- 动画只使用 `transform` / `opacity`；状态切换可被中断。
- `prefers-reduced-motion` 下关闭非必要动效，`prefers-reduced-transparency` 下把玻璃降级为实色表面。
- 非当前 skin 的厂商截图、字体和未使用资源不进入首屏 bundle。

### 10.4 验收

每个词条必须满足：

1. 卡片和详情使用同一个 renderer。
2. 至少 4 个可切换状态；不是所有组件都强行凑满。
3. Compose / Views / ArkUI / 公开 Android 能力的实现名真实存在。
4. 有 `evidence`、`confidence`、`sources.checkedAt`。
5. 截图采样项明确写“非官方 token”。
6. 390px 无横向溢出；键盘可达；触控目标不小于 48dp 等效尺寸。
7. `prefers-reduced-motion`、`prefers-contrast`、`prefers-reduced-transparency` 有降级。
8. 浅色/深色预览都可读；iOS 词条与页面行为不被破坏。

---

## 11. 风险与对策

| 风险 | 对策 |
| --- | --- |
| 把 Expressive experimental API 标成稳定 | 数据里加 `since` / `status: stable | experimental`，以 1.5.0 release notes 为准 |
| 把 HyperOS / ColorOS / OriginOS 写成官方组件库 | 只对公开文档项写 `official-spec`，通用控件统一 `screenshot-observed` 或 `derived` |
| Views 与 Compose 组件名混用 | 每个词条分列 `compose` / `views`，没有等价类名时明确写“无”或“互操作” |
| 皮肤改变控件行为 | 皮肤只覆盖 token 与槽位样式；DOM、尺寸下限、键盘和 ARIA 由基座控制 |
| 动态色破坏品牌 | 动态色作为可选能力；品牌主色/CTA 单独锁定 |
| 组件数量爆炸 | 先做 69 条高频词条，按搜索数据扩展；不先穷举系统壳层 |
| 厂商字体/图标版权 | 网页不打包 MiSans / OPPO Sans / vivo Sans / HarmonyOS Sans；使用系统字体栈并保留来源说明 |
| 截图与真实系统不一致 | 明确“可交互示意”；详情页展示官方出处，后续再加真机截图对照 |

---

## 12. 官方资料索引

### Android / Material

- [Android 17 release notes](https://developer.android.com/about/versions/17/release-notes)
- [Compose Material3 releases](https://developer.android.com/jetpack/androidx/releases/compose-material3)
- [Compose Material3 API reference](https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary)
- [Material 3 components](https://m3.material.io/components)
- [Building with Material 3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)
- [Material 3 interaction states](https://m3.material.io/foundations/interaction/states/overview)
- [Material 3 design tokens](https://m3.material.io/foundations/design-tokens/overview)
- [Material 3 motion](https://m3.material.io/styles/motion/overview/specs)
- [Compose Material 3 guide](https://developer.android.com/develop/ui/compose/designsystems/material3)
- [Compose-first announcement](https://developer.android.com/develop/ui/compose/first)
- [Material Components Android](https://github.com/material-components/material-components-android)
- [MDC component docs](https://github.com/material-components/material-components-android/tree/master/docs/components)
- [MDC Compose-first / maintenance note](https://github.com/material-components/material-components-android#readme)
- [Dynamic color](https://developer.android.com/develop/ui/views/theming/dynamic-colors)
- [Edge-to-edge](https://developer.android.com/develop/ui/views/layout/edge-to-edge)
- [Window insets](https://developer.android.com/develop/ui/compose/system/insets)
- [Predictive back](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture)
- [Adaptive apps](https://developer.android.com/develop/ui/compose/layouts/adaptive/get-started-with-adaptive-apps)
- [Notifications](https://developer.android.com/develop/ui/views/notifications)
- [App widgets](https://developer.android.com/develop/ui/views/appwidgets/overview)
- [Jetpack Glance](https://developer.android.com/develop/ui/compose/glance)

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

### HyperOS

- [HyperOS](https://hyperos.mi.com/)
- [MiSans](https://hyperos.mi.com/font/)
- [Xiaomi widget design](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1664)
- [Xiaomi widget development](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1584)
- [Xiaomi Super Island](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2131)
- [HyperOS Compose guidance](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2047)

### ColorOS

- [ColorOS 17](https://www.coloros.com/version/coloros17/)
- [ColorOS 17 press release](https://www.oppo.com/cn/newsroom/press/549/)
- [OPPO notification design PDF](https://openfs.oppomobile.com/open/oop/202103/08/b17df00d0fb6f1e299ba057f85654b3c.pdf)
- [OPPO PUSH notification](https://open.oppomobile.com/documentation/page/info?id=11236)
- [OPPO theme engine](https://open.oppomobile.com/documentation/page/info?id=11134)
- [OPPO Sans 4.0](https://www.coloros.com/article/A00000074/)

### OriginOS

- [OriginOS 7](https://www.vivo.com.cn/originos)
- [OriginOS notification style](https://developers.vivo.com/doc/d/a40d4af1a40348659495ee30d67b7ae4)
- [OriginOS notification channels](https://developers.vivo.com/doc/d/a48e381369a24fb48b2512ffa3f49d47)
- [Jovi card UX](https://developers.vivo.com/doc/d/d0d58aa71780896702ccdfffe461e731)
- [Jovi card development](https://developers.vivo.com/doc/d/91ccb59d2a384d59892afacc88eb0c59)
- [vivo Sans](https://developers.vivo.com/doc/d/314fa33cbaec4a93be351cd44757d9d9)
