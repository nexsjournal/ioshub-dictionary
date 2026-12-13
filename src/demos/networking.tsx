/**
 * 前后端通信分类的 demo。
 * 统一风格：左边 App 端方块 → 中间传输通道 → 右边服务端方块，
 * 用小方块 + 箭头 + Code 标 API 名；循环动画只用在"数据在流动"的地方（0% 帧必须静止可读）。
 */
import { useState } from 'react'
import { Bell, Cloud, Database, Lock, RefreshCw, Server, Smartphone, Wifi, WifiOff } from 'lucide-react'
import { Caption, Code, Layer, Pill, ios } from './kit'
import { useLocale } from '../lib/useLocale'
import { translateDemoString } from '../lib/demoText'

/* ── 通用小件 ─────────────────────────────────────── */

/** 在点、连字符与 camelCase 前提供自然换行点，避免长 API 名从中间硬断 */
function Breakable({ text }: { text: string }) {
  const { locale } = useLocale()
  const characters = [...(locale === 'en' ? translateDemoString(text) : text)]
  const parts: React.ReactNode[] = []
  characters.forEach((character, index) => {
    if (index > 0) {
      const previous = characters[index - 1]
      const naturalBreak =
        (previous === '.' || previous === '-' || previous === ':') && character !== ' '
      const camelBreak = /[a-z]/.test(previous) && /[A-Z]/.test(character)
      if (naturalBreak || camelBreak) parts.push(<wbr key={`wbr-${index}`} />)
    }
    parts.push(character)
  })
  return <>{parts}</>
}

function Node({
  label,
  sub,
  tint = ios.blue,
  icon,
  w = 96,
}: {
  label: string
  sub?: string
  tint?: string
  icon?: React.ReactNode
  w?: number
}) {
  return (
    <div
      style={{
        width: w,
        minWidth: 0,
        boxSizing: 'border-box',
        padding: '9px 8px',
        borderRadius: 12,
        background: `color-mix(in srgb, ${tint} 12%, #fff)`,
        border: `1px solid color-mix(in srgb, ${tint} 30%, #fff)`,
        color: `color-mix(in srgb, ${tint} 80%, #000)`,
        fontFamily: '-apple-system, "PingFang SC", system-ui, sans-serif',
        textAlign: 'center',
        display: 'grid',
        gap: 3,
        justifyItems: 'center',
      }}
    >
      {icon}
      <div
        style={{
          maxWidth: '100%',
          fontSize: 12.5,
          fontWeight: 600,
          lineHeight: '16px',
          overflowWrap: 'anywhere',
        }}
      >
        <Breakable text={label} />
      </div>
      {sub ? (
        <div
          style={{
            maxWidth: '100%',
            fontSize: 10,
            lineHeight: '13px',
            opacity: 0.75,
            overflowWrap: 'anywhere',
          }}
        >
          <Breakable text={sub} />
        </div>
      ) : null}
    </div>
  )
}

