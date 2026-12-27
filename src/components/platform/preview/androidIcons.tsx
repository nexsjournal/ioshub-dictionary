import type { ComponentType } from 'react'
import {
  ArrowLeft as LucideArrowLeft,
  ArrowRight as LucideArrowRight,
  BatteryFull as LucideBatteryFull,
  Bell as LucideBell,
  Bluetooth as LucideBluetooth,
  Bookmark as LucideBookmark,
  CalendarDays as LucideCalendarDays,
  Camera as LucideCamera,
  Check as LucideCheck,
  ChevronDown as LucideChevronDown,
  ChevronRight as LucideChevronRight,
  ChevronUp as LucideChevronUp,
  Clock3 as LucideClock3,
  CloudSun as LucideCloudSun,
  Compass as LucideCompass,
  Copy as LucideCopy,
  Heart as LucideHeart,
  Home as LucideHome,
  Image as LucideImage,
  Layers3 as LucideLayers3,
  LockKeyhole as LucideLockKeyhole,
  MapPin as LucideMapPin,
  Menu as LucideMenu,
  Mic as LucideMic,
  Minus as LucideMinus,
  Moon as LucideMoon,
  MoreHorizontal as LucideMoreHorizontal,
  Music2 as LucideMusic2,
  Palette as LucidePalette,
  Pause as LucidePause,
  Plane as LucidePlane,
  Play as LucidePlay,
  Plus as LucidePlus,
  Power as LucidePower,
  RotateCcw as LucideRotateCcw,
  Search as LucideSearch,
  Send as LucideSend,
  Settings as LucideSettings,
  Share2 as LucideShare2,
  Signal as LucideSignal,
  SkipBack as LucideSkipBack,
  SkipForward as LucideSkipForward,
  SlidersHorizontal as LucideSlidersHorizontal,
  Smartphone as LucideSmartphone,
  Sparkles as LucideSparkles,
  Star as LucideStar,
  Sun as LucideSun,
  Trash2 as LucideTrash2,
  User as LucideUser,
  Volume2 as LucideVolume2,
  Wifi as LucideWifi,
  X as LucideX,
} from 'lucide-react'
import { usePreviewSkin } from './skinContext'
import { VENDOR_ICON_GLYPHS } from './vendorIconData'

type IconProps = {
  size?: number
  className?: string
  strokeWidth?: number
  'aria-hidden'?: boolean
}

function vendorIcon(name: string, Fallback: ComponentType<IconProps>) {
  function AndroidIcon({ size = 24, className, strokeWidth }: IconProps) {
    const skin = usePreviewSkin()
    if (skin === 'material') {
      return <Fallback size={size} className={className} strokeWidth={strokeWidth} aria-hidden />
    }
    const glyph = VENDOR_ICON_GLYPHS[skin][name]
    if (!glyph) {
      return <Fallback size={size} className={className} strokeWidth={strokeWidth} aria-hidden />
    }
    return (
      <svg
        className={className}
        width={size}
        height={size}
        viewBox={`0 0 ${glyph.w} ${glyph.h}`}
        fill="none"
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: glyph.body }}
      />
    )
  }
  return AndroidIcon
}

export const ArrowLeft = vendorIcon('arrow-left', LucideArrowLeft)
export const ArrowRight = vendorIcon('arrow-right', LucideArrowRight)
export const BatteryFull = vendorIcon('battery', LucideBatteryFull)
export const Bell = vendorIcon('bell', LucideBell)
export const Bluetooth = vendorIcon('bluetooth', LucideBluetooth)
export const Bookmark = vendorIcon('bookmark', LucideBookmark)
export const CalendarDays = vendorIcon('calendar', LucideCalendarDays)
export const Camera = vendorIcon('camera', LucideCamera)
export const Check = vendorIcon('check', LucideCheck)
export const ChevronDown = vendorIcon('chevron-down', LucideChevronDown)
export const ChevronRight = vendorIcon('chevron-right', LucideChevronRight)
export const ChevronUp = vendorIcon('chevron-up', LucideChevronUp)
export const Clock3 = vendorIcon('clock', LucideClock3)
export const CloudSun = vendorIcon('cloud-sun', LucideCloudSun)
export const Compass = vendorIcon('compass', LucideCompass)
export const Copy = vendorIcon('copy', LucideCopy)
export const Heart = vendorIcon('heart', LucideHeart)
export const Home = vendorIcon('home', LucideHome)
export const Image = vendorIcon('image', LucideImage)
export const Layers3 = vendorIcon('layers', LucideLayers3)
export const LockKeyhole = vendorIcon('lock', LucideLockKeyhole)
export const MapPin = vendorIcon('map-pin', LucideMapPin)
export const Menu = vendorIcon('menu', LucideMenu)
export const Mic = vendorIcon('mic', LucideMic)
export const Minus = vendorIcon('minus', LucideMinus)
export const Moon = vendorIcon('moon', LucideMoon)
export const MoreHorizontal = vendorIcon('more', LucideMoreHorizontal)
export const Music2 = vendorIcon('music', LucideMusic2)
export const Palette = vendorIcon('palette', LucidePalette)
export const Pause = vendorIcon('pause', LucidePause)
export const Plane = vendorIcon('plane', LucidePlane)
export const Play = vendorIcon('play', LucidePlay)
export const Plus = vendorIcon('plus', LucidePlus)
export const Power = vendorIcon('power', LucidePower)
export const RotateCcw = vendorIcon('rotate', LucideRotateCcw)
export const Search = vendorIcon('search', LucideSearch)
export const Send = vendorIcon('send', LucideSend)
export const Settings = vendorIcon('settings', LucideSettings)
export const Share2 = vendorIcon('share', LucideShare2)
export const Signal = vendorIcon('signal', LucideSignal)
export const SkipBack = vendorIcon('skip-back', LucideSkipBack)
export const SkipForward = vendorIcon('skip-forward', LucideSkipForward)
export const SlidersHorizontal = vendorIcon('sliders', LucideSlidersHorizontal)
export const Smartphone = vendorIcon('smartphone', LucideSmartphone)
export const Sparkles = vendorIcon('sparkles', LucideSparkles)
export const Star = vendorIcon('star', LucideStar)
export const Sun = vendorIcon('sun', LucideSun)
export const Trash2 = vendorIcon('trash', LucideTrash2)
export const User = vendorIcon('user', LucideUser)
export const Volume2 = vendorIcon('volume', LucideVolume2)
export const Wifi = vendorIcon('wifi', LucideWifi)
export const X = vendorIcon('x', LucideX)
