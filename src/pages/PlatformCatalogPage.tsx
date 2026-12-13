import { useEffect, useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, SearchX } from 'lucide-react'
import {
  androidSkins,
  categoryCounts,
  entriesForPlatform,
  isAndroidSkin,
  platformCategoriesFor,
  platformCategoryLabel,
  platformCategoryMap,
  searchPlatformEntries,
} from '../platforms'
import type {
  AndroidSkin,
  LocalizedPlatformEntry,
  Platform,
  PlatformCategoryId,
} from '../platforms/types'
import { localizePlatformEntry } from '../platforms/types'
import {
  platformCategoryPath,
  platformRoot,
  withSkin,
} from '../platforms/routes'
import { useLocale } from '../lib/useLocale'
import { Sidebar, type SideItem } from '../components/Sidebar'
import { EmptyState } from '../components/EmptyState'
import { CategoryIcon } from '../components/CategoryIcons'
import { PlatformEntryCard } from '../components/platform/PlatformEntryCard'
import { AndroidOsPicker } from '../components/platform/AndroidOsPicker'

function useSkin(platform: Platform) {
  const [params] = useSearchParams()
  return platform === 'android' && isAndroidSkin(params.get('skin'))
    ? (params.get('skin') as AndroidSkin)
    : 'material'
}

