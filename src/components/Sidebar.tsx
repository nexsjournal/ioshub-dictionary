import { useEffect, useState } from 'react'

export interface SideItem {
  id: string
  label: string
  count: number
}

/** 分类页二级锚点，滚动时高亮当前 section */
export function Sidebar({ items }: { items: SideItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '')

  useEffect(() => {
    if (!items.length) return
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-140px 0px -70% 0px', threshold: 0 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  return (
    <aside className="catalog-sidebar">
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          className="side-link"
          data-active={active === it.id || undefined}
        >
          {it.label}
          <span className="side-count">{it.count}</span>
        </a>
      ))}
    </aside>
  )
}
