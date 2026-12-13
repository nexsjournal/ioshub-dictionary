import type { Category } from './types'

export const categories: Category[] = [
  {
    id: 'components',
    name: 'Components',
    zh: '系统组件',
    desc: 'HIG Components 目录中明确支持 iOS 的 46 个系统组件，以及它们的外观状态。',
    descEn: 'The 46 iOS system components listed in the HIG Components guide, together with their appearance states.',
    icon: 'LayoutGrid',
  },
  {
    id: 'layout',
    name: 'Layout',
    zh: '布局结构',
    desc: 'ZStack / VStack / Grid / ScrollView 等结构术语：写框架代码时的专业说法。',
    descEn: 'Structural terms such as ZStack, VStack, Grid, and ScrollView: the vocabulary behind layout code.',
    icon: 'Layers',
  },
  {
    id: 'navigation',
    name: 'Navigation',
    zh: '页面切换',
    desc: 'NavigationStack、TabView、Sheet、Alert 等页面与浮层的切换逻辑。',
    descEn: 'NavigationStack, TabView, sheets, alerts, and the logic that governs pages and overlays.',
    icon: 'Navigation',
  },
  {
    id: 'interaction',
    name: 'Interaction',
    zh: '交互方式',
    desc: '手势、触觉反馈、拖拽、刷新、编辑态等用户操作相关的术语。',
    descEn: 'Gestures, haptics, drag and drop, refresh, editing, and other interaction terms.',
    icon: 'Hand',
  },
  {
    id: 'animation',
    name: 'Animation',
    zh: '动画与过渡',
    desc: 'Spring、matchedGeometryEffect、phaseAnimator、Transition 等动效术语。',
    descEn: 'Motion terms including Spring, matchedGeometryEffect, phaseAnimator, and transitions.',
    icon: 'Sparkles',
  },
  {
    id: 'icons',
    name: 'Icons',
    zh: '图标与符号',
    desc: 'SF Symbols、symbolEffect、渲染模式、变体与尺寸等图标体系术语。',
    descEn: 'The SF Symbols system: rendering modes, variants, sizes, and symbol effects.',
    icon: 'Shapes',
  },
  {
    id: 'architecture',
    name: 'Architecture',
    zh: '底层架构',
    desc: 'SwiftUI / UIKit、App 生命周期、状态管理、并发与数据流等架构术语。',
    descEn: 'SwiftUI and UIKit, app lifecycle, state management, concurrency, and data flow.',
    icon: 'Cpu',
  },
  {
    id: 'networking',
    name: 'Networking',
    zh: '前后端通信',
    desc: 'URLSession、Codable、WebSocket、分页、缓存、推送与离线同步等通信术语。',
    descEn: 'URLSession, Codable, WebSocket, paging, caching, push, and offline synchronization.',
    icon: 'Network',
  },
]

export const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<
  Category['id'],
  Category
>
