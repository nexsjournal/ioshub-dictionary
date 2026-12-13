# Android 厂商图标语言规范

调研日期：2026-12-14

## 结论先行

HyperOS、ColorOS、OriginOS 的图标差异不只是颜色，而是三套不同的构造规则。预览实现按以下规则拆成三套字形：

| 系统 | 字形构造 | 笔画/填充 | 容器 | 在应用内的典型用法 |
|---|---|---|---|---|
| HyperOS 4 | 圆润、友好、近似超椭圆的实心轮廓 | 实心；线性符号用 2px 圆头 | 应用图标用 squircle 柔光底座；标题栏/列表内操作图标裸用 | 大标题栏右侧裸图标、悬浮 dock、控制中心圆形瓦片 |
| ColorOS 17 | 几何实心，圆角但结构更规整 | 实心为主；勾/叉/箭头用 2–2.3px 圆头 | 40–44px 白色玻璃圆钮；chips 内裸图标 | 悬浮圆钮、胶囊 chip、流体云卡片 |
| OriginOS 7 | 细线几何，结构轻、留白多 | 1.5–1.6px 描边，圆头圆角 | 少数圆形玻璃按钮；菜单/列表内裸用 | 长按菜单、设置列表、通话界面圆形按钮 |

Material 3 继续使用 Material 风格描边图标，作为行为基线；三家厂商皮肤不再复用 Material 字形，也不再靠“换色 + 换容器”表达差异。

## 证据

### HyperOS 4

- 联系人：底部 dock 为实心电话/联系人/营业厅字形，选中项是浅灰胶囊，不是彩色图标底座；顶栏右侧是裸的搜索与竖排三点。
  - `.research/os-research/hyperos/frames-contact.png`
- 文件管理：顶栏为裸图标；底部 dock 中的“最近/浏览/搜索”是实心圆形/文件夹/放大镜字形。
  - `.research/os-research/hyperos/frames-filemanage.png`
- 控制中心：白色实心字形放在蓝色圆形玻璃瓦片上，开关关闭时仍保持同一字形轮廓。
  - `.research/os-research/hyperos/frames-glass.png`
- 结论：HyperOS 的识别点是“圆润实心 + 柔光底座”，应用内操作图标通常没有彩色胶囊容器。

### ColorOS 17

- AI 空间：顶栏按钮是白色圆形玻璃钮，菜单字形是两条不等长横线；chips 内是纯黑实心小车/心形/定位/票据图标。
  - `.research/os-research/coloros/19-official-ai-mind-space.webp`
- 流体云卡片：播放/暂停/停止为实心几何形，操作按钮为实心圆或烟玻璃圆。
  - `.research/os-research/coloros/25-official-fluid-cloud-cards-3d.png`
- 官方设计手册 SVG：音量、铅笔、竖排三点、横排三点、关闭、麦克风、设置齿轮均为填充路径或 2px 圆头描边，构图规整。
  - `.research/os-research/coloros/manual-*.svg`
- 结论：ColorOS 的识别点是“几何实心 + 白色玻璃圆钮”，菜单用两条不等长横线，更多用竖排三点。

### OriginOS 7

- 长按菜单：卸载、应用信息、原子组件、关闭角标、新建闹钟、计时器、秒表全部是细线描边，线宽约 1.5px，圆头圆角。
  - `.research/os-research/originos/59-official-context-menu-glass.png`
- 通话界面：圆形烟玻璃按钮内为白色细线/实心小图标；更多是竖排三点。
  - `.research/os-research/originos/53-community-phone-ui.png`
- 原子组件规范：图标 14×14dp、圆角 4dp，标题 12 字号 / 65 字重。
  - `.research/os-research/originos/23-atomic-size-spec.png`（官方规范）
- 官方 HIG「vivo Symbols」：支持轮廓 / 填充 / 风格化三种变体；标题栏、工具栏和常规导航优先轮廓，底部导航选中态使用填充；同组符号必须保持相同字重、视觉比例和渲染模式。
  - `https://developers.vivo.com/hig/639368ab6a764b429d001c3c93cf7e8b`
- 结论：OriginOS 的识别点是“细线几何 + 光学玻璃”，菜单/列表里不套高饱和色块。

## 实现映射

预览使用三套开源字形作为几何基础，并按官方截图补齐缺失字形。它们是与官方风格对齐的近似实现，不是厂商官方图标资源。

| 皮肤 | 基础字形 | 许可 | 补充 |
|---|---|---|---|
| HyperOS | MingCute Fill | Apache-2.0 | 竖排三点使用 `more-2-fill`；滑块/筛选使用 `filter-fill` |
| ColorOS | TDesign Icons Filled | MIT | 菜单（两条不等长横线）、播放、暂停、飞机、锁、信号、滑块、音量、Wi-Fi、蓝牙为按 ColorOS 17 手册/截图手绘 |
| OriginOS | Tabler Icons | MIT | 描边统一为 1.6px；`more` 使用 `dots-vertical` |

代码位置：

- `src/components/platform/preview/vendorIconData.ts`：三套字形数据。
- `src/components/platform/preview/androidIcons.tsx`：按皮肤分发的图标组件。
- `src/components/platform/preview/skinContext.ts`：皮肤上下文。

## 使用规则

1. 图标语言由皮肤决定，不按组件单独换色。
2. 应用内操作图标不默认加彩色胶囊底座；底座只在官方确实使用的位置（HyperOS 控制中心、ColorOS 玻璃圆钮、OriginOS 圆形按钮）出现。
3. 菜单/更多/返回等高频符号按系统习惯选择方向与线型：HyperOS/ColorOS/OriginOS 的“更多”均为竖排三点，ColorOS 菜单为两条不等长横线。
4. 线性系统（OriginOS）不得混入实心字形；实心系统（HyperOS/ColorOS）不混入 Material 描边字形。
5. 图标尺寸按光学视觉调整：实心字形略小、细线字形略大，避免同一容器内视觉重量不一致。
