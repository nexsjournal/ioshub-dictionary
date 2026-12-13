/** 词条数据结构：组件名 / 外观状态 / 实现名 三层对照 */

export type CategoryId =
  | 'components'
  | 'layout'
  | 'navigation'
  | 'interaction'
  | 'animation'
  | 'icons'
  | 'architecture'
  | 'networking'

export interface Category {
  id: CategoryId
  name: string
  zh: string
  desc: string
  descEn?: string
  /** 分类图标（lucide 名） */
  icon: string
}

export interface StateVariant {
  /** 外观/状态名，英文 */
  name: string
  zh: string
  desc: string
  swiftui?: string
  uikit?: string
}

export interface ApiMapping {
  /** 术语 */
  term: string
  swiftui?: string
  uikit?: string
  note?: string
}

export interface Confusable {
  /** 对比词条 id */
  id: string
  /** 一句话区分 */
  diff: string
}

export interface Ref {
  label: string
  url: string
}

export interface Entry {
  /** kebab-case，URL 用 */
  id: string
  /** HIG / 官方英文名 */
  name: string
  /** 中文名 */
  zh: string
  /** 「你可能会说」：口语说法 / 常见误称，卡片与详情页引用块用 */
  quote: string
  /** 别名、常见误称 */
  aliases?: string[]
  category: CategoryId
  /** 子类，如 呈现 / 选择与输入 */
  sub?: string
  /** 一句话定义 */
  summary: string
  /** 展开说明段落 */
  detail?: string[]
  /** 外观与状态 */
  states?: StateVariant[]
  /** 实现名对照 */
  api?: ApiMapping[]
  /** 给 AI Builder 的写法 */
  prompt?: string
  /** 易混淆 */
  confusable?: Confusable[]
  related?: string[]
  /** 坑 / 注意事项 */
  pitfalls?: string[]
  refs?: Ref[]
  /** demo key，对应 src/demos/registry.ts */
  demo: string
  tags?: string[]
  /** A = 可交互演示；B = 静态示意 */
  tier?: 'A' | 'B'
}
