import type { AndroidSkin, Platform, PlatformCategoryId, PlatformEntry } from './types'
import { platformCategories, platformCategoryMap } from './config'
import { navigationEntries } from './data/navigation'
import { actionEntries } from './data/actions'
import { inputEntries } from './data/inputs'
import { contentEntries } from './data/content'
import { feedbackEntries } from './data/feedback'
import { systemEntries } from './data/system'
import { vendorEntries } from './data/vendor'
import { harmonyEntries } from './data/harmony'

export * from './types'
export * from './config'

const categoryOrder: PlatformCategoryId[] = platformCategories.map((category) => category.id)

export const platformEntries: PlatformEntry[] = [
  ...navigationEntries,
  ...actionEntries,
  ...inputEntries,
  ...contentEntries,
  ...feedbackEntries,
  ...systemEntries,
  ...vendorEntries,
  ...harmonyEntries,
].sort(
  (a, b) =>
    (a.platform === b.platform ? 0 : a.platform === 'android' ? -1 : 1) ||
    categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category),
)

export const platformEntryMap = new Map(platformEntries.map((entry) => [entry.id, entry]))

export function getPlatformEntry(id: string) {
  return platformEntryMap.get(id)
}

export function entriesForPlatform(platform: Platform, skin: AndroidSkin = 'material') {
  if (platform === 'harmony') {
    return platformEntries.filter((entry) => entry.platform === 'harmony')
  }
  return platformEntries.filter(
    (entry) =>
      entry.platform === 'android' &&
      (!entry.skins || entry.skins.includes(skin)),
  )
}

export function platformCategoriesFor(platform: Platform) {
  return platformCategories.filter(
    (category) => platform === 'android' || category.id !== 'vendor',
  )
}

export function categoryCounts(entries: PlatformEntry[]) {
  const counts: Partial<Record<PlatformCategoryId, number>> = {}
  for (const entry of entries) {
    counts[entry.category] = (counts[entry.category] ?? 0) + 1
  }
  return counts
}

export function platformsByCategory(entries: PlatformEntry[]) {
  return platformCategoriesFor(entries[0]?.platform ?? 'android')
    .map((category) => ({
      category,
      items: entries.filter((entry) => entry.category === category.id),
    }))
    .filter((group) => group.items.length > 0)
}

export function searchPlatformEntries(
  entries: PlatformEntry[],
  query: string,
  locale: 'zh' | 'en',
) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return entries
  return entries
    .map((entry) => {
      const primaryName = locale === 'zh' ? entry.name.zh : entry.name.en
      const haystack = [
        entry.id,
        entry.family,
        entry.name.zh,
        entry.name.en,
        entry.quote.zh,
        entry.quote.en,
        entry.summary.zh,
        entry.summary.en,
        ...entry.aliases,
        ...entry.tags,
        ...entry.implementation.flatMap((item) => [item.symbol, item.runtime]),
        ...entry.variants.flatMap((item) => [item.zh, item.en]),
      ]
        .join(' ')
        .toLowerCase()
      let score = 0
      for (const term of terms) {
        if (!haystack.includes(term)) return null
        if (primaryName.toLowerCase().startsWith(term)) score += 8
        else if (entry.name.en.toLowerCase().startsWith(term) || entry.name.zh.startsWith(term)) score += 6
        else if (entry.family.toLowerCase().includes(term)) score += 5
        else score += 1
      }
      return { entry, score }
    })
    .filter((item): item is { entry: PlatformEntry; score: number } => item !== null)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.entry)
}

export function platformCategoryLabel(id: PlatformCategoryId, locale: 'zh' | 'en') {
  const category = platformCategoryMap[id]
  return locale === 'zh' ? category.zh : category.en
}
