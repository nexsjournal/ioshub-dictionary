import { execFile } from 'node:child_process'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import path from 'node:path'
import { promisify } from 'node:util'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SKILL_DIR = path.join(ROOT, 'skills/ioshub')
const INDEX_PATH = path.join(ROOT, 'public/ioshub-skill-index.json')
const execFileAsync = promisify(execFile)
const required = [
  'SKILL.md',
  'agents/openai.yaml',
  'ioshub.config.json',
  'scripts/ioshub.mjs',
]

for (const file of required) {
  if (!existsSync(path.join(SKILL_DIR, file))) throw new Error(`缺少文件：skills/ioshub/${file}`)
}

const skill = readFileSync(path.join(SKILL_DIR, 'SKILL.md'), 'utf8')
if (!/^---\nname: ioshub\ndescription: .+\n---\n/.test(skill)) {
  throw new Error('SKILL.md frontmatter 必须包含 name: ioshub 与 description')
}
if (skill.split('\n').length > 120) throw new Error('SKILL.md 超过 120 行')
for (const phrase of ['三层命名', '每轮流程', '查询 resolver', '样式参考', '隐私']) {
  if (!skill.includes(phrase)) throw new Error(`SKILL.md 缺少章节：${phrase}`)
}

const config = JSON.parse(readFileSync(path.join(SKILL_DIR, 'ioshub.config.json'), 'utf8'))
if (config.schemaVersion !== 1) throw new Error('ioshub.config.json schemaVersion 必须为 1')
if (!/^https:\/\//.test(config.siteUrl)) throw new Error('siteUrl 必须使用 HTTPS')
if (!/^https:\/\/github\.com\//.test(config.repositoryUrl)) {
  throw new Error('repositoryUrl 必须指向 GitHub')
}
if (config.skillPath !== 'skills/ioshub') throw new Error('skillPath 必须为 skills/ioshub')

const agent = readFileSync(path.join(SKILL_DIR, 'agents/openai.yaml'), 'utf8')
if (!agent.includes('display_name: "iOSHUB"')) throw new Error('agents/openai.yaml 缺少 iOSHUB 显示名')
if (!agent.includes('allow_implicit_invocation: true')) {
  throw new Error('agents/openai.yaml 必须允许隐式调用')
}

if (!existsSync(INDEX_PATH)) {
  throw new Error('缺少 public/ioshub-skill-index.json，先运行 pnpm gen:skill-index')
}
const index = JSON.parse(readFileSync(INDEX_PATH, 'utf8'))
if (index.schemaVersion !== 1) throw new Error('索引 schemaVersion 必须为 1')
if (!Array.isArray(index.entries) || index.entries.length < 266) {
  throw new Error(`索引词条数不应少于 266，实际为 ${index.entries?.length ?? 0}`)
}
if (index.count !== index.entries.length) throw new Error('索引 count 与 entries 不一致')
const platformCounts = { ios: 0, android: 0, harmony: 0 }
for (const entry of index.entries) {
  for (const key of ['id', 'name', 'zh', 'summary', 'summaryEn', 'url', 'urlEn']) {
    if (typeof entry[key] !== 'string' || !entry[key]) {
      throw new Error(`索引 ${entry.id ?? '<unknown>'} 缺少 ${key}`)
    }
  }
  if (!(entry.platform in platformCounts)) {
    throw new Error(`索引 ${entry.id} 的 platform 无效`)
  }
  platformCounts[entry.platform] += 1
}
if (platformCounts.ios !== 266) throw new Error(`iOS 词条数应为 266，实际为 ${platformCounts.ios}`)
if (platformCounts.android === 0 || platformCounts.harmony === 0) {
  throw new Error('索引缺少 Android 或 HarmonyOS 词条')
}

const resolver = path.join(SKILL_DIR, 'scripts/ioshub.mjs')
const help = await execFileAsync(process.execPath, [resolver, '--help'], { encoding: 'utf8' })
if (!help.stdout.includes('iOSHUB terminology resolver')) throw new Error('resolver 帮助信息不正确')
if (!help.stdout.includes('Defaults to 1')) throw new Error('resolver 默认 limit 不是 1')

let indexRequests = 0
const server = createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`)
  if (url.pathname !== '/ioshub-skill-index.json') {
    response.statusCode = 404
    response.end('not found')
    return
  }
  indexRequests += 1
  const body = readFileSync(INDEX_PATH)
  response.setHeader('Content-Type', 'application/json')
  response.end(body)
})

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
try {
  const address = server.address()
  const siteUrl = `http://127.0.0.1:${address.port}`
  const { stdout } = await execFileAsync(
    process.execPath,
    [
      resolver,
      'resolve',
      '--query',
      'navigation bar',
      '--query',
      '顶部应用栏',
      '--query',
      'harmony navigation',
      '--compact',
      '--site-url',
      siteUrl,
    ],
    { encoding: 'utf8' },
  )
  const batch = JSON.parse(stdout)
  if (batch.mode !== 'compact' || batch.results?.length !== 3) {
    throw new Error('resolver 批量查询输出不正确')
  }
  if (batch.results[0].candidates[0]?.id !== 'navigation-bar') {
    throw new Error('navigation bar 未解析到 navigation-bar')
  }
  if (batch.results[1].candidates[0]?.platform !== 'android') {
    throw new Error('顶部应用栏未解析到 Android 词条')
  }
  if (batch.results[2].candidates[0]?.platform !== 'harmony') {
    throw new Error('harmony navigation 未解析到 HarmonyOS 词条')
  }
  if (indexRequests !== 1) throw new Error(`resolver 应只请求一次索引，实际 ${indexRequests} 次`)
} finally {
  await new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())))
}

const size = statSync(INDEX_PATH).size
process.stdout.write(
  `iOSHUB Skill 检查通过：${index.entries.length} 条词条索引 ${(size / 1024).toFixed(1)} KB，resolver 跨平台查询正常。\n`,
)