export function PlatformCatalogPage({
  platform,
  theme,
  saved,
  onToggleSave,
}: {
  platform: Platform
  theme: 'light' | 'dark'
  saved: string[]
  onToggleSave: (id: string) => void
}) {
  const { categoryId } = useParams<{ categoryId?: string }>()
  const [params] = useSearchParams()
  const { locale, t, path } = useLocale()
  const skin = useSkin(platform)
  const query = params.get('q')?.trim() ?? ''
  const activeCategory =
    categoryId && platformCategoryMap[categoryId as PlatformCategoryId]
      ? (categoryId as PlatformCategoryId)
      : null

  const allEntries = useMemo(() => entriesForPlatform(platform, skin), [platform, skin])
  const categories = useMemo(() => platformCategoriesFor(platform), [platform])

  const results = useMemo(() => {
    const scoped = activeCategory
      ? allEntries.filter((entry) => entry.category === activeCategory)
      : allEntries
    const searched = query ? searchPlatformEntries(scoped, query, locale) : scoped
    return searched.map((entry) => localizePlatformEntry(entry, locale))
  }, [activeCategory, allEntries, locale, query])

  type Group = {
    category: (typeof categories)[number]
    sub?: string
    subKey?: string
    items: LocalizedPlatformEntry[]
  }
  const groups = useMemo<Group[]>(() => {
    if (activeCategory) {
      const category = platformCategoryMap[activeCategory]
      const bySub = new Map<
        string,
        { label: string; items: LocalizedPlatformEntry[] }
      >()
      for (const entry of results) {
        const key = entry.sub.en
        const existing = bySub.get(key)
        if (existing) existing.items.push(entry)
        else bySub.set(key, { label: entry.sub[locale], items: [entry] })
      }
      return [...bySub.entries()].map(([subKey, value]) => ({
        category,
        sub: value.label,
        subKey,
        items: value.items,
      }))
    }
    return categories
      .map((category) => ({
        category,
        items: results.filter((entry) => entry.category === category.id),
      }))
      .filter((group) => group.items.length > 0)
  }, [activeCategory, categories, locale, results])

  const sectionId = (group: Group) =>
    `platform-sec-${group.category.id}-${(group.subKey ?? 'all')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}`

  const sideItems: SideItem[] = groups.map((group) => ({
    id: sectionId(group),
    label: group.sub ?? (locale === 'zh' ? group.category.zh : group.category.en),
    count: group.items.length,
  }))

  const platformName = platform === 'android' ? 'Android' : 'HarmonyOS'
  const eyebrow =
    platform === 'android'
      ? t('platformCatalog.androidEyebrow')
      : t('platformCatalog.harmonyEyebrow')
  const title = activeCategory
    ? platformCategoryLabel(activeCategory, locale)
    : query
      ? t('platformCatalog.searchTitle', { query })
      : platform === 'android'
        ? t('platformCatalog.androidTitle')
        : t('platformCatalog.harmonyTitle')
  const description = activeCategory
    ? platformCategoryMap[activeCategory].desc[locale]
    : query
      ? t('platformCatalog.searchSubtitle', { count: results.length })
      : platform === 'android'
        ? t('platformCatalog.androidSubtitle')
        : t('platformCatalog.harmonySubtitle')

  const skinData = androidSkins.find((item) => item.id === skin) ?? androidSkins[0]
  const androidEyebrow =
    skin === 'material'
      ? eyebrow
      : skin === 'hyperos'
        ? 'ANDROID / XIAOMI HYPEROS 4'
        : skin === 'coloros'
          ? 'ANDROID / OPPO COLOROS 17'
          : 'ANDROID / VIVO ORIGINOS 7'
  const skinTags =
    skin === 'hyperos'
      ? locale === 'zh'
        ? ['HyperOS 4', '柔光玻璃', '悬浮 dock', 'MiSans']
        : ['HyperOS 4', 'Soft-light glass', 'Floating dock', 'MiSans']
      : skin === 'coloros'
        ? locale === 'zh'
          ? ['ColorOS 17', '流体设计', '凝光视效', 'OPPO Sans']
          : ['ColorOS 17', 'Fluid design', 'Luminous effect', 'OPPO Sans']
        : skin === 'originos'
          ? locale === 'zh'
            ? ['OriginOS 7', '光影美学', '原子组件', 'vivo Sans']
            : ['OriginOS 7', 'Optical aesthetic', 'Atomic cards', 'vivo Sans']
          : null
  const officialCount = allEntries.filter(
    (entry) => entry.evidence === 'official-spec',
  ).length
  const demoCount = allEntries.filter((entry) => entry.tier === 'A').length

  useEffect(() => {
    document.title = `${title} · ${platformName} · iOSHUB`
  }, [platformName, title])

  return (
    <main
      className="platform-page"
      data-platform={platform}
    >
      <header className="platform-hero">
        <div className="platform-hero-copy">
          <span className="platform-hero-eyebrow">{platform === 'android' ? androidEyebrow : eyebrow}</span>
          <h1>
            {title}
            <span>
              {activeCategory
                ? platformCategoryMap[activeCategory].en
                : platform === 'android'
                  ? 'Android components & widgets'
                  : 'HarmonyOS components & patterns'}
            </span>
          </h1>
          <p className="platform-hero-desc">{description}</p>
          <div className="platform-tag-row">
            {platform === 'android' ? (
              skinTags ? (
                skinTags.map((tag, index) => (
                  <span
                    key={tag}
                    className="platform-tag"
                    data-tone={index === 0 ? 'accent' : undefined}
                  >
                    {tag}
                  </span>
                ))
              ) : (
                <>
                  <span className="platform-tag" data-tone="accent">Material 3 Expressive</span>
                  <span className="platform-tag">Compose Material3 1.5</span>
                  <span className="platform-tag">API 37</span>
                  <span className="platform-tag">Views compatibility</span>
                </>
              )
            ) : (
              <>
                <span className="platform-tag" data-tone="accent">HarmonyOS Design</span>
                <span className="platform-tag">UI Design Kit / HDS</span>
                <span className="platform-tag">ArkUI API 26</span>
              </>
            )}
            <span className="platform-tag">{t('platformCatalog.checkedAt', { date: '2026-12-13' })}</span>
          </div>
          {platform === 'android' ? <AndroidOsPicker activeSkin={skin} /> : null}
        </div>

        <aside className="platform-spec-card" aria-label={t('platformCatalog.specLabel')}>
          <div className="platform-spec-head">
            <span>
              <CategoryIcon name={platform === 'android' ? 'Smartphone' : 'Layers'} size={15} />
              {platform === 'android'
                ? skin === 'material'
                  ? 'Android Platform'
                  : `${skinData.name} surfaces`
                : 'HarmonyOS Platform'}
            </span>
            <small>
              {platform === 'android'
                ? skin === 'material'
                  ? 'M3 / API 37'
                  : `${skinData.vendor[locale]} · UI study`
                : 'HDS / API 26'}
            </small>
          </div>
          <div className="platform-spec-grid">
            <span>
              <small>{t('platformCatalog.terms')}</small>
              <strong>{allEntries.length}</strong>
            </span>
            <span>
              <small>{t('platformCatalog.official')}</small>
              <strong>{officialCount}</strong>
            </span>
            <span>
              <small>{t('platformCatalog.demos')}</small>
              <strong>{demoCount}</strong>
            </span>
            <span>
              <small>{t('platformCatalog.families')}</small>
              <strong>{new Set(allEntries.map((entry) => entry.family)).size}</strong>
            </span>
          </div>
          <p className="platform-spec-note">
            {platform === 'android'
              ? skinData.note[locale]
              : t('platformCatalog.harmonyNote')}
          </p>
        </aside>
      </header>

      <div
        className="platform-layout"
        style={activeCategory ? undefined : { gridTemplateColumns: 'minmax(0, 1fr)' }}
      >
        {activeCategory ? <Sidebar items={sideItems} /> : null}
        <div style={{ minWidth: 0 }}>
          {!activeCategory ? (
            <div className="platform-section-head" style={{ marginBottom: 18 }}>
              <h2>
                {query ? t('platformCatalog.searchResults') : t('platformCatalog.allComponents')}
                <span>{platformName}</span>
              </h2>
              <span>
                {t('platformCatalog.resultCount', {
                  count: results.length,
                  total: allEntries.length,
                })}
              </span>
            </div>
          ) : null}

          {results.length === 0 ? (
            <EmptyState
              icon={<SearchX size={19} />}
              title={t('platformCatalog.emptyTitle', { query })}
              description={t('platformCatalog.emptyDescription')}
              action={
                <Link to={path(platformRoot(platform))} className="button-primary">
                  {t('platformCatalog.browseAll')} <ArrowRight size={13} />
                </Link>
              }
            />
          ) : (
            groups.map((group, index) => {
              const { category, sub, items } = group
              const id = sectionId(group)
              return (
              <section
                className="platform-section"
                id={id}
                key={id}
                style={{ scrollMarginTop: 'calc(var(--nav-h) + var(--chip-h) + 18px)' }}
              >
                <div className="platform-section-head">
                  <h2>
                    {sub ?? (locale === 'zh' ? category.zh : category.en)}
                    {locale === 'zh' ? (
                      <span>{sub ? group.subKey : category.en}</span>
                    ) : null}
                  </h2>
                  <span>{t('catalog.entries', { count: items.length })}</span>
                </div>
                <div className="platform-grid">
                  {items.map((entry: LocalizedPlatformEntry) => (
                    <PlatformEntryCard
                      key={entry.id}
                      entry={entry}
                      skin={skin}
                      theme={theme}
                      saved={saved.includes(entry.id)}
                      onToggleSave={onToggleSave}
                    />
                  ))}
                </div>
                {index === 0 && !activeCategory ? (
                  <p className="platform-search-meta">
                    {t('platformCatalog.termsMeta')} · {t('platformCatalog.checkedAt', { date: '2026-12-13' })}
                  </p>
                ) : null}
              </section>
              )
            })
          )}
        </div>
      </div>
    </main>
  )
}

