import { useEffect, useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, SearchX } from 'lucide-react'
import {
  categories,
  categoryMap,
  entries,
  entriesByCategory,
  groupBySub,
  localizedEntries,
  searchEntries,
} from '../data'
import type { CategoryId, Entry } from '../data/types'
import { localizeCategory } from '../data/i18n'
import { Sidebar, type SideItem } from '../components/Sidebar'
import { EntryCard } from '../components/EntryCard'
import { EmptyState } from '../components/EmptyState'
import { CategoryIcon } from '../components/CategoryIcons'
import { demoKeys } from '../demos/registry'
import { useLocale } from '../lib/useLocale'

export function CatalogPage({
  saved,
  onToggleSave,
}: {
  saved: string[]
  onToggleSave: (id: string) => void
}) {
  const { categoryId } = useParams<{ categoryId?: string }>()
  const [params] = useSearchParams()
  const query = params.get('q') ?? ''
  const { locale, t, path } = useLocale()

  const activeCategory = categoryId && categoryMap[categoryId as CategoryId] ? (categoryId as CategoryId) : null
  const list = useMemo(() => localizedEntries(locale), [locale])
  const activeCategoryData = activeCategory
    ? localizeCategory(categoryMap[activeCategory], locale)
    : null

  const results = useMemo(() => {
    if (query) return searchEntries(query, locale)
    if (activeCategory) return list.filter((e) => e.category === activeCategory)
    return list
  }, [query, activeCategory, list, locale])

  const stats = useMemo(() => {
    const registeredDemos = new Set(demoKeys)
    return {
      terms: results.length,
      demos: results.filter((entry) => registeredDemos.has(entry.demo)).length,
      categories: new Set(results.map((entry) => entry.category)).size,
      saved: results.filter((entry) => saved.includes(entry.id)).length,
    }
  }, [results, saved])

  type Group = { category: (typeof categories)[number]; sub?: string; items: Entry[] }
  const groups = useMemo<Group[]>(() => {
    if (activeCategory) {
      const c = categoryMap[activeCategory]
      return groupBySub(results).map(([sub, items]) => ({ category: c, sub, items })) as Group[]
    }
    // 首页与搜索结果：按一级分类分组（分类页才按子类再分）
    return entriesByCategory(results).map((g) => ({ category: g.category, items: g.items }))
  }, [query, activeCategory, results])

  const sideItems: SideItem[] = useMemo(
    () =>
      groups.map((g) => ({
        id: `sec-${g.category.id}-${g.sub ?? 'all'}`.replace(/\s+/g, '-'),
        label: g.sub ?? (locale === 'en' ? g.category.name : g.category.zh),
        count: g.items.length,
      })),
    [groups, locale],
  )

  const title = query
    ? t('catalog.searchTitle', { query })
    : activeCategory
      ? locale === 'en'
        ? activeCategoryData!.name
        : `${activeCategoryData!.zh} ${activeCategoryData!.name}`
      : t('catalog.allTitle')

  const subtitle = query
    ? t('catalog.searchSubtitle', { count: results.length })
    : activeCategory
      ? activeCategoryData!.desc
      : t('catalog.allSubtitle', { entries: entries.length, demos: demoKeys.length })

  const eyebrow = query
    ? t('catalog.searchEyebrow')
    : activeCategory
      ? t('catalog.categoryEyebrow', { name: activeCategoryData!.name })
      : t('catalog.allEyebrow')

  const englishSubtitle = query
    ? t('catalog.searchEnglish', { count: results.length })
    : activeCategory
      ? t('catalog.categoryEnglish', { name: activeCategoryData!.name })
      : t('catalog.allEnglish')

  useEffect(() => {
    document.title = query || activeCategory ? `${title} · iOSHUB` : t('meta.siteTitle')
  }, [title, query, activeCategory, t])

  return (
    <main className="platform-page catalog-page" data-platform="ios">
      <header className="platform-hero">
        <div className="platform-hero-copy">
          <span className="platform-hero-eyebrow">{eyebrow}</span>
          <h1>
            {title}
            <span>{englishSubtitle}</span>
          </h1>
          <p className="platform-hero-desc">{subtitle}</p>
          <div className="platform-tag-row">
            <span className="platform-tag" data-tone="accent">iOS 27</span>
            <span className="platform-tag">HIG</span>
            <span className="platform-tag">SwiftUI</span>
            <span className="platform-tag">UIKit</span>
            <span className="platform-tag">
              {t('platformCatalog.checkedAt', { date: '2026-12-13' })}
            </span>
          </div>
        </div>

        <aside className="platform-spec-card" aria-label={t('catalog.statsLabel')}>
          <div className="platform-spec-head">
            <span>
              <CategoryIcon name="Smartphone" size={15} />
              {t('catalog.platformTitle')}
            </span>
            <small>{activeCategoryData?.name ?? t('catalog.platformMeta')}</small>
          </div>
          <div className="platform-spec-grid">
            <span>
              <small>{t('catalog.termsLabel')}</small>
              <strong>{stats.terms}</strong>
            </span>
            <span>
              <small>{t('catalog.demosLabel')}</small>
              <strong>{stats.demos}</strong>
            </span>
            <span>
              <small>{t('catalog.categoriesLabel')}</small>
              <strong>{stats.categories}</strong>
            </span>
            <span>
              <small>{t('catalog.savedLabel')}</small>
              <strong>{stats.saved}</strong>
            </span>
          </div>
          <p className="platform-spec-note">
            {t('catalog.statsNote', { total: entries.length })}
          </p>
        </aside>
      </header>

      <div
        className="platform-layout"
        style={activeCategory ? undefined : { gridTemplateColumns: 'minmax(0, 1fr)' }}
      >
        {activeCategory ? <Sidebar items={sideItems} /> : null}
        <div style={{ minWidth: 0 }}>
          {results.length === 0 ? (
            <EmptyState
              icon={<SearchX size={19} />}
              title={t('catalog.emptyTitle', { query })}
              description={t('catalog.emptyDescription')}
              action={
                <Link to={path('/')} className="button-primary">
                  {t('catalog.browseAll')} <ArrowRight size={13} />
                </Link>
              }
            />
          ) : (
            groups.map((g) => {
              const id = `sec-${g.category.id}-${g.sub ?? 'all'}`.replace(/\s+/g, '-')
              return (
                <section key={id} id={id} style={{ scrollMarginTop: 'calc(var(--nav-h) + var(--chip-h) + 16px)' }}>
                  <h2 className="cat-title">
                    {g.sub ?? (locale === 'en' ? g.category.name : g.category.zh)}
                    {locale === 'zh' ? (
                      <span className="cat-title-en">
                        {g.sub ? g.category.zh : g.category.name}
                      </span>
                    ) : null}
                    <span className="cat-title-count">
                      {t('catalog.entries', { count: g.items.length })}
                    </span>
                  </h2>
                  <div className="entry-grid">
                    {g.items.map((e: Entry) => (
                      <EntryCard
                        key={e.id}
                        entry={e}
                        saved={saved.includes(e.id)}
                        onToggleSave={onToggleSave}
                      />
                    ))}
                  </div>
                </section>
              )
            })
          )}
        </div>
      </div>
    </main>
  )
}

