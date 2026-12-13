/**
 * 底层架构分类的 demo。每个词条一个 key，与 data/entries/architecture.ts 的 entry.demo 对应。
 * 用方块 + 箭头 + Code 标 API，demo-loop-packet 表示数据流动（0% 帧静止可读）。
 */
import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { ArrowRight, Check, Database, FileText, Lock, RefreshCw, Server, Shield, X } from 'lucide-react'
import { Caption, Code, Dot, Layer, Pill, ios } from './kit'

/** 一个带小标题的方格 */
function Cell({
  label,
  children,
  w,
  h,
  bg = '#fff',
}: {
  label?: string
  children?: ReactNode
  w?: number | string
  h?: number
  bg?: string
}) {
  return (
    <div style={{ width: w, fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif' }}>
      {label ? (
        <div style={{ fontSize: 11, lineHeight: '15px', color: ios.label2, marginBottom: 5 }}>{label}</div>
      ) : null}
      <div
        style={{
          background: bg,
          borderRadius: 12,
          boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
          padding: 8,
          height: h,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </div>
  )
}

const flow: CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }

/** 一个静止可读的小数据包（hover 才流动） */
function Packet({ tint = ios.blue }: { tint?: string }) {
  return (
    <span
      className="demo-loop-packet"
      style={
        {
          width: 8,
          height: 8,
          borderRadius: 999,
          background: tint,
          display: 'inline-block',
          '--demo-travel': '10px',
        } as CSSProperties
      }
    />
  )
}

export const demos = {
  'swiftui-vs-uikit': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="声明式 SwiftUI：描述状态 → 界面自动跟随">
          <div style={flow}>
            <Layer label="state" w={70} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="body" w={70} h={40} tint={ios.green} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="界面" w={70} h={40} tint={ios.orange} />
          </div>
        </Cell>
        <Cell label="命令式 UIKit：一步步改视图">
          <div style={flow}>
            <Layer label="代码" w={70} h={40} tint={ios.gray} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="label.text" w={90} h={40} tint={ios.purple} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="界面" w={70} h={40} tint={ios.orange} />
          </div>
        </Cell>
        <Cell label="两者可以互相桥接">
          <div style={flow}>
            <Code>UIHostingController</Code>
            <span style={{ fontSize: 12, color: ios.label2 }}>⇄</span>
            <Code>UIViewRepresentable</Code>
          </div>
        </Cell>
      </div>
      <Caption>SwiftUI vs UIKit · 声明式（状态驱动）vs 命令式（逐步操作），可互相桥接</Caption>
    </div>
  ),
  'app-lifecycle': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="前后台切换：active → inactive → background">
          <div style={{ display: 'grid', gap: 6 }}>
            {[
              ['active', ios.green, '前台接收事件'],
              ['inactive', ios.orange, '过渡中（弹窗 / 来电）'],
              ['background', ios.gray, '后台，时间有限'],
              ['suspended', ios.gray3, '挂起，随时可能回收'],
            ].map(([name, tint, desc]) => (
              <div key={name as string} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Dot tint={tint as string} size={8} />
                <Code>{name as string}</Code>
                <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>{desc as string}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="观察方式">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>@Environment(\.scenePhase)</Code>
            <Code>applicationDidEnterBackground</Code>
          </div>
        </Cell>
      </div>
      <Caption>App lifecycle · 进入后台只有很短时间，别做耗时操作</Caption>
    </div>
  ),
  'scene-delegate': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="一个 App → 多个 scene（窗口）">
          <div style={flow}>
            <Layer label="App" w={64} h={44} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <div style={{ display: 'grid', gap: 4 }}>
              <Layer label="scene A" w={90} h={20} tint={ios.green} />
              <Layer label="scene B" w={90} h={20} tint={ios.orange} />
            </div>
          </div>
        </Cell>
        <Cell label="每个 scene 独立的生命周期回调">
          <div style={{ display: 'grid', gap: 3 }}>
            {['willConnectTo', 'didBecomeActive', 'didEnterBackground', 'didDisconnect'].map((t) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Dot tint={ios.blue} />
                <Code>{t}</Code>
              </div>
            ))}
          </div>
        </Cell>
      </div>
      <Caption>Scene delegate · 管单个窗口；窗口状态不要放在 App delegate</Caption>
    </div>
  ),
  'app-delegate': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="启动时做全局初始化">
          <div style={flow}>
            <Layer label="系统" w={60} h={40} tint={ios.gray} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="AppDelegate" w={110} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="Scene" w={60} h={40} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="职责清单（都是 App 级别）">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>didFinishLaunchingWithOptions</Code>
            <Code>didRegisterForRemoteNotifications</Code>
            <Code>performActionFor shortcut</Code>
          </div>
        </Cell>
        <Cell label="SwiftUI 里挂载">
          <Code>@UIApplicationDelegateAdaptor</Code>
        </Cell>
      </div>
      <Caption>App delegate · 管启动与全局注册；窗口交给 Scene delegate</Caption>
    </div>
  ),
  'swiftui-app-protocol': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="入口结构">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>@main struct MyApp: App</Code>
            <Code>{'WindowGroup { RootView() }'}</Code>
          </div>
        </Cell>
        <Cell label="App → Scene → View">
          <div style={flow}>
            <Layer label="App" w={64} h={44} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="WindowGroup" w={110} h={44} tint={ios.green} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="View" w={64} h={44} tint={ios.orange} />
          </div>
        </Cell>
        <Cell label="全局状态挂在入口">
          <Code>.environmentObject(appState)</Code>
        </Cell>
      </div>
      <Caption>SwiftUI App 入口 · @main App 协议 + WindowGroup 声明窗口</Caption>
    </div>
  ),
  'state-management': () => {
    const [count, setCount] = useState(1)
    return (
      <div style={{ width: 360 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Cell label="数据源头（source of truth）→ 视图（点下面改状态）">
            <div style={flow}>
              <Layer label={`state = ${count}`} w={96} h={40} tint={ios.blue} />
              <Packet />
              <ArrowRight size={14} color={ios.gray} />
              <Layer label={`界面 ${count}`} w={86} h={40} tint={ios.green} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 6 }}>
              {[1, 2, 3].map((v) => (
                <span
                  key={v}
                  onClick={() => setCount(v)}
                  style={{
                    cursor: 'pointer',
                    padding: '2px 10px',
                    borderRadius: 999,
                    fontSize: 11,
                    background: count === v ? ios.blue : 'rgba(60,60,67,0.1)',
                    color: count === v ? '#fff' : ios.label2,
                  }}
                >
                  {v}
                </span>
              ))}
            </div>
          </Cell>
          <Cell label="四种归属：谁拥有数据">
            <div style={{ display: 'grid', gap: 4 }}>
              {[
                ['@State', '当前视图自己'],
                ['@Binding', '借用父视图的'],
                ['@StateObject', '创建并持有'],
                ['@EnvironmentObject', '从环境里取'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Code>{k}</Code>
                  <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>{v}</span>
                </div>
              ))}
            </div>
          </Cell>
        </div>
        <Caption>State management · 状态 → 视图单向流动；放错位置就是「改了不刷新」</Caption>
      </div>
    )
  },
  'observed-object': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="视图观察外部对象：对象变 → 视图刷新">
          <div style={flow}>
            <Layer label="Model" w={80} h={40} tint={ios.orange} />
            <Packet tint={ios.orange} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="View" w={80} h={40} tint={ios.blue} />
          </div>
        </Cell>
        <Cell label="对象必须遵循 ObservableObject + @Published">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>class Model: ObservableObject</Code>
            <Code>@Published var items: [Item]</Code>
          </div>
        </Cell>
        <Cell label="视图不拥有它">
          <Code>@ObservedObject var model: Model</Code>
        </Cell>
      </div>
      <Caption>ObservedObject · 借用别人的对象；忘了 @Published 就不会刷新</Caption>
    </div>
  ),
  'environment-object': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="上层注入 → 任意深度的子视图直接读">
          <div style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
            <Layer label="根视图 .environmentObject(store)" w={250} h={34} tint={ios.blue} />
            <span style={{ fontSize: 11, color: ios.gray }}>↓ 不逐层传参</span>
            <Layer label="子视图 @EnvironmentObject" w={250} h={34} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="和 Environment values 的区别">
          <div style={{ display: 'grid', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Code>EnvironmentObject</Code>
              <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>对象，可读写</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Code>@Environment(\.key)</Code>
              <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>值，只读</span>
            </div>
          </div>
        </Cell>
      </div>
      <Caption>EnvironmentObject · 跨层级共享；没注入直接读取会崩溃</Caption>
    </div>
  ),
  'state-object': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="@StateObject：视图创建并持有，重建不丢">
          <div style={flow}>
            <Layer label="View 首次出现" w={104} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="Model（只建一次）" w={120} h={40} tint={ios.green} />
          </div>
        </Cell>
        <div style={{ display: 'flex', gap: 10 }}>
          <Cell label="@StateObject" w={174} h={72}>
            <div style={{ fontSize: 12, color: ios.label2 }}>
              创建 + 持有
              <div style={{ marginTop: 4 }}>
                <Code>@StateObject var m = Model()</Code>
              </div>
            </div>
          </Cell>
          <Cell label="@ObservedObject" w={166} h={72}>
            <div style={{ fontSize: 12, color: ios.label2 }}>
              只观察，不持有
              <div style={{ marginTop: 4 }}>
                <Code>@ObservedObject var m: Model</Code>
              </div>
            </div>
          </Cell>
        </div>
      </div>
      <Caption>StateObject · 用它创建对象；用 @ObservedObject 创建会丢状态</Caption>
    </div>
  ),
  'binding': () => {
    const [on, setOn] = useState(true)
    return (
      <div style={{ width: 360 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Cell label="父视图持有状态，子视图通过 Binding 读写（点击切换）">
            <div style={flow}>
              <Layer label={`父 isOn = ${on}`} w={110} h={40} tint={ios.blue} />
              <ArrowRight size={14} color={ios.gray} />
              <Layer label="$isOn" w={70} h={40} tint={ios.orange} dashed />
              <ArrowRight size={14} color={ios.gray} />
              <Layer label="子 Toggle" w={80} h={40} tint={ios.green} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 6 }}>
              <span
                onClick={() => setOn(!on)}
                style={{
                  cursor: 'pointer',
                  padding: '3px 12px',
                  borderRadius: 999,
                  fontSize: 12,
                  background: on ? ios.green : 'rgba(60,60,67,0.12)',
                  color: on ? '#fff' : ios.label,
                }}
              >
                {on ? '开' : '关'}（点我）
              </span>
            </div>
          </Cell>
          <Cell label="传 $ 引用，不是传值">
            <div style={{ display: 'grid', gap: 4 }}>
              <Code>ChildView(isOn: $isOn)</Code>
              <Code>@Binding var isOn: Bool</Code>
            </div>
          </Cell>
        </div>
        <Caption>Binding · 双向引用通道，不拥有数据；传值改不了父视图</Caption>
      </div>
    )
  },
  'observable-macro': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="一个宏，整个类可观察">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>@Observable class Model</Code>
            <Code>var items: [Item] = []</Code>
          </div>
        </Cell>
        <div style={{ display: 'flex', gap: 10 }}>
          <Cell label="旧写法" w={174} h={72} bg={ios.bgGrouped}>
            <div style={{ display: 'grid', gap: 3 }}>
              <Code>ObservableObject</Code>
              <Code>@Published var x</Code>
            </div>
          </Cell>
          <Cell label="新写法（iOS 17+）" w={166} h={72}>
            <div style={{ display: 'grid', gap: 3 }}>
              <Code>@Observable</Code>
              <span style={{ fontSize: 12, color: ios.label2 }}>不用 @Published</span>
            </div>
          </Cell>
        </div>
      </div>
      <Caption>@Observable · 宏标记整个类；只对 class 有效</Caption>
    </div>
  ),
  'observation-framework': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="追踪读取 → 属性变了只刷新用它的视图">
          <div style={flow}>
            <Layer label="读取 items" w={92} h={40} tint={ios.blue} />
            <Packet />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="视图 A 刷新" w={100} h={40} tint={ios.green} />
          </div>
          <div style={{ fontSize: 11, color: ios.label2, textAlign: 'center', marginTop: 5 }}>
            视图 B 没读 items → 不刷新
          </div>
        </Cell>
        <Cell label="vs Combine：通用事件流 vs 视图刷新">
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
            <Pill tint={ios.purple}>Combine 事件流</Pill>
            <Pill tint={ios.blue}>Observation 刷新</Pill>
          </div>
        </Cell>
      </div>
      <Caption>Observation framework · 按需刷新；非视图场景用 withObservationTracking</Caption>
    </div>
  ),
  'combine': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="Publisher → 操作符 → Subscriber">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            <Layer label="$searchText" w={78} h={36} tint={ios.blue} />
            <Packet />
            <Layer label="debounce" w={78} h={36} tint={ios.orange} />
            <Packet tint={ios.orange} />
            <Layer label="sink" w={62} h={36} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="订阅必须持有，否则立刻释放">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>.store(in: &cancellables)</Code>
            <span style={{ fontSize: 12, color: ios.label2 }}>AnyCancellable</span>
          </div>
        </Cell>
      </div>
      <Caption>Combine · 响应式事件流；界面更新要 receive(on:) 回主线程</Caption>
    </div>
  ),
  'async-await': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="顺序写法，挂起不阻塞线程">
          <div style={{ display: 'grid', gap: 5 }}>
            {[
              ['await load()', '挂起等待'],
              ['await parse()', '继续'],
              ['UI 更新', '主线程'],
            ].map(([code, desc], i) => (
              <div key={code} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Dot tint={[ios.blue, ios.orange, ios.green][i]} />
                <Code>{code}</Code>
                <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>{desc}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="启动异步任务">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>{'Task { await load() }'}</Code>
            <Code>{'.task { await load() }'}</Code>
          </div>
        </Cell>
      </div>
      <Caption>Async / await · 写起来像同步；忘了 await 会拿到未完成的值</Caption>
    </div>
  ),
  'actor': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="同一时刻只有一个任务进入 actor">
          <div style={flow}>
            <Layer label="任务 A" w={64} h={38} tint={ios.blue} />
            <Layer label="任务 B" w={64} h={38} tint={ios.orange} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="actor 状态" w={104} h={38} tint={ios.green} />
          </div>
          <div style={{ fontSize: 11, color: ios.label2, textAlign: 'center', marginTop: 5 }}>
            排队进入，不会并发破坏
          </div>
        </Cell>
        <Cell label="外部访问必须 await">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>actor Cache</Code>
            <Code>await cache.insert(item)</Code>
          </div>
        </Cell>
      </div>
      <Caption>Actor · 状态隔离；内部不用加锁，外部访问要 await</Caption>
    </div>
  ),
  'main-actor': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="界面更新必须在主线程">
          <div style={flow}>
            <Layer label="后台任务" w={84} h={40} tint={ios.gray} />
            <Packet />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="@MainActor" w={104} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="UI" w={54} h={40} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="标注方式">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>@MainActor class ViewModel</Code>
            <Code>@MainActor func update()</Code>
          </div>
        </Cell>
        <Cell label="对比旧写法">
          <Code>DispatchQueue.main.async</Code>
        </Cell>
      </div>
      <Caption>@MainActor · 编译器保证在主线程执行；在里面做耗时操作会卡界面</Caption>
    </div>
  ),
  'concurrency-task': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label=".task 跟随视图生命周期自动启停">
          <div style={flow}>
            <Layer label="视图出现" w={84} h={38} tint={ios.green} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="Task 启动" w={84} h={38} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="消失 → 取消" w={96} h={38} tint={ios.red} />
          </div>
        </Cell>
        <Cell label="三种启动方式">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>{'Task { await load() }'}</Code>
            <Code>{'.task { await load() }'}</Code>
            <Code>.task(id: filter)</Code>
          </div>
        </Cell>
        <Cell label="并行多个请求">
          <Code>async let / withTaskGroup</Code>
        </Cell>
      </div>
      <Caption>Task · 手写 Task 要自己取消；.task 随视图自动启停</Caption>
    </div>
  ),
  'task-cancellation': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="取消是协作式的：标记后要自己检查并退出">
          <div style={{ display: 'grid', gap: 5 }}>
            {[
              ['task.cancel()', '标记取消'],
              ['Task.isCancelled', '检查并退出'],
              ['checkCancellation()', '直接抛错'],
            ].map(([code, desc], i) => (
              <div key={code} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Dot tint={[ios.red, ios.orange, ios.blue][i]} />
                <Code>{code}</Code>
                <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>{desc}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="不检查就继续跑完">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <X size={14} color={ios.red} />
            <span style={{ fontSize: 12, color: ios.label2 }}>离开页面后请求仍在回调</span>
          </div>
        </Cell>
      </div>
      <Caption>Task cancellation · 标记取消 ≠ 立即停止；URLSession 请求会自动取消</Caption>
    </div>
  ),
  'dependency-injection': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="硬编码：类自己 new 依赖 → 换不掉">
          <div style={flow}>
            <Layer label="ViewModel" w={96} h={40} tint={ios.red} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="真实网络" w={96} h={40} tint={ios.gray} />
          </div>
        </Cell>
        <Cell label="注入：从外部传进来 → 可替换">
          <div style={flow}>
            <Layer label="ViewModel" w={96} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <div style={{ display: 'grid', gap: 4 }}>
              <Layer label="RealService" w={96} h={18} tint={ios.green} />
              <Layer label="MockService" w={96} h={18} tint={ios.orange} dashed />
            </div>
          </div>
        </Cell>
        <Cell label="依赖协议而不是具体类型">
          <Code>init(service: OrderServiceProtocol)</Code>
        </Cell>
      </div>
      <Caption>Dependency injection · 有第二种实现（测试 / 预览 / 灰度）就该注入</Caption>
    </div>
  ),
  'environment-values': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="配置沿视图树向下传，任意视图可读">
          <div style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
            <Layer label="根视图 .environment(\.key, value)" w={250} h={32} tint={ios.blue} />
            <span style={{ fontSize: 11, color: ios.gray }}>↓ 只读</span>
            <Layer label="子视图 @Environment(\.colorScheme)" w={250} h={32} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="常见环境值">
          <div style={{ display: 'grid', gap: 3 }}>
            {['colorScheme', 'dynamicTypeSize', 'editMode'].map((t) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Dot tint={ios.blue} />
                <Code>{t}</Code>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="自定义">
          <Code>EnvironmentKey</Code>
        </Cell>
      </div>
      <Caption>Environment values · 只读配置；自定义 key 要给默认值</Caption>
    </div>
  ),
  'preference-key': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="方向相反：子视图 → 父视图">
          <div style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
            <Layer label="父视图 onPreferenceChange" w={250} h={32} tint={ios.green} />
            <span style={{ fontSize: 11, color: ios.gray }}>↑ 向上传</span>
            <Layer label="子视图 .preference(key:value:)" w={250} h={32} tint={ios.blue} />
          </div>
        </Cell>
        <Cell label="典型用途：子视图上报自己的高度">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>PreferenceKey</Code>
            <Code>static var defaultValue / reduce</Code>
          </div>
        </Cell>
      </div>
      <Caption>Preference key · 环境值向下传，偏好键向上传</Caption>
    </div>
  ),
  'view-modifier': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="链式调用本身就是修饰器">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, flexWrap: 'wrap' }}>
            <Code>Text</Code>
            <span style={{ fontSize: 12, color: ios.gray }}>→</span>
            <Code>.padding()</Code>
            <span style={{ fontSize: 12, color: ios.gray }}>→</span>
            <Code>.background()</Code>
            <span style={{ fontSize: 12, color: ios.gray }}>→</span>
            <Code>.clipShape()</Code>
          </div>
        </Cell>
        <Cell label="把一组修饰打包成一个调用">
          <div style={flow}>
            <Layer label="CardStyle" w={110} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="页面 A / B / C" w={110} h={40} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="顺序会影响结果">
          <div style={{ display: 'grid', gap: 3 }}>
            <Code>.padding().background()</Code>
            <Code>.background().padding()</Code>
          </div>
        </Cell>
      </div>
      <Caption>View modifier · 可复用外观 / 行为片段；顺序不同结果不同</Caption>
    </div>
  ),
  'view-builder': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="让一个返回 some View 的地方写多个子视图">
          <div style={flow}>
            <Layer label="ViewBuilder" w={104} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <div style={{ display: 'grid', gap: 4 }}>
              <Layer label="Text A" w={84} h={18} tint={ios.green} />
              <Layer label="Text B" w={84} h={18} tint={ios.orange} />
            </div>
          </div>
        </Cell>
        <Cell label="自定义容器">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>init(@ViewBuilder content: () -&gt; Content)</Code>
            <Code>{'Card { Text(); Text() }'}</Code>
          </div>
        </Cell>
        <Cell label="上限 10 个子视图，更多用 Group / ForEach">
          <Code>TupleView</Code>
        </Cell>
      </div>
      <Caption>ViewBuilder · SwiftUI DSL 的基础；本质是 result builder</Caption>
    </div>
  ),
  'result-builder': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="多行声明 → 合并成一个结果值">
          <div style={flow}>
            <div style={{ display: 'grid', gap: 3 }}>
              <Layer label="行 1" w={70} h={16} tint={ios.blue} />
              <Layer label="行 2" w={70} h={16} tint={ios.blue} />
              <Layer label="行 3" w={70} h={16} tint={ios.blue} />
            </div>
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="一个结果" w={104} h={54} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="系统内置">
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Code>@ViewBuilder</Code>
            <Code>@SceneBuilder</Code>
          </div>
        </Cell>
        <Cell label="自定义要实现的方法">
          <div style={{ display: 'grid', gap: 3 }}>
            <Code>buildBlock / buildOptional</Code>
            <Code>buildEither</Code>
          </div>
        </Cell>
      </div>
      <Caption>Result builder · DSL 的语言特性；覆盖不全 if / else 会编译失败</Caption>
    </div>
  ),
  'protocol-oriented': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="协议 + 扩展默认实现">
          <div style={flow}>
            <Layer label="protocol" w={96} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="extension 默认实现" w={130} h={40} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="struct / enum / class 都能遵循（继承只能单继承）">
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
            <Pill tint={ios.blue}>struct</Pill>
            <Pill tint={ios.orange}>enum</Pill>
            <Pill tint={ios.green}>class</Pill>
          </div>
        </Cell>
        <Cell label="配合依赖注入：依赖抽象">
          <Code>OrderServiceProtocol</Code>
        </Cell>
      </div>
      <Caption>Protocol-oriented · 依赖抽象而不是具体类型；只有一个实现时别硬抽象</Caption>
    </div>
  ),
  'value-type-vs-reference': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="值类型：赋值即拷贝，改副本不影响原值">
          <div style={flow}>
            <Layer label="a = 1" w={70} h={38} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="b = a" w={70} h={38} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="b = 2" w={70} h={38} tint={ios.orange} />
          </div>
          <div style={{ fontSize: 11, color: ios.label2, textAlign: 'center', marginTop: 4 }}>a 仍是 1</div>
        </Cell>
        <Cell label="引用类型：共享同一份">
          <div style={flow}>
            <Layer label="x ─┐" w={70} h={38} tint={ios.purple} />
            <Layer label="y ─┘" w={70} h={38} tint={ios.purple} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="同一对象" w={90} h={38} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="SwiftUI 的 View 是 struct：状态必须放包装器里">
          <Code>@State / @StateObject</Code>
        </Cell>
      </div>
      <Caption>Value type vs reference type · 数据模型用 struct，共享与身份用 class</Caption>
    </div>
  ),
  'memory-management': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="没有强引用 → 释放">
          <div style={flow}>
            <Layer label="对象" w={80} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="引用计数 0" w={104} h={40} tint={ios.green} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="deinit" w={70} h={40} tint={ios.gray} />
          </div>
        </Cell>
        <Cell label="引用方式">
          <div style={{ display: 'grid', gap: 4 }}>
            {[
              ['strong', '保持存活（默认）'],
              ['weak', '释放后变 nil'],
              ['unowned', '释放后访问崩溃'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Code>{k}</Code>
                <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>{v}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="排查工具">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <RefreshCw size={14} color={ios.label2} />
            <Code>Instruments — Leaks</Code>
          </div>
        </Cell>
      </div>
      <Caption>Memory management · 内存一直涨通常是循环引用；值类型不参与 ARC</Caption>
    </div>
  ),
  'arc': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="编译器自动插入 retain / release">
          <div style={flow}>
            <Layer label="retain +1" w={88} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="release −1" w={92} h={40} tint={ios.orange} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="归零释放" w={88} h={40} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="Swift 里没有手动 retain / release">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>deinit { }</Code>
            <span style={{ fontSize: 12, color: ios.label2 }}>释放时调用，用来验证是否泄漏</span>
          </div>
        </Cell>
        <Cell label="ARC 管不了循环引用">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <X size={14} color={ios.red} />
            <span style={{ fontSize: 12, color: ios.label2 }}>A ⇄ B 互相强引用</span>
          </div>
        </Cell>
      </div>
      <Caption>ARC · 自动引用计数；只对 class / actor / 闭包有效</Caption>
    </div>
  ),
  'retain-cycle': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="互相强引用 → 计数不归零">
          <div style={flow}>
            <Layer label="A" w={70} h={44} tint={ios.red} />
            <span style={{ fontSize: 16, color: ios.red }}>⇄</span>
            <Layer label="B" w={70} h={44} tint={ios.red} />
          </div>
        </Cell>
        <Cell label="打破方式">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>weak var delegate: Delegate?</Code>
            <Code>{'{ [weak self] in }'}</Code>
          </div>
        </Cell>
        <Cell label="常见触发点">
          <div style={{ display: 'grid', gap: 3 }}>
            {['delegate 声明成强引用', '闭包捕获 self', 'Timer 强引用 target'].map((t) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <X size={12} color={ios.red} />
                <span style={{ fontSize: 12, color: ios.label2 }}>{t}</span>
              </div>
            ))}
          </div>
        </Cell>
      </div>
      <Caption>Retain cycle · 页面关了内存没降，先查 delegate、闭包和 Timer</Caption>
    </div>
  ),
  'weak-unowned': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <Cell label="weak：可能为空" w={174} h={92}>
            <div style={{ display: 'grid', gap: 4 }}>
              <Code>weak var d: D?</Code>
              <span style={{ fontSize: 12, color: ios.label2 }}>释放后 → nil</span>
              <span style={{ fontSize: 12, color: ios.label2 }}>要处理 nil</span>
            </div>
          </Cell>
          <Cell label="unowned：一定还在" w={166} h={92}>
            <div style={{ display: 'grid', gap: 4 }}>
              <Code>unowned let o: O</Code>
              <span style={{ fontSize: 12, color: ios.label2 }}>释放后 → 崩溃</span>
              <span style={{ fontSize: 12, color: ios.label2 }}>生命周期必须更长</span>
            </div>
          </Cell>
        </div>
        <Cell label="闭包捕获">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>{'{ [weak self] in guard let self else { return } }'}</Code>
          </div>
        </Cell>
      </div>
      <Caption>weak vs unowned · 可能为空用 weak；一定不为空且对方活得更久用 unowned</Caption>
    </div>
  ),
  'view-controller-lifecycle': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="出现 → 消失的回调顺序">
          <div style={{ display: 'grid', gap: 4 }}>
            {[
              ['viewDidLoad', '只调用一次 · 一次性初始化', ios.blue],
              ['viewWillAppear', '每次出现 · 刷新数据', ios.green],
              ['viewDidAppear', '界面可见', ios.teal],
              ['viewWillDisappear', '离开前 · 保存状态', ios.orange],
            ].map(([code, desc, tint]) => (
              <div key={code as string} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Dot tint={tint as string} />
                <Code>{code as string}</Code>
                <span style={{ fontSize: 11, color: ios.label2, marginLeft: 'auto' }}>{desc as string}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="SwiftUI 对应">
          <Code>.onAppear / .task / scenePhase</Code>
        </Cell>
      </div>
      <Caption>View controller lifecycle · 每次都要做的事别放 viewDidLoad</Caption>
    </div>
  ),
  'view-layout-pass': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="UIKit：约束求解">
          <div style={flow}>
            <Layer label="updateConstraints" w={110} h={36} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="layoutSubviews" w={110} h={36} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="SwiftUI：父提议 → 子返回">
          <div style={flow}>
            <Layer label="父提议尺寸" w={96} h={36} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="子返回尺寸" w={96} h={36} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="常见坑">
          <div style={{ display: 'grid', gap: 3 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <X size={12} color={ios.red} />
              <span style={{ fontSize: 12, color: ios.label2 }}>viewDidLoad 里用 frame（尺寸未定）</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <X size={12} color={ios.red} />
              <span style={{ fontSize: 12, color: ios.label2 }}>SwiftUI 写死 .frame(width:)</span>
            </div>
          </div>
        </Cell>
      </div>
      <Caption>Layout pass · UIKit 走约束，SwiftUI 走尺寸协商</Caption>
    </div>
  ),
  'core-data': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="对象图 → 上下文 → SQLite">
          <div style={flow}>
            <Layer label="NSManagedObject" w={116} h={40} tint={ios.blue} />
            <Packet />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="Context" w={84} h={40} tint={ios.orange} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="SQLite" w={76} h={40} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="四个概念">
          <div style={{ display: 'grid', gap: 3 }}>
            {[
              ['model', '实体与关系'],
              ['context', '增删改查'],
              ['fetch', '条件查询'],
              ['migration', '模型升级'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Code>{k}</Code>
                <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>{v}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="批量导入用后台上下文，不要在主线程">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Database size={14} color={ios.label2} />
            <Code>newBackgroundContext()</Code>
          </div>
        </Cell>
      </div>
      <Caption>Core Data · 不只是数据库：对象图、关系、撤销和迁移</Caption>
    </div>
  ),
  'swiftdata': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="声明式持久化：@Model → @Query → 视图">
          <div style={flow}>
            <Layer label="@Model Todo" w={96} h={40} tint={ios.blue} />
            <Packet />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="@Query" w={80} h={40} tint={ios.orange} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="List" w={70} h={40} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="四个 API">
          <div style={{ display: 'grid', gap: 3 }}>
            {[
              ['@Model', '模型类'],
              ['ModelContainer', '容器'],
              ['@Query', '查询并自动刷新'],
              ['modelContext', '增删改'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Code>{k}</Code>
                <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>{v}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="需要 iOS 17+，底层仍是 Core Data">
          <Code>.modelContainer(for: Todo.self)</Code>
        </Cell>
      </div>
      <Caption>SwiftData · 代码量远少于 Core Data；改字段等于改 schema</Caption>
    </div>
  ),
  'userdefaults': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="键值对存储，直接绑定视图">
          <div style={flow}>
            <Layer label="@AppStorage" w={104} h={40} tint={ios.blue} />
            <Packet />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="UserDefaults" w={110} h={40} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="能存 / 不能存">
          <div style={{ display: 'grid', gap: 4 }}>
            {[
              ['主题、开关、上次选择', true],
              ['订单列表、图片', false],
              ['密码、token', false],
            ].map(([t, ok]) => (
              <div key={t as string} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {ok ? <Check size={13} color={ios.green} /> : <X size={13} color={ios.red} />}
                <span style={{ fontSize: 12, color: ios.label2 }}>{t as string}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="跨 App 共享要配 App Group">
          <Code>UserDefaults(suiteName:)</Code>
        </Cell>
      </div>
      <Caption>UserDefaults · 小配置专用；敏感信息放 Keychain</Caption>
    </div>
  ),
  'file-system-sandbox': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="App 容器里的四个目录">
          <div style={{ display: 'grid', gap: 4 }}>
            {[
              ['Documents', '用户数据 · 会被备份', ios.blue],
              ['Library', '配置与状态', ios.orange],
              ['Caches', '可重建缓存 · 可被清理', ios.green],
              ['tmp', '临时文件 · 随时删除', ios.gray],
            ].map(([dir, desc, tint]) => (
              <div key={dir as string} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Dot tint={tint as string} />
                <Code>{dir as string}</Code>
                <span style={{ fontSize: 11, color: ios.label2, marginLeft: 'auto' }}>{desc as string}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="路径用 API 取，不要硬编码">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <FileText size={14} color={ios.label2} />
            <Code>FileManager.urls(for:in:)</Code>
          </div>
        </Cell>
      </div>
      <Caption>File system sandbox · 缓存放 Documents 会被 iCloud 备份，白占空间</Caption>
    </div>
  ),
  'app-sandbox': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="每个 App 只能访问自己的容器 + 授权资源">
          <div style={flow}>
            <Layer label="App A" w={78} h={40} tint={ios.blue} />
            <Shield size={18} color={ios.gray} />
            <Layer label="App B" w={78} h={40} tint={ios.orange} />
          </div>
          <div style={{ fontSize: 11, color: ios.label2, textAlign: 'center', marginTop: 4 }}>
            越权访问被系统拦住
          </div>
        </Cell>
        <Cell label="访问系统资源要用户授权">
          <div style={{ display: 'grid', gap: 3 }}>
            {['相册', '定位', '相机', '通讯录'].map((t) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Lock size={12} color={ios.label2} />
                <span style={{ fontSize: 12, color: ios.label2 }}>{t}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="优先用系统选择器代替全量权限">
          <Code>PHPickerViewController</Code>
        </Cell>
      </div>
      <Caption>App sandbox · 权限隔离；不要在启动时申请一堆权限</Caption>
    </div>
  ),
  'app-group': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="主 App 与扩展共享同一个容器">
          <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <Layer label="主 App" w={96} h={38} tint={ios.blue} />
              <Layer label="Widget" w={96} h={38} tint={ios.orange} />
            </div>
            <span style={{ fontSize: 11, color: ios.gray }}>↓ 同一个 group</span>
            <Layer label="group.com.example.app" w={220} h={36} tint={ios.green} dashed />
          </div>
        </Cell>
        <Cell label="共享方式">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>containerURL(forSecurityApplicationGroupIdentifier:)</Code>
            <Code>UserDefaults(suiteName:)</Code>
          </div>
        </Cell>
        <Cell label="两边都要声明同一个 group identifier">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <X size={13} color={ios.red} />
            <span style={{ fontSize: 12, color: ios.label2 }}>不一致 → 小组件没数据</span>
          </div>
        </Cell>
      </div>
      <Caption>App Group · 沙盒上开的共享口子；敏感数据放 Keychain 共享组</Caption>
    </div>
  ),
  'crash-reporting': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="崩溃日志 + dSYM → 可读堆栈">
          <div style={flow}>
            <Layer label="0x1a2b3c" w={84} h={40} tint={ios.gray} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="dSYM" w={70} h={40} tint={ios.orange} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="OrderVM.load()" w={120} h={40} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="分级处理">
          <div style={{ display: 'grid', gap: 3 }}>
            {[
              ['启动崩溃', ios.red],
              ['主线程崩溃', ios.orange],
              ['后台崩溃', ios.gray],
            ].map(([t, tint]) => (
              <div key={t as string} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Dot tint={tint as string} />
                <span style={{ fontSize: 12, color: ios.label2 }}>{t as string}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="系统指标">
          <Code>MetricKit / MXDiagnosticManager</Code>
        </Cell>
      </div>
      <Caption>Crash reporting · 没有 dSYM 就只剩一堆地址</Caption>
    </div>
  ),
  'logging-oslog': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="按级别和分类记录">
          <div style={{ display: 'grid', gap: 4 }}>
            {[
              ['debug', '开发调试', ios.gray],
              ['info', '正常流程', ios.blue],
              ['error', '可恢复错误', ios.orange],
              ['fault', '不可恢复', ios.red],
            ].map(([lvl, desc, tint]) => (
              <div key={lvl as string} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Dot tint={tint as string} />
                <Code>{lvl as string}</Code>
                <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>{desc as string}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="按 subsystem + category 过滤">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Code>Logger(subsystem:category:)</Code>
          </div>
        </Cell>
        <Cell label="不要用 print；隐私字段标 private">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <X size={13} color={ios.red} />
            <Code>print(...)</Code>
          </div>
        </Cell>
      </div>
      <Caption>Logging · 上线后只能在 Console 里按条件筛选到的日志</Caption>
    </div>
  ),
  'unit-test': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="被测单元 + 注入的 Mock">
          <div style={flow}>
            <Layer label="测试" w={70} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="OrderParser" w={104} h={40} tint={ios.green} />
            <ArrowRight size={14} color={ios.gray} />
            <Layer label="MockService" w={100} h={40} tint={ios.orange} dashed />
          </div>
        </Cell>
        <Cell label="两套框架">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>XCTestCase / XCTAssertEqual</Code>
            <Code>@Test / #expect</Code>
          </div>
        </Cell>
        <Cell label="测试里不发真请求、不依赖真实时间">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Server size={14} color={ios.label2} />
            <span style={{ fontSize: 12, color: ios.label2 }}>依赖注入是前提</span>
          </div>
        </Cell>
      </div>
      <Caption>Unit test · 逻辑拆成可独立测试的单元；测试代码不打进发布包</Caption>
    </div>
  ),
  'preview-provider': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="同一视图的多种状态预览">
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
            {[
              ['正常', '#fff', ios.label],
              ['空态', ios.gray6, ios.label2],
              ['深色', '#1C1C1E', '#fff'],
            ].map(([name, bg, fg]) => (
              <div key={name as string} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 84,
                    height: 54,
                    borderRadius: 8,
                    background: bg as string,
                    boxShadow: '0 0 0 1px rgba(0,0,0,0.08)',
                    display: 'grid',
                    placeItems: 'center',
                    color: fg as string,
                    fontSize: 11,
                  }}
                >
                  {name as string}
                </div>
                <div style={{ fontSize: 10, color: ios.label2, marginTop: 3 }}>#Preview</div>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="预览里必须注入依赖">
          <Code>.environmentObject(MockStore())</Code>
        </Cell>
        <Cell label="写法">
          <div style={{ display: 'grid', gap: 3 }}>
            <Code>{'#Preview { ContentView() }'}</Code>
            <Code>.previewDisplayName("空态")</Code>
          </div>
        </Cell>
      </div>
      <Caption>Preview · 改代码即时刷新；覆盖空态 / 深色 / 大字号</Caption>
    </div>
  ),
  'swift-package-manager': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="工程拆成多个模块">
          <div style={flow}>
            <Layer label="App" w={70} h={40} tint={ios.blue} />
            <ArrowRight size={14} color={ios.gray} />
            <div style={{ display: 'grid', gap: 4 }}>
              <Layer label="NetworkKit" w={96} h={18} tint={ios.green} />
              <Layer label="DesignKit" w={96} h={18} tint={ios.orange} />
            </div>
          </div>
        </Cell>
        <Cell label="Package.swift 的三个概念">
          <div style={{ display: 'grid', gap: 3 }}>
            {[
              ['package', '包定义'],
              ['product', '对外暴露的库'],
              ['target', '编译单元'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Code>{k}</Code>
                <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>{v}</span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="版本规则">
          <Code>.upToNextMajor(from: "2.0.0")</Code>
        </Cell>
      </div>
      <Caption>Swift Package Manager · 依赖管理 + 模块化；版本太宽松会引入破坏性升级</Caption>
    </div>
  ),
  'build-configuration': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="同一份代码，两套参数">
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <Layer label="Debug · 测试域名" w={150} h={44} tint={ios.orange} />
            <Layer label="Release · 线上域名" w={150} h={44} tint={ios.green} />
          </div>
        </Cell>
        <Cell label="环境地址放配置文件，不写死">
          <div style={{ display: 'grid', gap: 4 }}>
            <Code>App.xcconfig</Code>
            <span style={{ fontSize: 12, color: ios.label2 }}>代码只读配置</span>
          </div>
        </Cell>
        <Cell label="调试代码不进发布包">
          <Code>#if DEBUG ... #endif</Code>
        </Cell>
      </div>
      <Caption>Build configuration · 编译期决定；运行时切换要用功能开关</Caption>
    </div>
  ),
} as const
