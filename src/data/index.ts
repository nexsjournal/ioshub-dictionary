import type { Entry, CategoryId } from './types'
import { categories, categoryMap } from './categories'
import { localizeEntry } from './i18n'

export { categories, categoryMap }
export type { Entry, CategoryId }

/**
 * 词条按文件自动收集：src/data/entries/*.ts，每个文件导出 entries: Entry[]。
 * 新增词条只需要在对应分类文件里加对象，不用改这里。
 */
const modules = import.meta.glob<{ entries: Entry[] }>('./entries/*.ts', { eager: true })

const order: CategoryId[] = categories.map((c) => c.id)

export const entries: Entry[] = Object.keys(modules)
  .sort()
  .flatMap((path) => modules[path].entries ?? [])
  .sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category))

export const entryMap = new Map(entries.map((e) => [e.id, e]))

export function getEntry(id: string) {
  return entryMap.get(id)
}

export function localizedEntries(locale: 'zh' | 'en') {
  return locale === 'en' ? entries.map((entry) => localizeEntry(entry, locale)) : entries
}

/** 按分类分组，组内保持声明顺序 */
export function entriesByCategory(list: Entry[] = entries) {
  const groups = new Map<CategoryId, Entry[]>()
  for (const c of categories) groups.set(c.id, [])
  for (const e of list) groups.get(e.category)?.push(e)
  return categories
    .map((c) => ({ category: c, items: groups.get(c.id) ?? [] }))
    .filter((g) => g.items.length > 0)
}

/** 按子类分组（分类页内部再分 section） */
export function groupBySub(items: Entry[]) {
  const map = new Map<string, Entry[]>()
  for (const e of items) {
    const key = e.sub ?? '其他'
    const arr = map.get(key)
    if (arr) arr.push(e)
    else map.set(key, [e])
  }
  return [...map.entries()]
}

/** 搜索：名称、英文名、中文名、别名、摘要、标签、API 名 */
export function searchEntries(q: string, locale: 'zh' | 'en' = 'zh') {
  const query = q.trim().toLowerCase()
  if (!query) return []
  const terms = query.split(/\s+/).filter(Boolean)
  const list = localizedEntries(locale)
  return list
    .map((e) => {
      const hay = [
        e.name,
        e.zh,
        e.quote,
        e.summary,
        ...(e.aliases ?? []),
        ...(e.tags ?? []),
        ...(e.sub ? [e.sub] : []),
        ...(e.api ?? []).flatMap((a) => [a.term, a.swiftui, a.uikit]),
        ...(e.states ?? []).map((s) => s.name),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      let score = 0
      for (const t of terms) {
        if (!hay.includes(t)) return null
        if (e.name.toLowerCase().startsWith(t) || e.zh.toLowerCase().startsWith(t)) score += 10
        else if (e.name.toLowerCase().includes(t) || e.zh.toLowerCase().includes(t)) score += 6
        else if ((e.aliases ?? []).some((a) => a.toLowerCase().includes(t))) score += 4
        else score += 1
      }
      return { e, score }
    })
    .filter((x): x is { e: Entry; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.e)
}
