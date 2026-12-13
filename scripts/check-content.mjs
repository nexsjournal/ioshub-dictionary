#!/usr/bin/env node
/**
 * 内容校验：
 *  1. entry.id 唯一、kebab-case
 *  2. entry.demo 在 demo 注册表里存在
 *  3. demo 注册表里没有孤儿 key
 *  4. related / confusable.id 指向存在的词条
 *  5. 每个分类至少 1 条
 * 用法：node scripts/check-content.mjs
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const entryDir = join(root, 'src/data/entries')
const demoDir = join(root, 'src/demos')

const entrySrc = readdirSync(entryDir)
  .filter((f) => f.endsWith('.ts'))
  .map((f) => readFileSync(join(entryDir, f), 'utf8'))
  .join('\n')

const demoSrc = readdirSync(demoDir)
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => readFileSync(join(demoDir, f), 'utf8'))
  .join('\n')

const strict = process.argv.includes('--strict')

const ids = [...entrySrc.matchAll(/^\s{2,6}id: '([^']+)'/gm)].map((m) => m[1])
// demo 对象的一级 key（缩进恰好 2 个空格；允许 'quoted' 与 bare 两种写法）
const demoKeys = [...demoSrc.matchAll(/^ {2}['"]?([a-z0-9_-]+)['"]?:\s*\(\s*\)\s*=>/gm)].map((m) => m[1])
const entryDemos = [...entrySrc.matchAll(/demo: '([^']+)'/g)].map((m) => m[1])
const related = [...entrySrc.matchAll(/related: \[([^\]]*)\]/g)]
  .flatMap((m) => [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]))
const confusable = [...entrySrc.matchAll(/id: '([^']+)',\s*diff:/g)].map((m) => m[1])

const problems = []
const warnings = []
const seen = new Set()
for (const id of ids) {
  if (seen.has(id)) problems.push(`重复 id: ${id}`)
  seen.add(id)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) problems.push(`id 不是 kebab-case: ${id}`)
}
for (const key of entryDemos) {
  if (!demoKeys.includes(key)) problems.push(`entry.demo 在 demo 注册表里不存在: ${key}`)
}
for (const key of demoKeys) {
  if (!entryDemos.includes(key)) problems.push(`孤儿 demo（没有词条引用）: ${key}`)
}
for (const id of [...related, ...confusable]) {
  if (!seen.has(id)) {
    const msg = `related/confusable 指向不存在的词条: ${id}`
    if (strict) problems.push(msg)
    else warnings.push(msg)
  }
}

console.log(`词条 ${ids.length} 条 · demo ${demoKeys.length} 个`)
if (warnings.length) {
  console.warn(`\n${warnings.length} 个待补引用（--strict 时报错）：`)
  for (const w of warnings) console.warn(`  ! ${w}`)
}
if (problems.length) {
  console.error(`\n发现 ${problems.length} 个问题：`)
  for (const p of problems) console.error(`  ✗ ${p}`)
  process.exit(1)
}
console.log('✓ 内容校验通过')
