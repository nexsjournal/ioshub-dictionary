import type { Category, Entry } from '../types'
import type { EntryTranslation, EntryTranslationMap } from './types'
import { codeEn } from './code'

const subcategoryEn: Record<string, string> = {
  状态与数据流: 'State & data flow',
  工程化: 'Engineering',
  手势: 'Gestures',
  过渡: 'Transitions',
  选择与输入: 'Selection & input',
  菜单与动作: 'Menus & actions',
  框架与入口: 'App structure & entry',
  基础动画: 'Basic animation',
  连接与协议: 'Connections & protocols',
  请求与响应: 'Requests & responses',
  堆叠容器: 'Stack containers',
  系统体验: 'System experience',
  渲染模式: 'Rendering modes',
  模态呈现: 'Modality',
  尺寸与对齐: 'Size & alignment',
  跳转方式: 'Navigation patterns',
  布局与组织: 'Layout & organization',
  安全: 'Security',
  呈现: 'Presentation',
  列表交互: 'List interaction',
  网格与间距: 'Grid & spacing',
  推送与后台: 'Push & background',
  并发: 'Concurrency',
  容器与层级: 'Containers & hierarchy',
  响应式与适配: 'Responsive & adaptation',
  可靠性: 'Reliability',
  分页与缓存: 'Paging & caching',
  内存与所有权: 'Memory & ownership',
  'SF Symbols 体系': 'SF Symbols system',
  编辑态: 'Editing',
  系统级交互: 'System interactions',
  持久化: 'Persistence',
  尺寸与变体: 'Size & variants',
  导航与搜索: 'Navigation & search',
  内容: 'Content',
  状态: 'State',
  滚动与视差: 'Scrolling & parallax',
  无障碍: 'Accessibility',
  数据编解码: 'Data encoding',
  弹簧与曲线: 'Springs & curves',
  关键帧与阶段: 'Keyframes & phases',
  转场: 'View transitions',
  触觉与反馈: 'Haptics & feedback',
  系统能力: 'System capabilities',
  状态与恢复: 'State restoration',
  材质与外观: 'Materials & appearance',
  应用图标: 'App icons',
  动效: 'Motion',
  其他: 'Other',
}

const modules = import.meta.glob<{ entriesEn: EntryTranslationMap }>('./entries/*.ts', {
  eager: true,
})

export const entryEn: EntryTranslationMap = Object.assign(
  {},
  ...Object.values(modules).map((module) => module.entriesEn),
)

export function translateSub(sub: string | undefined, locale: 'zh' | 'en') {
  if (locale === 'zh' || !sub) return sub
  return subcategoryEn[sub] ?? sub
}

export function localizeEntry(entry: Entry, locale: 'zh' | 'en'): Entry {
  if (locale === 'zh') return entry
  const tr: EntryTranslation | undefined = entryEn[entry.id]
  const localizeCode = (value: string | undefined) => (value ? codeEn[value] ?? value : value)

  return {
    ...entry,
    quote: tr?.quote ?? entry.quote,
    summary: tr?.summary ?? entry.summary,
    detail: tr?.detail ?? entry.detail,
    aliases: tr?.aliases ?? entry.aliases,
    sub: translateSub(entry.sub, locale),
    states: entry.states?.map((state) => ({
      ...state,
      name: tr?.stateNames?.[state.name] ?? state.name,
      desc: tr?.states?.[state.name] ?? state.desc,
      swiftui: localizeCode(state.swiftui),
      uikit: localizeCode(state.uikit),
    })),
    api: entry.api?.map((api) => ({
      ...api,
      term: tr?.apiTerms?.[api.term] ?? api.term,
      note: tr?.apiNotes?.[api.term] ?? api.note,
      swiftui: localizeCode(api.swiftui),
      uikit: localizeCode(api.uikit),
    })),
    prompt: tr?.prompt ?? entry.prompt,
    pitfalls: tr?.pitfalls ?? entry.pitfalls,
    confusable: entry.confusable?.map((item) => ({
      ...item,
      diff: tr?.confusable?.[item.id] ?? item.diff,
    })),
  }
}

export function localizeCategory(category: Category, locale: 'zh' | 'en') {
  if (locale === 'zh') return category
  return {
    ...category,
    desc: category.descEn ?? category.desc,
  }
}