/** 传输通道：一条线 + 方向箭头 + 标签 */
function Pipe({
  label,
  w = 88,
  dashed = false,
  tint = ios.gray3,
}: {
  label?: string
  w?: number
  dashed?: boolean
  tint?: string
}) {
  return (
    <div style={{ width: w, display: 'grid', gap: 4, justifyItems: 'center' }}>
      <svg width={w} height={14} viewBox={`0 0 ${w} 14`} aria-hidden>
        <line
          x1={2}
          y1={7}
          x2={w - 10}
          y2={7}
          stroke={tint}
          strokeWidth={1.6}
          strokeDasharray={dashed ? '5 5' : undefined}
          className={dashed ? 'demo-loop-dash' : undefined}
        />
        <path d={`M${w - 11} 2 L${w - 2} 7 L${w - 11} 12 Z`} fill={tint} />
      </svg>
      {label ? (
        <span
          style={{
            maxWidth: '100%',
            fontSize: 10.5,
            lineHeight: '13px',
            color: '#8a8f99',
            textAlign: 'center',
            overflowWrap: 'anywhere',
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  )
}

/** 流动的小数据包 */
function Packet({ travel = 88, tint = ios.orange, delay = 0 }: { travel?: number; tint?: string; delay?: number }) {
  return (
    <span
      className="demo-loop-packet"
      style={
        {
          position: 'absolute',
          left: 0,
          top: '50%',
          marginTop: -5,
          width: 10,
          height: 10,
          borderRadius: 3,
          background: tint,
          '--demo-travel': `${travel}px`,
          animationDelay: `${delay}ms`,
        } as React.CSSProperties
      }
    />
  )
}

/** 三段式：App → 通道 → 服务端 */
function Trip({
  left,
  right,
  pipe,
  flow = false,
  w = 320,
}: {
  left: React.ReactNode
  right: React.ReactNode
  pipe?: string
  flow?: boolean
  w?: number
}) {
  return (
    <div
      style={{
        width: w,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 6,
        fontFamily: '-apple-system, "PingFang SC", system-ui, sans-serif',
      }}
    >
      {left}
      <div style={{ position: 'relative' }}>
        <Pipe label={pipe} w={w - 210} />
        {flow ? <Packet travel={w - 210} /> : null}
      </div>
      {right}
    </div>
  )
}

function Box({ children, w = 320 }: { children: React.ReactNode; w?: number }) {
  return (
    <div
      style={{
        width: w,
        display: 'grid',
        gap: 10,
        justifyItems: 'center',
        fontFamily: '-apple-system, "PingFang SC", system-ui, sans-serif',
      }}
    >
      {children}
    </div>
  )
}

function Line({ children, tint = ios.gray }: { children: React.ReactNode; tint?: string }) {
  return <div style={{ fontSize: 11.5, lineHeight: '16px', color: tint }}>{children}</div>
}

const mono = { fontFamily: '"SF Mono", ui-monospace, Menlo, monospace', fontSize: 11 }

/* ── 词条 demo ────────────────────────────────────── */

export const demos = {
  'url-session': () => (
    <Box>
      <Trip
        left={<Node label="App" sub="URLSession.shared" icon={<Smartphone size={16} />} />}
        right={<Node label="服务端" sub="https://api" tint={ios.green} icon={<Server size={16} />} />}
        pipe="data(for:)"
        flow
      />
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
        {['dataTask', 'downloadTask', 'uploadTask', 'webSocketTask'].map((t) => (
          <Pill key={t} tint={ios.indigo}>
            {t}
          </Pill>
        ))}
      </div>
      <Caption>URLSession 管理一组 task · 返回 (Data, URLResponse) · 状态码要自己判断</Caption>
    </Box>
  ),

  'url-request': () => (
    <Box>
      <div
        style={{
          width: 300,
          borderRadius: 12,
          border: `1px solid ${ios.gray4}`,
          background: '#fff',
          padding: '10px 12px',
          display: 'grid',
          gap: 6,
          ...mono,
          color: '#3a3a3c',
        }}
      >
        <div>
          <b style={{ color: ios.blue }}>POST</b> /v1/users
        </div>
        <div style={{ color: ios.label2 }}>Content-Type: application/json</div>
        <div style={{ color: ios.label2 }}>Authorization: Bearer eyJ…</div>
        <div style={{ color: ios.label2 }}>timeoutInterval: 15</div>
      </div>
      <Caption>URLRequest = 这一次请求的描述（URL / method / header / body / 超时 / 缓存策略）</Caption>
    </Box>
  ),

  'http-method': () => (
    <Box>
      <div style={{ display: 'grid', gap: 6, width: 300 }}>
        {[
          { m: 'GET', d: '读 · 可缓存 · 不改状态', tint: ios.blue },
          { m: 'POST', d: '建 · 不幂等 · 重试会重复', tint: ios.orange },
          { m: 'PUT', d: '整体替换 · 幂等', tint: ios.indigo },
          { m: 'PATCH', d: '局部改 · 只传要改的字段', tint: ios.teal },
          { m: 'DELETE', d: '删 · 幂等', tint: ios.red },
        ].map((x) => (
          <div key={x.m} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                ...mono,
                width: 56,
                textAlign: 'center',
                padding: '3px 0',
                borderRadius: 6,
                background: `color-mix(in srgb, ${x.tint} 14%, #fff)`,
                color: x.tint,
                fontWeight: 700,
              }}
            >
              {x.m}
            </span>
            <span style={{ fontSize: 12, color: ios.label2 }}>{x.d}</span>
          </div>
        ))}
      </div>
      <Caption>method 描述"对资源做什么" · iOS 侧不校验，写错服务端照样收到</Caption>
    </Box>
  ),

  'status-code': () => (
    <Box>
      <div style={{ display: 'grid', gap: 6, width: 300 }}>
        {[
          { c: '200', d: '成功', tint: ios.green },
          { c: '204', d: '成功但没有 body', tint: ios.green },
          { c: '304', d: '缓存命中（不是错误）', tint: ios.teal },
          { c: '401', d: '登录失效 → 刷 token', tint: ios.orange },
          { c: '429', d: '限流 → 读 Retry-After', tint: ios.orange },
          { c: '500', d: '服务端问题 → 可退避重试', tint: ios.red },
        ].map((x) => (
          <div key={x.c} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                ...mono,
                width: 40,
                textAlign: 'center',
                padding: '3px 0',
                borderRadius: 6,
                background: `color-mix(in srgb, ${x.tint} 14%, #fff)`,
                color: x.tint,
                fontWeight: 700,
              }}
            >
              {x.c}
            </span>
            <span style={{ fontSize: 12, color: ios.label2 }}>{x.d}</span>
          </div>
        ))}
      </div>
      <Caption>URLSession 不会因为 4xx/5xx 抛错 · 状态码必须自己判断</Caption>
    </Box>
  ),

  'request-header': () => (
    <Box>
      <div
        style={{
          width: 300,
          borderRadius: 12,
          background: '#fff',
          border: `1px solid ${ios.gray4}`,
          padding: '10px 12px',
          display: 'grid',
          gap: 5,
          ...mono,
        }}
      >
        {[
          ['Content-Type', 'application/json'],
          ['Authorization', 'Bearer eyJ…'],
          ['Accept', 'application/json'],
          ['Accept-Language', 'zh-CN'],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', gap: 8, fontSize: 11 }}>
            <span style={{ color: ios.blue, flex: '0 0 108px' }}>{k}</span>
            <span style={{ color: ios.label2 }}>{v}</span>
          </div>
        ))}
      </div>
      <Caption>header 是全局约定 · 服务端不看就等于没传</Caption>
    </Box>
  ),

  'query-parameters': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ ...mono, fontSize: 11.5, color: ios.label2, textAlign: 'center' }}>
          /search<b style={{ color: ios.blue }}>?</b>q=iOS%2027<b style={{ color: ios.blue }}>&amp;</b>page=2
        </div>
        <div style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
          <Code>URLComponents</Code>
          <Code>URLQueryItem(name: "q", value: "iOS 27")</Code>
        </div>
      </div>
      <Caption>用 URLComponents 拼 query · 不要手拼字符串（中文 / & / = 会炸）</Caption>
    </Box>
  ),

  timeout: () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Pill tint={ios.orange}>timeoutIntervalForRequest</Pill>
          <Line>两个包之间</Line>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Pill tint={ios.indigo}>timeoutIntervalForResource</Pill>
          <Line>整个传输</Line>
        </div>
        <div style={{ height: 6, borderRadius: 999, background: ios.gray5, overflow: 'hidden' }}>
          <div className="demo-loop-shimmer" style={{ height: '100%', width: '62%', background: `linear-gradient(90deg, ${ios.orange}, ${ios.red})` }} />
        </div>
      </div>
      <Caption>默认 60s · 普通接口 10–20s · 超时后一定要收掉 loading 态</Caption>
    </Box>
  ),

  'cancel-request': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Node label="页面" sub="onDisappear" icon={<Smartphone size={15} />} w={92} />
          <Pipe label="task.cancel()" w={96} dashed tint={ios.red} />
          <Node label="在途请求" sub="已断开" tint={ios.gray} w={92} />
        </div>
        <Code>Task { } → task.cancel() → CancellationError</Code>
      </div>
      <Caption>页面销毁取消在途请求 · 取消不是错误，别弹提示</Caption>
    </Box>
  ),

  codable: () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div
          style={{
            ...mono,
            fontSize: 11,
            borderRadius: 10,
            background: '#fff',
            border: `1px solid ${ios.gray4}`,
            padding: '8px 10px',
            color: ios.label2,
            lineHeight: 1.6,
          }}
        >
          {`{ "id": 7, "display_name": "iOS 27", "created_at": "2026-06-08" }`}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Code>struct User: Codable</Code>
          <span style={{ color: ios.gray2 }}>⇄</span>
          <Code>JSONDecoder()</Code>
        </div>
      </div>
      <Caption>Codable = Encodable + Decodable · 字段对不上写 CodingKeys</Caption>
    </Box>
  ),

  'json-encoding-decoding': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Node label="Data" sub="字节" tint={ios.gray} w={84} />
          <Pipe label="decode / encode" w={104} />
          <Node label="Model" sub="Codable" tint={ios.green} w={84} />
        </div>
        <Code>try JSONDecoder().decode(User.self, from: data)</Code>
        <Line>失败时 error 带 codingPath，直接看出哪个字段炸了</Line>
      </div>
      <Caption>新代码一律用 JSONEncoder / JSONDecoder，别用 JSONSerialization</Caption>
    </Box>
  ),

  'json-decoder-strategy': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 6 }}>
        {[
          ['keyDecodingStrategy', '.convertFromSnakeCase'],
          ['dateDecodingStrategy', '.iso8601'],
          ['dataDecodingStrategy', '.base64'],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ ...mono, fontSize: 10.5, color: ios.blue, flex: '0 0 132px' }}>{k}</span>
            <Code>{v}</Code>
          </div>
        ))}
        <Line tint={ios.orange}>注意：userID → user_id 这类缩写字段仍要写 CodingKeys</Line>
      </div>
      <Caption>解码策略省掉手写映射 · 但全局策略与局部 CodingKeys 会打架</Caption>
    </Box>
  ),

  'rest-api': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 5 }}>
        {[
          ['GET', '/users/7', '200'],
          ['POST', '/users', '201'],
          ['PATCH', '/users/7', '200'],
          ['DELETE', '/users/7', '204'],
        ].map(([m, p, c]) => (
          <div key={m + p} style={{ display: 'flex', alignItems: 'center', gap: 8, ...mono, fontSize: 11 }}>
            <span style={{ width: 48, color: ios.blue, fontWeight: 700 }}>{m}</span>
            <span style={{ flex: 1, color: ios.label }}>{p}</span>
            <span style={{ color: ios.green }}>{c}</span>
          </div>
        ))}
      </div>
      <Caption>URL 表示资源 · method 表示动作 · 状态码表示结果</Caption>
    </Box>
  ),

  graphql: () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div
          style={{
            ...mono,
            fontSize: 11,
            borderRadius: 10,
            background: '#fff',
            border: `1px solid ${ios.gray4}`,
            padding: '8px 10px',
            color: ios.label2,
            lineHeight: 1.6,
          }}
        >
          {`query { user(id: 7) { name avatar posts(first: 10) { title } } }`}
        </div>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <Pill tint={ios.purple}>一个端点</Pill>
          <Pill tint={ios.orange}>字段自选</Pill>
          <Pill tint={ios.gray}>难缓存</Pill>
        </div>
      </div>
      <Caption>GraphQL 只是"另一种请求格式" · 错误常放在 200 的 errors 字段里</Caption>
    </Box>
  ),

  websocket: () => (
    <Box>
      <Trip
        left={<Node label="App" sub="webSocketTask" icon={<Smartphone size={16} />} />}
        right={<Node label="服务端" sub="ws://" tint={ios.green} icon={<Server size={16} />} />}
        pipe="全双工长连接"
        flow
      />
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Pill tint={ios.teal}>send(.string)</Pill>
        <Pill tint={ios.indigo}>receive()</Pill>
        <Pill tint={ios.orange}>心跳</Pill>
        <Pill tint={ios.red}>断线重连</Pill>
      </div>
      <Caption>谁有数据谁直接推 · 不保证送达，要自己做 ack 与去重</Caption>
    </Box>
  ),

  'server-sent-events': () => (
    <Box>
      <Trip
        left={<Node label="App" sub="bytes(for:)" icon={<Smartphone size={16} />} />}
        right={<Node label="服务端" sub="text/event-stream" tint={ios.green} icon={<Server size={16} />} />}
        pipe="单向流"
        flow
      />
      <div style={{ ...mono, fontSize: 11, color: ios.label2, textAlign: 'center' }}>
        data: {`{"delta":"你"}`}
        <br />
        data: {`{"delta":"好"}`}
      </div>
      <Caption>SSE = 一条不结束的 HTTP 响应 · 适合 AI 流式输出</Caption>
    </Box>
  ),

  polling: () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Node label="App" sub="定时问" icon={<Smartphone size={15} />} w={84} />
          <Pipe label="每 15s" w={108} dashed />
          <Node label="服务端" sub="没变化" tint={ios.gray} w={84} />
        </div>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Pill tint={ios.gray}>实现最简单</Pill>
          <Pill tint={ios.orange}>空请求多</Pill>
          <Pill tint={ios.red}>烧电</Pill>
        </div>
      </div>
      <Caption>能用 WebSocket / SSE / 推送就别轮询 · 页面不可见时暂停</Caption>
    </Box>
  ),

  grpc: () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div
          style={{
            ...mono,
            fontSize: 11,
            borderRadius: 10,
            background: '#fff',
            border: `1px solid ${ios.gray4}`,
            padding: '8px 10px',
            color: ios.label2,
            lineHeight: 1.6,
          }}
        >
          {`service UserService { rpc GetUser (UserID) returns (User); }`}
        </div>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <Pill tint={ios.indigo}>HTTP/2</Pill>
          <Pill tint={ios.teal}>Protobuf</Pill>
          <Pill tint={ios.orange}>代码生成</Pill>
        </div>
      </div>
      <Caption>proto 变更后要重新生成代码 · 不走 URLSession 体系</Caption>
    </Box>
  ),

  'multipart-upload': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Layer
              key={i}
              label={`#${i}`}
              w={44}
              h={30}
              radius={6}
              tint={i === 3 ? ios.orange : ios.blue}
              style={{ fontSize: 11 }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <Pill tint={ios.red}>#3 失败</Pill>
          <Pill tint={ios.green}>只重传 #3</Pill>
        </div>
        <Code>uploadTask(with: request, fromFile: url)</Code>
      </div>
      <Caption>分片上传才支持断点续传 · 别把大文件读进内存</Caption>
    </Box>
  ),

  'download-task': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ height: 8, borderRadius: 999, background: ios.gray5, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '58%', background: ios.blue }} />
        </div>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Pill tint={ios.blue}>downloadTask</Pill>
          <Pill tint={ios.orange}>cancel → resumeData</Pill>
          <Pill tint={ios.green}>续传</Pill>
        </div>
        <Line>下载完给的是临时文件 URL，要自己移进沙盒</Line>
      </div>
      <Caption>要"杀 App 还能续传"必须用 background session</Caption>
    </Box>
  ),

  pagination: () => {
    const [page, setPage] = useState(1)
    return (
      <Box>
        <div style={{ width: 300, display: 'grid', gap: 8 }}>
          <div style={{ display: 'grid', gap: 5 }}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  height: 26,
                  borderRadius: 8,
                  background: ios.gray6,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 10px',
                  fontSize: 11.5,
                  color: ios.label2,
                }}
              >
                第 {page} 页 · 第 {i} 条
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center' }}>
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              style={{
                height: 26,
                padding: '0 10px',
                borderRadius: 8,
                background: ios.gray6,
                fontSize: 11.5,
                color: ios.label,
              }}
            >
              上一页
            </button>
            <span style={{ ...mono, fontSize: 11, color: ios.label2 }}>?page={page}&amp;limit=20</span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(5, p + 1))}
              style={{
                height: 26,
                padding: '0 10px',
                borderRadius: 8,
                background: ios.blue,
                fontSize: 11.5,
                color: '#fff',
              }}
            >
              下一页
            </button>
          </div>
        </div>
        <Caption>页码分页实现简单 · 数据增删时会重复或漏</Caption>
      </Box>
    )
  },

  'cursor-pagination': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Layer label="… 40" w={64} h={26} radius={6} tint={ios.gray} style={{ fontSize: 11 }} />
          <Pill tint={ios.blue}>after = id40</Pill>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Layer label="41" w={64} h={26} radius={6} tint={ios.blue} style={{ fontSize: 11 }} />
          <Pill tint={ios.green}>下一页起点</Pill>
        </div>
        <Line>中间插入一条也不会错位，因为定位用的是 id 不是偏移量</Line>
      </div>
      <Caption>游标分页：?after=&lt;上一页最后一条 id&gt; · 信息流首选</Caption>
    </Box>
  ),

  'cache-control': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 6 }}>
        {[
          ['max-age=3600', '时长内直接用缓存', ios.green],
          ['no-cache', '每次要问（配合 ETag）', ios.orange],
          ['no-store', '完全不落盘', ios.red],
        ].map(([h, d, t]) => (
          <div key={h as string} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ ...mono, fontSize: 10.5, color: t as string, flex: '0 0 96px' }}>{h}</span>
            <span style={{ fontSize: 12, color: ios.label2 }}>{d}</span>
          </div>
        ))}
        <Code>.returnCacheDataElseLoad</Code>
      </div>
      <Caption>服务端说能缓存 URLCache 才会复用 · 接口数据别和图片共用缓存</Caption>
    </Box>
  ),

  etag: () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <Trip
          left={<Node label="App" sub='If-None-Match: "v7"' icon={<Smartphone size={15} />} w={104} />}
          right={<Node label="服务端" sub="304 无 body" tint={ios.teal} icon={<Server size={15} />} w={104} />}
          pipe="省流量不省请求"
        />
        <Line>304 不是错误 · URLSession 会自动用缓存填 body</Line>
      </div>
      <Caption>协商缓存：服务端给版本标识，没变就回 304</Caption>
    </Box>
  ),

  'offline-cache': () => {
    const [online, setOnline] = useState(false)
    return (
      <Box>
        <div style={{ width: 300, display: 'grid', gap: 8 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 10px',
              borderRadius: 10,
              background: online ? '#E8FFEA' : '#FFF1F0',
              color: online ? ios.green : ios.red,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {online ? <Wifi size={15} /> : <WifiOff size={15} />}
            {online ? '有网 · 已刷新' : '无网 · 显示缓存'}
            <button
              type="button"
              onClick={() => setOnline((v) => !v)}
              style={{
                marginLeft: 'auto',
                height: 22,
                padding: '0 8px',
                borderRadius: 6,
                background: '#fff',
                fontSize: 11,
                color: ios.label,
              }}
            >
              切换
            </button>
          </div>
          <div style={{ display: 'grid', gap: 4 }}>
            {['本地缓存', '立即上屏', '网络更新'].map((t, i) => (
              <div
                key={t}
                style={{
                  height: 26,
                  borderRadius: 8,
                  background: i === 1 ? '#EAF2FF' : ios.gray6,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 10px',
                  fontSize: 11.5,
                  color: i === 1 ? ios.blue : ios.label2,
                }}
              >
                {i + 1}. {t}
              </div>
            ))}
          </div>
        </div>
        <Caption>UI 永远读本地，网络只负责更新本地 · 记得标"最后更新于"</Caption>
      </Box>
    )
  },

  'retry-backoff': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 6 }}>
        {[
          ['第 1 次', '1s', 44],
          ['第 2 次', '2s', 78],
          ['第 3 次', '4s', 132],
        ].map(([n, d, w]) => (
          <div key={n as string} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 11.5, color: ios.label2, flex: '0 0 46px' }}>{n}</span>
            <div style={{ width: w as number, height: 10, borderRadius: 999, background: ios.orange, opacity: 0.75 }} />
            <span style={{ ...mono, fontSize: 11, color: ios.orange }}>{d}</span>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <Pill tint={ios.green}>超时 / 5xx 重试</Pill>
          <Pill tint={ios.red}>4xx 不重试</Pill>
          <Pill tint={ios.indigo}>加 jitter</Pill>
        </div>
      </div>
      <Caption>没有抖动，重试风暴会把刚恢复的服务端再打挂</Caption>
    </Box>
  ),

  'rate-limit': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Pill tint={ios.orange} solid>
            429
          </Pill>
          <Code>Retry-After: 30</Code>
        </div>
        <div style={{ display: 'grid', gap: 4 }}>
          {['读取 Retry-After', '等待 30s', '再发一次'].map((t, i) => (
            <div
              key={t}
              style={{
                height: 24,
                borderRadius: 8,
                background: ios.gray6,
                display: 'flex',
                alignItems: 'center',
                padding: '0 10px',
                fontSize: 11.5,
                color: ios.label2,
              }}
            >
              {i + 1}. {t}
            </div>
          ))}
        </div>
      </div>
      <Caption>429 不是普通失败 · 立刻重试只会越试越被封</Caption>
    </Box>
  ),

  'error-handling-network': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 5 }}>
        {[
          ['.notConnectedToInternet', '离线态 · 读缓存', ios.gray],
          ['.timedOut', '网络慢 · 给重试', ios.orange],
          ['401', '刷 token / 跳登录', ios.orange],
          ['5xx', '稍后再试', ios.red],
          ['DecodingError', '属于 bug · 上报', ios.purple],
        ].map(([c, d, t]) => (
          <div key={c as string} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ ...mono, fontSize: 10.5, color: t as string, flex: '0 0 132px' }}>{c}</span>
            <span style={{ fontSize: 12, color: ios.label2 }}>{d}</span>
          </div>
        ))}
      </div>
      <Caption>URLError（网络层）与 HTTP 状态码是两套，要分开处理</Caption>
    </Box>
  ),

  'idempotency-key': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
          <Pill tint={ios.indigo}>Idempotency-Key: A1F2</Pill>
        </div>
        <div style={{ display: 'grid', gap: 4 }}>
          {['点支付 → 生成 A1F2', '超时重试 → 复用 A1F2', '服务端识别重复 → 只扣一次'].map((t) => (
            <div
              key={t}
              style={{
                height: 24,
                borderRadius: 8,
                background: t.includes('只扣一次') ? '#E8FFEA' : ios.gray6,
                color: t.includes('只扣一次') ? ios.green : ios.label2,
                display: 'flex',
                alignItems: 'center',
                padding: '0 10px',
                fontSize: 11.5,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
      <Caption>key 在"用户意图"那一刻生成，重试时复用同一个</Caption>
    </Box>
  ),

  'network-monitor': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <Node label="Wi-Fi" sub=".wifi" tint={ios.blue} icon={<Wifi size={15} />} w={86} />
          <Node label="蜂窝" sub=".cellular" tint={ios.teal} icon={<Smartphone size={15} />} w={86} />
          <Node label="无网络" sub=".unsatisfied" tint={ios.gray} icon={<WifiOff size={15} />} w={86} />
        </div>
        <Code>NWPathMonitor().pathUpdateHandler</Code>
        <Line>只说明"有没有路"，不代表你的域名能解析</Line>
      </div>
      <Caption>别用它替代错误处理 · 回调不要放主线程</Caption>
    </Box>
  ),

  'push-notification': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Node label="App" sub="device token" icon={<Smartphone size={15} />} w={88} />
          <Pipe label="上报 token" w={104} />
          <Node label="服务端" sub="调 APNs" tint={ios.green} icon={<Server size={15} />} w={88} />
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 10px',
            borderRadius: 12,
            background: '#fff',
            border: `1px solid ${ios.gray4}`,
            fontSize: 12,
            color: ios.label,
          }}
        >
          <Bell size={15} color={ios.orange} />
          你有一条新消息
        </div>
      </div>
      <Caption>token 会变，每次启动都要重新上报 · 用户可能关掉推送</Caption>
    </Box>
  ),

  apns: () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <Node label=".p8 密钥" sub="推荐 · 管所有 App" tint={ios.green} w={132} />
          <Node label=".p12 证书" sub="老方案" tint={ios.gray} w={132} />
        </div>
        <div
          style={{
            ...mono,
            fontSize: 10.5,
            borderRadius: 10,
            background: '#fff',
            border: `1px solid ${ios.gray4}`,
            padding: '8px 10px',
            color: ios.label2,
            lineHeight: 1.6,
          }}
        >
          {`aps: { alert: "…", badge: 1, sound: "default" }`}
        </div>
        <Line tint={ios.orange}>sandbox 与 production 的 token 不通用</Line>
      </div>
      <Caption>payload 超过 4KB 会被直接丢弃</Caption>
    </Box>
  ),

  'silent-push': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <Trip
          left={<Node label="服务端" sub='content-available: 1' tint={ios.green} icon={<Server size={15} />} w={118} />}
          right={<Node label="App" sub="后台唤醒" icon={<Smartphone size={15} />} w={96} />}
          pipe="不弹通知"
        />
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Pill tint={ios.gray}>不打扰用户</Pill>
          <Pill tint={ios.red}>不保证送达</Pill>
          <Pill tint={ios.orange}>限时完成</Pill>
        </div>
      </div>
      <Caption>当"尽力而为"的同步触发器，别当可靠通道</Caption>
    </Box>
  ),

  'background-task': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
          <Node label="注册" sub="BGTaskScheduler" tint={ios.indigo} w={96} />
          <Pipe label="系统决定何时" w={96} dashed />
          <Node label="执行" sub="setTaskCompleted" tint={ios.green} w={96} />
        </div>
        <Code>BGTaskSchedulerPermittedIdentifiers</Code>
        <Line>时间完全由系统决定 · 只能做锦上添花的同步</Line>
      </div>
      <Caption>不声明 PermittedIdentifiers，注册直接失败</Caption>
    </Box>
  ),

  'background-url-session': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <Trip
          left={<Node label="App" sub="挂起 / 被杀" icon={<Smartphone size={15} />} w={96} />}
          right={<Node label="系统进程" sub="继续传" tint={ios.indigo} icon={<Cloud size={15} />} w={96} />}
          pipe="identifier 固定"
          flow
        />
        <Code>URLSessionConfiguration.background(withIdentifier:)</Code>
        <Line>必须从文件发起上传（fromFile），不能是内存 Data</Line>
      </div>
      <Caption>完成后系统唤醒 App，delegate 回调在重启后到达</Caption>
    </Box>
  ),

  'bearer-token': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div
          style={{
            ...mono,
            fontSize: 11,
            borderRadius: 10,
            background: '#fff',
            border: `1px solid ${ios.gray4}`,
            padding: '8px 10px',
            color: ios.label2,
          }}
        >
          Authorization: Bearer eyJhbGciOi…
        </div>
        <div style={{ display: 'grid', gap: 4 }}>
          {['access token 过期', 'refresh token 换新', '重放原请求'].map((t, i) => (
            <div
              key={t}
              style={{
                height: 24,
                borderRadius: 8,
                background: ios.gray6,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '0 10px',
                fontSize: 11.5,
                color: ios.label2,
              }}
            >
              <RefreshCw size={11} />
              {i + 1}. {t}
            </div>
          ))}
        </div>
        <Line tint={ios.orange}>token 存 Keychain，不要存 UserDefaults</Line>
      </div>
      <Caption>多个请求同时 401 要只刷一次，否则互相覆盖 token</Caption>
    </Box>
  ),

  'oauth-flow': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 6 }}>
        {[
          ['1. 跳授权页', 'ASWebAuthenticationSession'],
          ['2. 用户同意', '回调 URL scheme'],
          ['3. 拿 code', 'state 校验防 CSRF'],
          ['4. 换 token', '授权码 + PKCE'],
        ].map(([t, api]) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12, color: ios.label, flex: '0 0 96px' }}>{t}</span>
            <Code>{api}</Code>
          </div>
        ))}
      </div>
      <Caption>App 全程不碰用户密码 · 别用 WKWebView 跑授权页</Caption>
    </Box>
  ),

  keychain: () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <Node label="Keychain" sub="加密 · 几 KB" tint={ios.green} icon={<Lock size={15} />} w={132} />
          <Node label="UserDefaults" sub="明文 · 别放密钥" tint={ios.red} icon={<Database size={15} />} w={132} />
        </div>
        <Code>kSecAttrAccessibleAfterFirstUnlock</Code>
        <Line>卸载 App 后条目可能仍保留 · 换账号时要清</Line>
      </div>
      <Caption>小数据专用，不能当数据库用</Caption>
    </Box>
  ),

  'certificate-pinning': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <Trip
          left={<Node label="App" sub="内置指纹" icon={<Lock size={15} />} w={92} />}
          right={<Node label="服务端" sub="证书" tint={ios.green} icon={<Server size={15} />} w={92} />}
          pipe="指纹不匹配就断"
        />
        <Code>urlSession(_:didReceive:completionHandler:)</Code>
        <Line tint={ios.orange}>证书轮换会炸，必须准备备用指纹</Line>
      </div>
      <Caption>Debug 构建不启用，否则抓不到包</Caption>
    </Box>
  ),

  ats: () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 6 }}>
        {[
          ['HTTPS（默认）', '放行', ios.green],
          ['NSExceptionDomains', '按域名单独放行', ios.orange],
          ['NSAllowsLocalNetworking', '本地调试用', ios.blue],
          ['NSAllowsArbitraryLoads', '全局放行 · 审核会问', ios.red],
        ].map(([k, d, t]) => (
          <div key={k as string} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ ...mono, fontSize: 10.5, color: t as string, flex: '0 0 150px' }}>{k}</span>
            <span style={{ fontSize: 11.5, color: ios.label2 }}>{d}</span>
          </div>
        ))}
      </div>
      <Caption>明文 HTTP 必须在 Info.plist 显式放行</Caption>
    </Box>
  ),

  cors: () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <Node label="WKWebView" sub="受同源策略限制" tint={ios.orange} w={132} />
          <Node label="URLSession" sub="不受 CORS 限制" tint={ios.green} w={132} />
        </div>
        <Code>WKScriptMessageHandler → 原生代发请求</Code>
        <Line>带自定义 header 会触发 OPTIONS 预检</Line>
      </div>
      <Caption>CORS 是浏览器的规则，不是 iOS 的限制</Caption>
    </Box>
  ),

  'base-url': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 6 }}>
        {[
          ['dev', 'https://dev.api.example.com', ios.gray],
          ['staging', 'https://staging.api.example.com', ios.orange],
          ['prod', 'https://api.example.com', ios.green],
        ].map(([env, url, t]) => (
          <div key={env as string} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Pill tint={t as string}>{env}</Pill>
            <span style={{ ...mono, fontSize: 10.5, color: ios.label2 }}>{url}</span>
          </div>
        ))}
        <Code>Bundle.main.object(forInfoDictionaryKey: "APIBaseURL")</Code>
      </div>
      <Caption>构建时注入，代码里不写死域名 · 别用 #if DEBUG 硬编码</Caption>
    </Box>
  ),

  'mock-server': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Node label="URLSession" sub="发出的请求" icon={<Smartphone size={15} />} w={104} />
          <Pipe label="被拦截" w={92} dashed tint={ios.orange} />
          <Node label="URLProtocol" sub="返回假数据" tint={ios.orange} w={104} />
        </div>
        <Code>config.protocolClasses = [MyStub.self]</Code>
        <Line tint={ios.red}>只在 Debug / 测试 target 启用</Line>
      </div>
      <Caption>成功、失败、超时三种响应都要覆盖</Caption>
    </Box>
  ),

  'api-key': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <Node label="客户端 key" sub="公开标识 · 可被逆向" tint={ios.orange} w={138} />
          <Node label="服务端密钥" sub="绝不放进 App" tint={ios.green} w={138} />
        </div>
        <Line>打进 App 的任何 key 都能被逆向出来</Line>
      </div>
      <Caption>涉及计费的密钥由服务端代调用</Caption>
    </Box>
  ),

  'feature-flag': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 6 }}>
        {[
          ['新首页', true, ios.green],
          ['AI 助手', false, ios.gray],
          ['实验版结算', false, ios.gray],
        ].map(([name, on, t]) => (
          <div
            key={name as string}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 10px',
              borderRadius: 10,
              background: ios.gray6,
              fontSize: 12,
              color: ios.label,
            }}
          >
            {name}
            <span
              style={{
                marginLeft: 'auto',
                width: 34,
                height: 20,
                borderRadius: 999,
                background: on ? ios.green : ios.gray3,
                position: 'relative',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 2,
                  left: on ? 16 : 2,
                  width: 16,
                  height: 16,
                  borderRadius: 999,
                  background: '#fff',
                }}
              />
            </span>
            <span style={{ fontSize: 10.5, color: t as string }}>{on ? '开' : '关'}</span>
          </div>
        ))}
      </div>
      <Caption>未完成的功能先合主干 · 开关要有清理计划</Caption>
    </Box>
  ),

  'app-store-connect': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 5 }}>
        {['Xcode Archive', '上传构建', 'TestFlight 内测', '提交审核', '发布'].map((t, i) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: 999,
                background: i === 4 ? ios.green : ios.blue,
                color: '#fff',
                fontSize: 10.5,
                fontWeight: 700,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              {i + 1}
            </span>
            <span style={{ fontSize: 12, color: ios.label }}>{t}</span>
          </div>
        ))}
      </div>
      <Caption>CI 用 Fastlane + App Store Connect API，别用个人账号密码硬跑</Caption>
    </Box>
  ),

  'code-signing': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <Node label="证书" sub="身份" tint={ios.blue} w={86} />
          <Node label="App ID" sub="哪个 App" tint={ios.indigo} w={86} />
          <Node label="描述文件" sub="哪些设备" tint={ios.orange} w={86} />
        </div>
        <Code>codesign / xcodebuild -allowProvisioningUpdates</Code>
        <Line tint={ios.orange}>证书过期会导致全公司构建失败</Line>
      </div>
      <Caption>自动签名适合小团队 · CI 通常用手动签名 + 统一凭据</Caption>
    </Box>
  ),

  'provisioning-profile': () => (
    <Box>
      <div style={{ width: 300, display: 'grid', gap: 8 }}>
        <div
          style={{
            borderRadius: 12,
            border: `1px solid ${ios.gray4}`,
            background: '#fff',
            padding: '10px 12px',
            display: 'grid',
            gap: 4,
            fontSize: 11.5,
            color: ios.label2,
          }}
        >
          <div style={{ fontWeight: 600, color: ios.label }}>xxx.mobileprovision</div>
          <div>证书：iPhone Distribution</div>
          <div>App ID：com.example.app</div>
          <div>设备：iPhone A / iPhone B（开发版才有）</div>
          <div>能力：Push · Associated Domains</div>
        </div>
        <Code>security cms -D -i xxx.mobileprovision</Code>
      </div>
      <Caption>能力要在 App ID 和描述文件里同时开启，缺一个就签名失败</Caption>
    </Box>
  ),
} as const
