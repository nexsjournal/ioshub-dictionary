# iOSHUB Skill

让 Agent 把模糊的 iOS UI 描述映射为「组件名 · 外观状态 · 实现名」三层命名，并引用 iOSHUB 的真实词条与手写 demo。

## 安装

把下面这段话发给你的 Agent：

```text
https://github.com/nexsjournal/ioshub-dictionary

帮我安装这个仓库里的 skills/ioshub Skill。
```

## 查询词条

Skill 会先拉取一次公开索引，再在本地搜索。不会把源代码、密钥或整段需求发给服务器。

```bash
node skills/ioshub/scripts/ioshub.mjs resolve --query "navigation bar" --compact
node skills/ioshub/scripts/ioshub.mjs resolve --query "底部导航栏" --query "scroll edge effect"
```

## 边界

- 只提供术语、链接和 demo 参考，不是可直接 import 的 UI 组件库。
- 不伪造词条链接；没有可靠匹配时继续完成当前任务，不硬加术语。
- 优先 iOS 原生语义与 HIG，避免把 iOS 控件画成 Material / Android 或 Web 风格。