export function CategoriesPage() {
  const { locale, t, path } = useLocale()
  const counts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const e of entries) map[e.category] = (map[e.category] ?? 0) + 1
    return map
  }, [])
  useEffect(() => {
    document.title = `${t('categoriesPage.title')} · iOSHUB`
  }, [t])
  return (
    <>
      <main className="catalog-layout" style={{ gridTemplateColumns: 'minmax(0,1fr)' }}>
        <div>
          <header className="catalog-heading">
            <div className="catalog-heading-top">
              <span className="eyebrow">{t('categoriesPage.eyebrow')}</span>
              <span className="heading-meta">
                {t('catalog.terms', { count: entries.length })}
              </span>
            </div>
            <h1>{t('categoriesPage.title')}</h1>
            <p>{t('categoriesPage.subtitle')}</p>
          </header>
          <div className="category-grid">
            {categories.map((rawCategory, index) => {
              const c = localizeCategory(rawCategory, locale)
              return (
                <Link
                  key={c.id}
                  to={path(`/c/${c.id}`)}
                  className="category-card"
                  style={{ animationDelay: `${index * 35}ms` }}
                >
                  <div className="category-card-top">
                    <span className="category-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="category-icon" aria-hidden>
                      <CategoryIcon name={c.icon} size={17} />
                    </span>
                  </div>
                  <h3>
                    {locale === 'en' ? c.name : c.zh}
                    {locale === 'zh' ? <span>{c.name}</span> : null}
                  </h3>
                  <p>{c.desc}</p>
                  <span className="category-card-link">
                    {t('categoriesPage.count', { count: counts[c.id] ?? 0 })}{' '}
                    <ArrowRight size={13} />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </main>
    </>
  )
}
