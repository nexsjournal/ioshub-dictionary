import {
  Blocks,
  Cpu,
  Hand,
  Layers,
  LayoutGrid,
  MessageSquare,
  MousePointerClick,
  Navigation,
  Network,
  Rows3,
  Shapes,
  Smartphone,
  Sparkles,
  TextCursorInput,
} from 'lucide-react'

const map = {
  LayoutGrid,
  Layers,
  Navigation,
  Hand,
  Sparkles,
  Shapes,
  Cpu,
  Network,
  Blocks,
  MessageSquare,
  MousePointerClick,
  Rows3,
  Smartphone,
  TextCursorInput,
} as const

export function CategoryIcon({ name, size = 16 }: { name: string; size?: number }) {
  const Icon = map[name as keyof typeof map] ?? LayoutGrid
  return <Icon size={size} />
}
