# 这套 iOS 组件词典，建议每个 AI Builder 都收藏

> 写 App 或者跟 AI Builder 沟通界面需求时，最容易卡住的地方往往不是“怎么做”，而是“它叫什么”。

最近整理 iOS 组件时，我又遇到那个老问题：脑子里明明有画面，跟设计师、开发或者 AI 描述时，却总是差一个准确的名字。

顶部那条栏就是典型。它可以是白底、半透明磨砂、滚动后出现一条细线，也可以让大标题缩成小字。你顺口说一句“给我做一个渐变导航栏”，AI Builder 很容易真的画出一块 Android 风格的渐变色；你说“加个毛玻璃”，它又可能只套一层普通半透明遮罩。

这类返工，很多时候不是模型不会做，而是需求里把三层东西搅在了一起：**组件名、外观状态、代码实现名**。我把这套 iOS 组件词典整理成一篇，后面你给 AI 下界面需求，直接翻回来对照就行。

先看一张总览。这是平时做 iOS 界面最容易叫混的 12 个系统组件：

![iOS 27 最常叫错的 12 个系统组件](images/iOS27-关键组件图鉴.png)

这张图里有顶部的 `Toolbar / Navigation bar`、底部的 `Tab bar`，也有一堆容易被统称为“弹窗”的浮层：`Sheet`、`Alert`、`Action sheet`、`Popover`、`Menu`、`Context menu`。后面再把 `Search field`、`Picker`、`Button` 和 `List / Table` 拆开。

## 01 先把三层名字分开

如果你在 Figma UI Kit 里见过 `NG gradient navigation` 这种名字，先别把它当成 Apple 的官方组件。它更像某个设计系统自己的图层名，或者一个变体名称。

描述界面时，我建议你顺着这三层说：

### 1.1 组件名：它到底是什么

先定住它在 HIG 里的角色，再补长相：

- 顶部导航：`Toolbar` / `Navigation bar`
- 底部主区域切换：`Tab bar`
- 底部当前页动作栏：`Toolbar`
- 承接小范围任务的浮层：`Sheet`
- 打断当前流程的关键确认或警告：`Alert`
- 由刚触发的动作引出的一组选项：`Action sheet`
- 点击按钮展开的命令列表：`Menu`
- 长按具体对象呼出的快捷操作：`Context menu`
- 锚定在按钮旁边的临时气泡浮层：`Popover`
- 系统分享面板：`Activity view` / `Share sheet`

### 1.2 外观和状态：同一个组件，拨动开关后的样子

很多时候你以为换了一个新控件，其实只是拨动了同一个组件的几个状态：

- `large title` / `inline title`：左侧大标题，或顶部居中小标题
- `navigation subtitle`：标题下面再挂一行副标题
- `Liquid Glass`：iOS 26 起的新一代系统玻璃材质
- `scroll edge effect`：内容滚到栏边缘时的过渡效果，分 `automatic`、`soft`、`hard`
- `toolbar background visibility`：栏背景显示、隐藏，或跟着滚动切换
- `dividing line`：`hard` 滚动边缘效果自带的 1px 分隔线
- `large detent` / `medium detent`：Sheet 的全高和半高停靠高度
- `grabber`：Sheet 顶部那条可拖拽短横线

### 1.3 实现名：落到 SwiftUI / UIKit 里叫什么

写代码或核对 API 时，再对照实现名：

- 导航：`NavigationStack` + `.toolbar` / `UINavigationBar`、`UINavigationItem`
- 底部标签栏：`TabView` / `UITabBarController`
- 表单浮层：`.sheet` / `UISheetPresentationController`
- 警告提醒：`.alert` / `UIAlertController.Style.alert`
- 动作表：`.confirmationDialog` / `UIAlertController.Style.actionSheet`
- 菜单：`Menu` / `UIMenu`
- 弹出气泡：`.popover` / `UIPopoverPresentationController`
- 滚动边缘：`ScrollEdgeEffectStyle` / `scrollEdgeEffectStyle(_:for:)`

我给 AI Builder 写需求时，会把这三层挨着写出来。比如：

```text
做一页 iOS 27 设置页。顶部使用 Navigation bar，标题用 large title，栏背景隐藏，滚动边缘用 soft。右侧放两个圆形 bar button item，使用 Liquid Glass 外观。不要自绘渐变导航栏。
```

