export type ColorToken = {
  name: string
  label: string
  light: string
  dark: string
  usage: string
}

export type TokenRow = {
  group: string
  name: string
  light: string
  dark: string
  usage: string
}

export type TypeToken = {
  name: string
  sample: string
  size: string
  lineHeight: string
  weight: string
  usage: string
}

export type ScaleToken = {
  name: string
  value: string
  usage: string
}

export const colorTokens: ColorToken[] = [
  {
    name: '--ds-bg',
    label: 'Canvas',
    light: '#FBFBFA',
    dark: '#111110',
    usage: '全局页面底色',
  },
  {
    name: '--ds-surface',
    label: 'Surface',
    light: '#FFFFFF',
    dark: '#181817',
    usage: '卡片、内容画布',
  },
  {
    name: '--ds-surface-subtle',
    label: 'Subtle',
    light: '#F6F6F3',
    dark: '#1F1F1D',
    usage: '输入框、次级面板',
  },
  {
    name: '--ds-surface-raised',
    label: 'Raised',
    light: '#FFFFFF',
    dark: '#222220',
    usage: '浮层、下拉菜单',
  },
  {
    name: '--ds-text',
    label: 'Text',
    light: '#171714',
    dark: '#F1F1ED',
    usage: '标题与正文',
  },
  {
    name: '--ds-text-2',
    label: 'Text secondary',
    light: '#60605A',
    dark: '#A5A59D',
    usage: '说明文字',
  },
  {
    name: '--ds-text-3',
    label: 'Text tertiary',
    light: '#92928A',
    dark: '#75756E',
    usage: '标签、占位符',
  },
  {
    name: '--ds-line',
    label: 'Hairline',
    light: '#E7E6E1',
    dark: '#2C2C28',
    usage: '分割线与边框',
  },
  {
    name: '--ds-line-strong',
    label: 'Hairline strong',
    light: '#D3D2CB',
    dark: '#3B3B35',
    usage: '强调边框、悬停态',
  },
  {
    name: '--ds-primary',
    label: 'Primary',
    light: '#181815',
    dark: '#F1F1ED',
    usage: '主按钮、反相导航',
  },
  {
    name: '--ds-primary-hover',
    label: 'Primary hover',
    light: '#30302B',
    dark: '#FFFFFF',
    usage: '主按钮悬停',
  },
  {
    name: '--ds-primary-fg',
    label: 'Primary foreground',
    light: '#FBFBFA',
    dark: '#171714',
    usage: '主按钮文字',
  },
  {
    name: '--ds-glass-nav',
    label: 'Navigation glass',
    light: 'rgba(251,251,250,0.84)',
    dark: 'rgba(17,17,16,0.82)',
    usage: '顶部导航磨砂玻璃底层',
  },
  {
    name: '--ds-glass-chip',
    label: 'Toolbar glass',
    light: 'rgba(251,251,250,0.78)',
    dark: 'rgba(17,17,16,0.76)',
    usage: '分类工具条磨砂玻璃底层',
  },
  {
    name: '--ds-glass-border',
    label: 'Glass rim',
    light: 'rgba(23,23,20,0.12)',
    dark: 'rgba(255,255,255,0.12)',
    usage: '玻璃边缘与内阴影',
  },
  {
    name: '--ds-glass-highlight',
    label: 'Glass highlight',
    light: 'rgba(255,255,255,0.56)',
    dark: 'rgba(255,255,255,0.1)',
    usage: '玻璃顶部反射高光',
  },
  {
    name: '--ds-accent',
    label: 'Brand orange',
    light: '#E95A23',
    dark: '#FF7A45',
    usage: '品牌强调与链接',
  },
  {
    name: '--ds-accent-soft',
    label: 'Brand soft',
    light: '#FDF0E8',
    dark: 'rgba(255,122,69,0.12)',
    usage: '选中态、强调背景',
  },
  {
    name: '--ds-accent-fg',
    label: 'Brand ink',
    light: '#B94312',
    dark: '#FF9B70',
    usage: '橙色背景上的文字',
  },
  {
    name: '--ds-success',
    label: 'Success',
    light: '#18794E',
    dark: '#49C47D',
    usage: '成功、完成',
  },
  {
    name: '--ds-warning',
    label: 'Warning',
    light: '#946200',
    dark: '#E0AC3E',
    usage: '警告、待处理',
  },
  {
    name: '--ds-danger',
    label: 'Danger',
    light: '#C03731',
    dark: '#FF6B61',
    usage: '删除、错误',
  },
  {
    name: '--ds-preview',
    label: 'Preview stage',
    light: '#F5F5F2',
    dark: '#F5F5F2',
    usage: 'iOS 组件预览底，固定浅色',
  },
  {
    name: '--ds-code-bg',
    label: 'Code',
    light: '#F4F4F1',
    dark: '#22221F',
    usage: '代码与 token 值',
  },
]

