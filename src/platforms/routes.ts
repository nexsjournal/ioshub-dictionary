import type { AndroidSkin, Platform, PlatformCategoryId } from './types'

export function platformRoot(platform: Platform) {
  return platform === 'android' ? '/android' : '/harmony'
}

export function platformCategoriesPath(platform: Platform) {
  return `${platformRoot(platform)}/categories`
}

export function platformCategoryPath(platform: Platform, category: PlatformCategoryId) {
  return `${platformRoot(platform)}/c/${category}`
}

export function platformEntryPath(platform: Platform, id: string) {
  return `${platformRoot(platform)}/entry/${id}`
}

export function androidSkinSearch(skin: AndroidSkin) {
  return skin === 'material' ? '' : `?skin=${skin}`
}

export function withSkin(path: string, skin: AndroidSkin) {
  if (skin === 'material') return path
  const separator = path.includes('?') ? '&' : '?'
  return `${path}${separator}skin=${skin}`
}