这句话比“做一个好看的渐变导航栏”更容易得到接近预期的结果。

## 02 同一条导航栏，为什么看起来有 5 种样子

下面这张图里列了 5 个真实 App 截屏。第一眼像 5 种不同控件，拆开以后，除了第 4 个是完全自定义的头部，其他几张都还是同一条 `Navigation bar`，只是 4 个变量取值不同：

![同一条 Navigation bar 的 5 种样子](images/导航栏-五种状态对照.png)

对照图里的 1–5 号看，差异主要在这几个开关上：

1. **1 号**是磨砂栏加底部分隔线。标题是 `inline title`，栏背景保持默认材质，滚动边缘设成 `hard`。底部那条 1px 线，就是 `hard` 模式带出来的 `dividing line`。
2. **2 号**没有标题，栏底纯白无线，左右两个按钮套了圆形 `Liquid Glass` 外观。
3. **3 号**跟 1 号是同一套配置，只是多了 `navigation subtitle`，左右各加了一个圆形按钮。
4. **4 号**是业务自己画的 `custom navigation header`，头像、用户名、ID 和“账户管理”都不属于 HIG 的标准导航组件。
5. **5 号**使用 `large title`，隐藏导航栏背景，滚动边缘设成 `soft`，页面后面的暖色渐变直接透到顶部，右侧两个图标放进同一个玻璃胶囊。

这四个变量，决定了大部分“看起来不像同一个导航栏”的差异。

### 2.1 栏背景

“磨砂”和“透明”不一定是两种导航栏，很多时候只是栏背景显示还是隐藏：

| 视觉表现 | 对应状态 | SwiftUI | UIKit |
|---|---|---|---|
| 半透明磨砂底 | 系统默认材质 | 不额外隐藏，保持默认 | `standardAppearance.backgroundEffect` |
| 完全透明，透出页面背景 | 隐藏栏背景 | `.toolbarBackgroundVisibility(.hidden, for: .navigationBar)` | `scrollEdgeAppearance.backgroundEffect = nil` |
| 滚到顶时透明，滚下来带磨砂 | 随滚动状态切换 | `.toolbarBackgroundVisibility(.automatic, for: .navigationBar)` | 分别配置 `scrollEdgeAppearance` 与 `standardAppearance` |

### 2.2 滚动边缘效果

当内容滚到导航栏底下时，系统会在栏与内容之间加一层过渡，这层就是 `scroll edge effect`。

![soft：模糊逐渐渐隐，没有硬边](images/hig/extra-scroll-edge-soft.png)

![hard：模糊到一条线直接截断](images/hig/extra-scroll-edge-hard.png)

- `soft` 是模糊向外渐隐，没有硬边界。
- `hard` 会在栏底干净截断，并附带一条 `dividing line`。
- `automatic` 交给系统按页面上下文决定。

SwiftUI 里，这个属性可以写在视图上，例如 `.scrollEdgeEffectStyle(.soft, for: .top)`。UIKit 里，它挂在 `UIScrollView` 的 `topEdgeEffect` 上，不在 `UINavigationBar` 上。

### 2.3 标题模式

| 样式 | 官方说法 | 写法 |
|---|---|---|
| 左侧大字，向上滚动时缩成小标题 | `large title` | `.navigationBarTitleDisplayMode(.large)` |
| 顶部居中小标题 | `inline title` / `standard title` | `.navigationBarTitleDisplayMode(.inline)` |
| 标题下方带一行小字说明 | `title` + `navigation subtitle` | `.navigationSubtitle("…")` / `UINavigationItem.subtitle` |
| 顶部只留按钮 | 无标题 | 不设置 `navigationTitle` |

### 2.4 按钮组合

导航栏上的操作位统称 `bar button item`。UIKit 里是 `UIBarButtonItem`，SwiftUI 里是 `ToolbarItem`。

![导航栏按钮的三种常见外观](images/导航栏-按钮形态.png)

图里三个按钮其实是同一个组件：

- 单个圆形图标按钮：一个 `ToolbarItem`，配 `.buttonStyle(.glass)` 和 `.buttonBorderShape(.circle)`。
- 两个图标共用一个胶囊：多个 `ToolbarItem` 放进 `ToolbarItemGroup`。
- 文字标签加玻璃胶囊：把图标换成短文字，形状改成 `.capsule`。点开后出现命令列表，那一部分才叫 `Menu`。

