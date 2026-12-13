import type { CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { categories } from '../data'
import type { CategoryId } from '../data/types'
import { CategoryIcon } from './CategoryIcons'

const chipGlass: CSSProperties = {
  backdropFilter: 'blur(24px) saturate(170%)',
  WebkitBackdropFilter: 'blur(24px) saturate(170%)',
}

export function ChipBar({
  active,
  counts,
  total,
  savedCount,
}: {
  active: CategoryId | 'all'
  counts: Record<string, number>
  total: number
  savedCount: number
}) {
  const { pathname } = useLocation()

  return (
    <div className="chipbar" style={chipGlass}>
      <div className="chipbar-inner">
        <Link
          to="/"
          className="cat-chip"
          data-active={(active === 'all' && pathname !== '/saved') || undefined}
        >
          全部 <small>{total}</small>
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/c/${c.id}`}
            className="cat-chip"
            data-active={active === c.id || undefined}
          >
            <CategoryIcon name={c.icon} size={14} />
            {c.zh}
            <small>{counts[c.id] ?? 0}</small>
          </Link>
        ))}
        <Link to="/saved" className="cat-chip" data-active={pathname === '/saved' || undefined}>
          收藏 <small>{savedCount}</small>
        </Link>
      </div>
    </div>
  )
}
