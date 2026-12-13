#!/usr/bin/env node
/**
 * 使用 Vite SSR 读取词条与英文映射，生成 Agent Skill 的公开搜索索引。
 * 用法：node scripts/gen-skill-index.mjs
 */

import { mkdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const SITE_URL = 'https://ioshub.site'
const EXPECTED_IOS_COUNT = 266
const root = fileURLToPath(new URL('..', import.meta.url))
const outputPath = join(root, 'public/ioshub-skill-index.json')

function unique(values) {
  return [...new Set(values.filter((value) => typeof value === 'string' && value.trim()))]
}

function indexEntry(entry, localizeEntry) {
  const localized = localizeEntry(entry, 'en')
  const aliasesZh = unique(entry.aliases ?? [])
  const aliasesEn = unique(localized.aliases ?? [])

  return {
    id: entry.id,
    platform: 'ios',
    name: entry.name,
    zh: entry.zh,
    aliases: unique([...aliasesZh, ...aliasesEn]),
    aliasesZh,
    aliasesEn,
    quote: entry.quote,
    quoteEn: localized.quote ?? entry.quote,
    summary: entry.summary,
    summaryEn: localized.summary ?? entry.summary,
    category: entry.category,
    sub: entry.sub ?? '',
    subEn: localized.sub ?? entry.sub ?? '',
    tags: unique(entry.tags ?? []),
    states: (entry.states ?? []).map((state, index) => {
      const translated = localized.states?.[index]
      return {
        name: state.name,
        zh: state.zh,
        desc: state.desc,
        nameEn: translated?.name ?? state.name,
        descEn: translated?.desc ?? state.desc,
        swiftui: translated?.swiftui ?? state.swiftui ?? '',
        uikit: translated?.uikit ?? state.uikit ?? '',
      }
    }),
    api: (entry.api ?? []).map((api, index) => {
      const translated = localized.api?.[index]
      return {
        term: api.term,
        termEn: translated?.term ?? api.term,
        note: api.note ?? '',
        noteEn: translated?.note ?? api.note ?? '',
        swiftui: translated?.swiftui ?? api.swiftui ?? '',
        uikit: translated?.uikit ?? api.uikit ?? '',
      }
    }),
    url: `${SITE_URL}/entry/${entry.id}`,
    urlEn: `${SITE_URL}/en/entry/${entry.id}`,
  }
}

function indexPlatformEntry(entry) {
  const platformRoot = entry.platform === 'android' ? '/android' : '/harmony'
  const skins = entry.skins ?? []

  return {
    id: entry.id,
    platform: entry.platform,
    skins,
    name: entry.name.en,
    zh: entry.name.zh,
    aliases: unique(entry.aliases ?? []),
    aliasesZh: unique(entry.aliases ?? []),
    aliasesEn: unique(entry.aliases ?? []),
    quote: entry.quote.zh,
    quoteEn: entry.quote.en,
    summary: entry.summary.zh,
    summaryEn: entry.summary.en,
    category: entry.category,
    sub: entry.sub.zh,
    subEn: entry.sub.en,
    tags: unique([...(entry.tags ?? []), entry.platform]),
    states: entry.states.map((state) => ({
      name: state.zh,
      zh: state.zh,
      desc: state.trigger.zh,
      nameEn: state.en,
      descEn: state.trigger.en,
      swiftui: '',
      uikit: '',
    })),
    api: entry.implementation.map((item) => ({
      term: item.symbol,
      termEn: item.symbol,
      note: item.note?.zh ?? item.runtime,
      noteEn: item.note?.en ?? item.runtime,
      swiftui: '',
      uikit: '',
    })),
    url: `${SITE_URL}${platformRoot}/entry/${entry.id}`,
    urlEn: `${SITE_URL}/en${platformRoot}/entry/${entry.id}`,
  }
}

const server = await createServer({
  root,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

try {
  const { entries } = await server.ssrLoadModule('/src/data/index.ts')
  const { localizeEntry } = await server.ssrLoadModule('/src/data/i18n/index.ts')
  const { platformEntries } = await server.ssrLoadModule('/src/platforms/index.ts')

  if (!Array.isArray(entries) || entries.length !== EXPECTED_IOS_COUNT) {
    throw new Error(`Expected ${EXPECTED_IOS_COUNT} iOS entries, got ${entries?.length ?? 0}`)
  }
  if (!Array.isArray(platformEntries) || platformEntries.length === 0) {
    throw new Error('Expected platform entries for Android and HarmonyOS')
  }

  const ids = new Set(entries.map((entry) => entry.id))
  for (const entry of platformEntries) {
    if (ids.has(entry.id)) throw new Error(`Duplicate entry id across platforms: ${entry.id}`)
    ids.add(entry.id)
  }

  const indexEntries = [
    ...entries.map((entry) => indexEntry(entry, localizeEntry)),
    ...platformEntries.map(indexPlatformEntry),
  ]
  const payload = {
    schemaVersion: 1,
    siteUrl: SITE_URL,
    generatedAt: new Date().toISOString(),
    count: indexEntries.length,
    entries: indexEntries,
  }

  mkdirSync(dirname(outputPath), { recursive: true })
  writeFileSync(outputPath, JSON.stringify(payload))

  const bytes = statSync(outputPath).size
  console.log(`生成 ${payload.count} 条词条 → ${relative(root, outputPath)}`)
  console.log(`索引大小 ${bytes} bytes (${(bytes / 1024).toFixed(1)} KB)`)
} finally {
  await server.close()
}
