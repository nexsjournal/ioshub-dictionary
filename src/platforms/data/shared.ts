import type {
  AnatomySlot,
  Bilingual,
  PlatformImplementation,
  PlatformState,
} from '../types'

export const b = (zh: string, en: string): Bilingual => ({ zh, en })

export const an = (
  slot: string,
  zh: string,
  en: string,
  required = false,
): AnatomySlot => ({ slot, zh, en, required })

export const st = (
  id: string,
  zh: string,
  en: string,
  triggerZh: string,
  triggerEn: string,
): PlatformState => ({
  id,
  zh,
  en,
  trigger: b(triggerZh, triggerEn),
})

export const compose = (
  symbol: string,
  since = 'Material3 1.5.0',
  note?: Bilingual,
): PlatformImplementation => ({
  runtime: 'compose',
  symbol,
  since,
  note,
  source: 'https://developer.android.com/develop/ui/compose/designsystems/material3',
})

export const views = (
  symbol: string,
  since = 'Material Components 1.13',
  note?: Bilingual,
): PlatformImplementation => ({
  runtime: 'views',
  symbol,
  since,
  note,
  source: 'https://github.com/material-components/material-components-android',
})

export const publicApi = (
  symbol: string,
  since?: string,
  note?: Bilingual,
): PlatformImplementation => ({
  runtime: 'android-public-api',
  symbol,
  since,
  note,
})

export const arkui = (symbol: string, since = 'API 26.0.1', note?: Bilingual): PlatformImplementation => ({
  runtime: 'arkui',
  symbol,
  since,
  note,
  source: 'https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arkui-overview',
})

export const hds = (symbol: string, since = 'UI Design Kit', note?: Bilingual): PlatformImplementation => ({
  runtime: 'hds',
  symbol,
  since,
  note,
  source: 'https://developer.huawei.com/consumer/cn/doc/harmonyos-references/ui-design-api',
})

export const states = {
  basic: [
    st('default', '默认', 'Default', '无交互、可用', 'Resting and enabled'),
    st('hover', '悬停', 'Hover', '鼠标或触控板移入', 'Pointer hover'),
    st('focused', '聚焦', 'Focused', '键盘或遥控器聚焦', 'Keyboard or D-pad focus'),
    st('pressed', '按下', 'Pressed', '按住时出现 state layer 与涟漪', 'Touch down and ripple'),
    st('disabled', '禁用', 'Disabled', '不可用且不响应点击', 'Unavailable and non-interactive'),
  ],
  selectable: [
    st('default', '未选中', 'Unselected', '控件未激活', 'Inactive'),
    st('selected', '已选中', 'Selected', '用户选中当前项', 'User selects the item'),
    st('focused', '聚焦', 'Focused', '键盘焦点进入控件', 'Keyboard focus enters the control'),
    st('pressed', '按下', 'Pressed', '按住当前项', 'Touch down'),
    st('disabled', '禁用', 'Disabled', '整体不可操作', 'Control and selection unavailable'),
  ],
  overlay: [
    st('closed', '关闭', 'Closed', '浮层未显示', 'Overlay not visible'),
    st('open', '打开', 'Open', '触发后展示内容', 'Opened by a trigger'),
    st('focused', '聚焦', 'Focused', '键盘焦点移入浮层', 'Focus moves into the overlay'),
    st('dismissed', '已关闭', 'Dismissed', '点击外部、返回或下滑关闭', 'Dismiss via scrim, back, or drag'),
  ],
  loading: [
    st('default', '默认', 'Default', '初始可操作状态', 'Initial enabled state'),
    st('pressed', '按下', 'Pressed', '按压时出现状态层', 'State layer on press'),
    st('loading', '加载中', 'Loading', '提交后锁定重复点击并显示进度', 'Locks repeat input while work runs'),
    st('success', '成功', 'Success', '操作完成', 'Task completes'),
    st('error', '错误', 'Error', '失败并给出可恢复说明', 'Failure with a recovery path'),
    st('disabled', '禁用', 'Disabled', '不可操作', 'Unavailable'),
  ],
}
