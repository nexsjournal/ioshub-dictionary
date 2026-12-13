# HarmonyOS Design / HDS / ArkUI 最新官方设计规范调研

> 调研日期：2026-12-13  
> 范围：HarmonyOS 7 / HarmonyOS Design、UI Design Kit（HDS）、ArkUI API 26 基线。  
> 目的：把现有 HarmonyOS 预览从“蓝色 Material 换肤”重构为符合鸿蒙结构、排版、材质与交互的组件。  
> 本调研只新增文档与证据，不修改现有代码或既有文档。

## 0. 结论先行

1. **问题不是“蓝色”，而是 Material 结构。** 官方品牌色仍是宇宙蓝：浅色 `#0A59F7`、深色 `#317AF7`。真正不正确的是固定 Material App Bar、Material 顶栏页签、Material 状态层、20px Dialog 和“蓝色填充一切”的视觉组织。
2. **鸿蒙的结构关键词是“导航根容器 + 空间层级 + 光感材质”。** `HdsNavigation` 负责标题栏、返回、菜单、工具栏和子页；`HdsTabs` 是底部应用级页签；`HdsActionBar` 是悬浮核心操作栏；`HdsSideBar + HdsSideMenu` 是侧边导航；`HdsListItem + HdsListItemCard` 是卡片化列表与横滑操作。
3. **尺寸基线明确：** 标题栏 `56vp / 112vp / 138vp`；页签平铺 `48vp`、悬浮 `56vp`；圆角语义为 `4 / 8 / 16 / 20 / 32vp`；间距基于 `8vp` 网格、辅以 `4vp` 微网格；弹窗和半模态默认圆角均为 `32vp`。
4. **沉浸光感不是普通高斯模糊。** 官方把它定义为带光学扩散、折射、漫反射、动态反色和触摸光感形变的“数字介质”。Web 预览只能用 `backdrop-filter + 渐变蒙层 + 边缘高光 + 光晕` 做近似，不应声称等同原生系统材质。
5. **现有预览最大缺口：** `.ad-harmony-appbar` 只有 47px 且固定；`.ad-harmony-tabs` 是 Material 顶部下划线/分段；Dialog 仅 240px 宽、20px 圆角；Sheet 仅 22px 顶部圆角；列表是 13px 圆角 Material 行；完全没有 `HdsActionBar`、`HdsSideMenu` 和 `HdsTabs` 的悬浮胶囊结构。

### 参数可信度标记

| 级别 | 含义 |
| --- | --- |
| **A** | 官方页面直接给出的数值或枚举，可直接落地。 |
| **B** | 官方给出的结构、状态或材质语义，但未给 CSS 级具体参数。 |
| **C** | 为 Web 预览换算或推断的实现建议，不代表原生原始参数。 |

Web 预览在手机画板内可把 `1vp / 1fp` 近似为 `1px`；真实 ArkUI 实现仍应使用 vp/fp。以下 CSS token 均按此换算。

---

## 1. 官方设计关键词与证据

