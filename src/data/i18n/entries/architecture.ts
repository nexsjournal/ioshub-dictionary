import type { EntryTranslationMap } from '../types'

export const entriesEn: EntryTranslationMap = {
  'swiftui-vs-uikit': {
    quote: 'Should I build this screen in SwiftUI or UIKit?',
    summary:
      'SwiftUI is declarative, works across Apple platforms, and typically requires less code. UIKit is imperative and offers a broad set of controls and fine-grained control. You can use both frameworks in the same app.',
    detail: [
      "You don't have to choose one framework for the entire app. Use SwiftUI for new screens and keep existing or highly customized interfaces in UIKit where it makes sense. Embed SwiftUI in UIKit with UIHostingController, or wrap a UIKit view for SwiftUI with UIViewRepresentable.",
      'In SwiftUI, describe how the interface should look for each state, and SwiftUI updates it as the state changes. Write requirements in terms of those states rather than a sequence of view updates. In UIKit, update views explicitly when you need fine-grained control.',
      "Prefer SwiftUI for standard interfaces and when targeting multiple Apple platforms. Consider UIKit when you need highly customized gestures or complex animations, or when you're working with a substantial UIKit codebase.",
    ],
    aliases: ['SwiftUI', 'UIKit', 'Declarative vs. imperative'],
    states: {
      declarative: 'Describe what the interface should look like, and it updates automatically as state changes.',
      imperative: 'Change view properties explicitly, one step at a time.',
      bridging: 'Embed SwiftUI in UIKit or UIKit in SwiftUI.',
    },
    apiTerms: {
      'SwiftUI 入口': 'SwiftUI entry point',
      'UIKit 入口': 'UIKit entry point',
      桥接: 'Interoperability',
    },
    prompt:
      "Build the new screen in SwiftUI using NavigationStack and List. Keep the existing UIKit share sheet, UIActivityViewController, and wrap it with UIViewControllerRepresentable. Don't rewrite the entire existing screen.",
    pitfalls: [
      "Don't rewrite a stable UIKit screen just to adopt SwiftUI.",
      'Bridging can add overhead and make state harder to synchronize. Use it where it provides a clear benefit.',
      "If a SwiftUI view doesn't update, check how the view reads and updates its state before assuming it's a framework bug.",
    ],
    confusable: {
      'app-lifecycle': 'Framework selection is about which UI framework to use. The app life cycle describes the phases an app goes through from launch to termination.',
      'view-controller-lifecycle': "SwiftUI views don't have the same life cycle as a UIViewController.",
    },
  },
  'app-lifecycle': {
    quote: 'We need to save our work when the app goes into the background.',
    summary:
      'The app life cycle covers launch, foreground and background transitions, suspension, and termination. The system determines what the app can do in each phase.',
    detail: [
      'Saving work when the app leaves the foreground is part of handling the transition to the background. The system gives the app only a short time to finish that work before it may suspend or terminate the app.',
      'In SwiftUI, observe scenePhase to respond to active, inactive, and background phases. In UIKit, use UIApplicationDelegate callbacks for app-level transitions in apps without scene support, and UISceneDelegate callbacks for scene-level transitions in apps that use scenes.',
      "The app life cycle describes foreground and background transitions for the app as a whole. A view controller's life cycle describes events such as an individual screen appearing and disappearing.",
    ],
    aliases: ['Launch / background', 'App state'],
    states: {
      'not running': "The app isn't running.",
      inactive: "The app is in the foreground but isn't receiving events, for example during a system interruption or a transition.",
      active: 'The app is in the foreground and receiving events.',
      background: 'The app is in the background and has limited time to execute.',
      suspended: "The app remains in memory but doesn't execute code. The system can reclaim its memory at any time.",
    },
    apiTerms: {
      SwiftUI: 'SwiftUI',
      UIKit: 'UIKit',
    },
    prompt:
      "When the app enters the background (scenePhase == .background), save the draft and cancel in-flight requests. When it becomes active again (.active), refresh the data. Don't rely on extended background execution.",
    pitfalls: [
      'The app has only a short time to execute after entering the background. Avoid time-consuming work during this transition.',
      'When the app returns to the foreground, the interface may be showing stale data. Refresh it as needed.',
      "The system can terminate a suspended app without a callback. Don't defer essential work until termination.",
    ],
    confusable: {
      'view-controller-lifecycle': "The app life cycle covers foreground and background transitions. A view controller's life cycle covers when that individual UIViewController appears and disappears.",
      'background-task': "A background task (BGTask) is a mechanism for running work in the background. The app life cycle describes state transitions; it doesn't schedule work.",
    },
  },
  'scene-delegate': {
    quote: 'If the app has multiple windows, what manages each one?',
    summary:
      "A scene delegate manages a scene's connection, disconnection, foreground and background transitions, and incoming URLs.",
    detail: [
      'In a UIKit app that supports multiple windows, each connected window scene has its own scene delegate instance. A scene delegate manages that scene rather than all windows in the app.',
      'The scene delegate takes over some responsibilities that previously belonged to the app delegate, including handling scene-level life cycle events, state restoration, and incoming URLs.',
      "A SwiftUI app typically uses WindowGroup and scenePhase instead of defining a SceneDelegate. Use UIKit's UISceneDelegate when you need direct control over scene callbacks in a UIKit scene.",
    ],
    aliases: ['UISceneDelegate', 'Scene', 'SceneDelegate'],
    states: {
      willConnectTo: 'The system connects the scene. Set up its initial interface.',
      didBecomeActive: 'The scene becomes active and begins receiving events.',
      willResignActive: 'The scene is about to become inactive.',
      didEnterBackground: 'The scene enters the background. Save its state.',
      didDisconnect: 'The system disconnects the scene. Release resources associated with it.',
    },
    apiTerms: {
      协议: 'Protocol',
      场景: 'Scene',
      SwiftUI: 'SwiftUI',
    },
    prompt:
      "Support multiple windows by creating a separate UIHostingController for each new window in SceneDelegate's scene(_:willConnectTo:options:). In sceneDidDisconnect, release resources specific to that window.",
    pitfalls: [
      "Don't store window-specific state in the app delegate. Keep each window's state separate.",
      "sceneDidDisconnect doesn't mean the app has quit or that the window session has been discarded. A disconnected scene may reconnect later.",
      "A SwiftUI app typically doesn't need a custom SceneDelegate.",
    ],
    confusable: {
      'app-delegate': 'The app delegate handles app-wide responsibilities such as launch and remote notification registration. A scene delegate manages an individual scene.',
      'app-lifecycle': "The app life cycle describes the app's states and transitions. A scene delegate responds to life cycle events for a specific scene.",
    },
  },
  'app-delegate': {
    quote: 'We need to set up a few things when the app launches.',
    summary:
      'The app delegate handles app-wide events and setup, including launch, remote notification registration, and background task registration.',
    detail: [
      "Use AppDelegate's didFinishLaunchingWithOptions callback for app-wide launch setup, such as registering for remote notifications, initializing third-party SDKs, and configuring global appearance.",
      'The app delegate handles app-wide responsibilities. In a scene-based UIKit app, the scene delegate manages the window.',
      'In a SwiftUI app, use @UIApplicationDelegateAdaptor to attach a UIKit AppDelegate when you need to handle app-wide delegate callbacks.',
    ],
    aliases: ['AppDelegate', 'UIApplicationDelegate'],
    states: {
      didFinishLaunching: 'The app finishes launching. Perform app-wide setup.',
      didRegisterForRemoteNotifications: 'The app receives its device token.',
      'performActionFor shortcut': 'Handle a Home Screen quick action.',
    },
    apiTerms: {
      协议: 'Protocol',
      'SwiftUI 挂载': 'App delegate integration in SwiftUI',
    },
    prompt:
      "At launch (didFinishLaunchingWithOptions), register for remote notifications and initialize logging. Don't create windows in this callback; in a scene-based UIKit app, leave that to SceneDelegate. In a SwiftUI app, attach the app delegate with @UIApplicationDelegateAdaptor.",
    pitfalls: [
      "Too much work at launch slows startup. Defer setup that the app doesn't need immediately.",
      'Keep remote notification registration and third-party SDK initialization in one place rather than spreading them across screens.',
      'In a SwiftUI app, add an AppDelegate only for app-wide setup or delegate callbacks that you need.',
    ],
    confusable: {
      'scene-delegate': 'The app delegate handles app-wide launch and registration. A scene delegate manages an individual scene.',
      'swiftui-app-protocol': "The SwiftUI App protocol defines the app's declarative entry point. AppDelegate handles UIKit's app-level delegate callbacks.",
    },
  },
  'swiftui-app-protocol': {
    quote: 'How do I define the entry point for a SwiftUI app?',
    summary:
      "Define a structure that conforms to App, mark it with @main, and declare the app's scenes in its body.",
    detail: [
      "A SwiftUI app uses an App structure marked with @main as its entry point. It doesn't require a separate main.swift file or an AppDelegate. Use WindowGroup in the body to declare windows.",
      'The app entry point is where you declare root views and provide shared state and environment values for those views.',
      "If your app needs UIKit's app-level delegate callbacks, attach an AppDelegate using @UIApplicationDelegateAdaptor.",
    ],
    aliases: ['@main App', 'SwiftUI App', 'App protocol', 'WindowGroup'],
    states: {
      '@main': "Marks the structure as the app's entry point.",
      WindowGroup: 'Declares a scene that can create one or more windows.',
      Settings: "Declares the app's settings scene on macOS.",
    },
    apiTerms: {
      入口: 'Entry point',
      窗口: 'Window',
      '挂 UIKit': 'UIKit app delegate integration',
    },
    prompt:
      'Define a @main struct MyApp: App with WindowGroup { RootView() } in its body, and provide the shared app state to the root view with .environmentObject(appState). If you need remote notification registration callbacks, attach an app delegate using @UIApplicationDelegateAdaptor.',
    pitfalls: [
      'Own app-wide state at the app level instead of creating a separate copy on each screen.',
      'SwiftUI can recreate view values in a WindowGroup. Use @StateObject to own an ObservableObject and @EnvironmentObject to access an object that an ancestor provides.',
      'An app can declare multiple scenes, but declare only the scenes it needs.',
    ],
    confusable: {
      'app-delegate': "AppDelegate handles UIKit's app-level delegate callbacks. The App protocol defines SwiftUI's declarative entry point.",
      'scene-delegate': 'WindowGroup declares windows in SwiftUI without requiring a custom SceneDelegate.',
    },
  },
  'state-management': {
    quote: "I changed the data, but the UI didn't update.",
    summary:
      'In SwiftUI, give each piece of state a single source of truth and define which views can read or change it. SwiftUI updates views when the state they depend on changes.',
    detail: [
      "If changing data doesn't update the interface, check where the state is stored and whether the view observes it. SwiftUI derives the interface from the state the view reads.",
      'Use @State for local view state and @Binding when a child view needs to change a value its parent owns. To share an ObservableObject across a view hierarchy, own it with @StateObject and make it available to descendants through @EnvironmentObject.',
      'Start by asking who owns the data. Use @State for local value state. Use @Binding to read and write state owned elsewhere, or @ObservedObject to observe an ObservableObject provided to the view.',
    ],
    aliases: ['State', 'Source of truth'],
    states: {
      'source of truth': 'One place owns the data. Other views access or update that same data rather than keeping separate copies.',
      'one-way flow': 'State determines what views display, and events change state.',
      'view update': "When state a view depends on changes, SwiftUI reevaluates the view's body.",
    },
    apiTerms: {
      本地状态: 'Local state',
      借用: 'Binding to existing state',
      外部对象: 'Externally owned observable object',
      跨层级: 'State shared across a view hierarchy',
    },
    prompt:
      "Own the shopping cart in a @StateObject at the app entry point and provide it to the view hierarchy with .environmentObject. Read it in the cart screen with @EnvironmentObject, and pass a @Binding to checkout so it can edit the quantity. Don't create a separate cart on each screen.",
    pitfalls: [
      "Keeping separate copies of the same data is a common reason an update on one screen doesn't appear on another.",
      "A @StateObject persists when SwiftUI recreates a view value, but SwiftUI resets it if the view's identity changes. Own the object in a view with an identity that lasts as long as the state needs to.",
      "A plain let property doesn't make mutations to the value it references observable. Use an observable model for data that the view needs to track.",
    ],
    confusable: {
      'observed-object': 'State management covers where state lives and how it flows. ObservedObject is one property wrapper used to observe externally owned state.',
      'state-object': "@StateObject creates and owns an observable object for the lifetime of a view's identity. @ObservedObject observes an object supplied by another owner.",
      binding: 'A Binding provides two-way access to a value without owning it.',
    },
  },
  'observed-object': {
    quote: 'The object changed, so why didn’t the view update?',
    summary:
      'Observe an object supplied by another part of the app. When the object publishes a change, SwiftUI updates the view. The object’s owner manages its lifetime.',
    detail: [
      'If the view doesn’t update, check that it observes the same instance your code modifies. If the view creates the object with @ObservedObject, SwiftUI can recreate the view with a new instance.',
      'Use @StateObject when the view creates and owns the object. Use @ObservedObject when another part of the app creates the object and passes it to the view.',
      'Conform the object to ObservableObject and mark properties that need to publish changes with @Published.',
    ],
    aliases: ['@ObservedObject', 'ObservableObject'],
    states: {
      observed: 'The view subscribes to changes from the object.',
      published: 'A change to the property notifies subscribers.',
    },
    apiTerms: {
      属性包装器: 'Property wrapper',
      协议: 'Protocol',
    },
    prompt:
      'In the detail view, use @ObservedObject to observe the viewModel that the parent view passes in. The parent owns it using @StateObject. Make the viewModel conform to ObservableObject and mark properties that need to publish changes with @Published.',
    pitfalls: [
      'Creating an object with @ObservedObject can cause SwiftUI to replace the instance and lose its state when it recreates the view.',
      'If a property isn’t marked with @Published and the object doesn’t otherwise publish its changes, changing the property won’t trigger an update.',
      '@ObservedObject doesn’t provide stable storage across view recreations. Make sure the object has an owner that keeps the intended instance alive.',
    ],
    confusable: {
      'state-object': '@StateObject creates and owns the object. @ObservedObject observes an object supplied by another owner.',
      'environment-object': '@EnvironmentObject retrieves an object from the environment. With @ObservedObject, the parent view passes the object directly.',
    },
  },
  'environment-object': {
    quote: 'Do I really have to pass this data through all those views?',
    summary:
      'Share an observable object through the environment so views at any depth in the hierarchy can access it without passing it through each intermediate view.',
    detail: [
      'To avoid passing the object through each view, inject it on an ancestor with .environmentObject(obj) and read it in a descendant with @EnvironmentObject.',
      '@EnvironmentObject retrieves a shared observable object whose mutable properties the view can change. @Environment reads environment values, such as configuration settings, which an ancestor can override for its descendants.',
      'Reading a missing environment object causes a runtime error. Make sure every view that reads the object has an ancestor that supplies it.',
    ],
    aliases: ['@EnvironmentObject', 'environment'],
    states: {
      injected: 'An ancestor view adds the object to the environment.',
      read: 'A descendant view retrieves the object directly from the environment.',
    },
    apiTerms: {
      注入: 'Injection',
      读取: 'Reading',
    },
    prompt:
      'At the app’s entry point, add the user information store with .environmentObject(userStore). In views that need it, declare @EnvironmentObject var userStore: UserStore instead of passing it through intermediate views.',
    pitfalls: [
      'Reading an environment object without injecting it causes a runtime error. Check where you apply the modifier.',
      'Supply the environment object in previews as well, or the preview will fail.',
      'Reserve environment objects for data shared across views. Keep view-specific state local.',
    ],
    confusable: {
      'environment-values': '@EnvironmentObject retrieves a shared observable object. @Environment can read configuration values that an ancestor supplies.',
      'observed-object': 'A parent view passes an @ObservedObject directly. A view retrieves an @EnvironmentObject from the environment.',
    },
  },
  'state-object': {
    quote: 'All my data disappears when the view is recreated.',
    summary:
      'Create and own an observable object in a view. SwiftUI preserves the instance for the lifetime of the view’s identity.',
    detail: [
      'Use @StateObject to preserve the object when SwiftUI recreates the view. SwiftUI initializes the object once for a given view identity and reuses it while that identity remains unchanged.',
      '@StateObject owns the object. @ObservedObject observes an object that another part of the app owns.',
      'Using the wrong wrapper can reset state or cause the object to be released sooner than intended.',
    ],
    aliases: ['@StateObject', 'objectWillChange'],
    states: {
      'created once': 'SwiftUI creates the object once for a given view identity and reuses it for that identity.',
      owned: 'The view owns the object for the lifetime of its identity.',
    },
    apiTerms: {
      属性包装器: 'Property wrapper',
      配合: 'Related APIs',
    },
    prompt:
      'Declare @StateObject private var viewModel = OrderViewModel() in the view to create and own the viewModel. Don’t create it with @ObservedObject, because the object’s state can be lost when SwiftUI recreates the view.',
    pitfalls: [
      'Creating an object with @ObservedObject can cause its state to reset when SwiftUI recreates the view.',
      'SwiftUI evaluates the @StateObject initialization expression only once for each view identity, not each time it recreates the view.',
      'If another view supplies the object, observe that instance instead of creating a new one with @StateObject.',
    ],
    confusable: {
      'observed-object': '@StateObject creates and owns the object. @ObservedObject observes an object supplied by another owner.',
      'state-management': 'State management is the broader practice of managing data in a view hierarchy. @StateObject is one property wrapper that supports it.',
    },
  },
  binding: {
    quote: 'The child view needs to change a value in its parent.',
    summary:
      'A binding gives a child view read and write access to a value without making it the owner of that value.',
    detail: [
      'Use @Binding when a child view needs to change a value that its parent owns. The parent passes $value, and changes through the binding write back to the parent’s state.',
      'A binding doesn’t store the value. It connects the view to the existing source of truth.',
      'Controls such as Toggle, TextField, and Picker typically take bindings so they can update their values.',
    ],
    aliases: ['@Binding', 'two-way binding'],
    states: {
      'pass $': 'The parent view uses $ to pass a binding.',
      'read / write': 'The child view can read and write the value.',
      constant: 'A read-only binding, useful in previews.',
    },
    apiTerms: {
      属性包装器: 'Property wrapper',
      控件配合: 'Using bindings with controls',
    },
    prompt:
      'Declare @Binding var isOn: Bool in the settings toggle view and pass $notificationsEnabled from the parent. Changes to the toggle write directly to the parent’s state, so you don’t need a callback to synchronize the value.',
    pitfalls: [
      'Passing the value instead of its binding with $ doesn’t give the child view a way to write back to the parent’s state.',
      'A binding doesn’t own the value. Avoid keeping a separate copy of the same state in the child view.',
      'Use .constant() for a fixed value in a preview. In the app, pass a writable binding with $ when changes need to write back.',
    ],
    confusable: {
      'state-management': 'A binding provides access to an existing source of truth without owning the data.',
      'observed-object': '@ObservedObject observes changes to an object. A binding provides read and write access to a value.',
    },
  },
  'observable-macro': {
    quote: 'I don’t want to add @Published to every property.',
    summary:
      'Apply the @Observable macro to a class to make its stored properties observable without adding @Published or conforming to ObservableObject.',
    detail: [
      'The @Observable macro makes a class’s stored properties observable by default. SwiftUI tracks which properties a view reads and updates the view when those properties change.',
      'The macro is part of the Observation framework, available in SwiftUI starting in iOS 17. Use @State to own an observable instance and @Environment to retrieve one from the environment instead of using @StateObject or @ObservedObject.',
      '@Observable applies to classes, not structures. For value-type state, store the value with @State and pass a binding when a child view needs to edit it.',
    ],
    aliases: ['Observable macro', '@Observable', 'Observation macro'],
    states: {
      macro: 'Apply one macro to the class.',
      'no @Published': 'Stored properties are observable by default.',
      'granular update': 'A property change invalidates only views that depend on that property.',
    },
    apiTerms: {
      宏: 'Macro',
      视图里持有: 'Storing an instance in a view',
      环境里传: 'Passing an instance through the environment',
    },
    prompt:
      'Declare @Observable class OrderStore instead of conforming to ObservableObject. Omit @Published, store the instance in the view with @State private var store = OrderStore(), and inject it with .environment(store).',
    pitfalls: [
      '@Observable applies only to classes.',
      'Don’t use @StateObject or @ObservedObject for a type that uses @Observable alone. Those wrappers require ObservableObject conformance.',
      'SwiftUI support for Observation starts in iOS 17. Use ObservableObject when supporting earlier iOS versions.',
    ],
    confusable: {
      'observation-framework': '@Observable is a macro provided by the Observation framework.',
      'observed-object': 'A type that uses @Observable doesn’t need ObservableObject, @Published, or @ObservedObject.',
    },
  },
  'observation-framework': {
    quote: 'How does the view know when the data changes?',
    summary:
      'Starting in iOS 17, SwiftUI can use the Observation framework to track the properties a view reads and update the view when those properties change, without requiring ObservableObject and @Published.',
    detail: [
      'Starting in iOS 17, SwiftUI integrates with Observation. When a view reads properties of an @Observable type, SwiftUI tracks those dependencies and invalidates the view when a tracked property changes.',
      'Combine is a general-purpose framework for working with publishers and subscribers. Observation tracks property access and reports changes to those properties, which SwiftUI uses to update views.',
      'Projects that support older iOS versions can continue using ObservableObject with Combine. For new SwiftUI code targeting iOS 17 or later, prefer @Observable.',
    ],
    aliases: ['Observation', 'withObservationTracking'],
    states: {
      'tracked read': 'SwiftUI records which observable properties the view reads.',
      invalidation: 'When a tracked property changes, SwiftUI invalidates the views that depend on it.',
      'manual tracking': 'Outside a view, use withObservationTracking to track property accesses explicitly.',
    },
    apiTerms: {
      框架: 'Framework',
      标记: 'Annotation',
      手动追踪: 'Manual tracking',
    },
    prompt:
      'For new code, apply @Observable to the model class, store the instance in a view with @State, and use @Environment to retrieve it from the environment. Use the Observation APIs for that model rather than treating them as interchangeable with ObservableObject APIs.',
    pitfalls: [
      'An app can use both observation systems, but each model needs the APIs that match it. ObservableObject and @Observable aren’t interchangeable.',
      'SwiftUI support for Observation starts in iOS 17.',
      'Outside a SwiftUI view, use withObservationTracking when you need to track which observable properties your code reads.',
    ],
    confusable: {
      'observable-macro': '@Observable is the macro that the Observation framework provides.',
      combine: 'Combine supports general-purpose publisher and subscriber workflows. Observation tracks property dependencies, which SwiftUI uses to update views.',
    },
  },
  combine: {
    quote:
      'String together a sequence of asynchronous processing steps with publishers and subscribers.',
    summary:
      'Apple’s reactive framework. Publishers emit events, subscribers receive them, and operators transform, combine, and debounce the stream between them.',
    detail: [
      '“Stringing together a sequence of asynchronous steps” is a typical Combine use case: search field input → debounce → filter → request → update the UI.',
      'After iOS 17, its roles are increasingly divided. Observation handles view updates, while async/await handles asynchronous workflows. Combine remains useful in legacy code and wherever operator chains are needed.',
      'Manage subscription lifetimes carefully with AnyCancellable when using Combine. Otherwise, subscriptions can leak.',
    ],
    aliases: ['Combine', 'Publisher'],
    states: {
      Publisher: 'Produces values or a completion event.',
      Operators: 'map / filter / debounce / combineLatest.',
      Subscriber: 'Receives and processes values.',
      AnyCancellable: 'The subscription is released immediately if you do not retain it.',
    },
    apiTerms: {
      框架: 'Framework',
      订阅: 'Subscription',
      '与 SwiftUI': 'With SwiftUI',
    },
    prompt:
      'Use Combine for search field input: $searchText.debounce(for: .milliseconds(300), scheduler: RunLoop.main).removeDuplicates().sink { startSearch() }, and store the subscription in an AnyCancellable collection.',
    pitfalls: [
      'If you do not retain the subscription by storing it, it is released immediately and receives no events.',
      'When updating the UI from a background thread, switch to the main thread with receive(on:).',
      'Avoid mixing Combine and async/await in the same part of legacy and new code.',
    ],
    confusable: {
      'async-await': 'async/await is sequential asynchronous code, while Combine is an event-stream-based reactive framework.',
      'observation-framework': 'Observation handles view updates, while Combine handles event-stream processing.',
    },
  },
  'async-await': {
    quote: 'Keep this network request from blocking the UI.',
    summary:
      'Swift’s structured concurrency syntax. Mark asynchronous functions with async, wait for results with await, and write code that reads like synchronous code.',
    detail: [
      'The modern way to keep a request from blocking the UI is async/await. Mark the function with async and the call site with await. The compiler suspends and resumes the task as needed.',
      'It is easier to read than nested callbacks, but remember that await does not block a thread. It suspends the current task.',
      'Use Task { } to start an asynchronous task from a view, and .task { } to tie the task to the view’s lifecycle.',
    ],
    aliases: ['async', 'await', 'structured concurrency', 'asynchronous'],
    states: {
      'async func': 'A function that can suspend.',
      await: 'Suspends the current task until the result is available.',
      Task: 'Starts a concurrent task.',
      throws: 'Used with try / catch to handle failures.',
    },
    apiTerms: {
      异步函数: 'Asynchronous Function',
      启动任务: 'Start a Task',
      并发执行: 'Concurrent Execution',
    },
    prompt:
      'When the page appears, load data with .task { await viewModel.load() }. Define load as async throws, catch failures, and display an error state. Do not use DispatchQueue with callbacks.',
    pitfalls: [
      'Using await directly outside an async context causes a compilation error. Wrap the call in a Task when necessary.',
      'Forgetting await either produces an incomplete value or causes a compilation error.',
      'UI updates must run on the main actor with @MainActor. Otherwise, the app can crash or behave unexpectedly.',
    ],
    confusable: {
      combine: 'async/await is sequential asynchronous code, while Combine is an event stream.',
      'concurrency-task': 'Task is the container for a concurrent task, while async/await is the syntax used to write asynchronous code.',
      actor: 'An actor is a type that isolates state, while async/await is a way to call asynchronous code.',
    },
  },
  actor: {
    quote: 'Concurrent writes to the same data can crash the app.',
    summary:
      'A reference type that isolates state. Only one task can access its mutable state at a time, and external access must use await.',
    detail: [
      'Use an actor when multiple threads modify the same data. The compiler ensures that only one task enters the actor’s isolated state at a time, preventing concurrent state corruption.',
      'Accessing an actor’s members from outside the actor requires await, so actors are inherently asynchronous. Code inside the actor does not need locks.',
      '@MainActor is the most commonly used actor. It is bound to the main thread and is used to update the UI safely.',
    ],
    aliases: ['actor', 'thread safety', 'data isolation', 'isolated'],
    states: {
      'isolated state': 'Mutable state is protected.',
      'await access': 'Cross-actor access is asynchronous.',
      nonisolated: 'Members that do not require isolation can be marked nonisolated.',
    },
    apiTerms: {
      类型: 'Type',
      主线程: 'Main Thread',
      不隔离: 'Nonisolated',
    },
    prompt:
      'Implement an image cache with an actor, such as actor ImageCache, and store the data in a dictionary. Access it externally with await cache.image(for: key). Do not manually protect a mutable dictionary with locks.',
    pitfalls: [
      'Calling another actor’s members synchronously from within an actor can cause a deadlock or a compilation error.',
      'Using an actor like a regular class without await causes a compilation error.',
      'Actors cannot be subclassed, so they cannot replace every use of a class.',
    ],
    confusable: {
      'main-actor': 'MainActor is an actor bound to the main thread, while actor is the general concept.',
      'value-type-vs-reference': 'An actor is a reference type, but access to its state is protected by isolation.',
    },
  },
  'main-actor': {
    quote: 'Updating the UI from a background thread can crash the app.',
    summary:
      'An actor that binds code to the main thread. After code is annotated with it, that code runs on the main thread and is suitable for updating the UI.',
    detail: [
      'Use @MainActor when code updates the UI from a background thread. Add it to a class or function, and the compiler ensures that the code runs on the main thread.',
      'A SwiftUI View’s body runs on the main thread by default. Marking a view model with @MainActor avoids manually dispatching work with DispatchQueue.main.async.',
      'Accessing a main actor member from a background context requires await. This is expected overhead.',
    ],
    aliases: ['MainActor', 'main thread', '@MainActor', 'UI thread'],
    states: {
      'class annotated': 'All members of the class run on the main thread.',
      'function annotated': 'Only one function is bound to the main thread.',
      'await from background': 'Accessing a main actor member across threads.',
    },
    apiTerms: {
      标注: 'Annotation',
      对比旧写法: 'Compared with the Legacy Approach',
    },
    prompt:
      'Mark the view model with @MainActor so that all UI state updates run on the main thread. Perform network requests in an actor, then use await to return to the main actor and update the UI. Do not wrap the update in DispatchQueue.main.async.',
    pitfalls: [
      'Performing expensive work in @MainActor code can block the UI.',
      'Accessing a main actor member from a background context requires await. Forgetting it causes a compilation error.',
      'Do not add @MainActor to every type solely for safety.',
    ],
    confusable: {
      actor: 'An actor is a general isolation type, while MainActor is the special actor bound to the main thread.',
      'async-await': 'async/await is the syntax, while MainActor specifies where the code executes.',
    },
  },
  'concurrency-task': {
    quote: 'Start loading when the page appears and stop when it goes away.',
    summary:
      'The basic unit of concurrent work. Task { } starts an asynchronous task, while .task { } automatically starts and cancels a task with the view’s appearance and disappearance.',
    detail: [
      'Use .task to load data when a page appears and cancel the work when it disappears. It is simpler than manually writing onAppear and onDisappear.',
      'Task { } starts a task manually, so you must manage cancellation yourself. .task { } binds the task to the view’s lifecycle.',
      'Run multiple requests in parallel with async let or withTaskGroup. Await dependent requests sequentially.',
    ],
    aliases: ['Task', 'concurrent task', '.task', 'task group'],
    states: {
      'Task { }': 'Starts manually and requires manual cancellation.',
      '.task { }': 'Starts when the view appears and is canceled when it disappears.',
      'async let': 'Runs multiple child tasks concurrently.',
      TaskGroup: 'Runs a dynamic number of tasks in parallel.',
    },
    apiTerms: {
      启动: 'Start',
      随视图: 'With the View',
      并行: 'In Parallel',
    },
    prompt:
      'Load data with .task { await viewModel.load() }. Use .task(id: filter) to reload when the filter changes. The task is canceled automatically when the view disappears. Do not manually combine onAppear and onDisappear.',
    pitfalls: [
      'A manually created Task { } continues running after the page disappears unless you cancel it.',
      'When the id passed to .task(id:) changes, the task runs again. Ensure that each render does not produce a new id unintentionally.',
      'If one parallel task fails, handle the failure consistently or results can be lost.',
    ],
    confusable: {
      'task-cancellation': 'Task is the task itself, while cancellation is an operation on its lifecycle.',
      'async-await': 'async/await is the syntax, while Task is the container for the work.',
    },
  },
  'task-cancellation': {
    quote: 'The user left the page, but the request is still running.',
    summary:
      'A task lifecycle operation. Canceling a task does not stop it immediately. The task must check isCancelled at appropriate points and exit cooperatively.',
    detail: [
      'A request can continue after the page disappears because its task was not canceled. Swift cancellation is cooperative. After cancellation is marked, the task must check its state and exit.',
      'Check Task.isCancelled before loops or important steps, or call try Task.checkCancellation() to throw an error immediately when the task is canceled.',
      'URLSession automatically cancels a request when the task is canceled, which is the simplest case.',
    ],
    aliases: [
      'task cancellation',
      'Task.cancel',
      'isCancelled',
      'CancellationError',
    ],
    states: {
      'cancel()': 'Notifies the task that it should stop.',
      isCancelled: 'The task checks its state and exits.',
      checkCancellation: 'Throws CancellationError when the task is canceled.',
      withTaskCancellationHandler: 'Runs cleanup logic when cancellation occurs.',
    },
    apiTerms: {
      取消: 'Cancellation',
      检查: 'Check',
      清理: 'Cleanup',
    },
    prompt:
      'Cancel the loading task when the page disappears. Use try Task.checkCancellation() in the loading loop to exit early. Rely on URLSession’s automatic cancellation for the network request. Do not allow a request for a page that has disappeared to continue updating the UI.',
    pitfalls: [
      'Cancellation is cooperative. A task that does not check isCancelled continues running to completion.',
      'Do not update a page that has disappeared from a callback after cancellation.',
      'Retaining resources after cancellation can cause leaks. Clean them up.',
    ],
    confusable: {
      'concurrency-task': 'Task is the task, while cancellation is an operation on its lifecycle.',
      'async-await': 'Cancellation is cooperative and requires the task to check its state.',
    },
  },
  'dependency-injection': {
    quote:
      "This class creates its own networking layer, so we can't test it in isolation.",
    summary:
      'Pass dependencies into an object rather than having it create them. This lets you substitute implementations and makes testing easier.',
    detail: [
      'Creating the networking layer inside the class hard-codes the dependency, making it difficult to substitute a test implementation. With injection, the caller chooses which implementation to use.',
      'In SwiftUI, a common way to inject dependencies is through the environment. Use .environmentObject or .environment to provide a dependency that descendant views can retrieve by type.',
      'Consider injecting a dependency when you need an alternative implementation, such as for tests, previews, or a phased rollout.',
    ],
    aliases: ['DI'],
    states: {
      initializer: 'Pass the dependency as an init parameter.',
      environment: 'Provide the dependency through the SwiftUI environment.',
      protocol: 'Depend on an abstraction rather than a concrete implementation.',
    },
    apiTerms: {
      SwiftUI: 'SwiftUI',
      构造: 'Initialization',
    },
    prompt:
      "Inject the networking dependency into OrderViewModel using init(service: OrderServiceProtocol). Pass the production implementation by default and MockOrderService in tests. Don't create a URLSession directly in the view model.",
    pitfalls: [
      "If the object creates its own dependency, you can't substitute a test implementation, so tests have to make real network requests.",
      'If you need to pass a dependency through several view levels, use the environment instead of forwarding it through each initializer.',
      "Don't add an abstraction just for injection. Pass simple values directly.",
    ],
    confusable: {
      'environment-object': 'EnvironmentObject is one way to inject dependencies in SwiftUI. Dependency injection is the broader technique.',
      'protocol-oriented': 'Protocol-oriented programming is about depending on abstractions. Dependency injection is about supplying dependencies from outside the object.',
    },
  },
  'environment-values': {
    quote: 'How does a child view know whether Dark Mode is on?',
    summary:
      'Read configuration such as the color scheme, Dynamic Type size, and edit mode from the view hierarchy using @Environment.',
    detail: [
      'SwiftUI passes environment values down the view hierarchy. A descendant view can use @Environment to read a value such as the current color scheme.',
      "Environment values typically provide configuration that a view reads. An EnvironmentObject provides a shared observable object whose properties a view can update if they're mutable.",
      'Use EnvironmentKey to define a custom environment value, such as a list density setting that all descendant views can read.',
    ],
    aliases: ['@Environment', 'environment'],
    states: {
      colorScheme: 'The current light or dark color scheme.',
      dynamicTypeSize: 'The current Dynamic Type size.',
      editMode: 'Whether the list is in edit mode.',
      'custom key': 'Define a custom value using EnvironmentKey.',
    },
    apiTerms: {
      读取: 'Read',
      写入: 'Set',
      自定义: 'Customize',
    },
    prompt:
      'In a card view, read @Environment(\\.colorScheme) to choose a shadow for the current color scheme. Define a custom EnvironmentKey for compact mode, then set it on the root view with .environment(\\.isCompact, true).',
    pitfalls: [
      'To override a value read through @Environment, set it on an ancestor view using .environment.',
      'Provide a default value for each custom key so that views can read it even when no ancestor explicitly sets it.',
      'Changes to an environment value can cause dependent views to update. Avoid putting frequently changing data in the environment.',
    ],
    confusable: {
      'environment-object': 'An environment value typically provides configuration for a view to read. An EnvironmentObject provides a shared observable object that can expose mutable properties.',
      'preference-key': 'Environment values flow down the view hierarchy; preferences flow up.',
    },
  },
  'preference-key': {
    quote: 'The child view needs to tell its parent how tall it is.',
    summary:
      'Pass a value from a descendant view to an ancestor. The descendant sets the value with preference, and the ancestor observes it with onPreferenceChange.',
    detail: [
      "Use a preference key to report a child view's height to its parent. Preferences flow up the view hierarchy, in the opposite direction from environment values.",
      "Common uses include sizing a list header to fit its content and reporting a child view's scroll position to its parent.",
      'SwiftUI combines values written for the same key. If multiple child views set that key, define how to combine their values.',
    ],
    aliases: ['PreferenceKey', 'preference'],
    states: {
      write: 'A child view sets a value using preference.',
      read: 'An ancestor view observes the value using onPreferenceChange.',
      reduce: 'Define how to combine values from multiple child views.',
    },
    apiTerms: {
      协议: 'Protocol',
      写入: 'Set',
      读取: 'Read',
    },
    prompt:
      "Size a list header container to fit its content. Report the content height from the child view using .preference(key: HeightKey.self, value: contentHeight), then use .onPreferenceChange in the parent to update the container's height.",
    pitfalls: [
      'When multiple child views write to the same key, define a rule for combining their values.',
      'Preference changes can cause the parent view to update. Avoid reporting values that change at a high frequency.',
      "Observe the preference from an ancestor of the view that sets it. A view lower in the hierarchy won't receive it.",
    ],
    confusable: {
      'environment-values': 'Environment values flow down the view hierarchy; preferences flow up.',
      binding: 'A Binding provides two-way access to a value. A preference reports a value in one direction, from a descendant to an ancestor.',
    },
  },
  'view-modifier': {
    quote:
      "These screens all need the same rounded corners and shadow. Let's pull that into a reusable modifier.",
    summary:
      'Apply reusable appearance or behavior to a view. Chained calls such as .padding() and .background() are view modifiers.',
    detail: [
      'When several screens need the same rounded corners and shadow, use a custom ViewModifier to package those changes into a single call.',
      'Built-in methods such as .padding, .frame, and .background apply modifiers. To define a custom modifier, conform to the ViewModifier protocol.',
      "Modifiers can affect layout. Check which modifiers are applied and in what order when a view doesn't lay out as expected.",
    ],
    aliases: ['modifier', 'ViewModifier', '.modifier()'],
    states: {
      'built-in': 'Use modifiers such as .padding, .frame, and .background.',
      custom: 'Group changes in a type that conforms to ViewModifier.',
      extension: 'Expose the modifier as a method in a View extension.',
    },
    apiTerms: {
      协议: 'Protocol',
      应用: 'Apply',
      扩展: 'Extension',
    },
    prompt:
      'Package a corner radius of 16, a one-pixel border, and 16 points of padding in a custom modifier: struct CardStyle: ViewModifier. Add a .cardStyle() convenience method in an extension View and use it on all three screens.',
    pitfalls: [
      'Modifier order matters: .padding().background() and .background().padding() produce different results.',
      'Applying a modifier conditionally with if can produce different view types in each branch. Use @ViewBuilder to express those branches.',
      "A custom modifier can't directly access its parent view's state. Use environment values to supply the context it needs.",
    ],
    confusable: {
      'view-builder': 'A modifier applies appearance or behavior to a view. ViewBuilder combines multiple views into one result.',
      'environment-values': 'A modifier can set an environment value, but modifiers and environment values serve different purposes.',
    },
  },
  'view-builder': {
    quote: 'I need to put several child views in one container.',
    summary:
      "Declare multiple child views where SwiftUI expects a single view result, such as in VStack { }, a view's body, or a custom container.",
    detail: [
      "@ViewBuilder combines multiple view declarations into a single result. It enables SwiftUI's declarative view syntax.",
      'ViewBuilder is a result builder specifically for views. @resultBuilder is the Swift language feature for defining result builders.',
      'To create a custom container, define a view that accepts an @ViewBuilder closure and lays out the resulting content.',
    ],
    aliases: ['@ViewBuilder', 'DSL', 'container'],
    states: {
      body: "A view's body uses ViewBuilder.",
      'closure param': 'A custom container can accept a closure that declares multiple views.',
      'if / ForEach': 'Use if for conditional content and ForEach for repeated content.',
    },
    apiTerms: {
      属性包装器: 'Property Wrapper',
      底层: 'Underlying Mechanism',
      容器: 'Container',
    },
    prompt:
      'Create a custom Card container with init(@ViewBuilder content: () -> Content). Place the content in a VStack, then add rounded corners and a border. Use it as Card { Text("…"); Text("…") }.',
    pitfalls: [
      'Older versions of ViewBuilder limited a block to 10 direct child views. Use Group to group views or ForEach to generate repeated content.',
      "A builder body isn't an arbitrary sequence of statements. Local let declarations are supported; move logic the builder doesn't support into a helper.",
      'Outside a builder context, conditional branches that return some View must have the same underlying type. Use @ViewBuilder or place the conditional inside Group to combine branches with different view types.',
    ],
    confusable: {
      'result-builder': 'ViewBuilder is a result builder for views. Result builders are a general Swift language feature.',
      'view-modifier': "A modifier changes a view's appearance or behavior. ViewBuilder combines multiple views.",
    },
  },
  'result-builder': {
    quote: 'I want to be able to write it in this declarative style.',
    summary:
      'Combine multiple expressions into a single result using a Swift language feature. @ViewBuilder and @SceneBuilder are examples.',
    detail: [
      "Result builders let you write declarations on separate lines and combine them into one return value. This is what makes SwiftUI's declarative syntax possible.",
      '@ViewBuilder and @SceneBuilder are built-in result builders. You can also define your own.',
      'Define static methods such as buildBlock, buildOptional, and buildEither to specify how a custom builder combines results and handles conditional branches.',
    ],
    aliases: ['@resultBuilder', 'function builder', 'DSL'],
    states: {
      buildBlock: 'Combine multiple results into one.',
      buildOptional: 'Handle an if statement without an else branch.',
      buildEither: 'Handle the branches of an if / else statement.',
    },
    apiTerms: {
      声明: 'Declaration',
      系统内置: 'Built-in Builders',
    },
    prompt:
      'Define a custom @resultBuilder struct QueryBuilder that implements buildBlock, buildOptional, and buildEither so you can express query clauses with a DSL: Query { Where("age > 18"); OrderBy("name") }.',
    pitfalls: [
      "If a builder needs to support conditional syntax, implement the corresponding methods. Otherwise, those statements won't compile.",
      "A builder body doesn't support arbitrary statements. Move complex logic into a separate function.",
      'Define a custom DSL only if it makes the code easier for your team to read.',
    ],
    confusable: {
      'view-builder': 'ViewBuilder is a result builder designed for views.',
      'protocol-oriented': 'Protocol-oriented programming uses protocols to abstract over types. A result builder is a language feature for combining expressions.',
    },
  },
  'protocol-oriented': {
    quote: 'Use a protocol for the abstraction instead of a base class.',
    summary:
      'Define abstractions with protocols and provide default implementations in protocol extensions. Unlike class inheritance, this approach works with value types and lets you compose multiple behaviors.',
    detail: [
      'In Swift, prefer a protocol when you need a shared interface rather than a class hierarchy. Structures, enumerations, and classes can conform to protocols, and protocol extensions can provide default implementations. A class can inherit from only one superclass.',
      'Protocols work well with dependency injection: depend on a protocol rather than a concrete type so you can substitute a different implementation in tests.',
      "Avoid introducing an abstraction before you need it. If a protocol has only one implementation and you don't need to substitute another, use the concrete type directly.",
    ],
    aliases: ['POP', 'protocol', 'protocol extension'],
    states: {
      protocol: 'Defines an interface.',
      'extension default': 'Provides default implementations in a protocol extension.',
      'generic constraint': 'Uses a where clause to constrain associated types.',
    },
    apiTerms: {
      声明: 'Declaration',
      约束: 'Constraint',
    },
    prompt:
      'Define protocol OrderServiceProtocol with an async load method. Make both the production and Mock implementations conform to it. Have the ViewModel depend on the protocol rather than a concrete type, and inject the Mock implementation in tests.',
    pitfalls: [
      "Don't introduce a protocol solely to wrap a single implementation.",
      'A conforming type can supply its own implementation of a protocol requirement. A method declared only in an extension, however, is statically dispatched when called through the protocol.',
      'An associatedtype can make generic constraints and protocol-based APIs more complex.',
    ],
    confusable: {
      'dependency-injection': 'Protocol-oriented programming is about depending on an abstraction. Dependency injection is about supplying a dependency from outside. The two often work together.',
      'value-type-vs-reference': 'Structures, enumerations, and classes can conform to protocols. Only classes support class inheritance.',
    },
  },
  'value-type-vs-reference': {
    quote: "I changed this struct. Why didn't the original change?",
    summary:
      'Structures and enumerations have value semantics: assignment copies the value. Classes have reference semantics: assignment can leave two references to the same instance. SwiftUI view types are typically structures.',
    detail: [
      "Assigning a structure to another variable copies its value, so changing the copy doesn't change the original. Assigning a class instance to another variable copies the reference, so either variable can access the same instance.",
      'SwiftUI can recreate view values as it updates the interface. Use @State or another SwiftUI-supported state mechanism for mutable data that the view needs to preserve and observe across updates.',
      'Use a struct for models and configuration that benefit from value semantics. Use a class when you need object identity (===), shared mutable state, or inheritance.',
    ],
    aliases: ['struct vs class', 'copy semantics'],
    states: {
      struct: 'Assignment copies the value, giving each variable its own value.',
      class: 'Multiple references can refer to the same instance. Use === to compare identity.',
      'copy on write': 'Swift collections can share backing storage until a mutation requires a copy.',
    },
    apiTerms: {
      值类型: 'Value Type',
      引用类型: 'Reference Type',
      身份比较: 'Identity Comparison',
    },
    prompt:
      "Model orders with struct Order: Identifiable to avoid unintended changes through shared references. Use a class, optionally marked @Observable, for an order repository that needs shared state and identity. Don't expect a struct's mutable properties to be shared through assignment.",
    pitfalls: [
      "Changing a stored property on a view struct doesn't by itself trigger a UI update. Store mutable view state in @State or use another SwiftUI-supported state mechanism.",
      'Mutating a large collection can incur a copy-on-write cost if its storage is shared.',
      "If you need reference identity, use a reference type. You can't compare struct values with ===.",
    ],
    confusable: {
      'memory-management': 'ARC tracks references, not value-type instances themselves. A value can still contain references that ARC manages.',
      actor: 'An actor is a reference type, but actor isolation protects access to its isolated state.',
    },
  },
  'memory-management': {
    quote: 'The longer I use the app, the more memory it takes up.',
    summary:
      'Swift uses Automatic Reference Counting (ARC) to manage the lifetime of reference-type instances. ARC releases an instance when no strong references remain, but a strong reference cycle can keep instances alive.',
    detail: [
      'A strong reference cycle is one possible cause of steadily increasing memory use. If two objects strongly reference each other, neither can be released. A closure can create the same problem if it captures self strongly and self keeps the closure alive.',
      "ARC manages references to class instances, actor instances, and closures. Value-type instances aren't themselves reference counted, but they can contain references that ARC manages.",
      "Use the Allocations and Leaks instruments in Instruments to investigate which allocations remain live and identify objects that aren't being released as expected.",
    ],
    aliases: ['ARC', 'memory'],
    states: {
      strong: 'The default reference ownership. A strong reference keeps the instance alive.',
      weak: "Doesn't keep the instance alive and becomes nil when the instance is deallocated.",
      unowned: "Doesn't keep the instance alive. Accessing a safe unowned reference after the instance is deallocated causes a runtime error.",
      'capture list': 'Lets a closure specify how it captures a value, such as capturing self weakly.',
    },
    apiTerms: {
      弱引用: 'Weak Reference',
      闭包捕获: 'Closure Capture',
      工具: 'Tools',
    },
    apiNotes: {
      工具: 'Instruments — Allocations / Leaks',
    },
    prompt:
      "In a network completion handler, use [weak self] if the callback shouldn't keep the instance alive, then use guard let self else { return } before accessing it. Declare a delegate property as weak when the delegate owns the object that calls it.",
    pitfalls: [
      'A closure that captures self strongly can create a cycle if self also keeps the closure alive.',
      'When you use weak, handle the case where self is nil.',
      "Don't rule out a struct when investigating memory growth: the value itself isn't reference counted, but it can hold references to objects or heap-backed storage.",
    ],
    confusable: {
      arc: 'ARC is the reference-counting mechanism. Memory management is the broader topic.',
      'retain-cycle': 'A strong reference cycle is one specific cause of a memory leak.',
    },
  },
  arc: {
    quote: "I don't have to free memory manually in Swift, right?",
    summary:
      'With Automatic Reference Counting (ARC), the Swift compiler inserts retain and release operations as needed. An instance is deallocated when its last strong reference goes away.',
    detail: [
      "For ordinary Swift references, the compiler inserts the reference-counting operations. You don't write retain and release calls as you would under manual reference counting in Objective-C.",
      "ARC doesn't break strong reference cycles. If two objects keep strong references to each other after all external references are gone, neither count reaches zero.",
      "Structures and enumerations are value types and aren't themselves reference counted. Their storage isn't necessarily on the stack, and they can contain references managed by ARC.",
    ],
    aliases: ['Automatic Reference Counting', 'retain / release', 'ARC'],
    states: {
      retain: 'Records an additional strong reference.',
      release: 'Removes a strong reference.',
      deinit: 'Runs before a class instance is deallocated, after its last strong reference is released.',
    },
    apiTerms: {
      机制: 'Mechanism',
      释放钩子: 'Deinitializer',
    },
    apiNotes: {
      机制: "The compiler inserts the operations automatically. You don't manually call retain / release for ordinary Swift references.",
    },
    prompt:
      "Add a log message in a class's deinit to verify that its instances are deallocated when expected. If an instance stays alive unexpectedly, check whether a closure it retains also captures self strongly.",
    pitfalls: [
      "A struct isn't itself reference counted, but it can own references whose lifetimes ARC manages.",
      "ARC doesn't collect strong reference cycles.",
      "Don't assume that objects held through weak or unowned references are still available in deinit.",
    ],
    confusable: {
      'retain-cycle': "ARC is the lifetime-management mechanism. A strong reference cycle is a case it can't resolve on its own.",
      'weak-unowned': 'Use weak or unowned references to break a strong reference cycle.',
    },
  },
  'retain-cycle': {
    quote: "I closed the screen. Why didn't memory usage go down?",
    summary:
      'A strong reference cycle occurs when a chain of strong references leads back to its starting point, keeping the participating objects alive even after nothing outside the cycle references them.',
    detail: [
      "If a dismissed screen's objects remain alive, check for a strong reference cycle. For example, A may retain B while B retains A, or an object may retain a closure that strongly captures self. Overall memory usage alone doesn't establish that a cycle exists.",
      'Break the cycle by making one of its references weak or, when the referenced object is guaranteed to outlive that use, unowned. For a closure, consider [weak self].',
      'Common places to check include delegate properties, stored network callbacks, and timers. A target-based Timer keeps its target alive until the timer is invalidated.',
    ],
    aliases: ['retain cycle', 'strong reference cycle'],
    states: {
      'A ⇄ B': 'Each object strongly references the other, preventing either reference count from reaching zero.',
      'closure → self': 'The closure captures self strongly, and self keeps the closure alive.',
      'weak break': 'One link uses weak, breaking the chain of strong references.',
    },
    apiTerms: {
      打破: 'Breaking a Cycle',
      排查: 'Diagnosing a Cycle',
    },
    apiNotes: {
      排查: 'Instruments — Leaks / Allocations',
    },
    prompt:
      "Declare the delegate as weak var delegate: OrderDelegate?. In a network callback that shouldn't keep the owner alive, use [weak self] and guard let self else { return }. For a Timer, use the block-based API with a weak capture of self and invalidate the timer when it's no longer needed.",
    pitfalls: [
      'A strong delegate property can create a cycle if the delegate also keeps the delegating object alive.',
      'A target-based Timer can keep its target alive and continue firing after the screen is dismissed unless you invalidate it.',
      "After changing a reference to weak, decide what should happen when it's nil rather than silently skipping required work.",
    ],
    confusable: {
      'weak-unowned': 'A strong reference cycle is the problem. A weak or unowned reference can break the cycle.',
      arc: "ARC manages lifetimes through reference counting, but it can't break a strong reference cycle on its own.",
    },
  },
  'weak-unowned': {
    quote: 'Should I use weak or unowned here?',
    summary:
      'Neither reference keeps the instance alive. A weak reference becomes nil after deallocation, while accessing a safe unowned reference after the instance is deallocated causes a runtime error.',
    detail: [
      'Use weak when the referenced instance may be gone when you next use the reference. Use unowned only when you can guarantee that the instance is still alive whenever you access it.',
      'Use weak for delegates and closure captures of self that may outlive the referenced instance. A child can use unowned to refer to its parent if the parent is guaranteed to outlive the child.',
      'With weak, you need to handle nil. With unowned, accessing the reference after the instance is deallocated causes a runtime error.',
    ],
    aliases: ['weak', 'unowned'],
    states: {
      weak: 'An optional reference that automatically becomes nil when the instance is deallocated.',
      unowned: "Usually nonoptional. A safe unowned reference doesn't automatically become nil, and accessing it after the instance is deallocated causes a runtime error.",
      'capture list': 'Specifies the ownership of a capture, as in [weak self] / [unowned self].',
    },
    apiTerms: {
      声明: 'Declaration',
      闭包: 'Closure',
    },
    prompt:
      'Declare the delegate as weak var delegate: OrderDelegate?. In a closure, use [weak self] and guard let self else { return } when the work should stop if self is gone. Use unowned only when you can guarantee that the referenced instance will be alive at every access.',
    pitfalls: [
      'Accessing an unowned reference after the instance is deallocated causes a runtime error.',
      "Optional chaining on a weak reference can silently skip work when the reference is nil. Make sure that's the behavior you want.",
      'Use [unowned self] only if self is guaranteed to be alive whenever the closure accesses it.',
    ],
    confusable: {
      'retain-cycle': 'A weak or unowned reference can break a strong reference cycle.',
      'memory-management': "Memory management is the broader topic. Weak and unowned are two reference ownership options that don't keep an instance alive.",
    },
  },
  'view-controller-lifecycle': {
    quote: 'When does a screen start loading data?',
    summary:
      'The sequence of callbacks from creating a UIViewController, loading its view, presenting it, and dismissing it: loadView → viewDidLoad → viewWillAppear → viewDidAppear → viewWillDisappear.',
    detail: [
      'There is a standard answer to “when should data load?” Perform one-time initialization in viewDidLoad, and refresh data each time the screen appears in viewWillAppear.',
      'viewDidLoad is called only once after the view finishes loading. viewWillAppear and viewDidAppear are called every time the screen appears. Putting code in the wrong callback is a common reason data is not refreshed when returning to a screen.',
      'SwiftUI does not have these callbacks. Use .onAppear, .task, and scenePhase for the corresponding behavior.',
    ],
    aliases: ['viewDidLoad', 'UIViewController', 'viewWillAppear'],
    states: {
      loadView: 'Creates or loads the view.',
      viewDidLoad: 'Called once for one-time initialization.',
      viewWillAppear: 'Called before each appearance.',
      viewDidAppear: 'Called after the interface becomes visible.',
      viewWillDisappear: 'Called before leaving the screen to save state.',
    },
    apiTerms: {
      回调: 'Callbacks',
      'SwiftUI 对应': 'SwiftUI equivalent',
    },
    prompt:
      'Perform one-time initialization in viewDidLoad for a UIKit screen, such as registering cells and configuring appearance. Refresh data in viewWillAppear and save drafts in viewWillDisappear. Do not put work that must run every time in viewDidLoad.',
    pitfalls: [
      'Putting refresh logic in viewDidLoad means it will not run when the user returns to the screen.',
      'Accessing view.frame in viewDidLoad may return a size from before the final layout.',
      'SwiftUI does not have these callbacks. Do not mix UIKit lifecycle callbacks into SwiftUI code.',
    ],
    confusable: {
      'app-lifecycle': 'The app lifecycle covers the entire app moving between the foreground and background. The view controller lifecycle covers a single view controller.',
      'view-layout-pass': 'The lifecycle covers appearance and disappearance. Layout covers size calculation.',
    },
  },
  'view-layout-pass': {
    quote: 'Why is this view the wrong size?',
    summary:
      'The phase in which the system calculates a view’s size and position. UIKit resolves Auto Layout constraints, while SwiftUI negotiates a size by having the parent propose a size and the child return a size.',
    detail: [
      'When a view has the wrong size, first identify the layout system involved. UIKit uses constraints through Auto Layout, while SwiftUI uses a negotiation in which the parent proposes a size and the child returns a size.',
      'UIKit follows the updateConstraints → layoutSubviews → draw sequence. SwiftUI computes body and processes layout proposals without explicit layout callbacks.',
      'Common problems include laying out with frame in viewDidLoad in UIKit, when the final size is not yet known, and hard-coding a size with .frame in SwiftUI, which can clip the content.',
    ],
    aliases: ['layoutSubviews', 'Auto Layout'],
    states: {
      updateConstraints: 'Resolves constraints.',
      layoutSubviews: 'Sets the frames of subviews.',
      'layout proposal': 'SwiftUI sends a proposal from the parent, and the child returns a size.',
      'fixed size': 'Does not adapt to the parent view.',
    },
    apiTerms: {
      UIKit: 'UIKit',
      SwiftUI: 'SwiftUI',
    },
    prompt:
      'Use Auto Layout constraints for UIKit layouts instead of hard-coding frames in viewDidLoad. In SwiftUI, let child views size themselves to their content and use .fixedSize() to prevent compression. Do not hard-code a size with .frame(width:).',
    pitfalls: [
      'Laying out with frame in viewDidLoad uses a size that has not been determined yet.',
      'Hard-coding .frame(width:) in SwiftUI can clip the content.',
      'Constraint conflicts can cause a view to disappear. Check the constraint logs in the console.',
    ],
    confusable: {
      'view-controller-lifecycle': 'The lifecycle covers appearance and disappearance. Layout covers size calculation.',
      'view-modifier': 'A modifier can affect the layout result, so it is part of investigating layout problems.',
    },
  },
  'core-data': {
    quote: 'I need to store structured data locally.',
    summary:
      'Apple’s object graph persistence framework for managing entities, relationships, queries, and migrations, with SQLite commonly used as its underlying store.',
    detail: [
      'The traditional answer for storing structured data is Core Data. It manages more than a database, including object graphs, relationships, undo support, and migration.',
      'New projects often use SwiftData, which is built on the same Core Data foundation. Core Data remains appropriate when you need fine-grained control or are maintaining an existing project.',
      'The main learning curve involves managed object contexts and merge policies. Use the main context for interface updates and a separate background context for batch operations.',
    ],
    aliases: ['Core Data', 'NSManagedObject', 'NSPersistentContainer'],
    states: {
      model: 'The .xcdatamodeld file defines entities and relationships.',
      context: 'Manages creating, fetching, updating, and deleting objects.',
      fetch: 'Performs conditional queries with NSFetchRequest.',
      migration: 'Upgrades the model version.',
    },
    apiTerms: {
      容器: 'Container',
      对象: 'Object',
      查询: 'Fetch request',
    },
    prompt:
      'Use Core Data to store orders. Define an Order entity with id, title, and createdAt attributes. Use the main context for interface reads and writes, a background context for batch imports, and lightweight migration when upgrading the model.',
    pitfalls: [
      'Contexts must be merged when necessary across context boundaries, or the interface may not reflect changes.',
      'Changing the model without performing a migration can cause the app to crash.',
      'Do not perform large batch imports on the main thread.',
    ],
    confusable: {
      swiftdata: 'SwiftData is the newer declarative persistence framework built on Core Data.',
      userdefaults: 'UserDefaults is suitable for small configuration values, not structured data.',
    },
  },
  swiftdata: {
    quote:
      'I want to store local data without writing a lot of Core Data code.',
    summary:
      'A newer declarative persistence framework that uses @Model to mark model classes and @Query for fetching, with substantially less code than Core Data.',
    detail: [
      'Use SwiftData when you want to avoid extensive Core Data code. Add @Model to the model class, use ModelContainer for the container, use @Query for fetching, and access the results directly from the view.',
      'SwiftData still uses Core Data underneath, so its performance characteristics and migration concerns are related to those of Core Data.',
      'SwiftData requires iOS 17 or later. Continue using Core Data for earlier operating systems or when you need fine-grained control.',
    ],
    aliases: ['@Model', 'ModelContainer', 'SwiftData'],
    states: {
      '@Model': 'Adds persistence to a class with a macro.',
      ModelContainer: 'Manages the store.',
      '@Query': 'Fetches data directly in a view and refreshes it automatically.',
      modelContext: 'Creates, updates, and deletes model objects.',
    },
    apiTerms: {
      模型: 'Model',
      容器: 'Container',
      查询: 'Query',
    },
    prompt:
      'Use SwiftData to store to-do items. Define @Model class Todo with title, isDone, and createdAt properties. Attach .modelContainer(for: Todo.self) at the app entry point, fetch items with @Query in the list view, and insert new items with modelContext.insert.',
    pitfalls: [
      'SwiftData requires iOS 17 or later and is unavailable on earlier systems.',
      'Renaming a model property changes the schema and requires migration handling.',
      'Large batch operations still belong in a background context.',
    ],
    confusable: {
      'core-data': 'SwiftData is the newer declarative syntax built on Core Data.',
      'observable-macro': '@Model also makes a class observable, so its syntax resembles @Observable.',
    },
  },
  userdefaults: {
    quote: 'Remember that the user selected Dark Mode.',
    summary:
      'A system store for small key-value configuration values. It is suitable for switches, options, and the user’s last selection, but not for business data.',
    detail: [
      'Use UserDefaults to remember a user’s choice. It reads and writes key-value pairs and synchronizes them with system preferences, making it suitable for a few dozen configuration values.',
      'Do not use it for business data or large objects. UserDefaults loads its contents into memory, so large values can slow the app. Store sensitive information in the Keychain.',
      'Use @AppStorage with UserDefaults to bind a value directly to a SwiftUI view so the interface refreshes automatically when the value changes.',
    ],
    aliases: ['NSUserDefaults', 'defaults'],
    states: {
      'set / object': 'Stores and retrieves a value by key.',
      '@AppStorage': 'Binds a value directly in SwiftUI.',
      suiteName: 'Shares defaults through an App Group.',
    },
    apiTerms: {
      UIKit: 'UIKit',
      SwiftUI: 'SwiftUI',
      共享: 'Sharing',
    },
    prompt:
      'Use @AppStorage("selectedTheme") var selectedTheme: String = "system" to save the selected theme. Do not use UserDefaults to store an order list or images.',
    pitfalls: [
      'Do not store large objects or arrays containing thousands of values.',
      'Never store passwords or tokens in UserDefaults.',
      'To share defaults across apps, use suiteName with an App Group.',
    ],
    confusable: {
      keychain: 'The Keychain stores sensitive information such as passwords and tokens. UserDefaults stores ordinary configuration values.',
      'core-data': 'Core Data stores structured business data. UserDefaults stores small configuration values.',
    },
  },
  'file-system-sandbox': {
    quote: 'Where exactly does an app store its files?',
    summary:
      'Each app can read and write only within its own container directory. Use Documents for user data, Library for configuration, and Caches for recreatable cached data.',
    detail: [
      'There are standard locations for app files. Store user-generated data in Documents, which is backed up. Store configuration in Library, and temporary files in tmp, which can be deleted at any time.',
      'Do not store recreatable caches in Documents. They can be backed up to iCloud and consume unnecessary storage.',
      'Use FileManager URL APIs to obtain paths. Do not hard-code them.',
    ],
    aliases: ['Documents', 'Caches', 'container'],
    states: {
      Documents: 'Stores user-generated content and is backed up.',
      Library: 'Stores preferences and app state.',
      Caches: 'Stores recreatable data that the system can purge.',
      tmp: 'Stores temporary files that may be deleted at any time.',
    },
    apiTerms: {
      路径: 'Path',
      读写: 'Read and write',
    },
    prompt:
      'Store downloaded image caches in the Caches directory, where the system can purge them, and store user-edited documents in Documents. Obtain paths with FileManager.default.urls(for:in:) instead of hard-coding them.',
    pitfalls: [
      'Putting caches in Documents causes them to be backed up to iCloud and wastes storage.',
      'Do not hard-code paths because they can change after system updates.',
      'The tmp directory can be emptied at any time, so do not store important data there.',
    ],
    confusable: {
      'app-sandbox': 'The app sandbox provides permission isolation. File system directories are specific locations within that sandbox.',
      'app-group': 'An App Group provides a mechanism for sharing a directory among multiple apps.',
    },
  },
  'app-sandbox': {
    quote: "Why can't I read another app's files?",
    summary:
      'Each app is confined to its own sandbox. It can access only its own data and system resources for which it has explicit authorization.',
    detail: [
      "The inability to read another app's files is a sandbox design feature. The system blocks unauthorized access, and access to photos, location, and contacts requires user authorization.",
      'A sandbox is an access-control model, not encryption. You must still protect data after the user grants access.',
      'To share data between apps, use an App Group or a system-provided picker, such as a file picker or photo picker.',
    ],
    aliases: ['entitlement', 'privacy'],
    states: {
      container: 'Can access only its own directories.',
      authorization: 'Photos, location, camera, and contacts require authorization.',
      entitlement: 'Declare the capabilities the app needs in the project.',
      picker: 'Obtain data through a system picker without requesting full access.',
    },
    apiTerms: {
      授权: 'Authorization',
      能力: 'Capability',
    },
    apiNotes: {
      能力: 'The entitlement in Xcode Signing & Capabilities',
    },
    prompt:
      "Use PHPickerViewController to select a photo from the user's library without requesting full photo-library access. Request separate authorization only when you need to save a photo to the library. Don't request every permission at launch.",
    pitfalls: [
      "Don't request many permissions at launch. Users may deny them all.",
      'After authorization is denied, guide the user to Settings.',
      'Prefer a system picker over requesting full access when possible.',
    ],
    confusable: {
      'file-system-sandbox': 'A file-system sandbox describes where data is stored. An app sandbox describes what the app can access.',
      'app-group': 'An App Group provides a shared access path within the sandbox.',
    },
  },
  'app-group': {
    quote: 'The main app and its widget need to share data.',
    summary:
      'App Groups let the main app, extensions such as widgets and notification extensions, and multiple apps share a container directory and UserDefaults.',
    detail: [
      'Sharing data between the main app and a widget requires an App Group. When both targets declare the same group identifier, they can read and write to the same container.',
      'Shared content can include files in the shared directory, UserDefaults(suiteName:), and shared Keychain groups.',
      "Without an App Group, the extension process and the main app cannot see each other's data. This is the most common reason a widget has no data.",
    ],
    aliases: ['App Groups', 'group container', 'suiteName'],
    states: {
      'shared container': 'Files under group.com.x.app.',
      'shared defaults': 'UserDefaults using the same suite.',
      entitlement: 'The main app and the extension must declare the same group.',
    },
    apiTerms: {
      目录: 'Directory',
      偏好: 'Preferences',
    },
    prompt:
      'Share data between the main app and a Widget by declaring the App Group "group.com.example.app" in both targets. Have the main app write data to UserDefaults(suiteName: "group.com.example.app"), and have the Widget read from the same suite.',
    pitfalls: [
      'The main app and extension must declare the same group identifier, or they cannot read the shared data.',
      "Don't put sensitive data in the shared directory. Store it in a shared Keychain group.",
      'For large amounts of shared data, consider using files instead of UserDefaults.',
    ],
    confusable: {
      'app-sandbox': 'A sandbox provides isolation. An App Group provides sharing.',
      widget: 'A Widget is a presentation component. An App Group is the mechanism it uses to share data with the main app.',
    },
  },
  'crash-reporting': {
    quote: 'The app crashed in production. How do I find out where?',
    summary:
      'Crash reporting collects production crashes and reconstructs readable stack traces. You need the dSYM symbol table to locate the crash in your code.',
    detail: [
      "When an app crashes but you don't know where, the usual cause is missing symbolication. Crash logs contain addresses that require the dSYM to resolve to function names and line numbers.",
      'Xcode Organizer provides system crash reports, and MetricKit can also collect crash data. In either case, retain the dSYM.',
      'Triage crashes by severity. Launch crashes are the most critical, followed by main-thread crashes and then background crashes.',
    ],
    aliases: ['crash report', 'symbolication', 'MetricKit'],
    states: {
      'crash log': 'A crash stack recorded by the system.',
      symbolication: 'Use the dSYM to resolve the stack to function names and line numbers.',
      dSYM: 'Archive and retain the dSYM for every build.',
      metricKit: 'System-collected crash and hang data.',
    },
    apiTerms: {
      系统: 'System',
      符号表: 'Symbol table',
    },
    apiNotes: {
      符号表: 'dSYM, generated when archiving and required for symbolication',
    },
    prompt:
      'Add crash reporting by retaining the dSYM for every build and using MetricKit to collect production crashes and hangs. Triage crashes by launch, main-thread, and background impact.',
    pitfalls: [
      'Without the dSYM, symbolication is impossible, and the stack contains only addresses.',
      'The crash-reporting SDK itself can also crash, so provide a fallback.',
      "Don't include users' private data in crash context.",
    ],
    confusable: {
      'logging-oslog': "Logging records the app's execution. Crash reporting records crash stacks.",
      'unit-test': 'Unit tests catch issues before release. Crash reporting finds issues in production.',
    },
  },
  'logging-oslog': {
    quote: 'Can I still view logs after the app ships?',
    summary:
      'The unified system logging system uses Logger or os_log to record messages by level and category. You can filter the results in Console.',
    detail: [
      'The answer is os_log or Logger. The system collects these logs and lets you filter them in Console.app by subsystem, category, and level. print does not provide this capability.',
      'Use log levels appropriately. Use debug for development, info for normal flow, error for errors, and fault for serious failures. Add a subsystem and category to make filtering easier.',
      "Don't print users' private data in logs. Mark sensitive fields as private.",
    ],
    aliases: ['os_log', 'OSLog', 'Logger', 'print'],
    states: {
      debug: 'Use during development.',
      info: 'Records normal operations.',
      error: 'A recoverable error.',
      fault: 'An unrecoverable problem.',
    },
    apiTerms: {
      Swift: 'Swift',
      'Objective-C': 'Objective-C',
      查看: 'View',
    },
    apiNotes: {
      查看: 'Console.app / Xcode Devices',
    },
    prompt:
      "Use os.Logger for logging. Set the subsystem to the bundle ID, divide categories by module such as network, ui, and db, use the error level for errors, and mark private fields with privacy: .private. Don't use print.",
    pitfalls: [
      "Don't use print. You can't reliably view it after release, and it has no log levels.",
      "Don't log private data such as tokens or phone numbers.",
      'High-frequency logging can hurt performance. Avoid debug logging inside loops.',
    ],
    confusable: {
      'crash-reporting': "Logging records the app's execution. Crash reporting records crash stacks.",
      'unit-test': 'Tests verify that logic is correct. Logs help diagnose problems.',
    },
  },
  'unit-test': {
    quote: "How can I make sure this logic doesn't fail?",
    summary:
      'Automated verification for an individual function or type. Use XCTest or swift-testing to write assertions, and use dependency injection to replace external dependencies.',
    detail: [
      'Unit tests help verify that logic works as expected. Break the logic into independently testable units, and replace external dependencies with protocols and mocks.',
      'New projects can use swift-testing with the @Test macro for a more concise syntax. Existing projects can continue using XCTest.',
      'Testing is another reason to use dependency injection. Without injection, testing code without a network connection is difficult.',
    ],
    aliases: ['XCTest', 'swift-testing'],
    states: {
      XCTest: 'The traditional testing framework.',
      'swift-testing': 'The newer @Test macro syntax.',
      mock: 'A replacement for an external dependency.',
      'async test': 'A test for an async function.',
    },
    apiTerms: {
      XCTest: 'XCTest',
      'swift-testing': 'swift-testing',
    },
    prompt:
      "Write unit tests for OrderParser that provide JSON input and assert the parsed order array. Inject a MockOrderService for the network dependency, and test asynchronous functions with async tests. Don't make real requests from tests.",
    pitfalls: [
      'Tests that depend on real networks or real time are unstable.',
      "Don't write meaningless assertions just to increase code coverage.",
      "Put test code in a separate target so it isn't included in the release build.",
    ],
    confusable: {
      'dependency-injection': 'Dependency injection makes code testable.',
      'preview-provider': 'A Preview is for viewing the interface. A test verifies logic.',
    },
  },
  'preview-provider': {
    quote:
      'Having to run the Simulator for every small interface change is too slow.',
    summary:
      'Xcode previews render SwiftUI views in real time. You can inspect the interface without running the app and create previews for different states.',
    detail: [
      'Use a Preview to avoid running the Simulator for every change. The #Preview macro renders the view directly on the canvas and refreshes as you edit the code.',
      'Cover multiple states in previews, including empty, loading, error, dark mode, and larger text. This is where previews provide the most value.',
      'Use dependency injection in previews. A view that requires an environment object must receive one in the preview or the preview crashes.',
    ],
    aliases: [
      '#Preview',
      'PreviewProvider',
      'SwiftUI Preview',
      'Xcode Preview',
    ],
    states: {
      '#Preview': 'The newer shorthand syntax.',
      PreviewProvider: 'The older syntax.',
      traits: 'Size, dark mode, and other preview characteristics.',
      'display name': 'A name that makes the preview easier to identify and switch between.',
    },
    apiTerms: {
      宏: 'Macro',
      协议: 'Protocol',
      变体: 'Variants',
    },
    prompt:
      'Create three #Preview instances for an order list screen with normal data, an empty state, and dark mode. Inject the dependency in the preview with .environmentObject(MockStore()).',
    pitfalls: [
      "A preview crashes if you don't inject a required environment object.",
      "Don't depend on real network data in previews.",
      "A preview renders the view. Don't run side-effecting logic from it.",
    ],
    confusable: {
      'unit-test': 'A Preview displays the interface. A test verifies logic.',
      'environment-object': 'You must inject the environment object in the preview or it crashes.',
    },
  },
  'swift-package-manager': {
    quote: 'How do I add this library to my project?',
    summary:
      "Apple's official dependency management and modularization tool. Declare dependencies and targets in Package.swift, and let Xcode resolve them directly.",
    detail: [
      'The standard answer to “How do I add a library?” is Swift Package Manager. Add a package dependency in Xcode, or declare products in your own Package.swift.',
      'Swift Package Manager is also a modularization tool. Splitting a large project into multiple local packages can significantly improve build times.',
      'Choose dependency version requirements carefully, such as exact or upToNextMajor, to avoid unexpected upgrades.',
    ],
    aliases: ['SPM', 'Package.swift', 'Swift Package'],
    states: {
      package: 'Package.swift definition.',
      product: 'A library exposed to clients.',
      target: 'A compilation unit.',
      'version rule': 'Exact, major-version, or branch requirement.',
    },
    apiTerms: {
      清单: 'Manifest',
      依赖: 'Dependencies',
      目标: 'Targets',
    },
    prompt:
      'Split the networking layer into a local Swift package at Sources/NetworkKit. Make the main project depend on it with .package(path:), and use .upToNextMajor(from: "2.0.0") for third-party libraries to constrain them to the same major version.',
    pitfalls: [
      'An overly broad dependency version requirement can introduce breaking upgrades.',
      'Circular dependencies between packages cause dependency resolution to fail.',
      'Declare resource files for the appropriate target, or the app will not find them at runtime.',
    ],
    confusable: {
      'build-configuration': 'Swift Package Manager handles dependencies and modules. Build configurations manage Debug and Release parameters.',
      'protocol-oriented': 'Swift Package Manager organizes projects. Protocol-oriented programming is a code abstraction approach.',
    },
  },
  'build-configuration': {
    quote:
      'How do I distinguish the test environment from the production environment?',
    summary:
      'Use different parameters for the same code under different build configurations. Debug supports development and troubleshooting, Release enables optimization, and xcconfig files manage values such as API endpoints.',
    detail: [
      'Use build configurations to distinguish test and production environments. Debug and Release can have different compiler settings, compilation conditions, and API endpoints.',
      'Do not hard-code environment endpoints in source code. Store them in an xcconfig file or Info.plist, and have the code read the configuration.',
      'Wrap development-only code, such as test-server and logging code, in #if DEBUG so it is compiled only for debugging.',
    ],
    aliases: ['Debug / Release', 'xcconfig', 'scheme'],
    states: {
      Debug: 'Optimization disabled with debugging information preserved.',
      Release: 'Optimization enabled for a smaller binary.',
      xcconfig: 'Centralized build settings management.',
      '#if DEBUG': 'Code compiled only for debugging.',
    },
    apiTerms: {
      配置: 'Configuration',
      条件编译: 'Conditional Compilation',
      Scheme: 'Scheme',
    },
    apiNotes: {
      配置: 'Build Settings / .xcconfig',
      Scheme: 'The Xcode Scheme determines which configuration to use when running.',
    },
    prompt:
      'Put the API endpoints in an xcconfig file, using the test domain for Debug and the production domain for Release. Read the value from Info.plist in code, and wrap debugging logs in #if DEBUG so they are excluded from the release build.',
    pitfalls: [
      'Hard-coding the API endpoint in source code means that switching environments requires code changes.',
      'Debugging code that is not wrapped in #if DEBUG is included in the release build.',
      'Crash logs from a Release build require the corresponding dSYM.',
    ],
    confusable: {
      'feature-flag': 'A build configuration is determined at compile time. A feature flag can be switched at runtime.',
      'swift-package-manager': 'Swift Package Manager handles dependencies. Build configurations manage compiler settings.',
    },
  },
}
