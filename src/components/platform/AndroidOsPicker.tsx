import { Check } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { androidSkins } from '../../platforms/config'
import type { AndroidSkin } from '../../platforms/types'
import {
  androidSkinSearch,
  platformRoot,
} from '../../platforms/routes'
import { stripLocale, useLocale } from '../../lib/useLocale'
import { AndroidSkinIcon } from './BrandIcons'

export function AndroidOsPicker({
  activeSkin,
}: {
  activeSkin: AndroidSkin
}) {
  const location = useLocation()
  const { locale, path } = useLocale()
  const routePath = stripLocale(location.pathname)
  const keepCategory =
    routePath.startsWith('/android/c/') && !routePath.endsWith('/vendor')
  const basePath = keepCategory
    ? routePath
    : routePath === '/android/categories'
      ? '/android/categories'
      : platformRoot('android')

  return (
    <div className="android-os-picker" aria-label={locale === 'zh' ? 'Android 系统外观' : 'Android OS appearance'}>
      <div className="android-os-picker-head">
        <span>{locale === 'zh' ? '系统外观' : 'System skin'}</span>
        <small>{locale === 'zh' ? '同一组件，四套设计语言' : 'One component, four design languages'}</small>
      </div>
      <div className="android-os-picker-grid">
        {androidSkins.map((skin) => (
          <Link
            key={skin.id}
            to={`${path(basePath)}${androidSkinSearch(skin.id)}`}
            className="android-os-option"
            data-skin={skin.id}
            data-active={activeSkin === skin.id || undefined}
          >
            <span className="android-os-swatch" aria-hidden>
              <AndroidSkinIcon skin={skin.id} size={15} />
            </span>
            <span className="android-os-copy">
              <strong>{skin.name}</strong>
              <small>
                {skin.vendor[locale]}
                {' · '}
                {skin.id === 'material'
                  ? locale === 'zh'
                    ? '原生 Android'
                    : 'Stock Android'
                  : skin.name}
              </small>
            </span>
            {activeSkin === skin.id ? <Check size={12} /> : null}
          </Link>
        ))}
      </div>
    </div>
  )
}
