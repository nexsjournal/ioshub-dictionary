#!/usr/bin/env node
/**
 * 扫描 src/demos/*.tsx 里的 demo key，生成按分类懒加载的注册表。
 * 这样 266 个演示不会被塞进首屏 bundle：每个分类一个 chunk，用到才下载。
 * 用法：node scripts/gen-demo-registry.mjs
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const dir = join(root, 'src/demos')

const entries = readdirSync(dir)
  .filter((f) => f.endsWith('.tsx'))
  .sort()
  .flatMap((file) => {
    const src = readFileSync(join(dir, file), 'utf8')
    const keys = [...src.matchAll(/^ {2}['"]?([a-z0-9_-]+)['"]?:\s*\(\s*\)\s*=>/gm)].map((m) => m[1])
    return keys.map((key) => ({ file: file.replace(/\.tsx$/, ''), key }))
  })

const lines = [
  '/* 由 scripts/gen-demo-registry.mjs 生成，不要手改。 */',
  "import { lazy, type LazyExoticComponent } from 'react'",
  "import type { DemoComponent } from './registry'",
  '',
  'export const lazyDemos: Record<string, LazyExoticComponent<DemoComponent>> = {',
  ...entries.map(
    ({ file, key }) =>
      `  '${key}': lazy(() => import('./${file}').then((m) => ({ default: m.demos['${key}'] }))),`,
  ),
  '}',
  '',
]

writeFileSync(join(dir, 'generated.ts'), lines.join('\n'))
console.log(`生成 ${entries.length} 个 demo 的懒加载注册表 → src/demos/generated.ts`)
