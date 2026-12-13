# iOSHUB Agent Skill

`skills/ioshub` 是给 Agent 用的 iOS 组件术语 Skill。它把用户的模糊描述映射为「组件名 · 外观状态 · 实现名」，并返回 iOSHUB 词条与 demo 链接。

它不提供可 import 的 UI 组件库；词条页里的 demo 是视觉与交互参考。

## 站点入口

- 中文：`/skill`
- 英文：`/en/skill`
- 导航栏：`Skill` 链接；窄屏显示为星形图标

页面实现见 `src/pages/SkillPage.tsx`，样式见 `src/styles/skill.css`，文案在 `src/i18n/resources.ts` 的 `skill.*`。

## Skill 包结构

```text
skills/ioshub/
├── SKILL.md                 触发条件、工作流程、三层命名、样式边界
├── README.md                GitHub 安装与查询说明
├── agents/openai.yaml       宿主展示信息与隐式调用
├── ioshub.config.json       siteUrl / repositoryUrl / skillPath
└── scripts/ioshub.mjs       零依赖 resolver
```

安装时把仓库地址与 `skills/ioshub` 路径交给 Agent 即可。站点安装指令：

```text
https://github.com/nexsjournal/ioshub-dictionary
帮我安装这个仓库里的 skills/ioshub Skill。
```

## 索引

`scripts/gen-skill-index.mjs` 通过 Vite SSR 读取 266 条词条与英文映射，生成：

```text
public/ioshub-skill-index.json
```

- 该文件是构建产物，不提交到 Git；`pnpm build` 会自动先生成它。
- 索引包含中英文 name / summary / quote / aliases / states / api、`url` 与 `urlEn`。
- 当前约 502 KB；resolver 每次运行只请求一次，之后在本地搜索。

新增或修改词条后：

```bash
pnpm gen:skill-index
pnpm check:skill
```

## Resolver

```bash
node skills/ioshub/scripts/ioshub.mjs resolve --query "navigation bar" --compact
node skills/ioshub/scripts/ioshub.mjs resolve --query "底部导航栏" --query "scroll edge effect"
```

- 单次最多 3 个 query，默认每个 query 返回 1 个候选。
- `--compact` 只返回 id / name / zh / summary / url / urlEn / score / matched。
- 去掉 `--compact` 返回别名、状态、API 等完整信息。
- 只使用 resolver 返回的链接；没有匹配时不伪造词条。

## 维护边界

- Skill 的内容与词条数据解耦：词条更新后重新生成索引即可，不需要改 resolver。
- 新增 demo 时仍按 `docs/authoring.md` 执行；Skill 页面和 resolver 不直接读取 demo 源码。
- 页面文案必须同时补齐中英文，保持 `/skill` 与 `/en/skill` 一致。
