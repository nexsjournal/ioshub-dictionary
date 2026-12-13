import { Cpu, Hand, Layers, LayoutGrid, Navigation, Network, Shapes, Sparkles } from 'lucide-react'

const map = {
  LayoutGrid,
  Layers,
  Navigation,
  Hand,
  Sparkles,
  Shapes,
  Cpu,
  Network,
} as const

export function CategoryIcon({ name, size = 16 }: { name: string; size?: number }) {
  const Icon = map[name as keyof typeof map] ?? LayoutGrid
  return <Icon size={size} />
}
