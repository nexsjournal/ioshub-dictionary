import { demoEnAll } from '../data/i18n/demo'

const exact = new Map(Object.entries(demoEnAll))

const dynamicPatterns: Array<[RegExp, (match: RegExpMatchArray) => string]> = [
  [/^界面\s+(.+)$/, (match) => `Interface ${match[1]}`],
  [/^父 isOn = (.+)$/, (match) => `Parent isOn = ${match[1]}`],
  [/^第\s+(\d+)\s+页$/, (match) => `Page ${match[1]}`],
  [/^(\d+)\s+级$/, (match) => `Level ${match[1]}`],
]

export function translateDemoString(value: string) {
  const trimmed = value.trim()
  if (!trimmed) return value

  let direct = exact.get(trimmed)
  if (!direct) {
    for (const [pattern, format] of dynamicPatterns) {
      const match = trimmed.match(pattern)
      if (match) {
        direct = format(match)
        break
      }
    }
  }
  if (!direct) return value

  const start = value.match(/^\s*/)?.[0] ?? ''
  const end = value.match(/\s*$/)?.[0] ?? ''
  return `${start}${direct}${end}`
}