| 关键词 | 官方含义 | 证据 |
| --- | --- | --- |
| **One Harmonious Universe** | “万物归一、平衡共生、演化自如”；以人为中心，兼顾多设备一致性与差异性。 | [设计理念](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/design-concepts-0000001795698445) |
| **和谐美学 / 空间美学** | HarmonyOS 7 以空间感重塑数字世界；设计语言持续向“和谐美学”演进。 | [HarmonyOS Design 首页](https://developer.huawei.com/consumer/cn/design/) |
| **沉浸光感 / Immersive Light** | 从“视觉层”进入“感知层”，界面元素成为具有光学扩散和动态透光特性的数字介质。 | [沉浸光感·设计](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/immersivelight-0000002612101053) · [开发指南](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/ui-design-hds-component-material) |
| **通透、层次、空间纵深** | 光线在介质表面折射、漫反射；背板如薄雾悬浮于内容之上；前景与背景自然交融。 | [沉浸光感·设计](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/immersivelight-0000002612101053) |
| **宇宙蓝 + 雪域灰** | 宇宙蓝承载品牌与高亮，雪域灰构成纯净背景；颜色按基础、语义、控件私有 Token 分层。 | [色彩](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/color-0000001776857164) |
| **8vp 网格** | 用 8vp 规划尺寸、位置、对齐；更小控件可对齐 4vp。 | [布局基础](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/design-layout-basics-0000001795579413) |
| **圆角层级正相关** | 同级统一；层级越高圆角越大；半模态、弹窗等顶层元素大于图片、标签和角标。 | [圆角参数](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/corner-radius-parameter-0000002556468705) |
| **多设备自适应** | 以窗口宽度/宽高比切换断点；导航、标题栏、页签、侧边栏在不同尺寸改变结构，而非简单拉伸。 | [布局基础](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/design-layout-basics-0000001795579413) · [标题栏](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/titlebar-0000001929628982) |
| **动态反色** | 当内容与标题栏/页签重叠导致可读性风险时，材质、图标和文本在浅/深色方案间动态切换。 | [标题栏](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/titlebar-0000001929628982) · [底部页签](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/bottomtab-0000001956787789) |
| **精确、流畅、生动的交互** | 动效由时长、曲线、帧率共同塑造；交互类动效优先保证 60FPS 稳定。 | [设计理念](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/design-concepts-0000001795698445) · [动效属性](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/animation-attributes-0000001797117229) |

---

## 2. 结构模型：鸿蒙不是 Material 主题

```text
HdsNavigation
├─ titleBar
│  ├─ back
│  ├─ title / subtitle
│  ├─ menu（默认最多 3 个，额外进入“更多”）
│  ├─ bottomBuilder / divider
│  └─ background + blur/material
├─ content
│  ├─ home content
│  └─ HdsNavDestination
└─ toolbar（最多 5 个均分图标）

HdsTabs（底部）
├─ flat / tile：48vp
└─ floating：56vp capsule + optional MiniBar

HdsActionBar（悬浮底部）
├─ start buttons
├─ primary circular button（可展开/收起）
└─ end buttons

HdsSideBar
├─ HdsSideMenu（一级最多 5、二级每级最多 5）
└─ content

HdsListItem
└─ HdsListItemCard
   ├─ A 区：prefix
   ├─ B 区：primary / secondary / description
   └─ C 区：suffix
```

关键判断：

- `HdsNavigation` 是**页面路由根容器**，不是 Android `TopAppBar`。
- `HdsTabs` 是**应用级底部页签**，不是 Material 顶栏 `TabRow`。
- `HdsActionBar` 是**一个复合系统组件**，不等同于 FAB、BottomAppBar 或 FloatingToolbar 的简单拼装。
- `HdsListItem` 是带横滑、菜单、选中态和卡片结构的 HDS 封装，不等于 ArkUI 原生 `ListItem`。
- `bindSheet` 是状态、挡位、嵌套滚动和关闭协商齐全的半模态交互，不是普通底部弹层 CSS。

---

## 3. HDS 组件结构、状态与视觉

### 3.1 `HdsNavigation` / `HdsNavDestination`

**官方结构**

- 根容器内部默认包含**标题栏、内容区、工具栏**。
- 首页显示 `HdsNavigation` 子组件；子页显示 `HdsNavDestination` 子组件。
- `titleBar` 包含返回、标题、菜单和背景板。
- 菜单默认最多显示 3 个图标，其余进入“更多”；工具栏最多 5 个均分项。
- 标题过长时：无副标题先缩小、再最多两行、最后省略；有副标题先缩小、再省略。

**标题栏模式（A）**

| 模式 | 值 | 官方高度 / 行为 |
| --- | ---: | --- |
| `FREE` | 0 | 未滚动时等同 `FULL`，滚动缩小，最小等同 `MINI`；默认模式。 |
| `FULL` | 1 | 仅主标题 `112vp`；主标题 + 副标题 `138vp`。 |
| `MINI` | 2 | 固定小标题 `56vp`；返回按钮仅在此模式生效。 |
| `MODAL` | 3 | 仅主标题：背板 `64vp`、标题区 `56vp`、上 padding `8vp`；含副标题：背板 `80vp`、标题区 `72vp`、上 padding `8vp`。 |

**布局与样式（A）**

- 标题栏水平 padding：`<600vp: 16vp`；`600–839vp: 24vp`；`≥840vp: 32vp`。
- 导航双栏默认：`navBarWidth 240vp`；内容最小宽度 `360vp`；导航最大宽度为组件宽度 40%，且不超过 `432vp`。
- 图标尺寸：`SMALL 18vp`、`NORMAL 24vp`、`LARGE 40vp`。
- 文字型图标是胶囊按钮，圆角引用 `corner_radius_level10 = 20vp`。
- 模糊生效距离示例：`0–20vp` 线性完成。
- 渐变模糊层较标题栏最底边高 `32vp`；模糊背板下边缘默认 `1px` 分割线。

**四种模糊（A）**

| 类型 | 值 | 使用场景 |
| --- | ---: | --- |
| `COMMON_BLUR` | 0 | 均匀模糊、边界清晰；内容进出时模糊背板和分割线渐变显隐；列表型非沉浸场景。 |
| `GRADUAL_BLUR` | 1 | 均匀模糊，同时标题/图标颜色随滚动线性变化；沉浸式图文场景。 |
| `GRADIENT_BLUR` | 2 | 空间渐变模糊，边界柔和；列表型非沉浸场景。 |
| `IMMERSIVE_GRADIENT_BLUR` | 3 | 沉浸式渐变模糊；API 6.1.0(23)+，沉浸式图文场景。 |

**状态**

- `default`：透明或低对比标题栏，内容可穿透。
- `scrolled`：进入模糊/颜色切换，分割线出现；`FREE` 由大标题收缩为小标题。
- `split` / `stack`：宽屏双栏与窄屏单栏；`NavigationMode.Auto` 自适应。
- 返回、菜单、工具栏：`normal / pressed / focused / disabled`。
- 动态显隐：默认 `SCROLL_UP_TO`；`hideRatio` 默认 2.0，即内容每滚动 1vp，标题栏隐藏 0.5vp。

**视觉判断**

鸿蒙标题栏不是持续实色蓝条。它通常是“内容上方的一层透明/半透明导航介质”：初始让内容穿透，滚动后才出现模糊、渐变蒙层、分割线和动态反色。当前 47px 实色 Material App Bar 的结构与这套行为不兼容。

### 3.2 `HdsTabs`

**官方结构**

- 根容器包含内容区和页签栏；内容默认第一个页签，可点击或滑动切换。
- 6.1 以后分两种呈现：
  - **平铺式**：撑满底部或侧边，适配炫彩透光模糊材质，默认高 `48vp`。
  - **悬浮式**：页面之上的胶囊容器，适配沉浸光感，默认高 `56vp`。
- 图标默认 `24×24vp`；文本默认 `10vp`；横屏左右布局时文本放大到 `12vp`。
- 推荐 2–4 个页签；可做“4 个基础页签 + 1 个运营页签”；最多 5 个。

**悬浮胶囊宽度（A）**

- `<600vp`：宽度约 `76vp × 页签数 + 8vp`。
- `≥600vp`：宽度约 `80vp × 页签数 + 8vp`。
- 2 个页签：`168vp`（窄）/ `184vp`（宽）。
- 3 个页签：`248vp`（窄）/ `272vp`（宽）。
- 4 个及以上最大 `328vp`；5 个最大 `360vp`。
- 悬浮栏左右边距：`<600vp: 16vp`；`600–839vp: 24vp`；`≥840vp: 32vp`。

**材质与状态（A/B）**

- 默认带模糊背板；`barOverlap` 时 ArkUI 默认可使用 `BlurStyle.COMPONENT_THICK`。
- 渐变模糊默认色：浅色 `#CCFFFFFF`、深色 `#CC000000`。
- 悬浮蒙层默认：浅色 `#CCF1F3F5`、深色 `#99000000`；高度为页签栏高度 + `16vp`。
- 分割线默认 `1px #33000000`，可常显、常隐或跟手显隐。
- 页签光效默认：浅色 `#33FFFFFF`、深色 `#33E5E5E5`。
- 选中态使用品牌高亮，未选中态降低透明度或置灰。
- 点击切换建议使用 Symbol `BounceSymbolEffect` 的下弹效果；当前页签再次点击回滚内容到顶部或指定位置。
- 切换动画：普通 Tabs 默认 `300ms`；使用 `BottomTabBarStyle` 时默认 `0ms`，需要显式设计页签切换反馈。
- 内容复杂时启用动态反色；底部渐变颜色层建议较页签最顶边高 `16vp`，并与页面背景色一致。

**结构差异**

Material `NavigationBar` 通常是贴底等高容器 + 选中指示胶囊；HDS 悬浮页签是一个**独立、脱底、胶囊形岛**，两侧留 16/24/32vp 边距，并带渐变蒙层、模糊、反色和 Symbol 弹跳。当前顶部 Material 下划线页签不能继续标成 `HdsTabs`。

### 3.3 `HdsActionBar`

**官方结构**

- 内部包含 `0 或 1` 个主按钮、`0 或多个` start/end 非主按钮、一个背板。
- 主按钮支持 `baseIcon / altIcon` 切换，以及 `isExpand` 展开/收起。
- 按钮为圆形；主按钮和两侧按钮之间存在主轴间距。
- 背板默认 `BlurStyle.COMPONENT_REGULAR`；圆形按钮默认阴影 `ShadowStyle.OUTER_DEFAULT_LG`。
- 支持水平/垂直排列、自定义主按钮 Builder、禁用、悬浮提示和无障碍文本。

**官方未给统一按钮尺寸**

`ActionBarButton.width`、`iconSize`、`height` 均通过参数配置；不要在文档或 CSS 中伪造“HDS 默认 56vp 圆形按钮”。Web 预览建议采用 ≥48px 触控热区、主按钮明显大于辅按钮，并保留圆形主操作。

**状态**

| 状态 | 表现 |
| --- | --- |
| `collapsed` | 仅显示主按钮或收起后的紧凑组合。 |
| `expanded` | 主按钮与 start/end 按钮组同时出现。 |
| `primary` | 主操作图标为 `baseIcon`。 |
| `alternate` | 主操作图标切换为 `altIcon`。 |
| `enabled / disabled` | 整个操作栏或单个按钮独立禁用。 |
| `pressed / focused` | 圆形按钮的系统按压/焦点反馈，配合默认阴影。 |

**视觉判断**

这是鸿蒙很有辨识度的“悬浮核心操作岛”：模糊背板 + 大圆形主按钮 + 两侧圆形辅操作 + 展开/收起联动。它不是 FAB 与 BottomAppBar 的相同组件，也不应做成一条实色矩形工具栏。

### 3.4 `HdsSideMenu` / `HdsSideBar`

**官方结构**

- `HdsSideMenu` 负责一级/二级菜单样式与未读提醒。
- 一级菜单最多 5 个；每个一级菜单下最多 5 个二级菜单。
- `selectedIndex = -1` 表示无选中项。
- 徽标：`0` 不显示；`1` 显示圆点；`>99` 显示 `99+`。
- `HdsSideBar` 是可显示/隐藏的侧边栏容器，可自定义侧栏与内容区。

**默认布局（A）**

- 侧栏宽度默认 `240vp`。
- 最小 `200vp`；最大 `280vp`。
- 内容区最小宽度 `360vp`。
- 内容区蒙层默认开启；窗口获焦时侧栏模糊默认开启。
- 拖拽小于最小宽度后自动隐藏默认开启。
- 6.1 起 `scaleContentEnabled` 默认 `true`：侧栏展开时内容区按缩放方式退让，而非仅平移。

**状态与视觉**

- 一级菜单：图标 + 文本 + 徽标 + 可选展开箭头。
- 二级菜单：文本、徽标、选中背景。
- `selected`：品牌语义色或中性高亮背景；不使用 Material 的 32dp pill indicator。
- `hover / pressed / focused / disabled`：使用系统交互 Token，不叠加 Material state layer。
- 手机通常为带蒙层的抽屉；平板/PC 使用固定分栏或嵌入式侧栏。

### 3.5 `HdsListItem` / `HdsListItemCard`

**官方结构**

- `HdsListItem` 是外层列表项，可承载 `HdsListItemCard`，并内置横滑动效、预览菜单和选中态。
- `HdsListItemCard` 分 A/B/C 三区：
  - A 区：图标、图片、头像、徽标、开关、单选、Toggle、按钮、自定义 Builder。
  - B 区：主文本、副文本、描述，并支持左右 Symbol。
  - C 区：文本、图片、Loading、Radio、Checkbox、Switch、Arrow、Badge、Button、Icon、Select 等组合。
- `HdsListItem` 不支持通用属性和通用事件；`HdsListItemCard` 也不建议使用 `padding / margin / borderWidth / borderColor / scale`，以免与内置布局冲突。

**列表尺寸（A，来自通用列表设计规范）**

- 效率型列表通用高度：`48 / 56 / 64 / 72 / 96vp`。
- 内容型列表通用高度：`64 / 72 / 80 / 96 / 120vp`。
- 右侧元素与中间内容间隔：`12vp`。
- 系统图标：`16×16 / 24×24vp`。
- 头像：`40 / 48 / 56vp`。
- 应用图标：`48 / 56 / 64vp`。
- 预览图：小尺寸默认高 `64vp`，大尺寸默认高 `96vp`。
- 卡片圆角使用全局 `16vp` 语义圆角；`HdsListItemCard` 也允许通过 `cardBorderRadius` 自定义。

**横滑操作（A）**

- 最多 3–4 个操作；操作区总宽建议不超过列表宽度一半。
- 正常触发阈值：图标宽度 + 50% 剩余列表宽度。
- 容易触发阈值：90% 图标宽度 + 30% 剩余列表宽度。
- 长距离删除默认关闭；开启后可振动。列表滑出状态为 `COLLAPSED / EXPANDED / ACTIONING`。

**状态**

`normal / hover / pressed / focused / selected / disabled`。鸿蒙要求点击态、选中态、激活态有明确颜色或勾选变化，不能只依赖 Material ripple。

---

## 4. ArkUI 基础组件

### 4.1 `Button`

**结构**：按钮容器 + 图标 + 标签 + 系统按压效果。

**官方默认（A）**

- API 18 起默认为 `ButtonType.ROUNDED_RECTANGLE`，不再默认胶囊。
- 圆角：`ControlSize.NORMAL` 为 `20vp`；`ControlSize.SMALL` 为 `14vp`。
- `ButtonType.Capsule` 圆角始终为宽高较小值的一半；`Circle` 为圆形。
- 默认 `ButtonStyleMode.EMPHASIZED`，重要程度为强调 > 普通 > 文字。
- 默认字号：`NORMAL = Body_L`；`SMALL = Body_S`；默认字重 `500`。
- `stateEffect` 默认 `true`，系统自动叠加按压效果。
- 禁用态可保留背板，仅将文字不透明度降至 40%。
- 响应式按钮最大宽度 `448vp`；双按钮水平排列间距 `12vp`；半模态内左右各 `16vp`。

**状态**

`normal / pressed / focused / disabled / loading`。上传、下载等长任务优先使用按钮自身等待态，避免闪现加载弹窗。

### 4.2 `TextInput` / `TextArea`

**结构**

输入容器 + placeholder + 文本 + 光标/选择区 + 清除按钮 + 密码显隐 + 单位 + 错误文本 + 字符计数器。

**官方默认（A）**

- 默认 padding：`top 8vp / right 16vp / bottom 8vp / left 16vp`。
- 下划线模式 padding：`top 12vp / right 0 / bottom 12vp / left 0`。
- 默认字号 `16fp`；字体 `HarmonyOS Sans`。
- 默认光标色 `#007DFF`；选中背景默认 `#007DFF`，不透明时自动使用 20% 透明度。
- 下划线模式文本框高 `48vp`；下划线默认 `1px #33182431`。
- 密码显隐图标固定 `24vp`。
- 清除按钮默认样式为 `CancelButtonStyle.INPUT`，输入后出现；官方仅明确 Wearable 默认图标 `28vp`，其他设备未给统一尺寸。
- 错误文本在框体下方显示；超长时末尾省略；达到最大字符后继续输入，计数器和框体变红并抖动。

**样式族**

单行、多行、全宽文本、内联输入；单行支持图标、单位、必填星号、自动推荐、帮助文本、错误、计数器、格式化。

**状态**

`normal / focused / filled / error / disabled / selected`。聚焦、光标、选择手柄和错误色应继承主题；不要让蓝色只作为 Material primary 出现。

### 4.3 `List` / `ListItem` / `ListItemGroup`

**结构**

- `List` 只接受 `ListItem`、`ListItemGroup` 或以其为根的自定义组件。
- `ListItemGroup` 用于分组、吸顶标题和底部内容。
- 普通列表项与 HDS 卡片列表项是两个层级：先决定用原生 `ListItem` 还是 `HdsListItem`，不要混写。

**官方默认（A）**

- `space` 默认 `0`；`divider` 默认 `null`。
- 滚动条 API 10+ 默认 `BarState.Auto`。
- 边缘效果默认 `EdgeEffect.Spring`，内容不足一屏时默认不回弹。
- 预加载默认上下各一屏，最大 16 行。
- 分组吸顶默认关闭；`sticky` 可单独控制 header/footer。
- 多列通过 `lanes`；默认 1 列。

**视觉规则**

- 列表行高按信息密度选择 48–120vp；不要在一组内混用不同结构和高度。
- 主信息用一级文本，辅助信息用更小字号和次级颜色；右侧动作保持 12vp 间距。
- 横滑操作区域克制；最多 3–4 个，且尽量不超过行宽一半。
- 卡片式与通栏式只能选一种分组语言；同一分组保持统一边距、对齐和圆角。

### 4.4 `AlertDialog` / `CustomDialog`

**官方结构**：遮罩 + 弹窗背板 + 标题/副标题 + 内容 + 按钮区。

**默认值（A，API 26）**

- 圆角：`32vp`。
- 最大宽度：`400vp`。
- 最大高度：窗口高度减去安全区后的 90%。
- 标题、副标题、内容在 API 20+ 默认居中。
- 默认模态 `isModal = true`；点击遮罩关闭 `autoCancel = true`。
- 遮罩区域默认全屏；自定义弹窗遮罩色默认 `0x33000000`（20% 黑）。
- 两个及以下按钮默认水平；两个以上按钮 `AUTO` 时改为纵向。
- 键盘避让间距 `16vp`。
- API 26 的 `backgroundBlurStyle` 默认 `NONE`；此前默认 `COMPONENT_ULTRA_THICK`。如使用 `systemMaterial`，默认映射为 `ImmersiveStyle.ULTRA_THICK`，实际以设备资源为准。

**状态**

`closed / opening / open / focused / dismissing / dismissed`。返回键、ESC、遮罩点击和侧滑可通过 `onWillDismiss` 统一协商。

### 4.5 `bindSheet`

**结构**：绑定元素 + 半模态面板 + 控制条/关闭按钮 + 标题 + 内容 + 遮罩。

**默认尺寸（A）**

- 圆角默认 `32vp`；底部样式不显示底部两个圆角。
- `height` 默认 `LARGE`。
- `MEDIUM` = 窗口高度的 60%；TV 为 50%。
- `LARGE` 接近全屏；底部竖屏最大到状态栏下方 `8vp`。
- 居中/跟手样式：最小 `320vp`，最大窗口短边 90%，`LARGE/MEDIUM` 无效时默认 `560vp`。
- `detents` 最多 3 个挡位；速度阈值 `1000px/s`，距离阈值 50%。
- `dragBar` 设置多挡位时默认显示；单挡位通常不显示。
- `showClose` 默认 `true`。
- 背景模糊默认无；蒙层使用系统 thin mask。
- 手机 `<600vp` 默认底部；`600–839vp` 默认居中；`≥840vp` 默认跟手。

**交互与生命周期**

- 生命周期：`onWillAppear → onAppear → onWillDisappear → onDisappear`。
- 嵌套滚动默认：向前 `PARENT_FIRST`，向后 `SELF_FIRST`。
- 支持 `onWillDismiss` 二次确认、`onWillSpringBackWhenDismiss` 回弹控制、软键盘避让与安全区避让。
- 状态：`closed / open / dragging / detent-changing / dismissing / dismissed`。

---

## 5. 视觉参数

### 5.1 圆角阶梯（A）

**语义圆角**

| 语义 | 数值 | 典型场景 |
| --- | ---: | --- |
| 超小 | `4vp` | 标签、角标、状态标识、迷你图标底 |
| 小 | `8vp` | 图片、图标、小容器、列表内模块 |
| 中 | `16vp` | 通知卡片、普通卡片、内容容器 |
| 大 | `20vp` | 按钮、菜单、选项卡、功能入口 |
| 超大 | `32vp` | 半模态、弹窗、大型浮层 |

**完整系统 Token**

`0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 32, 36vp`，对应 `corner_radius_none / level1 / level2 … level18`。

**规则**

- 同一层级、同一类控件圆角必须一致。
- 层级越高圆角越大。
- 弹窗、半模态固定优先使用 `32vp`。
- 不为按钮随意写 12/18/24px；优先映射到 20vp 语义大圆角。

### 5.2 间距（A）

**屏幕边缘**

| 设备 | 屏幕左右 margin | 顶部 margin | 底部 margin |
| --- | ---: | ---: | ---: |
| 手机 | `16vp` | `36vp` | `28vp` |
| 折叠屏 | `24vp` | `36vp` | `28vp` |
| 平板 | `32vp` | `36vp` | `28vp` |
| 智慧屏 | `48vp` | `27vp` | `27vp` |
| 穿戴 | `26vp` | `20vp` | `20vp` |
| PC | `40vp` | — | — |
| 智能座舱 | `48vp` | — | — |

**泛手机常用间距**

- 卡片之间：`12vp`。
- 有明显边界的控件上下/左右：`16vp`。
- 无明显边界的控件上下/左右：`8vp`。
- 主次文本上下：`2vp`。
- 主次文本左右：`8vp`。

**栅格**

- `<600vp`：4 列，`margin 16vp`，`gutter 8vp`；宽松型 `gutter 16vp`。
- `600–839vp`：8 列，`margin 24vp`，`gutter 12vp`。
- `≥840vp`：12 列，`margin 32vp`，`gutter 16vp`；宽松型 `gutter 20vp`。
- 最大内容宽度 `2220vp`。

**系统间隔 Token**

`0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 32, 34, 36, 38, 40, 42, 44, 46, 50, 52, 54, 56, 58, 60, 64, 66, 68, 70, 72vp`，对应 `Padding_level0 … level36`。

### 5.3 字体层级（A）

| 类别 | Token | 字重 | Phone | PC | Watch |
| --- | --- | --- | ---: | ---: | ---: |
| Display | `Display_L` | Light | `56vp` | `54vp` | `56vp` |
| Display | `Display_M` | Light | `48vp` | `46vp` | `48vp` |
| Display | `Display_S` | Light | `38vp` | `36vp` | `38vp` |
| Title | `Title_L` | Bold | `30vp` | `28vp` | `30vp` |
| Title | `Title_M` | Bold | `24vp` | `22vp` | `24vp` |
| Title | `Title_S` | Bold | `20vp` | `18vp` | `20vp` |
| Subtitle | `Subtitle_L` | Medium | `18vp` | `16vp` | `18vp` |
| Subtitle | `Subtitle_M` | Medium | `16vp` | `14vp` | `16vp` |
| Subtitle | `Subtitle_S` | Medium | `14vp` | `12vp` | `14vp` |
| Body | `Body_L` | Medium | `16vp` | `14vp` | `16vp` |
| Body | `Body_M` | Regular | `14vp` | `14vp` | `14vp` |
| Body | `Body_S` | Regular | `12vp` | `14vp` | `12vp` |
| Caption | `Caption_L` | Medium | `12vp` | `12vp` | `12vp` |
| Caption | `Caption_M` | Medium | `10vp` | `9vp` | `10vp` |
| Caption | `Caption_S` | Medium | — | — | `8vp` |

字体为 `HarmonyOS Sans`，支持 9 档字重及可变字体。正文避免过度混用字号、字重和颜色，系统大字体模式必须可用。

### 5.4 颜色

**核心语义（A）**

| Token | Light | Dark |
| --- | --- | --- |
| `brand` | `#0A59F7` | `#317AF7` |
| `warning` | `#E84026` | `#D94838` |
| `alert` | `#ED6F21` | `#DB6B42` |
| `confirm` | `#64BB5C` | `#5BA854` |
| `font_primary` | `#E5000000` | `#E5FFFFFF` |
| `font_secondary` | `#99000000` | `#99FFFFFF` |
| `font_tertiary` | `#66000000` | `#66FFFFFF` |
| `font_fourth` | `#33000000` | `#33FFFFFF` |
| `icon_primary` | `#E5000000` | `#E5FFFFFF` |
| `icon_secondary` | `#99000000` | `#99FFFFFF` |
| `icon_tertiary` | `#66000000` | `#66FFFFFF` |
| `icon_fourth` | `#33000000` | `#33FFFFFF` |
| `background_secondary` | `#F1F3F5` | `#191A1C` |
| `background_tertiary` | `#E5E5EA` | `#202224` |
| `background_fourth` | `#D1D1D6` | `#2E3033` |
| `comp_divider` | `#33000000` | `#33FFFFFF` |
| `interactive_hover` | `#0C000000` | `#0CFFFFFF` |
| `interactive_pressed` | `#19000000` | `#19FFFFFF` |
| `interactive_select` | `#330A59F7` | `#33317AF7` |
| `interactive_focus` | `#0A59F7` | `#317AF7` |

> 注意：官方 Token 表截图中的 `background_primary` Dark 显示为 `#FFE5E5E5`，但同页文字明确说明深色模式一级/二级背景默认为黑色，且系统界面并不使用浅灰根背景。实现时应把深色根背景设为 `#000000`，二级起使用 `#191A1C / #202224 / #2E3033`。这是对官方表格异常值的审慎修正，不应机械复制。

**颜色使用**

- 宇宙蓝只承担品牌、强调、选中、焦点和核心 CTA，不作为所有容器底色。
- 雪域灰/黑承担页面与内容层级。
- 同一 Token 名在浅/深色下保持语义不变。
- 文本与背景至少满足 3:1 对比；正文尽量更高。
- 不使用 Material `primary-container / secondary-container` 语义硬套 HDS 的 `comp_background_*`。

### 5.5 沉浸光感与材质

**设计语义（B）**

- 官方分五档材质，从 `Ultra_Thin` 到 `Ultra_Thick`。
- 顶部悬浮组件推荐 `ULTRA_THIN` + 渐变模糊，延展顶部内容空间。
- 底部悬浮组件推荐 `THIN` + 渐变颜色蒙层，延展底部内容空间。
- 任意位置弹出的常驻浮层建议 `THICK`。
- 半模态、弹出框推荐 `ULTRA_THICK`，保证复杂内容上的可读性。
- 系统会自动把用户的三档光感强度映射到组件，不应分别写三套代码。

**HDS API 的两套枚举不要混淆**

| 维度 | 枚举 | 含义 |
| --- | --- | --- |
| 材质类型 | `NONE=0`、`ADAPTIVE=100`、`IMMERSIVE=101` | 无材质 / 自适应系统材质 / 沉浸式新材质 |
| 性能等级 | `EXQUISITE=0`、`GENTLE=1`、`SMOOTH=2`、`ADAPTIVE=10` | 精美 / 轻柔 / 流畅 / 系统自适应 |

`MaterialLevel` 是性能与效果等级，不是视觉厚薄层级；UI 的 `Ultra_Thin…Ultra_Thick` 是材质厚薄/层级语义。

**Web 近似公式（C）**

```css
background:
  linear-gradient(
    to bottom,
    color-mix(in srgb, var(--hds-material-bg) 86%, transparent),
    var(--hds-material-bg)
  );
backdrop-filter: blur(var(--hds-material-blur)) saturate(var(--hds-material-sat));
box-shadow:
  inset 0 1px 0 var(--hds-material-rim),
  var(--hds-shadow-float);
```

原生沉浸光感使用系统点光源、边缘流光、动态透光、反色和触摸形变；CSS 只能表达“通透 + 分层 + 高光 + 模糊”，不能表达完整的系统光场。

### 5.6 动效

**时长（A）**

| 场景 | 推荐时长 |
| --- | ---: |
| 只发生颜色变化 | `100ms` |
| 开关图标等小范围运动 | `150ms` |
| 删除列表行等局部运动 | `200ms` |
| 页签内容切换 | `300ms` |
| 全屏打开图片等大范围运动 | `350ms` |

**曲线（A）**

| 场景 | 公式 |
| --- | --- |
| 标准曲线：视线内启动/停止，图片缩放、Tab 切换、Switch | `cubic-bezier(0.40, 0.00, 0.20, 1.00)` |
| 标准曲线变体 | `cubic-bezier(0.20, 0.00, 0.10, 1.00)` |
| 标准曲线变体 | `cubic-bezier(0.33, 0.00, 0.67, 1.00)` |
| 减速曲线：弹框出现、从视线外进入 | `cubic-bezier(0.00, 0.00, 0.40, 1.00)` |
| 减速曲线变体 | `cubic-bezier(0.00, 0.00, 0.20, 1.00)` |
| 减速曲线变体 | `cubic-bezier(0.00, 0.00, 0.00, 1.00)` |

**弹簧（A）**

- `interpolatingSpring`：`Stiffness 128 / Damping 12 / Mass 1 / Velocity 0`。
- 对应 `springMotion`：`Response 0.555 / DampingFraction 0.53`。
- 适用：列表滚动、桌面翻页、手势退出、拖拽和需要继承手速的对象。

**帧率**

- 交互类动效优先稳定 `60FPS`；纯观看型动画可低于 60FPS。
- 避免长时长全屏位移和大量模糊层同时动画。

---

## 6. 与 Android Material 的结构性差异

| 领域 | Android Material 3 基线 | HarmonyOS / HDS | 前端影响 |
| --- | --- | --- | --- |
| **导航** | `NavigationBar / Rail / Drawer` 随窗口切换；应用壳层和页面顶部栏分开。 | `HdsNavigation + HdsNavDestination` 是根容器；`HdsTabs`、`HdsSideBar/HdsSideMenu` 是独立导航形态；600vp 附近自动单双栏。 | 不能只给 Material Navigation 换蓝色，必须重建页面根结构和路由语义。 |
| **标题栏** | Small/Medium/Large/Flexible TopAppBar；固定高度族、菜单和 scrolled 状态。 | `FREE / FULL / MINI / MODAL`；56 / 112 / 138vp；滚动动态收缩、渐变模糊、32vp 过渡层、1px 分割线、动态反色。 | 现有 47px 固定标题栏需改为 56/112/138 三种模式，并实现滚动联动。 |
| **页签** | `TabRow` 下划线指示器；底部 `NavigationBar` 是贴底等高容器，选中态通常为指示胶囊。 | `HdsTabs` 是底部应用级页签；平铺 48vp 或脱底悬浮胶囊 56vp；2–5 项；24vp 图标；10vp 文本；Symbol 弹跳、模糊、反色、渐隐分割线。 | 当前顶部下划线/分段页签不能继续叫 `HdsTabs`；要么移到悬浮底部，要么明确改成子页签/分段控件。 |
| **操作栏** | 没有单一“核心操作栏”组件；通常由 FAB、Extended FAB、BottomAppBar、FloatingToolbar 组合。 | `HdsActionBar` 一个组件同时管理主按钮、start/end 按钮、展开/收起、模糊背板和投影。 | 不能把 FAB + BottomAppBar 的拼装直接标成 HdsActionBar。 |
| **列表** | `ListItem` 以 1/2/3 行结构为主；滑动操作通常由外层容器或自定义实现。 | `HdsListItem` 内置横滑操作和菜单，`HdsListItemCard` 提供 A/B/C 区、卡片背景、圆角、选择类子组件。 | 当前 13px 圆角 Material 行不足以表达 HDS 结构；需新增 A/B/C 槽位和卡片层。 |
| **弹层** | Dialog / BottomSheet 使用 Material shape、state layer 和组件生命周期。 | Dialog / bindSheet 默认 `32vp`；最大宽度 400vp；半模态 60%/全高挡位；系统材质、嵌套滚动、二次确认、回弹协商。 | 20px Dialog、22px Sheet 和简单 scrim 都需要重做尺寸、层级与关闭行为。 |

Material 官方基线参考：[M3 components](https://m3.material.io/components) · [M3 design tokens](https://m3.material.io/foundations/design-tokens/overview) · [M3 motion](https://m3.material.io/styles/motion/overview/specs)。

---

## 7. 现有 HarmonyOS 预览的具体改造建议

### 7.1 先改结构，再改颜色

1. **`HdsNavigation` 场景**：标题栏从 `.ad-harmony-appbar` 的 47px 固定蓝条改为：
   - 默认 `MINI 56px` 或 `FREE`（初始 112/138px，滚动缩到 56px）。
   - 背景透明 → 滚动后 `backdrop-filter` + 32px 渐变过渡层 + 1px 底部分割线。
   - 图标 24px、标题 `Title_S 20px / Bold`；大标题用 `Title_M/L`。
   - 一级页隐藏返回；二级页显示返回；右侧最多 3 个菜单图标。
   - 内容与标题栏重叠时启用动态反色，而不是层叠一层固定蓝色。

2. **`HdsTabs` 场景**：删除顶部 `.ad-harmony-tabs` 的 Material 下划线和分段胶囊，改为：
   - 悬浮底部胶囊，高 56px，左右 margin 16px（宽屏 24/32px）。
   - 2–4 项；24px Symbol；10px 标签；选中品牌色，未选中 `font_secondary`。
   - 容器使用半透明材质 + 饱和模糊 + 底部 16px 渐变蒙层；滚动触底时渐变和分割线渐隐。
   - 切换加入轻量 Symbol 下弹；不要复制 Material 32dp pill indicator。
   - 如果业务必须使用顶部同级切换，改名为“子页签/分段控件”，不要复用 `HdsTabs` 语义。

3. **`HdsActionBar` 场景**：新增独立演示：
   - 主按钮为圆形，可展开/收起两侧操作。
   - 背板 `backdrop-filter` + 外浮阴影；主按钮阴影明显高于辅助按钮。
   - 展开/收起用 200–300ms 标准曲线；按钮禁用独立于整个操作栏。

4. **`HdsSideMenu` 场景**：新增侧栏 + 内容区演示：
   - 侧栏宽 240px（200–280px 可拖拽）；内容最小 360px。
   - 一级最多 5 个、二级最多 5 个；选中态品牌/中性高亮，不画 Material 胶囊。
   - 手机用带蒙层抽屉；宽屏用固定分栏；默认内容缩放而不是单纯平移。

5. **`HdsListItem` 场景**：
   - 列表行按 64/72/96px 实现，使用 A/B/C 三区；右侧动作与中间内容至少 12px 间隔。
   - 卡片层用 16px 圆角、`HdsListItem` 外层承载横滑。
   - 选中态使用 20% 品牌交互色，hover/pressed 不使用 Material state layer。
   - 横滑最多 3–4 个操作；删除操作不要默认长滑触发。

### 7.2 当前 CSS / React 预览的差距

| 现有实现 | 主要问题 | HDS 目标 |
| --- | --- | --- |
| `.ad-harmony-appbar { height: 47px; }` | 固定 Material 高度，无 FULL/FREE/MINI/MODAL | 56/112/138px 模式 + 滚动联动 |
| `.ad-harmony-tabs` 顶部下划线/分段 | 语义错位、Material 视觉 | 底部 48/56px HdsTabs；顶部另设子页签 |
| `.ad-harmony-dialog { width: 240px; border-radius: 20px; }` | 太小、圆角过低 | 最大 400px、32px 圆角、90% 最大高度 |
| `.ad-harmony-sheet { border-radius: 22px 22px 0 0; }` | Material Sheet 外形 | 32px 顶部圆角、动态挡位、drag bar、系统材质 |
| `.ad-harmony-list .ad-list-row { border-radius: 13px; }` | 缺少 A/B/C 与卡片层 | 16px 卡片、48–120px 行高、12px 尾部间距 |
| 所有 `.ad-harmony-button` 都是胶囊 | 暗含 Material pill，不符合 API 18 默认 | 20px 圆角矩形；圆形仅用于图标/主操作 |
| 蓝色 hero + 蓝色 icon 底板 | 用品牌色填充内容层 | 雪域灰/黑表面；品牌色只做高亮与 CTA |
| 无 ActionBar / SideMenu | 缺两大 HDS 识别结构 | 新增悬浮操作岛与侧栏菜单场景 |

### 7.3 预览实现顺序

1. 建立 HDS Token 层（本文件第 9 节可直接复制）。
2. 重做标题栏与滚动模糊；这是最明显的鸿蒙结构信号。
3. 重做页签语义：底部悬浮 `HdsTabs` 与顶部分段控件分开建模。
4. 重做 Dialog / Sheet：32px 圆角、400/480px 上限、材质与生命周期。
5. 重做列表 A/B/C 卡面与横滑操作。
6. 新增 HdsActionBar、HdsSideMenu 场景。
7. 最后调整按钮、输入框、图标密度和无障碍焦点。

---

## 8. 官方截图证据

所有截图均来自华为开发者联盟官方页面，保存在 `.research/os-research/harmony/`。

### 8.1 设计语言与规范

| 证据 | 说明 | 相对路径 |
| --- | --- | --- |
| ![HarmonyOS Design 首页](../../.research/os-research/harmony/00-harmony-design-home.png) | 空间美学、HarmonyOS 7 多设备设计指南 | `.research/os-research/harmony/00-harmony-design-home.png` |
| ![UI Design Kit 简介](../../.research/os-research/harmony/02-official-ui-design-kit.png) | HDS 扩展组件全景：导航、侧栏、页签、操作栏、列表、沉浸视效 | `.research/os-research/harmony/02-official-ui-design-kit.png` |
| ![标题栏规范](../../.research/os-research/harmony/03-official-titlebar-spec.png) | 标题栏 56/112vp、动态模糊、材质、跟手规则 | `.research/os-research/harmony/03-official-titlebar-spec.png` |
| ![底部页签规范](../../.research/os-research/harmony/04-official-bottom-tabs-spec.png) | 平铺/悬浮页签、48/56vp、避让导航条 | `.research/os-research/harmony/04-official-bottom-tabs-spec.png` |
| ![底部页签布局](../../.research/os-research/harmony/04b-official-bottom-tabs-layout.png) | 居中/左右/上下布局、56vp 胶囊、MiniBar | `.research/os-research/harmony/04b-official-bottom-tabs-layout.png` |
| ![沉浸光感规范](../../.research/os-research/harmony/05-official-immersive-light-spec.png) | 光设计语言、折射/漫反射、空间化 | `.research/os-research/harmony/05-official-immersive-light-spec.png` |
| ![圆角参数](../../.research/os-research/harmony/06-official-corner-radius-spec.png) | 同层统一、层级正相关、圆角原则 | `.research/os-research/harmony/06-official-corner-radius-spec.png` |
| ![圆角阶梯](../../.research/os-research/harmony/06b-official-corner-radius-scale.png) | 4/8/16/20/32vp 官方对照表 | `.research/os-research/harmony/06b-official-corner-radius-scale.png` |
| ![字体层级](../../.research/os-research/harmony/07b-official-type-scale.png) | Display/Title/Subtitle/Body/Caption 全表 | `.research/os-research/harmony/07b-official-type-scale.png` |
| ![色彩 Token](../../.research/os-research/harmony/08b-official-color-table.png) | 品牌、语义、文本、图标、背景 Token Light/Dark | `.research/os-research/harmony/08b-official-color-table.png` |
| ![间隔参数](../../.research/os-research/harmony/18-official-spacing-spec.png) | 屏幕边缘与元素间距、8vp/4vp 规则 | `.research/os-research/harmony/18-official-spacing-spec.png` |
| ![间隔 Token](../../.research/os-research/harmony/18b-official-spacing-tokens.png) | 系统间距 Token 全表 | `.research/os-research/harmony/18b-official-spacing-tokens.png` |
| ![动效属性](../../.research/os-research/harmony/16-official-motion-spec.png) | 100/150/200/350ms 与曲线 | `.research/os-research/harmony/16-official-motion-spec.png` |
| ![8vp 网格](../../.research/os-research/harmony/17-official-layout-grid.png) | 8vp 网格、断点、栅格 | `.research/os-research/harmony/17-official-layout-grid.png` |

### 8.2 组件与 API

| 证据 | 说明 | 相对路径 |
| --- | --- | --- |
| ![HdsNavigation 模式](../../.research/os-research/harmony/09b-official-hds-navigation-modes.png) | `FREE/FULL/MINI/MODAL` 与 112/138/56/64vp | `.research/os-research/harmony/09b-official-hds-navigation-modes.png` |
| ![HdsActionBar 视觉](../../.research/os-research/harmony/10b-official-hds-actionbar-visual.png) | 悬浮操作栏、圆形主按钮与展开组合 | `.research/os-research/harmony/10b-official-hds-actionbar-visual.png` |
| ![HdsSideMenu](../../.research/os-research/harmony/11-official-hds-sidemenu-guide.png) | 一级/二级侧边菜单、未读数量 | `.research/os-research/harmony/11-official-hds-sidemenu-guide.png` |
| ![HdsListItem](../../.research/os-research/harmony/12-official-hds-listitem-guide.png) | HdsListItem + HdsListItemCard 横滑列表 | `.research/os-research/harmony/12-official-hds-listitem-guide.png` |
| ![bindSheet](../../.research/os-research/harmony/13-official-bindsheet-guide.png) | 半模态生命周期、嵌套滚动、关闭协商 | `.research/os-research/harmony/13-official-bindsheet-guide.png` |
| ![文本框规范](../../.research/os-research/harmony/14-official-textinput-spec.png) | 单行/多行/内联、清除、错误、计数器 | `.research/os-research/harmony/14-official-textinput-spec.png` |
| ![列表规范](../../.research/os-research/harmony/15-official-list-spec.png) | 列表结构、状态、行高和图标规格 | `.research/os-research/harmony/15-official-list-spec.png` |

---

## 9. 可直接写入 CSS 的 6 组 Design Tokens

> 使用方式：把 1–6 组按顺序复制到统一 token 文件；`--hds-*` 与现有 `--ad-*` 并存，逐步替换。  
> `radius / spacing / typography` 为 light/dark 共用；颜色与材质分别覆盖深色。

### 9.1 品牌与语义色

```css
:root {
  --hds-brand: #0a59f7;
  --hds-on-brand: #ffffff;
  --hds-warning: #e84026;
  --hds-alert: #ed6f21;
  --hds-confirm: #64bb5c;
  --hds-emphasize-20: #330a59f7;
  --hds-emphasize-10: #190a59f7;
  --hds-focus-ring: #0a59f7;
}

[data-theme="dark"] {
  --hds-brand: #317af7;
  --hds-on-brand: #ffffff;
  --hds-warning: #d94838;
  --hds-alert: #db6b42;
  --hds-confirm: #5ba854;
  --hds-emphasize-20: #33317af7;
  --hds-emphasize-10: #19317af7;
  --hds-focus-ring: #317af7;
}
```

### 9.2 文本与图标层级

```css
:root {
  --hds-text-primary: #e5000000;
  --hds-text-secondary: #99000000;
  --hds-text-tertiary: #66000000;
  --hds-text-fourth: #33000000;
  --hds-text-on-brand: #ffffff;
  --hds-text-on-media: #ffffff;
  --hds-icon-primary: #e5000000;
  --hds-icon-secondary: #99000000;
  --hds-icon-tertiary: #66000000;
  --hds-icon-fourth: #33000000;
  --hds-icon-on-brand: #ffffff;
}

[data-theme="dark"] {
  --hds-text-primary: #e5ffffff;
  --hds-text-secondary: #99ffffff;
  --hds-text-tertiary: #66ffffff;
  --hds-text-fourth: #33ffffff;
  --hds-text-on-brand: #ffffff;
  --hds-text-on-media: #ffffff;
  --hds-icon-primary: #e5ffffff;
  --hds-icon-secondary: #99ffffff;
  --hds-icon-tertiary: #66ffffff;
  --hds-icon-fourth: #33ffffff;
  --hds-icon-on-brand: #ffffff;
}
```

### 9.3 表面、分割线与交互态

```css
:root {
  --hds-surface-root: #ffffff;
  --hds-surface-secondary: #f1f3f5;
  --hds-surface-tertiary: #e5e5ea;
  --hds-surface-fourth: #d1d1d6;
  --hds-surface-solid: #ffffff;
  --hds-surface-raised: rgba(255, 255, 255, 0.84);
  --hds-divider: #33000000;
  --hds-hover: #0c000000;
  --hds-pressed: #19000000;
  --hds-selected: #330a59f7;
  --hds-disabled-opacity: 0.4;
  --hds-scrim: rgba(0, 0, 0, 0.2);
}

[data-theme="dark"] {
  --hds-surface-root: #000000;
  --hds-surface-secondary: #191a1c;
  --hds-surface-tertiary: #202224;
  --hds-surface-fourth: #2e3033;
  --hds-surface-solid: #202224;
  --hds-surface-raised: rgba(32, 34, 36, 0.78);
  --hds-divider: #33ffffff;
  --hds-hover: #0cffffff;
  --hds-pressed: #19ffffff;
  --hds-selected: #33317af7;
  --hds-disabled-opacity: 0.4;
  --hds-scrim: rgba(0, 0, 0, 0.62);
}
```

### 9.4 圆角、间距与关键尺寸

```css
:root {
  --hds-radius-tag: 4px;
  --hds-radius-image: 8px;
  --hds-radius-card: 16px;
  --hds-radius-button: 20px;
  --hds-radius-sheet: 32px;

  --hds-space-0: 0px;
  --hds-space-1: 2px;
  --hds-space-2: 4px;
  --hds-space-3: 6px;
  --hds-space-4: 8px;
  --hds-space-5: 10px;
  --hds-space-6: 12px;
  --hds-space-7: 14px;
  --hds-space-8: 16px;
  --hds-space-9: 18px;
  --hds-space-10: 20px;
  --hds-space-11: 22px;
  --hds-space-12: 24px;
  --hds-space-13: 26px;
  --hds-space-16: 32px;
  --hds-space-18: 36px;
  --hds-space-20: 40px;
  --hds-space-24: 48px;
  --hds-space-28: 56px;
  --hds-space-32: 64px;
  --hds-space-36: 72px;

  --hds-screen-x: 16px;
  --hds-safe-top: 36px;
  --hds-safe-bottom: 28px;
  --hds-gap-card: 12px;
  --hds-gap-control: 8px;
  --hds-gap-group: 16px;
  --hds-gap-text-y: 2px;
  --hds-gap-text-x: 8px;

  --hds-titlebar-mini: 56px;
  --hds-titlebar-full: 112px;
  --hds-titlebar-full-subtitle: 138px;
  --hds-titlebar-modal: 64px;
  --hds-titlebar-modal-subtitle: 80px;

  --hds-tab-flat: 48px;
  --hds-tab-floating: 56px;
  --hds-tab-icon: 24px;
  --hds-tab-label: 10px;
  --hds-tab-label-horizontal: 12px;

  --hds-icon-small: 18px;
  --hds-icon: 24px;
  --hds-icon-large: 40px;

  --hds-row-48: 48px;
  --hds-row-56: 56px;
  --hds-row-64: 64px;
  --hds-row-72: 72px;
  --hds-row-96: 96px;
  --hds-row-120: 120px;

  --hds-dialog-max: 400px;
  --hds-sheet-max: 480px;
}

@media (min-width: 600px) {
  :root {
    --hds-screen-x: 24px;
  }
}

@media (min-width: 840px) {
  :root {
    --hds-screen-x: 32px;
  }
}
```

### 9.5 字体与排版

```css
:root {
  --hds-font-family: "HarmonyOS Sans SC", "HarmonyOS Sans", "Noto Sans SC",
    "PingFang SC", "Microsoft YaHei", sans-serif;

  --hds-display-l: 56px;
  --hds-display-m: 48px;
  --hds-display-s: 38px;
  --hds-title-l: 30px;
  --hds-title-m: 24px;
  --hds-title-s: 20px;
  --hds-subtitle-l: 18px;
  --hds-subtitle-m: 16px;
  --hds-subtitle-s: 14px;
  --hds-body-l: 16px;
  --hds-body-m: 14px;
  --hds-body-s: 12px;
  --hds-caption-l: 12px;
  --hds-caption-m: 10px;

  --hds-weight-light: 300;
  --hds-weight-regular: 400;
  --hds-weight-medium: 500;
  --hds-weight-bold: 700;

  /* 行高为 Web 预览推导值(C)，可按内容密度微调。 */
  --hds-leading-tight: 1.18;
  --hds-leading-title: 1.24;
  --hds-leading-body: 1.45;
  --hds-leading-caption: 1.4;
}
```

### 9.6 材质、动效与浮层阴影

```css
:root {
  --hds-duration-color: 100ms;
  --hds-duration-small: 150ms;
  --hds-duration-local: 200ms;
  --hds-duration-tab: 300ms;
  --hds-duration-page: 350ms;

  --hds-ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --hds-ease-enter: cubic-bezier(0, 0, 0.4, 1);
  --hds-ease-exit: cubic-bezier(0.4, 0, 1, 1);

  --hds-material-top-bg: rgba(255, 255, 255, 0.56);
  --hds-material-top-blur: 24px;
  --hds-material-top-sat: 1.35;
  --hds-material-bottom-bg: rgba(255, 255, 255, 0.68);
  --hds-material-bottom-blur: 28px;
  --hds-material-bottom-sat: 1.45;
  --hds-material-sheet-bg: rgba(255, 255, 255, 0.84);
  --hds-material-sheet-blur: 32px;
  --hds-material-sheet-sat: 1.3;
  --hds-material-rim: rgba(255, 255, 255, 0.55);
  --hds-material-mask: rgba(241, 243, 245, 0.8);
  --hds-shadow-float: 0 20px 48px -28px rgba(0, 0, 0, 0.32);
  --hds-glow: 0 0 0 1px rgba(255, 255, 255, 0.34),
    0 0 28px rgba(10, 89, 247, 0.1);
}

[data-theme="dark"] {
  --hds-material-top-bg: rgba(0, 0, 0, 0.42);
  --hds-material-bottom-bg: rgba(32, 34, 36, 0.66);
  --hds-material-sheet-bg: rgba(32, 34, 36, 0.86);
  --hds-material-rim: rgba(255, 255, 255, 0.16);
  --hds-material-mask: rgba(0, 0, 0, 0.6);
  --hds-shadow-float: 0 24px 56px -30px rgba(0, 0, 0, 0.8);
  --hds-glow: 0 0 0 1px rgba(255, 255, 255, 0.12),
    0 0 30px rgba(49, 122, 247, 0.14);
}
```

---

## 10. 官方资料索引

### 设计语言与基础

- [HarmonyOS Design 首页](https://developer.huawei.com/consumer/cn/design/)
- [设计理念：One Harmonious Universe](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/design-concepts-0000001795698445)
- [视觉风格目录](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/visual_design-0000001823497081)
- [沉浸光感](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/immersivelight-0000002612101053)
- [圆角参数](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/corner-radius-parameter-0000002556468705)
- [间隔参数](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/interval-parameter-0000002562577161)
- [布局基础](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/design-layout-basics-0000001795579413)
- [色彩](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/color-0000001776857164)
- [文本排版](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/typography-0000002622688363)
- [鸿蒙黑体](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/font-0000001828772001)
- [动效属性](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/animation-attributes-0000001797117229)
- [标题栏](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/titlebar-0000001929628982)
- [底部页签](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/bottomtab-0000001956787789)
- [按钮](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/button-0000001929683228)
- [文本框](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/textinput-0000001957012557)
- [列表](https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/list-0000001929853910)

### HDS / UI Design Kit

- [UI Design Kit 简介](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/ui-design-introduction)
- [HdsNavigation](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdsnavigation)
- [HdsNavDestination](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdsnavdestination)
- [HdsTabs](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdstabs)
- [HdsActionBar](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdsactionbar)
- [HdsSideMenu](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdssidemenu)
- [HdsSideBar](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdssidebar)
- [HdsListItem](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdslistitem)
- [HdsListItemCard](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdslistitemcard)
- [hdsMaterial](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdsmaterial)
- [沉浸光感开发指南](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/ui-design-hds-component-material)

### ArkUI

- [Button](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-button)
- [TextInput](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-textinput)
- [List](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-container-list)
- [AlertDialog](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-methods-alert-dialog-box)
- [CustomDialog](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-methods-custom-dialog-box)
- [bindSheet 指南](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-sheet-page)
- [SheetOptions / 半模态转场](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-universal-attributes-sheet-transition)

---

## 11. 高信息密度摘要

- **设计关键词**：One Harmonious Universe、和谐美学、空间感、沉浸光感、宇宙蓝 + 雪域灰、8vp 网格、圆角层级、动态反色、多设备自适应。
- **导航**：`HdsNavigation` 根容器 + `HdsNavDestination`；标题栏 56/112/138vp，四种模式；渐变模糊 + 32vp 过渡 + 1px 分割线。
- **页签**：`HdsTabs` 是底部页签；平铺 48vp、悬浮胶囊 56vp；24vp 图标、10vp 文本、2–5 项；选中品牌色 + 弹跳，不是 Material 顶栏下划线。
- **操作栏**：`HdsActionBar` 是模糊背板 + 圆形主按钮 + 两侧操作组 + 展开/收起，不等同 FAB / BottomAppBar。
- **侧栏**：宽 240vp、200–280vp 范围；一级/二级各最多 5 项；内容最小 360vp；支持蒙层、模糊和内容缩放。
- **列表**：`HdsListItemCard` A/B/C 三区；效率行高 48/56/64/72/96vp；内容行高 64–120vp；右侧 12vp 间隔；内建横滑与选择态。
- **参数**：圆角 4/8/16/20/32vp；屏幕侧边 16/24/32vp；正文 14–16vp；标题 20–30vp；动效 100/150/200/300/350ms；标准曲线 `cubic-bezier(.4,0,.2,1)`。
- **Material 差异**：鸿蒙用导航根容器、动态标题栏、脱底页签岛、复合操作栏、卡片化列表和 32vp 大浮层；Material 用 TopAppBar、TabRow/NavigationBar、FAB/BottomAppBar、1/2/3 行列表和 Material shape。
- **现有预览改造优先级**：标题栏 → 页签语义 → Dialog/Sheet → 列表 A/B/C → ActionBar/SideMenu → 按钮/输入框与 Token 收口。
