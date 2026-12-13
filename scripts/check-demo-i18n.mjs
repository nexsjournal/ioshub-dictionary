import { parse } from '@babel/parser'
import fs from 'node:fs'
import path from 'node:path'

const han = /[\u3400-\u9fff]/
const demoDir = 'src/demos'
const sourceStrings = new Map()

function addSource(text, file, line) {
  const value = text.trim()
  if (!value || !han.test(value)) return
  if (!sourceStrings.has(value)) sourceStrings.set(value, `${file}:${line}`)
}

function walkSource(node, file) {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const child of node) walkSource(child, file)
    return
  }

  if (node.type === 'StringLiteral') {
    addSource(node.value, file, node.loc?.start.line)
  } else if (node.type === 'JSXText') {
    addSource(node.value, file, node.loc?.start.line)
  } else if (node.type === 'TemplateLiteral' && node.expressions.length === 0) {
    addSource(node.quasis[0]?.value.cooked ?? '', file, node.loc?.start.line)
  }

  for (const [key, value] of Object.entries(node)) {
    if (['loc', 'extra', 'tokens', 'comments', 'errors'].includes(key)) continue
    if (value && typeof value === 'object') walkSource(value, file)
  }
}

for (const file of fs.readdirSync(demoDir).filter((name) => name.endsWith('.tsx'))) {
  const source = fs.readFileSync(path.join(demoDir, file), 'utf8')
  const ast = parse(source, {
    sourceType: 'module',
    plugins: ['jsx', 'typescript'],
  })
  walkSource(ast.program, file)
}

const mapFiles = [
  'src/data/i18n/demo.ts',
  ...fs
    .readdirSync('src/data/i18n/demo-extras')
    .filter((name) => name.endsWith('.ts'))
    .map((name) => `src/data/i18n/demo-extras/${name}`),
]

const mapKeys = new Set()
const badValues = []

function walkMap(node, file) {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const child of node) walkMap(child, file)
    return
  }

  if (node.type === 'ObjectProperty' && node.key?.type === 'StringLiteral') {
    mapKeys.add(node.key.value)
    if (node.value?.type === 'StringLiteral' && han.test(node.value.value)) {
      badValues.push(`${file}: ${JSON.stringify(node.key.value)} has Chinese value`)
    }
  }

  for (const [key, value] of Object.entries(node)) {
    if (['loc', 'extra', 'tokens', 'comments', 'errors'].includes(key)) continue
    if (value && typeof value === 'object') walkMap(value, file)
  }
}

for (const file of mapFiles) {
  const ast = parse(fs.readFileSync(file, 'utf8'), {
    sourceType: 'module',
    plugins: ['typescript'],
  })
  walkMap(ast.program, file)
}

const missing = [...sourceStrings.keys()]
  .filter((text) => !mapKeys.has(text))
  .map((text) => ({ text, source: sourceStrings.get(text) }))

if (missing.length || badValues.length) {
  console.error(
    `✗ demo i18n failed: ${missing.length} missing key(s), ${badValues.length} bad value(s)`,
  )
  for (const item of missing.slice(0, 200)) {
    console.error(`  - ${JSON.stringify(item.text)}  ${item.source}`)
  }
  if (missing.length > 200) console.error(`  ... ${missing.length - 200} more`)
  for (const item of badValues.slice(0, 50)) console.error(`  - ${item}`)
  process.exit(1)
}

console.log(`✓ demo i18n 通过：${sourceStrings.size} 条演示文案全部有英文映射`)
