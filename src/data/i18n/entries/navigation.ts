import type { EntryTranslationMap } from '../types'

export const entriesEn: EntryTranslationMap = {
  'navigation-stack': {
    quote: 'Tap a row to open its detail view, then go one level deeper from there.',
    summary:
      'A container for hierarchical page navigation: push a new page and pop back to the previous one.',
    detail: [
      'NavigationStack manages hierarchical navigation. Each push adds a page to the top of the stack, and each pop removes one. The top page determines what appears onscreen as well as the navigation bar’s title and back button.',
      'The stack does not decide how pages navigate; it only models hierarchy. Navigation is driven by NavigationLink or NavigationPath, and the navigation bar is simply the appearance of the top page.',
      'NavigationStack replaces the older NavigationView. Do not use NavigationView in new code.',
    ],
    aliases: [
      'NavigationStack',
      'navigation stack',
      'push',
      'hierarchical navigation',
      'NavigationView (legacy)',
    ],
    stateNames: {
      '根页面': 'Root page',
    },
    states: {
      '根页面': "No back button appears, and the title is the root view's title.",
      push: 'The new page slides in from the trailing edge and becomes the top of the stack.',
      pop: 'The top page is removed and the previous page returns.',
      popToRoot: 'Clears the stack in one operation and returns to the first level.',
    },
    apiTerms: {
      '容器': 'Container',
      '路由表': 'Route table',
      '标题': 'Title',
      '层级路径': 'Hierarchy path',
    },
    prompt:
      'Build three navigation levels: list, detail, and booking. Wrap the root list in NavigationStack(path: $path), navigate with NavigationLink(value: item), provide the detail destination with .navigationDestination(for: Item.self), and push the third level from the detail view with NavigationLink(value: booking). Do not use the deprecated NavigationView.',
    pitfalls: [
      'Place only one root view inside NavigationStack. Provide every other destination through navigationDestination.',
      'Attach navigationDestination inside the NavigationStack; otherwise links do nothing.',
      'Do not nest another NavigationStack inside a NavigationStack, or you will get two navigation bars.',
    ],
    confusable: {
      'navigation-split-view':
        'NavigationStack is a single-column hierarchy; NavigationSplitView lays out multiple columns side by side.',
      'navigation-bar':
        'The navigation bar is the top appearance of the top page; NavigationStack is the container that manages hierarchy.',
      'sheet-presentation':
        'Pushing a page goes deeper in the hierarchy; a sheet is a temporary task layered above the current page.',
    },
  },
  'navigation-split-view': {
    quote: 'A directory on the left and content on the right, side by side on iPad.',
    summary:
      'A navigation container with two or three side-by-side columns: sidebar, content, and detail. It automatically collapses into a hierarchical stack on narrow screens.',
    detail: [
      'NavigationSplitView describes relationships between columns rather than page hierarchy: the sidebar is a directory, content is a list, and detail is the selection. On wide screens the columns appear side by side; on narrow screens they collapse into a NavigationStack.',
      'Use the sidebar, content, and detail closures for three columns, or sidebar and detail for two. On narrow screens the system turns it into push/pop navigation, so you do not need two separate interfaces.',
      'Control column visibility with columnVisibility. Use preferredCompactColumn to choose which column appears first after collapsing on a narrow screen.',
    ],
    aliases: [
      'NavigationSplitView',
      'split navigation',
      'master-detail',
      'Split view',
      'sidebar and content',
    ],
    stateNames: {
      '两栏': 'Two columns',
      '三栏': 'Three columns',
      '窄屏折叠': 'Compact collapse',
    },
    states: {
      '两栏': 'Shows the directory and detail side by side.',
      '三栏':
        'A directory, list, and detail structure such as Mail or Files.',
      columnVisibility: 'Shows or hides the sidebar.',
      '窄屏折叠': 'Becomes push/pop navigation at compact width.',
    },
    apiTerms: {
      '容器': 'Container',
      '栏目可见性': 'Column visibility',
      '窄屏首选栏': 'Preferred compact column',
      '风格': 'Style',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Build an iPad mail client with a three-column NavigationSplitView: a folder sidebar, message list content, and message body detail. Let narrow screens collapse into a hierarchy, and use columnVisibility to control the sidebar. Do not create a separate iPad-only interface.',
    pitfalls: [
      'Columns collapse into a stack on narrow screens, so state must survive transitions between the two presentations.',
      'Each column usually needs its own NavigationStack; otherwise pushes affect only that column.',
      'Do not give the sidebar a fixed width; the system takes over when the view collapses.',
    ],
    confusable: {
      'navigation-stack':
        'NavigationSplitView expresses side-by-side columns; NavigationStack expresses page hierarchy.',
      sidebar:
        'A sidebar is one column or component; NavigationSplitView is the navigation container that hosts it.',
      'tab-sidebar':
        'A tab sidebar is TabView’s wide-screen sidebar form; split navigation is NavigationSplitView.',
    },
  },
  'navigation-link': {
    quote: 'Tap this row to open the next page.',
    summary:
      'A view control that specifies where a tap navigates. Value-based links use a route table; destination-based links provide the target view directly.',
    detail: [
      'NavigationLink has two forms. NavigationLink(value:) carries only data, and the target is supplied by .navigationDestination(for:) on the NavigationStack. This is the preferred approach because routes are centralized and can be driven programmatically. NavigationLink { label } destination: { … } embeds the target directly; it is quicker to write but cannot be driven by a path.',
      'A NavigationLink works only inside a NavigationStack or one column of a split view. Outside those containers, tapping it does nothing.',
      'A value-based link requires its value type to conform to Hashable and requires a matching navigationDestination on the current stack. Without one, the link silently does nothing.',
    ],
    aliases: ['NavigationLink', 'navigation link', 'push link', 'row navigation'],
    stateNames: {
      'value 型': 'Value-based',
      'destination 型': 'Destination-based',
      '禁用': 'Disabled',
    },
    states: {
      'value 型':
        'The link carries a value, and the route table provides the destination.',
      'destination 型': 'The destination view is embedded in the link.',
      '禁用': 'The entire link can be disabled.',
    },
    apiTerms: {
      '带值链接': 'Value-based link',
      '内嵌目标': 'Embedded destination',
      '路由表': 'Route table',
      '单条路由': 'Single route',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Navigate from a list row to a detail view: use NavigationLink(value: item) { HStack { … } } and attach .navigationDestination(for: Item.self) { item in DetailView(item) } to the NavigationStack. Do not embed the destination with destination:; the route must be drivable by path.',
    pitfalls: [
      'A value-based link with no matching navigationDestination does nothing and produces no error.',
      'NavigationLink must be inside a NavigationStack or a column of a split view.',
      'The value type must conform to Hashable. Unstable IDs can cause repeated pushes on every render.',
    ],
    confusable: {
      'navigation-path':
        'NavigationLink is the control that initiates navigation; NavigationPath is the state describing the current depth.',
      'programmatic-navigation':
        'NavigationLink is triggered by a tap; programmatic navigation appends routes in code.',
      'deep-link':
        'A deep link enters from a URL or notification; NavigationLink navigates from within the interface.',
    },
  },
  'navigation-path': {
    quote: 'Remember the current depth and return there after sign-in.',
    summary:
      'A type-erased collection representing the contents of the current navigation stack. It supports appending, popping, popping by count, and encoding for restoration.',
    detail: [
      'NavigationPath is the state that describes which pages are currently in the stack. append pushes a level, removeLast pops one, removeLast(k) pops k levels, and count reports the current depth.',
      'The path is type-erased, so one stack can contain values of different types, such as detail, settings, and search-result routes. The route table dispatches by type.',
      'Because NavigationPath can be encoded, it can be combined with @SceneStorage for state restoration. This makes it more convenient than storing a plain array.',
    ],
    aliases: ['NavigationPath', 'navigation path', 'route stack', 'route state'],
    states: {
      append: 'Pushes a route value onto the top of the stack.',
      removeLast:
        'Pops one level by default, or multiple levels when a count is provided.',
      'count / isEmpty': 'Determines whether the root page is currently displayed.',
      Codable: 'Supports state restoration when used with SceneStorage.',
    },
    apiTerms: {
      '路径': 'Path',
      '绑定': 'Binding',
      '追加 / 弹出': 'Append / pop',
      '可编码表示': 'Codable representation',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Return to a deep page after sign-in: store navigation state as @State private var path = NavigationPath(), then call path.append(.detail(item)) after authentication. Check path.isEmpty to determine whether the root page is showing. Do not embed destinations with NavigationLink.',
    pitfalls: [
      'NavigationPath is type-erased; storing incompatible types can prevent navigationDestination from matching them.',
      'Every value in the path must be Codable for state restoration.',
      'Assigning an array-like value does not trigger a push. Use append and removeLast.',
    ],
    confusable: {
      'navigation-link':
        'NavigationLink is a tappable control; NavigationPath is the state describing which pages are in the stack.',
      'programmatic-navigation':
        'Programmatic navigation is the behavior; NavigationPath is the state that implements it.',
      'state-restoration':
        'NavigationPath is the state; state restoration is the mechanism that persists and restores it.',
    },
  },
  'tab-view': {
    quote: 'A few tabs at the bottom; tap one to show its content.',
    summary:
      'A container for a set of peer pages. Each tab has its own content, and switching tabs does not create a hierarchy.',
    detail: [
      'TabView represents peer switching: all tabs are at the same level, the selected tab is shown, and changing tabs neither pushes nor changes hierarchy. This is its main difference from NavigationStack.',
      'The syntax is TabView(selection:) { Tab("Home", systemImage: "house", value: .home) { HomeView() } }. The type of each tab’s value must match the selection type.',
      'Appearance—including the floating Liquid Glass bar, minimization behavior, and the search tab—belongs to the tab bar component. This entry covers the container and switching logic.',
    ],
    aliases: ['TabView', 'tab container', 'bottom tab switching'],
    states: {
      selection: 'Binds the selected value and supports programmatic switching.',
      Tab: 'A title, image, value, and content for one tab.',
      TabSection:
        'Groups multiple tabs together; groups are displayed in the sidebar presentation.',
      sidebarAdaptable: 'Turns the tab bar into a sidebar on wide screens.',
    },
    apiTerms: {
      '容器': 'Container',
      '单个标签页': 'Individual tab',
      '标签分组': 'Tab group',
      '风格': 'Style',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Create four top-level modules in a bottom tab bar: TabView(selection: $tab) { Tab("Home", systemImage: "house", value: .home) { HomeView() } … }, with a NavigationStack inside each tab. Switching tabs must not alter navigation hierarchy.',
    pitfalls: [
      'The tab value type must match the selection type, or selection will not update.',
      'Each tab needs its own NavigationStack to support pushes.',
      'Do not place TabView inside a NavigationStack and then push from it; doing so creates two levels of bars.',
    ],
    confusable: {
      'tab-bar':
        'The tab bar is the appearance of the bottom bar; TabView is the container that manages peer pages.',
      'navigation-stack':
        'TabView switches between peers; NavigationStack navigates deeper.',
      'tab-sidebar':
        'A tab sidebar is TabView’s sidebar presentation on wide screens.',
    },
  },
  'sheet-presentation': {
    quote: 'A panel slides up from the bottom and its height can be dragged.',
    summary:
      'Presents a temporary task as a modal layer above the current page. It slides up from the bottom and can have multiple detent heights.',
    detail: [
      'A sheet represents a temporary task layered above the current page. The current page remains in the stack, and the sheet covers it. Dismissing the sheet does not change the navigation hierarchy.',
      'Height is often described incorrectly. A sheet does not have a single “popover height”; it has detents. presentationDetents([.medium, .large]) provides a half-height and a full-height stop, and the user can drag between them.',
      'The distinction from push determines when to use each: use push when the user should return to the previous page within a hierarchy; use a sheet when the user must complete an independent task first.',
    ],
    aliases: ['sheet', '.sheet', 'bottom sheet', 'panel', 'drawer (misnomer)'],
    stateNames: {
      '多档': 'Multiple detents',
      '背景可交互': 'Interactive background',
    },
    states: {
      'medium detent': 'Approximately half the screen height.',
      'large detent': 'Nearly the full screen height.',
      '多档':
        'Provides multiple detents that the user can switch between by dragging.',
      grabber: 'The draggable indicator at the top edge.',
      '背景可交互':
        'At certain detents, content behind the sheet remains visible and interactive.',
    },
    apiTerms: {
      '呈现': 'Presentation',
      '按数据呈现': 'Item-based presentation',
      '停靠高度': 'Detents',
      '拖拽指示': 'Drag indicator',
      '关闭': 'Dismiss',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Slide a filter panel up from the bottom when Filter is tapped: .sheet(isPresented: $showFilter) { FilterView() }.presentationDetents([.medium, .large]).presentationDragIndicator(.visible), and dismiss it from inside using @Environment(\\.dismiss). Do not use a full-screen cover.',
    pitfalls: [
      'Multiple .sheet modifiers on one view can overwrite each other. Dismiss one before presenting another.',
      'A NavigationStack inside a sheet must provide its own navigation bar and close button.',
      'To show a centered card only on iPad, use a popover or presentationCompactAdaptation.',
    ],
    confusable: {
      sheet:
        'The System Components entry sheet covers the sheet’s appearance; this entry covers its behavior as a modal presentation.',
      'full-screen-cover':
        '.sheet is draggable and supports partial heights; .fullScreenCover fills the screen and cannot be dismissed by dragging.',
      'page-sheet':
        'A page sheet is a full-height, rounded system card; .sheet derives its height from detents.',
    },
  },
  'full-screen-cover': {
    quote: 'Fill the entire screen and prevent pull-to-dismiss.',
    summary:
      'Presents a new page modally across the full screen. It cannot be dismissed by dragging, so the content must provide its own exit.',
    detail: [
      'fullScreenCover suits flows that must be completed before returning, such as full-screen previews, scanning, sign-in, or playback. It covers the entire screen, completely hiding the page below, and cannot be dismissed with a drag.',
      'Because the system provides no dismiss gesture, the presented page must include a close button that calls dismiss. This is the most important interaction difference from .sheet.',
      'It is presented with isPresented or item and dismissed with @Environment(\\.dismiss).',
    ],
    aliases: [
      'fullScreenCover',
      'full-screen modal',
      'full-screen presentation',
    ],
    stateNames: {
      '必须提供退出': 'Exit required',
    },
    states: {
      isPresented: 'Controls presentation with a Boolean state.',
      item:
        'Presents when a value is present and replaces the content when the value changes.',
      '必须提供退出': 'The content must provide its own close button.',
    },
    apiTerms: {
      '呈现': 'Presentation',
      '按数据呈现': 'Item-based presentation',
      '关闭': 'Dismiss',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Open a full-screen image when a thumbnail is tapped: .fullScreenCover(item: $selected) { item in ZoomView(item: item) }, with a close button in the top-trailing corner that calls dismiss(). Do not use .sheet, which could be dismissed accidentally with a drag.',
    pitfalls: [
      'If you forget the close button, the user is trapped in the full-screen presentation.',
      'Content in a fullScreenCover needs its own NavigationStack to support pushes.',
      'Multiple fullScreenCover modifiers on one view also overwrite each other.',
    ],
    confusable: {
      'sheet-presentation':
        '.sheet can be partial height and drag-dismissed; fullScreenCover fills the screen and requires an explicit exit.',
      'modal-presentation-style':
        'Presentation style is a UIKit configuration; fullScreenCover is a SwiftUI convenience modifier.',
      'navigation-stack':
        'Push preserves hierarchy and provides a back button; fullScreenCover is modal and does not change the stack.',
    },
  },
  'popover-presentation': {
    quote: 'Show a small bubble with an arrow beside a button.',
    summary:
      'A floating panel with an arrow that points to the control that presented it. On wide screens it is a popover; on narrow screens it adapts to a sheet.',
    detail: [
      'A popover is anchored beside a control, with an arrow pointing to the button that presented it. It can contain lists, forms, or small canvases.',
      'On iPhone, a popover automatically adapts into a bottom sheet. To preserve the popover form on a narrow screen, explicitly disable compact adaptation.',
      'The presenting control provides the anchor. Ensure that it exists and remains onscreen; otherwise the popover may attach to the screen edge or fail to appear.',
    ],
    aliases: ['popover', '.popover', 'popover bubble', 'anchored panel'],
    stateNames: {
      '宽屏气泡': 'Wide-screen popover',
      '窄屏适配': 'Compact adaptation',
      '保留气泡': 'Preserve popover',
      '箭头方向': 'Arrow direction',
    },
    states: {
      '宽屏气泡': 'The default presentation on iPad and Mac.',
      '窄屏适配': 'Becomes a bottom sheet by default on iPhone.',
      '保留气泡': 'Explicitly disables compact adaptation.',
      '箭头方向':
        'The popover chooses an arrow direction that stays within the screen bounds.',
    },
    apiTerms: {
      '呈现': 'Presentation',
      '按数据呈现': 'Item-based presentation',
      '紧凑适配': 'Compact adaptation',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Show a color picker beside a toolbar button: .popover(isPresented: $showColors, arrowEdge: .top) { ColorPickerView() }. To keep a popover instead of the default sheet on iPhone, add .presentationCompactAdaptation(.popover).',
    pitfalls: [
      'If the anchor control moves offscreen, the popover attaches to an edge or cannot be shown.',
      'iPhone presents a sheet by default. Disable compact adaptation when a popover is required.',
      'Scrollable content inside a popover needs an explicit size; otherwise the system may compress it.',
    ],
    confusable: {
      popover:
        'The System Components entry popover covers the component’s appearance; this entry covers anchors and adaptation for modal presentation.',
      'sheet-presentation':
        'A popover is anchored beside a control and has an arrow; a sheet slides up from the bottom.',
      'alert-presentation':
        'An alert interrupts a flow and requires a response; a popover is an optional supplementary panel.',
    },
  },
  'alert-presentation': {
    quote: 'Show a prompt asking “Are you sure you want to delete this?”',
    summary:
      'Interrupts the current flow for an important decision. Alerts are warnings that require a response; confirmation dialogs offer choices after an action.',
    detail: [
      'Both presentations are modal interruptions, but their tone differs. Use .alert for warnings and confirmations that require a decision. Use .confirmationDialog when an action the user just initiated has several possible paths.',
      'An alert lays out up to two buttons horizontally and stacks three or more vertically. preferredAction emphasizes the preferred choice. A confirmation dialog appears as a bottom action sheet on iPhone and a popover on iPad.',
      'Both are triggered with isPresented, and onDismiss is called only after the presentation closes.',
    ],
    aliases: [
      'alert',
      'confirmation dialog',
      'warning dialog',
      'confirmation prompt',
      'dialog',
    ],
    states: {
      alert: 'Interrupts the flow with a title, message, and one to three buttons.',
      preferredAction: 'Emphasizes the choice the user is most likely to make.',
      confirmationDialog:
        'Appears as a bottom action sheet on iPhone and a popover on iPad.',
      destructive: 'Displays the button in red.',
    },
    apiTerms: {
      '警告': 'Alert',
      '动作分支': 'Action choices',
      '按钮角色': 'Button role',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Confirm before deleting: .alert("Delete this photo?", isPresented: $showDelete, presenting: photo) { photo in Button("Delete", role: .destructive) { … }; Button("Cancel", role: .cancel) { } } message: { … }. Mark the dangerous action as destructive and the cancellation as cancel.',
    pitfalls: [
      'More than three alert buttons stack vertically and can make the interface much taller.',
      'Multiple alerts or confirmation dialogs attached to one view compete with one another.',
      'A confirmation dialog on iPad needs an appropriate anchor; otherwise it attaches to a window edge.',
    ],
    confusable: {
      alert:
        'The System Components entry alert covers the component’s appearance; this entry covers its presentation behavior as a modal interruption.',
      'action-sheet':
        'An action sheet is the component form for action choices; SwiftUI exposes it as .confirmationDialog.',
      'popover-presentation':
        'An alert interrupts the flow and requires a response; a popover is an optional supplementary panel.',
    },
  },
  'deep-link': {
    quote: 'Open the order detail page directly from a notification.',
    summary:
      'Opens a specific internal page from outside the app, such as from a URL, notification, or widget. Parse the input into a route and add it to the navigation path.',
    detail: [
      'A deep link maps an external entry point to an internal route. Receive it with onOpenURL or onContinueUserActivity, parse it into a route value, and append that value to NavigationPath.',
      'Common sources include custom URL schemes such as myapp://order/123, Universal Links on an HTTPS domain (with apple-app-site-association configured), and userInfo in a push notification.',
      'Handle cold launches as well: if the navigation stack does not exist yet, store the incoming link and append it after the root view has mounted.',
    ],
    aliases: [
      'deep link',
      'Universal Link',
      'URL scheme',
      'onOpenURL',
    ],
    stateNames: {
      '冷启动': 'Cold launch',
      '解析失败': 'Parse failure',
    },
    states: {
      onOpenURL:
        'Receives custom scheme URLs and Universal Links in SwiftUI.',
      onContinueUserActivity:
        'Another channel for Handoff and Universal Links.',
      '冷启动':
        'Links received before the root view mounts must be stored and appended afterward.',
      '解析失败':
        'If a URL cannot be parsed, do not stall; fall back to the root page or an error page.',
    },
    apiTerms: {
      '接住 URL': 'Receive URLs',
      '接住活动': 'Receive activities',
      '写入路径': 'Append to path',
      '推送跳转': 'Notification navigation',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Support opening https://example.com/order/123 directly in the order detail page: add .onOpenURL { url in path.append(Route.order(id)) } to the root view and fall back to the home page if parsing fails. For cold launches, store the link in @State and append it after the root view appears.',
    pitfalls: [
      'During a cold launch, the navigation stack may not exist yet; appending immediately can drop the link.',
      'Universal Links require apple-app-site-association on the server; otherwise the link opens in the browser.',
      'Always handle parse failures, or the user may see a blank screen.',
    ],
    confusable: {
      'navigation-link':
        'NavigationLink navigates from within the interface; a deep link enters from outside the app.',
      'programmatic-navigation':
        'Programmatic navigation changes routes in code; a deep link is one external source that can trigger it.',
      'state-restoration':
        'State restoration restores the app’s previous state; a deep link supplies a new external destination.',
    },
  },
  'scene-phase': {
    quote: 'Save data when the app enters the background and refresh when it returns.',
    summary:
      'Describes whether the current scene is active, inactive, or in the background, so you can save state or refresh the interface at the appropriate time.',
    detail: [
      'ScenePhase has three values: .active when the scene is receiving interaction, .inactive when it is still in the foreground but not interactive (for example, when Notification Center is pulled down or a call arrives), and .background after it moves to the background.',
      '“Save when the app enters the background” means observing .background or .inactive. “Refresh when it returns” means observing .active. Reversing them can make the app refresh just as it enters the background.',
      'Scene phase is not the same as app lifecycle. An app can have multiple scenes, such as multiple windows, and each scene has its own phase.',
    ],
    aliases: [
      'ScenePhase',
      'scene phase',
      'scene lifecycle',
      'foreground and background',
      'active / inactive / background',
    ],
    states: {
      active: 'Receives user interaction.',
      inactive:
        'In the foreground but not interactive, such as during a system overlay, call, or Control Center presentation.',
      background: 'Moved to the background and may be suspended at any time.',
    },
    apiTerms: {
      '读取阶段': 'Read phase',
      '监听变化': 'Observe changes',
      '场景': 'Scene',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Save a draft when the app enters the background and fetch the latest data when it returns. Read @Environment(\\.scenePhase) in the root view and use .onChange(of: scenePhase) to save when newValue == .background and refresh when newValue == .active. Do not perform network requests in .inactive.',
    pitfalls: [
      'Performing heavy work in .inactive can slow system animations when switching apps or receiving a call.',
      'Background time is brief. Put long-running work in a background task.',
      'Each scene in a multiwindow app has an independent phase; do not treat it as an app-wide state.',
    ],
    confusable: {
      'state-restoration':
        'ScenePhase indicates the current lifecycle phase; state restoration restores previously saved state.',
      'deep-link':
        'A deep link is an external navigation trigger; scene phase is a lifecycle state.',
    },
  },
  'modal-presentation-style': {
    quote: 'Should this presentation fill the screen or appear as a centered card?',
    summary:
      'A UIKit setting that determines how a modal view covers the content below, such as full screen, card, or a rounded partial overlay.',
    detail: [
      'modalPresentationStyle is UIKit’s presentation style. .fullScreen fills the screen, .pageSheet is a rounded card inset slightly from the top and bottom, .formSheet is a centered card, and .overFullScreen covers the screen without removing the underlying views.',
      'In SwiftUI, the corresponding controls are the choice between sheet and fullScreenCover, along with presentationCompactAdaptation for narrow screens. SwiftUI does not expose every UIKit presentation style directly.',
      'Keep appearance and component identity separate. The same sheet component can look different when its presentation style changes.',
    ],
    aliases: [
      'modalPresentationStyle',
      'presentation style',
      'modal style',
      'pageSheet',
    ],
    states: {
      '.fullScreen': 'Covers the screen and removes the underlying presentation.',
      '.pageSheet':
        'A rounded card inset slightly from the top and bottom that can be dismissed with a drag.',
      '.formSheet': 'A centered card, common on iPad.',
      '.overFullScreen':
        'Covers the screen while leaving the view below in the hierarchy, useful for custom overlays with translucent backgrounds.',
    },
    apiTerms: {
      '呈现风格': 'Presentation style',
      '转场代理': 'Transitioning delegate',
      'SwiftUI 紧凑适配': 'SwiftUI compact adaptation',
      'SwiftUI 全屏': 'SwiftUI full screen',
    },
    prompt:
      'Show a centered card on iPad and a full-screen presentation on iPhone. In UIKit, set modalPresentationStyle = .formSheet, and use an adaptive presentation delegate to fall back to .fullScreen based on size class. Do not hard-code device checks.',
    pitfalls: [
      'The default is .pageSheet, not full screen. Set .fullScreen explicitly when needed.',
      '.overFullScreen requires a background on the presented view; otherwise it is transparent.',
      'A custom transitioningDelegate overrides the default presentation animation.',
    ],
    confusable: {
      'page-sheet':
        'A page sheet is the concrete form of .pageSheet; this entry covers choosing among all styles.',
      'full-screen-cover':
        'fullScreenCover is the SwiftUI convenience; modalPresentationStyle is the UIKit configuration.',
      'sheet-presentation':
        '.sheet derives its height from detents; presentation style determines how the presentation covers the content below.',
    },
  },
  'page-sheet': {
    quote: 'The card that slides up from the bottom and exposes a sliver of the page behind it.',
    summary:
      'A full-height modal card with rounded corners and a slight inset that reveals a portion of the underlying page and can be dismissed by dragging.',
    detail: [
      'A page sheet is one of the most common modal appearances in iOS. It is nearly full height with rounded top corners, dims and pushes back the underlying page while exposing a small strip, and can be dismissed with a downward drag.',
      'In SwiftUI it is the default appearance of .sheet at the large detent. In UIKit it corresponds to modalPresentationStyle = .pageSheet.',
      'To change its height, configure detents. The page sheet itself describes only the full-height card form.',
    ],
    aliases: ['page sheet', 'pageSheet', 'card sheet', 'card modal'],
    stateNames: {
      '默认形态': 'Default appearance',
      '下拉关闭': 'Pull-to-dismiss',
    },
    states: {
      '默认形态':
        'Rounded top corners, an exposed strip of the underlying page, and drag-to-dismiss.',
      'large detent': 'The corresponding detent in SwiftUI.',
      '下拉关闭':
        'Drag-to-dismiss is enabled by default and can be disabled.',
    },
    apiTerms: {
      'SwiftUI 默认形态': 'SwiftUI default appearance',
      '停靠高度': 'Detents',
      '禁止下拉关闭': 'Disable interactive dismissal',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Present a full-height card that can be dismissed by dragging: use .sheet and keep .presentationDetents([.large]), without .interactiveDismissDisabled. Add .interactiveDismissDisabled(true) only when accidental dismissal must be prevented.',
    pitfalls: [
      'On iPad, the presentation may become a centered card. Use a popover or explicit detents to keep the appearance consistent.',
      'The exposed strip behind the sheet is system behavior; do not draw an additional overlay for it.',
      'If interactive dismissal is disabled, provide an explicit close button.',
    ],
    confusable: {
      'sheet-presentation':
        '.sheet is the presentation mechanism; a page sheet is its default full-height card appearance.',
      'modal-presentation-style':
        'A page sheet is one specific style, .pageSheet; this entry covers that style only.',
      'full-screen-cover':
        'A page sheet reveals the previous page and can be dragged closed; fullScreenCover fills the screen and cannot.',
    },
  },
  'hero-transition': {
    quote: 'When a thumbnail opens, the image grows from the thumbnail’s position.',
    summary:
      'A navigation-level shared-element transition in which the tapped view morphs continuously between two pages instead of each page fading independently.',
    detail: [
      'A hero transition describes the visual effect of one object moving smoothly from its position on the previous page to its position on the next page. In SwiftUI, implement it with .navigationTransition(.zoom(sourceID:in:)) and mark the source view with .matchedTransitionSource(id:in:).',
      'UIKit has no built-in keyword for this effect. Implement it with a custom transition by returning an animation controller from UINavigationControllerDelegate’s navigationController(_:animationControllerFor:operation:from:to:).',
      'Keep the layers clear: a hero transition belongs to navigation; matchedGeometryEffect pairs geometry between two views and does not require a navigation container.',
    ],
    aliases: [
      'hero transition',
      'shared-element transition',
      'zoom transition',
    ],
    stateNames: {
      'UIKit 自定义': 'Custom UIKit transition',
    },
    states: {
      zoom: 'The source view expands into the destination and shrinks back on pop.',
      matchedTransitionSource:
        'Identifies the view from which the transition should originate.',
      'UIKit 自定义': 'Implement the push and pop animations yourself.',
    },
    apiTerms: {
      '导航转场': 'Navigation transition',
      '源视图': 'Source view',
      '命名空间': 'Namespace',
      'UIKit 导航代理': 'UIKit navigation delegate',
      '自定义动画控制器': 'Custom animation controller',
    },
    prompt:
      'Expand a list thumbnail into a large detail image: add .matchedTransitionSource(id: item.id, in: ns) to the thumbnail and .navigationTransition(.zoom(sourceID: item.id, in: ns)) to the detail image, using the same Namespace for both. Do not write a custom scale animation.',
    pitfalls: [
      'The source and destination must use the same ID and Namespace, or no transition occurs.',
      'The zoom transition relies on push and pop and does not work with .sheet.',
      'A custom UIKit transition must handle both push and pop directions.',
    ],
    confusable: {
      'zoom-transition':
        'A zoom transition is the SwiftUI implementation of a hero transition.',
      'matched-geometry-effect':
        'A hero transition is navigation-level; matchedGeometryEffect is view-level geometry pairing.',
      'navigation-stack':
        'NavigationStack is the container; a hero transition is one of its transition effects.',
    },
  },
  'zoom-transition': {
    quote: 'Open a detail page by expanding a list thumbnail.',
    summary:
      'A SwiftUI navigation transition that expands from a source view into the destination and reverses when the destination is popped.',
    detail: [
      'A zoom transition has two parts: .navigationTransition(.zoom(sourceID:in:)) on the destination and .matchedTransitionSource(id:in:) on the source. Omitting either half removes the transition effect.',
      'It applies only to NavigationStack push and pop. Modal presentations such as .sheet and .fullScreenCover do not use this transition.',
      'The same ID can appear in multiple source locations, such as a list and a favorites collection. The system uses the currently visible source as the origin.',
    ],
    aliases: [
      'zoom transition',
      'navigationTransition',
      'zoom(sourceID:)',
    ],
    stateNames: {
      'pop 反向': 'Reverse on pop',
    },
    states: {
      'zoom(sourceID:in:)':
        'Declares which source ID the destination transitions from.',
      matchedTransitionSource:
        'Marks a view as a valid transition source.',
      'pop 反向':
        'On return, the destination shrinks back into the source view’s position.',
    },
    apiTerms: {
      '缩放转场': 'Zoom transition',
      '源视图': 'Source view',
      '命名空间': 'Namespace',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Make a detail image expand from a list thumbnail: add .navigationTransition(.zoom(sourceID: item.id, in: namespace)) to the detail view and .matchedTransitionSource(id: item.id, in: namespace) to the thumbnail. Do not add a separate scaleEffect to the detail view.',
    pitfalls: [
      'navigationTransition without matchedTransitionSource gives the system no source and falls back to the default push.',
      'Mismatched IDs, such as item.id in the list and item.uuid in the detail, prevent the transition.',
      'The transition does not work on modal presentations; it supports push and pop only.',
    ],
    confusable: {
      'hero-transition':
        'A hero transition is the general effect; a zoom transition is its SwiftUI implementation.',
      'matched-geometry-effect':
        'matchedGeometryEffect does not require a navigation container; a zoom transition requires push.',
      'navigation-link':
        'NavigationLink performs the navigation; the zoom transition animates the change.',
    },
  },
  'interactive-dismiss': {
    quote: 'Don’t let a swipe dismiss this modal.',
    summary:
      'Controls whether a modal can be dismissed by pulling it down or tapping outside. Use interactiveDismissDisabled in SwiftUI or delegate methods in UIKit to decide whether dismissal is allowed.',
    detail: [
      'Sheets and popovers support gesture dismissal by default: pull a sheet down or tap outside a popover, and it disappears. This matches the expectation for a temporary task.',
      'Disable dismissal when there are unsaved changes. In SwiftUI, apply .interactiveDismissDisabled(true). In UIKit, set isModalInPresentation or return false from the delegate. When gesture dismissal is disabled, provide an explicit close button so the user is not trapped.',
      'UIKit can also intercept dismissal with UIAdaptivePresentationControllerDelegate. presentationControllerShouldDismiss determines whether the presentation may close, and cleanup can follow after it does.',
    ],
    aliases: [
      'interactive dismiss',
      'swipe to dismiss',
      'pull to dismiss',
      'interactiveDismissDisabled',
    ],
    stateNames: {
      '默认允许': 'Allowed by default',
    },
    states: {
      '默认允许':
        'The user can dismiss by pulling down a sheet or tapping outside a popover.',
      interactiveDismissDisabled:
        'The modal can be dismissed only through a button in its content.',
      presentationControllerShouldDismiss:
        'A delegate returns whether dismissal is allowed and can intercept unsaved changes.',
      isModalInPresentation:
        'When true, the pull-to-dismiss gesture is disabled.',
    },
    apiTerms: {
      '禁止手势关闭': 'Disable interactive dismissal',
      'UIKit 代理': 'UIKit delegate',
      'UIKit 开关': 'UIKit flag',
      '拖拽指示': 'Drag indicator',
    },
    prompt:
      'Prevent an edit form with unsaved changes from being dismissed by dragging: add .interactiveDismissDisabled(hasChanges) to the modal and provide Cancel and Save buttons that call dismiss(). When the gesture is disabled, a close button is required.',
    pitfalls: [
      'Disabling interactive dismissal without providing a close button traps the user.',
      'Customizing the UIKit back button can also affect the interactive pop gesture; do not confuse the two.',
      'fullScreenCover is already non-draggable, so there is no need to disable dismissal again.',
    ],
    confusable: {
      'sheet-presentation':
        '.sheet is the presentation mechanism; interactive dismiss is the gesture dismissal it provides by default.',
      'back-button-behavior':
        'Interactive dismiss applies to modals; back-button behavior applies to popping a navigation hierarchy.',
      'page-sheet':
        'A page sheet is a presentation form; interactive dismiss is the way it closes.',
    },
  },
  'programmatic-navigation': {
    quote: 'Navigate to the home page automatically after sign-in.',
    summary:
      'Changes navigation state directly in code instead of through a tap: append a route, pop a specified number of levels, or replace the entire stack.',
    detail: [
      'When navigation state is stored in NavigationPath, code can change it. append pushes a level, removeLast pops one or more levels, and assigning an empty path returns to the root.',
      'Typical scenarios include navigating to a target page after sign-in, returning to an order list after payment, or opening a detail page when a notification arrives. None of these involve the user tapping a link.',
      'UIKit equivalents are pushViewController, popViewController, and setViewControllers. The last can replace the entire stack at once.',
    ],
    aliases: [
      'programmatic navigation',
      'code-driven navigation',
      'automatic navigation',
    ],
    stateNames: {
      '整体替换': 'Replace path',
      'UIKit 批量替换': 'UIKit stack replacement',
    },
    states: {
      append: 'Equivalent to the user tapping a link.',
      removeLast: 'Pops multiple levels when provided a count.',
      '整体替换': 'Replaces the path as a whole.',
      'UIKit 批量替换': 'Sets the entire stack in one call.',
    },
    apiTerms: {
      '路径追加': 'Append to path',
      '路径弹出': 'Pop path',
      'UIKit push': 'UIKit push',
      'UIKit 替换栈': 'UIKit replace stack',
    },
    prompt:
      'Navigate to order detail after sign-in: call path.append(Route.order(id)) in the authentication callback, and use path.removeLast(path.count) to return to the list after payment. Do not use delays or notifications to trigger navigation.',
    pitfalls: [
      'Appending before the view has mounted can lose the destination. Wait until the root view appears before changing the path.',
      'Appending a route type with no matching navigationDestination produces no visible effect.',
      'Programmatic navigation and NavigationLink writing to the same path can overwrite one another.',
    ],
    confusable: {
      'navigation-path':
        'NavigationPath is the state; programmatic navigation is the act of changing that state.',
      'navigation-link':
        'NavigationLink is triggered by a tap; programmatic navigation is triggered by code.',
      'deep-link':
        'A deep link is an external entry point; programmatic navigation is a code behavior.',
    },
  },
  'state-restoration': {
    quote: 'Reopen the app after it is terminated and return to the same page.',
    summary:
      'Saves the current page and navigation state so the app can restore the same position on the next launch or when a scene is recreated.',
    detail: [
      'Restoring navigation state has two steps: encode NavigationPath into stored data with @SceneStorage, then decode it back into a path and rebuild the pages on the next launch.',
      'Saving the path alone is insufficient. The data the page needs, such as list content and filter criteria, must also be obtainable again; otherwise restoration produces an empty page.',
      'What to save and when to save it are separate concerns. ScenePhase determines when to save, such as when entering the background, while the restoration design determines what to save.',
    ],
    aliases: [
      'state restoration',
      'navigation restoration',
      'restore last position',
      'SceneStorage',
    ],
    states: {
      '@SceneStorage':
        'Lightweight per-scene storage that survives app relaunches.',
      'NavigationPath.codable':
        'A storable representation of the navigation path.',
      '@AppStorage':
        'Cross-scene preferences; not intended for storing an entire navigation path.',
      NSUserActivity:
        'Records the current interface in UIKit using an activity.',
    },
    apiTerms: {
      '场景存储': 'Scene storage',
      '路径编码': 'Path encoding',
      '偏好存储': 'Preference storage',
      'UIKit 活动': 'UIKit activity',
    },
    prompt:
      'Return to the last page after an app relaunch: store the encoded result of path.codable with @SceneStorage("path") and decode it back into NavigationPath at launch. Reload page data after restoration, and ensure every value in the path conforms to Codable.',
    pitfalls: [
      'Saving only the path without its data produces an empty restored page.',
      '@SceneStorage is intended for lightweight values. Do not store large objects or an entire data model in it.',
      'Every value in the path must conform to Codable, or the path cannot be saved.',
    ],
    confusable: {
      'scene-phase':
        'ScenePhase determines when to save; state restoration determines what to save and how to restore it.',
      'navigation-path':
        'NavigationPath is the state to save; state restoration is the save-and-restore mechanism.',
      'deep-link':
        'A deep link supplies a new external destination; state restoration returns the app to its own previous state.',
    },
  },
  'back-button-behavior': {
    quote: 'This page should have a custom back button instead of the system one.',
    summary:
      'Controls the back button in hierarchical navigation: hiding it, changing its title or style, and determining whether interactive pop still works after replacing it.',
    detail: [
      'The back button belongs to the navigation bar, but its behavior is distinct. By default it displays the previous page’s title and pops the top page when tapped. Use .navigationBarBackButtonHidden to hide it and provide a custom button.',
      'After the system back button is hidden, the interactive pop gesture in UIKit may stop working. Restore the interactivePopGestureRecognizer delegate yourself when needed.',
      'The back button’s title comes from the previous page’s navigation title. Changing that title changes the button label. In UIKit, backButtonDisplayMode can limit the button to an arrow.',
    ],
    aliases: [
      'back button',
      'navigation back button',
      'hidesBackButton',
      'interactive pop gesture',
    ],
    stateNames: {
      '默认': 'Default',
      '隐藏': 'Hidden',
      '侧滑返回': 'Swipe back',
    },
    states: {
      '默认': 'A back button with the previous page’s title that pops one level.',
      '隐藏': 'Hides the system button so you can provide a custom exit.',
      backButtonDisplayMode:
        'Shows only an arrow or includes the previous page’s title.',
      '侧滑返回':
        'The interactive pop gesture may stop working after replacing the back button.',
    },
    apiTerms: {
      '隐藏返回按钮': 'Hide back button',
      '显示模式': 'Display mode',
      '自定义返回': 'Custom back button',
      '侧滑手势': 'Interactive pop gesture',
    },
    prompt:
      'Replace the system back button on a checkout page with a Cancel button in the top-leading toolbar: use .navigationBarBackButtonHidden(true) and ToolbarItem(placement: .topBarLeading) { Button("Cancel") { dismiss() } }. The button must actually return to the previous page.',
    pitfalls: [
      'Hiding the back button without providing an alternative leaves the user unable to return.',
      'After using a custom back button in UIKit, the interactive pop gesture may stop working. Restore its delegate yourself.',
      'The back button title comes from the previous page’s title, so changing that title changes the button label.',
    ],
    confusable: {
      'navigation-bar':
        'The navigation bar is the entire top bar; back-button behavior concerns only its back button.',
      'interactive-dismiss':
        'Interactive dismiss applies to modals; back-button behavior applies to popping navigation.',
      'navigation-stack':
        'NavigationStack is the container; the back button is a control on the top page.',
    },
  },
  'tab-sidebar': {
    quote: 'On iPad, tabs become a column on the left.',
    summary:
      'TabView’s wide-screen presentation: the bottom tab bar becomes a leading sidebar, while tabs remain peers.',
    detail: [
      'A tab sidebar is not another container; it is an alternate presentation of TabView. A narrow screen uses a bottom tab bar, while a wide screen uses a leading sidebar, and the peer relationship between tabs remains unchanged.',
      'In SwiftUI, enable it with .tabViewStyle(.sidebarAdaptable). Tabs placed in a TabSection appear as groups in the sidebar.',
      'In UIKit, set UITabBarController’s mode to tabSidebar. Both approaches adapt on wide screens and do not require a separate iPad interface.',
    ],
    aliases: ['tab sidebar', 'sidebarAdaptable', 'tabSidebar'],
    stateNames: {
      '底部栏': 'Bottom bar',
    },
    states: {
      '底部栏': 'A bottom tab bar is the default on narrow screens.',
      sidebarAdaptable: 'Tabs become a leading sidebar on wide screens.',
      TabSection:
        'Groups multiple tabs so they appear together in the sidebar.',
      tabSidebar: 'Switches UITabBarController to sidebar mode.',
    },
    apiTerms: {
      '侧边栏形态': 'Sidebar presentation',
      '标签分组': 'Tab group',
      '单个标签页': 'Individual tab',
      'UIKit 模式': 'UIKit mode',
    },
    prompt:
      'Use the same tabs as a bottom bar on iPhone and a leading sidebar on iPad: TabView { TabSection("Main Navigation") { … } }.tabViewStyle(.sidebarAdaptable). Do not create a separate set of pages for iPad.',
    pitfalls: [
      'Tab titles and images must remain meaningful in the sidebar presentation; do not rely on icons alone.',
      'TabSection grouping is visible mainly in the sidebar and collapses in the bottom bar.',
      'Do not switch presentation based on device model; the system adapts to size-class changes such as Split View and rotation.',
    ],
    confusable: {
      'tab-view':
        'TabView is the container; a tab sidebar is one of its wide-screen presentations.',
      'tab-bar':
        'The tab bar is the bottom bar’s appearance; a tab sidebar is its wide-screen sidebar form.',
      'navigation-split-view':
        'Split navigation uses NavigationSplitView’s column relationship; tab sidebar tabs remain peers.',
      sidebar:
        'A sidebar component can also appear in split navigation; tab sidebar refers specifically to TabView’s sidebar presentation.',
    },
  },
}
