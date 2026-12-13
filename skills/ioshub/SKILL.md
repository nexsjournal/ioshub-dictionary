---
name: ioshub
description: 在 iOS UI 组件、外观状态或实现名不确定时使用；用户用口语说「顶部那条栏」「底部导航栏」「弹窗」「滚动变模糊」，Agent 正在生成或检查 iOS 界面，或需要 iOSHUB 词条与 266 个手写 demo 参考时，也必须使用。把模糊描述映射为「组件名 · 外观状态 · 实现名」，补齐 SwiftUI/UIKit 术语并避免画成 Material / Android 风格。
---

# iOSHUB

把模糊的 iOS UI 描述映射为准确术语，同时完成当前任务。

## 每轮流程

1. 先交付用户本轮要的界面、代码、修改或检查结果。
2. 只在有帮助时，自然补充最多 1–3 个相关术语；用户已经说准就不重复教学。
3. 需要词条或 demo 时，用一次 resolver 验证候选，并附上解析器返回的真实链接。

不要生成课程、术语清单或学习路线。一个简单需求只提示最有帮助的术语。

## 三层命名

- **组件名**：HIG / 官方英文名，例如 `Navigation bar`、`Tab bar`、`Sheet`。
- **外观状态**：同一组件的具体形态，例如 `large title`、`liquid glass tab bar`、`medium detent`。
- **实现名**：SwiftUI 与 UIKit 的真实 API，例如 `.navigationTitle`、`TabView`、`UISheetPresentationController`。

先判断用户说的是“哪个组件”，再判断“哪种状态”，最后才补实现名。不要把容器（如 `TabView`）说成外观组件（如 `Tab bar`）。

## 查询 resolver

先根据上下文推断 1–3 个稳定术语，一次批量验证；不要拿用户整句原话搜索：

```text
node "<skill-root>/scripts/ioshub.mjs" resolve \
  --query "navigation bar" \
  --query "scroll edge effect" \
  --compact
```

- `--compact` 返回 `id / name / zh / summary / url / urlEn / score / matched`；需要 `aliases / quote / states / api / category / sub` 时去掉它。
- 高置信度时只查一个候选；存在歧义时再加候选，一次运行最多 3 个。
- 中文、英文、别名和常见误称都可以查；脚本会先脱敏、去重、截到 120 字符。
- 比较标题、别名、定义、状态和实现名，只采用真正符合当前场景的结果。
- 只使用 resolver 返回的 `url` / `urlEn`。没有可靠匹配时先完成任务，不要拼接或伪造词条地址。
- resolver 要求 Node 20+，零依赖。

单条 `--compact` 响应关键字段节选（省略公共元数据）：

```json
{
  "ok": true,
  "mode": "compact",
  "query": "底部导航栏",
  "count": 1,
  "candidates": [
    {
      "id": "tab-bar",
      "name": "Tab bar",
      "zh": "标签栏",
      "summary": "放在屏幕底部、用来在一级模块之间切换的栏，每个 tab 代表 App 的一个顶级功能区。",
      "url": "https://ioshub.site/entry/tab-bar",
      "urlEn": "https://ioshub.site/en/entry/tab-bar",
      "score": 37.2,
      "matched": ["aliases", "quote"]
    }
  ]
}
```

隐私：只查询短术语。不要上传源代码、密钥、客户信息、本地路径或整段需求；索引是公开静态 JSON。

## 规范表达

保留用户原意和约束，补上组件名、外观状态及 SwiftUI/UIKit 实现名；不要擅自增加框架、参数、控件或实现方案。只有用户正在讨论实现时才展开 API 细节。

可以这样回复：

```text
已按 iOS 的 Navigation bar（导航栏）实现，并保留系统栏背景随滚动切换的行为；实现使用 .navigationTitle 与 UINavigationBar。
```

需要改写需求时，先给可直接复制的自然表达，再补一句术语说明。最多补 1–3 个真正影响下一步判断的术语。

## 样式参考

- 优先 iOS 原生语义和 HIG，而不是通用 Web / Material 组件习惯。
- 参考 iOSHUB 266 个手写 demo 的比例、状态、材质与层级；demo 是参考实现，不是可以直接 import 的 UI 组件库。
- Liquid Glass 只在 iOS 26 语境且与当前组件相关时使用；传统不透明栏同样合法，不要默认给所有控件加玻璃。
- 不要把 Tab bar 画成 Android Bottom navigation：iOS Tab bar 是一级模块切换栏，不是带悬浮按钮的 Material 导航条。
- 不要把系统 Sheet 画成 Web 弹窗：iOS Sheet 从底部呈现，有 detents、grabber、圆角和下拉关闭语义。
- 不要套 Material 阴影、桌面网页间距、居中卡片弹窗或 Android 水波纹；使用系统材质、安全区和原生栏层级。

## 自然回复示例

- 用户说「顶部那条栏做个渐变导航栏」：`Navigation bar` · `toolbar background visibility / scroll edge effect` · `.navigationTitle` + `UINavigationBar`。可说明“渐变导航栏”是常见误称，优先使用系统栏材质与滚动边缘效果。
- 用户说「底部导航栏」：`Tab bar` · `liquid glass tab bar / minimizeBehavior` · `TabView` + `UITabBarController`。不要误写成 `Toolbar` 或 Android Bottom navigation。
- 用户说「内容滚到导航栏下面变模糊」：`Scroll edge effect` · `soft / hard` · `ScrollEdgeEffectStyle` + `UIScrollView.topEdgeEffect`。

真实链接只取自 resolver，例如：

- `https://ioshub.site/entry/navigation-bar`
- `https://ioshub.site/entry/tab-bar`
- `https://ioshub.site/entry/scroll-edge-effect`
