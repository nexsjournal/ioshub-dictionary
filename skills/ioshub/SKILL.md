---
name: ioshub
description: 在 iOS、Android 或 HarmonyOS 的 UI 组件、外观状态或实现名不确定时使用；用户用口语说「顶部那条栏」「底部导航栏」「弹窗」「滚动变模糊」，或 Agent 正在生成、检查跨平台移动界面时，也必须使用。把模糊描述映射为「组件名 · 平台/外观状态 · 实现名」，区分 iOS、Material 3、HyperOS、ColorOS、OriginOS 与 HarmonyOS，并附 iOSHUB 词条与 demo 参考。
---

# iOSHUB

把模糊的移动端 UI 描述映射为准确术语，同时完成当前任务。

## 每轮流程

1. 先交付用户本轮要的界面、代码、修改或检查结果。
2. 只在有帮助时，自然补充最多 1–3 个相关术语；用户已经说准就不重复教学。
3. 需要词条或 demo 时，用一次 resolver 验证候选，并附上解析器返回的真实链接。

不要生成课程、术语清单或学习路线。一个简单需求只提示最有帮助的术语。

## 三层命名

- **组件名**：平台官方英文名，例如 `Navigation bar`、`Tab bar`、`Top app bar`。
- **平台/外观状态**：例如 iOS `large title`、`liquid glass tab bar`；Android `Material 3`、`HyperOS`、`ColorOS`、`OriginOS`；HarmonyOS `HDS`。
- **实现名**：SwiftUI/UIKit、Compose/Views、ArkUI/HDS 的真实 API，例如 `.navigationTitle`、`TopAppBar`、`Navigation`。

先判断平台，再判断“哪个组件”“哪种状态”，最后才补实现名。不要把容器（如 `TabView`）说成外观组件（如 `Tab bar`）。

## 平台判定

- **iOS**：按 HIG 与 SwiftUI / UIKit 语义。
- **Android**：先确认皮肤——Material 3（默认）、HyperOS、ColorOS、OriginOS；组件结构、图标字形、材质与圆角随皮肤变化，不能只换主色。
- **HarmonyOS**：按 HarmonyOS Design / HDS 与 ArkUI 语义，不套 Material 或 iOS 控件。

同一组件跨平台可能结构不同：顶部栏在 Material 是 Top app bar，在 HyperOS 是大标题 + 悬浮 dock，在 ColorOS 是悬浮玻璃圆钮，在 OriginOS 是圆形玻璃动作 + 胶囊分段，在 HarmonyOS 是 HDS Navigation。

## 查询 resolver

先根据上下文推断 1–3 个稳定术语，一次批量验证；不要拿用户整句原话搜索：

```text
node "<skill-root>/scripts/ioshub.mjs" resolve \
  --query "top app bar" \
  --query "底部导航栏" \
  --compact
```

- `--compact` 返回 `id / platform / name / zh / summary / url / urlEn / score / matched`；需要 `aliases / quote / states / api / category / sub` 时去掉它。
- 高置信度时只查一个候选；存在歧义时再加候选，一次运行最多 3 个。
- 中文、英文、别名和常见误称都可以查；脚本会先脱敏、去重、截到 120 字符。
- `platform` 为 `ios`、`android` 或 `harmony`；Android 厂商词条还会带 `skins`。
- 比较标题、别名、定义、状态和实现名，只采用真正符合当前场景的结果。
- 只使用 resolver 返回的 `url` / `urlEn`。没有可靠匹配时先完成任务，不要拼接或伪造词条地址。
- resolver 要求 Node 20+，零依赖。

隐私：只查询短术语。不要上传源代码、密钥、客户信息、本地路径或整段需求；索引是公开静态 JSON。

## 规范表达

保留用户原意和约束，补上组件名、平台/外观状态及真实实现名；不要擅自增加框架、参数、控件或实现方案。只有用户正在讨论实现时才展开 API 细节。

可以这样回复：

```text
已按 iOS 的 Navigation bar（导航栏）实现，并保留系统栏背景随滚动切换的行为；实现使用 .navigationTitle 与 UINavigationBar。
```

需要改写需求时，先给可直接复制的自然表达，再补一句术语说明。最多补 1–3 个真正影响下一步判断的术语。

## 样式参考

- 优先对应平台的原生语义与官方设计语言，而不是通用 Web 组件习惯。
- 参考 iOSHUB 的 266 个手写 demo 与 108 个 Android / HarmonyOS 预览；demo 是参考实现，不是可以直接 import 的 UI 组件库。
- **iOS**：Liquid Glass 只在 iOS 26 语境且与当前组件相关时使用；不要把 Tab bar 画成 Android Bottom navigation，也不要把 Sheet 画成 Web 弹窗。
- **Material 3**：以 M3 Expressive 为行为基线，使用 tonal surface、状态层和标准动态色。
- **HyperOS**：圆润实心图标、MiSans 大标题、柔光玻璃与悬浮 dock；官方小部件规范值优先，应用内操作图标不加彩色胶囊底座。
- **ColorOS**：几何实心图标、凝光玻璃、悬浮圆形按钮与烟玻璃卡片；主色采用 COUI 实测的 `#3482FF` 与六色功能语义，菜单图标是两条不等长横线。
- **OriginOS**：按官方 HIG 使用细线符号、System Blue `#008EFB`、白色分组卡、胶囊分段与透彩原子组件；不要使用伪编号模块或把所有表面染成橙色。
- **HarmonyOS**：使用 HDS 组件与 ArkUI 交互，导航、Tabs、ActionBar、侧边栏结构与 Android 明显不同。
- 不要套 Material 阴影、桌面网页间距、居中卡片弹窗或 Android 水波纹；使用系统材质、安全区和原生栏层级。

## 自然回复示例

- 用户说「顶部那条栏做个渐变导航栏」：iOS `Navigation bar` · `toolbar background visibility / scroll edge effect` · `.navigationTitle` + `UINavigationBar`。
- 用户说「安卓顶部栏，小米那种」：`Top app bar` · `HyperOS 4` · Compose `TopAppBar` / `LargeTopAppBar`；说明 HyperOS 用大标题、细分隔线和悬浮 dock，不套 Material 的 tonal 栏。
- 用户说「鸿蒙底部导航」：`Navigation` · `HDS navigation bar` · ArkUI `Navigation` + `NavDestination`。

真实链接只取自 resolver，例如：

- `https://ioshub.site/entry/navigation-bar`
- `https://ioshub.site/android/entry/android-top-app-bar`
- `https://ioshub.site/harmony/entry/harmony-hds-navigation`