## 03 iOS 27 组件索引：46 个系统组件一览

把范围从导航栏放大到整个系统。Apple HIG 的 `Components` 目录里共有 64 个条目，按平台元数据筛下来，**明确支持 iOS 的有 46 个**。

![iOS 27 组件索引（一）：1–22](images/组件索引-01.png)

![iOS 27 组件索引（二）：23–46](images/组件索引-02.png)

按 HIG 原有分类，这 46 项可以这样看：

- 内容（4 项）：`Charts`、`Image views`、`Text views`、`Web views`
- 布局与组织（6 项）：`Boxes`、`Collections`、`Disclosure controls`、`Labels`、`Lists and tables`、`Split views`
- 菜单与动作（9 项）：`Activity views`、`Buttons`、`Context menus`、`Edit menus`、`Home Screen quick actions`、`Menus`、`Pop-up buttons`、`Pull-down buttons`、`Toolbars`
- 导航与搜索（3 项）：`Search fields`、`Sidebars`、`Tab bars`
- 呈现（6 项）：`Action sheets`、`Alerts`、`Page controls`、`Popovers`、`Scroll views`、`Sheets`
- 选择与输入（8 项）：`Color wells`、`Pickers`、`Segmented controls`、`Sliders`、`Steppers`、`Text fields`、`Toggles`、`Virtual keyboards`
- 状态（3 项）：`Activity rings`、`Gauges`、`Progress indicators`
- 系统体验（7 项）：`App Shortcuts`、`Controls`、`Live Activities`、`Notifications`、`Snippets`、`Status bars`、`Widgets`

剩下 18 项，比如 macOS 的 `Column views`、`Outline views`、`Dock menus`、`Panels`、`Combo boxes`，tvOS 的 `Lockups`、`Top Shelf`，以及 watchOS 的 `Complications`、`Watch faces`，没有收进这份 iOS 索引。

## 04 组件形态对照：11 个高频组件，各自有多少种样子

看完全貌，再挑出日常画界面最容易拿不准的 11 个组件。你会发现，很多“新控件”其实只是同一个组件的参数换了。

下面 11 张图里的编号和文字逐一对应。API 名来自本机 iOS 26.2 SDK 头文件，标注 iOS 27 的特性按 Apple 官方文档口径整理。

### 4.1 Tab bar

![Tab bar 的六种形态](images/形态-Tabbar.png)

底部负责一级模块切换的叫 `Tab bar`，不要跟 Material 里的 `Bottom navigation bar` 混叫。图里的 6 种形态，主要由外观、收起行为、附件、宽屏模式和搜索 Tab 控制：传统不透明底栏、iOS 26 默认的 Liquid Glass 浮动栏、滚动时收起的 `minimizeBehavior`、`UITabAccessory`、宽屏下的 `tabSidebar`，以及独立悬浮的 `UISearchTab`。

### 4.2 Menu

![Menu 的六种形态](images/形态-Menu.png)

`Menu` 放的是命令。图里包括 `displayInline` 平铺、嵌套 `UIMenu` 分组、`singleSelection` 单选、`displayAsPalette` 调色板、嵌套子菜单，以及 iOS 27 的 `preferredImageVisibility`。菜单项有图标还是只留文字，也属于状态配置。

### 4.3 Sheet

![Sheet 的六种形态](images/形态-Sheet.png)

`Sheet` 用来承接一个小范围任务。它的形态主要看停靠高度和交互开关：`largeDetent`、`medium`、多档 `detents`、是否显示 `grabber`、全屏 `page sheet`，以及 `largestUndimmedDetentIdentifier` 控制的背景是否保持可见可点。

### 4.4 Alert

![Alert 的六种形态](images/形态-Alert.png)

`Alert` 负责打断流程，提醒用户做关键确认。两个按钮会横向排布，超过两个会纵向堆叠；`preferredAction` 负责高亮首选动作，`addTextFieldWithConfigurationHandler` 可以插入输入框，`destructive` 和 `critical` 分别表达危险动作与严重级别。

### 4.5 Action sheet

![Action sheet 的六种形态](images/形态-ActionSheet.png)

`Action sheet` 往往是用户刚触发动作后出现的分支选择。它可以从工具栏按钮附近锚定弹出，可以带 `cancel`、`destructive`、标题说明，也可以不放取消按钮。到了 iPad 等宽屏环境，它会通过 `popoverPresentationController` 适配成 `Popover`。

