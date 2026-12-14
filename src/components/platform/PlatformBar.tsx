import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { entries as iosEntries, categories as iosCategories } from '../../data'
import {
  androidSkins,
  isAndroidSkin,
  platformCategories,
} from '../../platforms/config'
import type { AndroidSkin, Platform, PlatformCategoryId } from '../../platforms/types'
import {
  androidSkinSearch,
  platformCategoryPath,
  platformCategoriesPath,
  platformRoot,
  withSkin,
} from '../../platforms/routes'
import { stripLocale, useLocale } from '../../lib/useLocale'
import { CategoryIcon } from '../CategoryIcons'
import {
  AndroidBrandIcon,
  AndroidSkinIcon,
  AppleBrandIcon,
  HarmonyBrandIcon,
} from './BrandIcons'

type CurrentPlatform = 'ios' | Platform

function currentPlatform(routePath: string): CurrentPlatform {
  if (routePath.startsWith('/android')) return 'android'
  if (routePath.startsWith('/harmony')) return 'harmony'
  return 'ios'
}

export function PlatformBar({
  savedCount,
}: {
  savedCount: number
}) {
  const location = useLocation()
  const [params] = useSearchParams()
  const { locale, t, path } = useLocale()
  const [platformCounts, setPlatformCounts] = useState<Record<string, number>>({})
  const [countsLoaded, setCountsLoaded] = useState(false)
  const countsPlatform = useRef<CurrentPlatform | null>(null)
  const routePath = stripLocale(location.pathname)
  const platform = currentPlatform(routePath)
  const activeSkin: AndroidSkin =
    platform === 'android' && isAndroidSkin(params.get('skin'))
      ? (params.get('skin') as AndroidSkin)
      : 'material'
  const categoryId = (routePath.match(/^\/(?:android|harmony)\/c\/([^/]+)/)?.[1] ??
    routePath.match(/^\/c\/([^/]+)/)?.[1]) as PlatformCategoryId | undefined

  const counts: Record<string, number> =
    platform === 'ios'
      ? iosEntries.reduce<Record<string, number>>((acc, entry) => {
          acc[entry.category] = (acc[entry.category] ?? 0) + 1
          return acc
        }, {})
      : platformCounts
  const platformTotal = Object.values(platformCounts).reduce((sum, count) => sum + count, 0)
  const categories =
    platform === 'ios'
      ? iosCategories.map((category) => ({
          id: category.id,
          zh: category.zh,
          en: category.name,
          label: locale === 'zh' ? category.zh : category.name,
          icon: category.icon,
        }))
      : platformCategories
          .filter((category) => platform === 'android' || category.id !== 'vendor')
          .filter(
            (category) =>
              (!countsLoaded || Boolean(platformCounts[category.id])) &&
              (category.id !== 'vendor' || activeSkin !== 'material'),
          )
          .map((category) => ({
            id: category.id,
            zh: category.zh,
            en: category.en,
            label: locale === 'zh' ? category.short.zh : category.short.en,
            icon: category.icon,
          }))

  const skinNote =
    platform === 'android'
      ? androidSkins.find((skin) => skin.id === activeSkin)?.note[locale]
      : null
  const activeSkinData = androidSkins.find((skin) => skin.id === activeSkin)

  const hrefForCategory = (id: string) => {
    if (platform === 'ios') return path(`/c/${id}`)
    return withSkin(
      path(platformCategoryPath(platform, id as PlatformCategoryId)),
      activeSkin,
    )
  }

  useEffect(() => {
    if (platform === 'ios') {
      countsPlatform.current = 'ios'
      setPlatformCounts({})
      setCountsLoaded(true)
      return
    }
    if (countsPlatform.current !== platform) {
      countsPlatform.current = platform
      setPlatformCounts({})
      setCountsLoaded(false)
    }
    let active = true
    import('../../platforms').then((module) => {
      if (!active) return
      setPlatformCounts(
        module.categoryCounts(module.entriesForPlatform(platform, activeSkin)) as Record<
          string,
          number
        >,
      )
      setCountsLoaded(true)
    })
    return () => {
      active = false
    }
  }, [activeSkin, platform])

  return (
    <div className="platform-bar">
      <div className="platform-bar-inner" aria-label={t('platformBar.aria')}>
        <nav className="platform-switch" aria-label={t('platformBar.switchLabel')}>
          <Link
            to={path('/')}
            className="platform-switch-link"
            data-platform="ios"
            data-active={platform === 'ios' || undefined}
          >
            <AppleBrandIcon size={12} />
            <span>iOS</span>
          </Link>
          <Link
            to={path(platformRoot('android'))}
            className="platform-switch-link"
            data-platform="android"
            data-active={platform === 'android' || undefined}
          >
            <AndroidBrandIcon size={13} />
            <span>Android</span>
          </Link>
          <Link
            to={path(platformRoot('harmony'))}
            className="platform-switch-link"
            data-platform="harmony"
            data-active={platform === 'harmony' || undefined}
          >
            <HarmonyBrandIcon size={13} />
            <span>{t('platformBar.harmony')}</span>
          </Link>
        </nav>

        <a
          href="https://watcha.cn/products/ioshub?utm_source=product-badge&utm_content=invite"
          className="nav-watcha platform-watcha"
          target="_blank"
          rel="noopener"
          aria-label={t('nav.watchaAria')}
          title={t('nav.watchaTitle')}
        >
          <img src="/watcha-logo.svg" alt="" width={18} height={18} />
          <span>{t('nav.watchaRate')}</span>
          <ArrowUpRight size={11} aria-hidden />
        </a>

        {platform === 'android' ? (
          <>
            <span className="platform-divider-v" aria-hidden />
            <div className="skin-switch" aria-label={t('platformBar.skinLabel')}>
              <span className="skin-switch-label">{t('platformBar.skin')}</span>
              {androidSkins.map((skin) => {
                const keepCategory =
                  routePath.startsWith('/android/c/') &&
                  !routePath.endsWith('/vendor')
                const targetPath = keepCategory
                  ? routePath
                  : routePath.startsWith('/android/categories')
                    ? '/android/categories'
                    : platformRoot('android')
                const target =
                  skin.id === 'material'
                    ? path(targetPath)
                    : `${path(targetPath)}${androidSkinSearch(skin.id)}`
                return (
                  <Link
                    key={skin.id}
                    to={target}
                    className="skin-link"
                    data-skin={skin.id}
                    data-active={activeSkin === skin.id || undefined}
                    title={skin.note[locale]}
                  >
                    <AndroidSkinIcon
                      skin={skin.id}
                      size={12}
                      className="skin-brand-icon"
                    />
                    {skin.name}
                  </Link>
                )
              })}
            </div>
          </>
        ) : null}

        <span className="platform-divider-v" aria-hidden />

        {platform !== 'ios' ? (
          <Link
            to={withSkin(path(platformRoot(platform)), activeSkin)}
            className="cat-chip"
            data-active={
              (routePath === platformRoot(platform) || routePath === `${platformRoot(platform)}/`) &&
              !params.get('q')
                ? true
                : undefined
            }
          >
            {t('chip.all')} {platformTotal ? <small>{platformTotal}</small> : null}
          </Link>
        ) : (
          <Link
            to={path('/')}
            className="cat-chip"
            data-active={routePath === '/' && !params.get('q') ? true : undefined}
          >
            {t('chip.all')} <small>{iosEntries.length}</small>
          </Link>
        )}

        {categories.map((category) => (
          <Link
            key={category.id}
            to={hrefForCategory(category.id)}
            className="cat-chip"
            data-active={categoryId === category.id || undefined}
          >
            <CategoryIcon name={category.icon} size={14} />
            {category.label}
            {counts[category.id] ? <small>{counts[category.id]}</small> : null}
          </Link>
        ))}

        {platform === 'ios' ? (
          <Link
            to={path('/saved')}
            className="cat-chip"
            data-active={routePath === '/saved' || undefined}
          >
            {t('chip.saved')} <small>{savedCount}</small>
          </Link>
        ) : null}

        <span className="platform-bar-meta">
          {platform === 'android' ? (
            <>
              <span>{skinNote}</span>
              <i />
              <span>
                {activeSkin === 'material'
                  ? 'M3 1.5 / API 37'
                  : `${activeSkinData?.name ?? 'Android'} · UI study`}
              </span>
            </>
          ) : platform === 'harmony' ? (
            <>
              <span>{t('platformBar.harmonyMeta')}</span>
              <i />
              <span>API 26.0.1</span>
            </>
          ) : (
            <>
              <Link to={path('/categories')} className="platform-bar-category-link">
                {t('nav.categories')}
              </Link>
              <i />
              <span>iOS 27 / HIG</span>
            </>
          )}
        </span>
      </div>
    </div>
  )
}

export function platformFromPathname(pathname: string): CurrentPlatform {
  return currentPlatform(stripLocale(pathname))
}

export function platformCategoriesHref(platform: CurrentPlatform, basePath: (path: string) => string) {
  if (platform === 'ios') return basePath('/categories')
  return basePath(platformCategoriesPath(platform))
}
