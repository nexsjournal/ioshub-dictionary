# 词条与 demo 编写规范

本文件是给"往词典里加词条"的人/Agent 的唯一契约。数据与演示全部自动收集，不需要改索引文件。

## 目录结构

```
src/data/entries/*.ts     每个文件 export const entries: Entry[]   （自动收集）
src/data/i18n/entries/*.ts  同 id 的英文正文映射（自动收集）
src/data/i18n/demo.ts     英文版 demo 界面文案映射（基础词条）
src/data/i18n/demo-extras/*.ts  按分类拆分的补充 demo 文案映射
src/data/i18n/code.ts     状态表 / 实现表里代码片段的中文 → 英文映射
src/demos/*.tsx           每个文件 export const demos = { 'entry-id': () => JSX }  （自动收集）
                          新增 demo 后跑一遍 `pnpm gen:demos` 生成懒加载注册表
src/demos/kit.tsx         iOS mini UI 积木库（必须复用，不要自己重画）
src/demos/anim.css        动画类：demo-in-*（播一次）/ demo-loop-*（卡片里暂停，hover 才播）
```

**硬性约束**

- `entry.id` 用 kebab-case，且等于 `entry.demo`（demo 的 key 就是词条 id）。
- 每个中文词条必须在 `src/data/i18n/entries/<分类>.ts` 有同 id 的英文映射；中文 `state.name` 或 `api.term` 还要在 `stateNames` / `apiTerms` 中给出英文名。
- demo 里出现的每一条中文界面文案（包括 `placeholder` / `title` / `aria-label` 与交互后动态出现的状态）都必须在 `src/data/i18n/demo.ts` 或 `src/data/i18n/demo-extras/<分类>.ts` 有英文映射。
- `states[].swiftui/uikit` 或 `api[].swiftui/uikit` 里如果含中文示例或注释，必须在 `src/data/i18n/code.ts` 增加整段代码的英文映射。
- demo 的写法必须是 `  'entry-id': () => (`（两个空格缩进、无参箭头函数），校验脚本靠它识别。
- 只改自己负责的文件；不要动 `src/data/index.ts`、`src/demos/registry.ts`、`kit.tsx`、`index.css`。
- 不引入任何新依赖、不使用网络资源/外链图片/字体，demo 必须是纯 HTML + 内联 CSS/SVG。

## 词条字段（`src/data/types.ts`）

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | ✅ | kebab-case，同时是 URL 与 demo key |
| `name` | ✅ | HIG / 官方英文名（卡片上品牌橙色的那行） |
| `zh` | ✅ | 中文名（卡片主标题） |
| `quote` | ✅ | 「你可能会说」：一句口语需求或常见误称，卡片副标题 + 详情页引用块 |
| `category` | ✅ | `components` / `layout` / `navigation` / `interaction` / `animation` / `icons` / `architecture` / `networking` |
| `sub` | 建议 | 分类内的子类，分类页按它再分 section |
| `summary` | ✅ | 一句话定义（首句会在详情页加粗） |
| `detail` | 建议 | 2–3 段展开，每段一个要点，别写空话 |
| `states` | 建议 | 外观与状态：`{ name, zh, desc, swiftui?, uikit? }` |
| `api` | 建议 | 实现名对照：`{ term, swiftui?, uikit?, note? }` |
| `prompt` | 建议 | 给 AI Builder 的写法（一段可直接粘贴的需求描述） |
| `confusable` | 建议 | 易混淆：`{ id: 别的词条id, diff: 一句话区分 }` |
| `related` | 建议 | 相关词条 id 数组 |
| `pitfalls` | 建议 | 坑 / 注意事项，每条一句 |
| `refs` | 建议 | 权威出处：`{ label, url }`，只放真实存在的官方/权威链接 |
| `tags` | 可选 | 检索关键词（英文缩写、旧称都放进来） |
| `tier` | 可选 | `A` = 详情页可交互；`B` = 仅示意 |

### 写作风格（照 `docs/article.md` 的口吻）

- 中文为主，术语保留英文（`Navigation bar`、`ZStack`、`URLSession`）。
- **三层名字**是本词典的核心：组件名（它是什么）→ 外观状态（同一个东西拨开关后的样子）→ 实现名（SwiftUI / UIKit 里叫什么）。能写三层就写三层。
- `quote` 写"人话"：产品经理/设计师会怎么说、或者最容易说错的那个说法，例如「顶部那条栏，做个渐变导航栏。」。
- `summary` 不要复述名字，要给定义；`detail` 讲"为什么容易叫错 / 什么时候用哪个"。
- 不确定的 API 名不要编：拿不准就留空，或只写确定存在的类型名（`UISheetPresentationController`、`ScrollEdgeEffectStyle` 这类）。