### 4.6 Popover

![Popover 的六种形态](images/形态-Popover.png)

记住一个区别：`Menu` 只能放命令，`Popover` 里可以放列表、表单、小画布甚至图片，通常还带指向触发位置的箭头。箭头方向、`sourceItem`、`passthroughViews`、是否覆盖锚点、窄屏下如何适配成 Sheet，以及自定义背景，都由对应 API 控制。

### 4.7 Context menu

![Context menu 的六种形态](images/形态-ContextMenu.png)

长按图片、消息或列表行呼出的菜单，官方叫 `Context menu`。它绑定的是具体内容对象，不是按钮。`rich` 会带预览，`compact` 只留菜单，次要操作可以拆成第二组，菜单顺序还会根据 `priority` 调整。

### 4.8 Search field

![Search field 的六种形态](images/形态-SearchField.png)

“搜索框”的标准名字是 `Search field`。现在常见的变量包括 `stacked` 通栏、`integrated` 折叠、`scope bar`、输入框里的 token、候选 suggestions，以及激活后的圆形关闭按钮。

### 4.9 Picker

![Picker 的六种形态](images/形态-Picker.png)

日期和普通选项都可以放进 `Picker` 体系。日期有 `wheels`、`compact`、`inline` 三种常见样式，普通选项还可以切成 `segmented`、`menu` 或 `palette`。它们看起来很不一样，底层仍然是同一套选择逻辑。

### 4.10 Button

![Button 的 12 种外观与形状尺寸](images/形态-Button.png)

`UIButtonConfiguration` 提供了 12 种官方工厂方法。前 8 种是 `plain`、`tinted`、`gray`、`filled`、`borderless`、`bordered`、`borderedTinted`、`borderedProminent`，后 4 种是 iOS 26 随 `Liquid Glass` 增加的 `glass`、`prominentGlass`、`clearGlass`、`prominentClearGlass`。材质选完以后，还可以叠加 `capsule`、`roundedRectangle`、`circle` 等形状和 `mini`、`small`、`medium`、`large` 等尺寸。

### 4.11 List / Table

![List / Table 的六种形态](images/形态-List.png)

口头说的“列表控件”，在 HIG 里叫 `Lists and tables`。`plain`、`grouped`、`insetGrouped` 决定列表的整体密度和边距；`UITableViewCellStyle` 决定行内文字布局；`UICellAccessory` 负责右箭头、勾选、详情、删除、拖拽排序等行尾配件；进入 `setEditing` 编辑态后，行首会出现多选圆圈。

## 最后

AI Builder 不是不知道界面长什么样，它经常只是没法把你说的“那条栏”“那个弹窗”对应到 iOS 的正式组件上。你把需求写成 **组件名 + 外观状态 + 实现名**，它就少猜一层，画出来的东西也更容易接近你脑子里的那张图。

以后再遇到“渐变导航栏”“底部抽屉”“弹窗”这种说法，可以先停一下，问自己一句：它到底是 `Navigation bar`、`Sheet`、`Alert`、`Action sheet`、`Popover`、`Menu` 还是 `Context menu`？这一步做完，后面的 prompt、Figma 标注和代码核对都会顺很多。

我把这篇当成一份可以反复查的 iOS 组件词典。需要写界面需求的时候，直接从图里找组件名，再把状态和实现补上，别让 AI Builder 自己猜。

## 参考与核对

- [Apple Human Interface Guidelines — Components](https://developer.apple.com/design/human-interface-guidelines/components)
- [Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)
- [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- [Menus](https://developer.apple.com/design/human-interface-guidelines/menus)
- [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)
- [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)
- [Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)
- [Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
- [Scroll views / Scroll edge effects](https://developer.apple.com/design/human-interface-guidelines/scroll-views)
- [Materials / Liquid Glass](https://developer.apple.com/design/human-interface-guidelines/materials)
- [Apple Design Resources — iOS 27 UI Kit](https://developer.apple.com/design/resources/)
- [WWDC26 — Modernize your UIKit app](https://developer.apple.com/videos/play/wwdc2026/278/)
- [SwiftUI — ScrollEdgeEffectStyle](https://developer.apple.com/documentation/swiftui/scrolledgeeffectstyle)
- [UIKit — UINavigationItem.subtitle](https://developer.apple.com/documentation/uikit/uinavigationitem/subtitle)
