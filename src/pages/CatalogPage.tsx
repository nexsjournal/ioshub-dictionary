import { useEffect, useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, SearchX } from 'lucide-react'
import { categories, categoryMap, entries, entriesByCategory, groupBySub, searchEntries } from '../data'
import type { CategoryId, Entry } from '../data/types'
import { ChipBar } from '../components/ChipBar'
import { Sidebar, type SideItem } from '../components/Sidebar'
import { EntryCard } from '../components/EntryCard'
import { EmptyState } from '../components/EmptyState'
import { CategoryIcon } from '../components/CategoryIcons'
import { demoKeys } from '../demos/registry'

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

  const counts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const e of entries) map[e.category] = (map[e.category] ?? 0) + 1
    return map
  }, [])

  const activeCategory = categoryId && categoryMap[categoryId as CategoryId] ? (categoryId as CategoryId) : null

  const results = useMemo(() => {
    if (query) return searchEntries(query)
    if (activeCategory) return entries.filter((e) => e.category === activeCategory)
    return entries
  }, [query, activeCategory])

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
        label: g.sub ?? g.category.zh,
        count: g.items.length,
      })),
    [groups],
  )

  const title = query
    ? `「${query}」的搜索结果`
    : activeCategory
      ? `${categoryMap[activeCategory].zh} ${categoryMap[activeCategory].name}`
      : 'iOS 27 组件与术语词典'

  const subtitle = query
    ? `命中 ${results.length} 条`
    : activeCategory
      ? categoryMap[activeCategory].desc
      : `组件名 · 外观状态 · 实现名，三层对照。${entries.length} 个词条，${demoKeys.length} 个前端手写演示。`

  useEffect(() => {
    document.title = query || activeCategory ? `${title} · iOS 27 词典` : 'iOS 27 词典 · iOSHub'
  }, [title, query, activeCategory])

  return (
    <>
      <ChipBar
        active={activeCategory ?? 'all'}
        counts={counts}
        total={entries.length}
        savedCount={saved.length}
      />
      <main
        className="catalog-layout"
        style={activeCategory ? undefined : { gridTemplateColumns: 'minmax(0, 1fr)' }}
      >
        {activeCategory ? <Sidebar items={sideItems} /> : null}
        <div style={{ minWidth: 0 }}>
          <header className="catalog-heading">
            <div className="catalog-heading-top">
              <span className="eyebrow">
                {query
                  ? 'Search / Index'
                  : activeCategory
                    ? `Category / ${categoryMap[activeCategory].name}`
                    : 'iOS 27 / Component Index'}
              </span>
              <span className="heading-meta">
                {results.length} Terms <i /> {demoKeys.length} Demos
              </span>
            </div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </header>

          {results.length === 0 ? (
            <EmptyState
              icon={<SearchX size={19} />}
              title={`没有找到「${query}」`}
              description="试试搜英文名（Sheet、ZStack）、中文俗称（弹窗、导航栏），或直接浏览全部词条。"
              action={
                <Link to="/" className="button-primary">
                  浏览全部词条 <ArrowRight size={13} />
                </Link>
              }
            />
          ) : (
            groups.map((g) => {
              const id = `sec-${g.category.id}-${g.sub ?? 'all'}`.replace(/\s+/g, '-')
              return (
                <section key={id} id={id} style={{ scrollMarginTop: 'calc(var(--nav-h) + var(--chip-h) + 16px)' }}>
                  <h2 className="cat-title">
                    {g.sub ?? g.category.zh}
                    {g.sub ? (
                      <span className="cat-title-en">{g.category.zh}</span>
                    ) : (
                      <span className="cat-title-en">{g.category.name}</span>
                    )}
                    <span className="cat-title-count">{g.items.length} 个条目</span>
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
      </main>
    </>
  )
}

export function CategoriesPage() {
  const counts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const e of entries) map[e.category] = (map[e.category] ?? 0) + 1
    return map
  }, [])
  return (
    <>
      <ChipBar active="all" counts={counts} total={entries.length} savedCount={0} />
      <main className="catalog-layout" style={{ gridTemplateColumns: 'minmax(0,1fr)' }}>
        <div>
          <header className="catalog-heading">
            <div className="catalog-heading-top">
              <span className="eyebrow">Taxonomy / 08 Collections</span>
              <span className="heading-meta">{entries.length} Terms</span>
            </div>
            <h1>分类</h1>
            <p>
              八个大类：系统组件、布局结构、页面切换、交互方式、动画与过渡、图标与符号、底层架构、前后端通信。
            </p>
          </header>
          <div className="category-grid">
            {categories.map((c, index) => (
              <Link
                key={c.id}
                to={`/c/${c.id}`}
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
                  {c.zh}
                  <span>{c.name}</span>
                </h3>
                <p>{c.desc}</p>
                <span className="category-card-link">
                  {counts[c.id] ?? 0} 个条目 <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