## demo 编写规范

1. **设计宽度固定 360px**：最外层 `<div style={{ width: 360 }}>`，内部按 360 排版，舞台会自动等比缩放（卡片缩小、详情页放大）。
2. **优先用 `kit.tsx` 的积木**：`Screen` `NavBar` `TabBar` `Btn` `Row` `List` `Sheet` `Alert` `ActionSheet` `Popover` `Menu` `SearchField` `Glass` `Layer` `Pill` `Caption` `Code` `BarButton` `StarButton` `Dot` `Ring`。缺什么就在 demo 里用内联样式补，别改 kit。
3. **一眼能认出是什么**：卡片缩略图要在 120–260px 高度内把"这个词最典型的形态"画出来；`Caption` 用一行小字点明"这是 X 的 Y 状态"。
4. **状态对比优先**：一个 demo 里并排 2–4 个状态（例：Navigation bar 的 inline / large / subtitle），比画一个大而全的界面更有用。
5. **动画**：入场用 `demo-in-*`（`demo-in-pop` `demo-in-fade-up` `demo-in-slide-up` `demo-in-slide-right` `demo-in-spring`）；循环用 `demo-loop-*`（`demo-loop-float` `demo-loop-caret` `demo-loop-dash` `demo-loop-pulse` `demo-loop-spin` `demo-loop-bounce` `demo-loop-packet` `demo-loop-shimmer`），**循环动画的 0% 帧必须是静止可读的状态**（卡片里默认暂停）。需要新动画就写在 `anim.css` 里并遵守同样的前缀规则。
6. **可交互（tier A）**：可以用 `useState`，但初始状态必须能完整表达词条含义，不能依赖用户先点一下。
7. 不要用 `Math.random()` / `Date.now()` / `window.*`（模块顶层尤其不行），保证 SSR 与快照可复现。
8. 结构类（ZStack / Grid / 布局约束）用 `Layer` 画示意图 + `Code` 标 API 名；流程类（网络请求、生命周期）用 SVG 箭头 / `demo-loop-packet` 画时序。

## 站点 UI 与主题

- `/design` 是仅本地开发环境可用的设计规范与 Token 活文档；新增页面级 UI 前先查这里的颜色、字号、间距、圆角和组件规则。该页面不进入生产站点。
- 站点框架、导航、卡片、详情页与表单只使用 `--ds-*` semantic token，不直接写死浅色 / 深色值。
- 词条 demo 固定在浅色 iOS 预览舞台中展示，以保持与系统组件外观一致；demo 内部不跟随站点 Dark Mode 反转。

## 国际化

- 英文 UI 走 `src/i18n/resources.ts` 的 key，不在页面里写死中英文。
- 英文词条契约见 `src/data/i18n/types.ts`：`quote`、`summary`、`detail`、`aliases`、`stateNames`、`states`、`apiTerms`、`apiNotes`、`prompt`、`pitfalls`、`confusable`。
- 英文页只显示英文标题；中文页才显示「中文名 + 英文小字」。
- 新增 demo 中的中文界面文案时，在 `src/data/i18n/demo.ts` 或对应分类的 `src/data/i18n/demo-extras/*.ts` 增加原文到英文的映射；英文版由 `LocalizedDemo` 在文本节点、`placeholder` / `title` / `aria-label` 及后续状态更新时自动替换。
- 带变量的文案优先写成可被正则识别的固定句式，并在 `src/lib/demoText.ts` 补动态规则（现有：`界面 N`、`第 N 页`、`N 级`、`父 isOn = X`）。
- 新增或修改 demo 文案后必须跑 `pnpm check:demo-i18n`；它会解析全部 demo 源码，校验中文文案的英文覆盖，并拒绝英文值中残留中文。

## 提交前自检

```bash
pnpm gen:demos             # 新增/改名 demo 后必须重新生成懒加载注册表
npx tsc --noEmit            # 必须零报错
node scripts/check-content.mjs   # 必须通过（跨文件引用缺失只算警告）
pnpm check:i18n             # 英文词条必须完整
pnpm check:demo-i18n         # demo 界面文案必须全部有英文映射
pnpm gen:skill-index         # 同步 Agent Skill 的公开索引
pnpm check:skill             # Skill 文件、索引与 resolver 联调
```
