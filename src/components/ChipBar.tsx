import { Link, useLocation } from 'react-router-dom'
import { categories } from '../data'
import type { CategoryId } from '../data/types'
import { CategoryIcon } from './CategoryIcons'
import { stripLocale, useLocale } from '../lib/useLocale'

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
  const { t, path, locale } = useLocale()
  const routePath = stripLocale(pathname)

  return (
    <div className="chipbar">
      <div className="chipbar-inner">
        <Link
          to={path('/')}
          className="cat-chip"
          data-active={(active === 'all' && routePath !== '/saved') || undefined}
        >
          {t('chip.all')} <small>{total}</small>
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            to={path(`/c/${c.id}`)}
            className="cat-chip"
            data-active={active === c.id || undefined}
          >
            <CategoryIcon name={c.icon} size={14} />
            {locale === 'en' ? c.name : c.zh}
            <small>{counts[c.id] ?? 0}</small>
          </Link>
        ))}
        <Link
          to={path('/saved')}
          className="cat-chip"
          data-active={routePath === '/saved' || undefined}
        >
          {t('chip.saved')} <small>{savedCount}</small>
        </Link>
      </div>
    </div>
  )
}