export function PlatformCategoriesPage({
  platform,
}: {
  platform: Platform
}) {
  const { locale, t, path } = useLocale()
  const skin = useSkin(platform)
  const entries = useMemo(() => entriesForPlatform(platform, skin), [platform, skin])
  const counts = useMemo(() => categoryCounts(entries), [entries])
  const categories = useMemo(
    () =>
      platformCategoriesFor(platform)
        .map((category) => ({
          category,
          items: entries.filter((entry) => entry.category === category.id),
        }))
        .filter((group) => group.items.length > 0),
    [entries, platform],
  )

  useEffect(() => {
    document.title = `${t('platformCatalog.categoriesTitle')} · ${platform === 'android' ? 'Android' : 'HarmonyOS'} · iOSHUB`
  }, [platform, t])

  return (
    <main className="platform-page" data-platform={platform}>
      <header className="platform-hero">
        <div className="platform-hero-copy">
          <span className="platform-hero-eyebrow">
            {platform === 'android' ? 'Android / Taxonomy' : 'HarmonyOS / Taxonomy'}
          </span>
          <h1>
            {t('platformCatalog.categoriesTitle')}
            <span>{platform === 'android' ? 'Material 3 · OEM surfaces · system capabilities' : 'HDS · ArkUI · adaptive patterns'}</span>
          </h1>
          <p className="platform-hero-desc">{t('platformCatalog.categoriesSubtitle')}</p>
          {platform === 'android' ? <AndroidOsPicker activeSkin={skin} /> : null}
        </div>
        <aside className="platform-spec-card">
          <div className="platform-spec-head">
            <span>{platform === 'android' ? 'Android' : 'HarmonyOS'}</span>
            <small>{t('platformCatalog.categoriesMeta')}</small>
          </div>
          <div className="platform-spec-grid">
            <span><small>{t('platformCatalog.terms')}</small><strong>{entries.length}</strong></span>
            <span><small>{t('platformCatalog.families')}</small><strong>{new Set(entries.map((entry) => entry.family)).size}</strong></span>
            <span><small>{t('platformCatalog.demos')}</small><strong>{entries.filter((entry) => entry.tier === 'A').length}</strong></span>
            <span><small>{t('platformCatalog.official')}</small><strong>{entries.filter((entry) => entry.evidence === 'official-spec').length}</strong></span>
          </div>
          <p className="platform-spec-note">{t('platformCatalog.categoriesNote')}</p>
        </aside>
      </header>

      <div className="platform-category-grid">
        {categories.map(({ category }, index) => (
          <Link
            key={category.id}
            to={withSkin(path(platformCategoryPath(platform, category.id)), skin)}
            className="platform-category-card"
            style={{ animationDelay: `${index * 35}ms` }}
          >
            <div className="platform-category-card-top">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <CategoryIcon name={category.icon} size={17} />
            </div>
            <h3>
              {locale === 'zh' ? category.zh : category.en}
              {locale === 'zh' ? <small>{category.en}</small> : null}
            </h3>
            <p>{category.desc[locale]}</p>
            <span className="platform-category-card-foot">
              {t('categoriesPage.count', { count: counts[category.id] ?? 0 })} <ArrowRight size={13} />
            </span>
          </Link>
        ))}
      </div>
    </main>
  )
}