export const typeScale: TypeToken[] = [
  {
    name: 'Display',
    sample: '组件与术语',
    size: '48px',
    lineHeight: '52px',
    weight: '650',
    usage: '首页主标题',
  },
  {
    name: 'Heading 1',
    sample: 'Navigation bar',
    size: '32px',
    lineHeight: '38px',
    weight: '650',
    usage: '页面标题',
  },
  {
    name: 'Heading 2',
    sample: '词条与模块',
    size: '24px',
    lineHeight: '32px',
    weight: '600',
    usage: '区块标题',
  },
  {
    name: 'Heading 3',
    sample: 'Tab bar / Sheet',
    size: '18px',
    lineHeight: '28px',
    weight: '600',
    usage: '卡片标题',
  },
  {
    name: 'Body',
    sample: '组件名、外观状态、实现名三层对照。',
    size: '14px',
    lineHeight: '22px',
    weight: '400',
    usage: '正文与说明',
  },
  {
    name: 'Caption',
    sample: '266 TERMS · 266 DEMOS',
    size: '12px',
    lineHeight: '18px',
    weight: '500',
    usage: '元信息、数量',
  },
  {
    name: 'Mono label',
    sample: '--ds-surface-subtle',
    size: '12px',
    lineHeight: '18px',
    weight: '500',
    usage: 'Token、代码、快捷键',
  },
]

export const spacingScale: ScaleToken[] = [
  { name: 'space-1', value: '4px', usage: '图标与文字' },
  { name: 'space-2', value: '8px', usage: '紧凑控件内边距' },
  { name: 'space-3', value: '12px', usage: '控件组与行内间距' },
  { name: 'space-4', value: '16px', usage: '卡片内边距、网格间隔' },
  { name: 'space-5', value: '20px', usage: '常规卡片内边距' },
  { name: 'space-6', value: '24px', usage: '区块内边距' },
  { name: 'space-8', value: '32px', usage: '页面左右留白' },
  { name: 'space-10', value: '40px', usage: '区块间距' },
  { name: 'space-12', value: '48px', usage: '大区块间距' },
  { name: 'space-16', value: '64px', usage: '页面主区块' },
]

export const radiusTokens: ScaleToken[] = [
  { name: 'radius-xs', value: '6px', usage: '键盘按键、微型标签' },
  { name: 'radius-sm', value: '8px', usage: '按钮、输入框' },
  { name: 'radius-md', value: '10px', usage: '导航项、菜单项' },
  { name: 'radius-lg', value: '12px', usage: '卡片、内容面板' },
  { name: 'radius-xl', value: '16px', usage: '详情大面板' },
  { name: 'radius-pill', value: '999px', usage: '标签、状态胶囊' },
]

export const shadowTokens: ScaleToken[] = [
  { name: 'shadow-xs', value: '0 1px 2px rgba(20,20,16,.04)', usage: '输入框、轻浮层' },
  { name: 'shadow-sm', value: '0 6px 22px rgba(20,20,16,.07)', usage: '下拉菜单、抽屉' },
]

const colorTokenRows: TokenRow[] = colorTokens.map((token) => ({
  group: 'Color',
  name: token.name,
  light: token.light,
  dark: token.dark,
  usage: token.usage,
}))

const radiusTokenRows: TokenRow[] = radiusTokens.map((token) => ({
  group: 'Radius',
  name: `--ds-${token.name}`,
  light: token.value,
  dark: token.value,
  usage: token.usage,
}))

const shadowTokenRows: TokenRow[] = shadowTokens.map((token) => ({
  group: 'Shadow',
  name: `--ds-${token.name}`,
  light: token.value,
  dark: token.value,
  usage: token.usage,
}))

const spacingTokenRows: TokenRow[] = spacingScale.map((token) => ({
  group: 'Spacing',
  name: `--ds-${token.name}`,
  light: token.value,
  dark: token.value,
  usage: token.usage,
}))

export const tokenRows: TokenRow[] = [
  ...colorTokenRows,
  ...spacingTokenRows,
  ...radiusTokenRows,
  ...shadowTokenRows,
  {
    group: 'Typography',
    name: '--ds-font-sans',
    light: 'SF Pro Text · PingFang SC',
    dark: 'SF Pro Text · PingFang SC',
    usage: '界面与正文',
  },
  {
    group: 'Typography',
    name: '--ds-font-mono',
    light: 'SF Mono · ui-monospace',
    dark: 'SF Mono · ui-monospace',
    usage: '代码与 token',
  },
]

export const tokenGroups = [...new Set(tokenRows.map((token) => token.group))]
