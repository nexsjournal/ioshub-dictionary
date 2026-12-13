import { createServer } from 'vite'

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

const { entries } = await server.ssrLoadModule('/src/data/index.ts')
const { entryEn } = await server.ssrLoadModule('/src/data/i18n/index.ts')
const { codeEn } = await server.ssrLoadModule('/src/data/i18n/code.ts')
await server.close()

const errors = []
const han = /[\u3400-\u9fff]/

function checkText(value, label, { allowHan = false } = {}) {
  if (typeof value !== 'string' || !value.trim()) {
    errors.push(`${label}: missing or empty`)
    return
  }
  if (!allowHan && han.test(value)) errors.push(`${label}: contains Chinese text`)
}

function checkList(list, source, label) {
  if (!Array.isArray(list)) {
    errors.push(`${label}: missing`)
    return
  }
  if (list.length !== source.length) {
    errors.push(`${label}: expected ${source.length}, got ${list.length}`)
  }
  list.forEach((value, index) => checkText(value, `${label}[${index}]`))
}

const usedCodeKeys = new Set()

function checkCode(value, label) {
  if (typeof value !== 'string' || !han.test(value)) return
  const translated = codeEn[value]
  if (!translated) {
    errors.push(`${label}: missing code translation for ${JSON.stringify(value)}`)
    return
  }
  usedCodeKeys.add(value)
  checkText(translated, `${label}.code`)
}

for (const entry of entries) {
  const tr = entryEn[entry.id]
  if (!tr) {
    errors.push(`${entry.id}: missing translation`)
    continue
  }

  checkText(tr.quote, `${entry.id}.quote`)
  checkText(tr.summary, `${entry.id}.summary`)
  if (entry.detail?.length) checkList(tr.detail, entry.detail, `${entry.id}.detail`)
  if (entry.prompt) checkText(tr.prompt, `${entry.id}.prompt`)
  if (entry.pitfalls?.length) checkList(tr.pitfalls, entry.pitfalls, `${entry.id}.pitfalls`)

  if (entry.aliases?.length && !tr.aliases?.length) {
    errors.push(`${entry.id}.aliases: missing`)
  }
  for (const alias of tr.aliases ?? []) checkText(alias, `${entry.id}.aliases`)

  for (const state of entry.states ?? []) {
    checkText(tr.states?.[state.name], `${entry.id}.states[${state.name}]`)
    if (han.test(state.name)) {
      checkText(tr.stateNames?.[state.name], `${entry.id}.stateNames[${state.name}]`)
    }
    checkCode(state.swiftui, `${entry.id}.states[${state.name}].swiftui`)
    checkCode(state.uikit, `${entry.id}.states[${state.name}].uikit`)
  }

  for (const api of entry.api ?? []) {
    checkText(tr.apiTerms?.[api.term], `${entry.id}.apiTerms[${api.term}]`)
    if (api.note) checkText(tr.apiNotes?.[api.term], `${entry.id}.apiNotes[${api.term}]`)
    checkCode(api.swiftui, `${entry.id}.api[${api.term}].swiftui`)
    checkCode(api.uikit, `${entry.id}.api[${api.term}].uikit`)
  }

  for (const item of entry.confusable ?? []) {
    checkText(tr.confusable?.[item.id], `${entry.id}.confusable[${item.id}]`)
  }
}

const extra = Object.keys(entryEn).filter((id) => !entries.some((entry) => entry.id === id))
for (const id of extra) errors.push(`${id}: translation has no matching entry`)

const extraCode = Object.keys(codeEn).filter((key) => !usedCodeKeys.has(key))
for (const key of extraCode) errors.push(`code.ts: unused key ${JSON.stringify(key)}`)

if (errors.length) {
  console.error(`✗ i18n check failed: ${errors.length} issue(s)`)
  for (const error of errors.slice(0, 200)) console.error(`  - ${error}`)
  if (errors.length > 200) console.error(`  ... ${errors.length - 200} more`)
  process.exit(1)
}

console.log(`✓ i18n 通过：${entries.length} 条词条英文内容完整`)
