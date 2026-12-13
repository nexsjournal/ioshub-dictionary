import type { EntryTranslationMap } from '../types'

export const entriesEn: EntryTranslationMap = {
  'navigation-bar': {
    quote: 'The bar at the top—make it a gradient navigation bar.',
    summary:
      'The navigation bar at the top of a screen. It holds the title, Back button, and bar button items.',
    detail: [
      'What looks like “5 different navigation bars” is usually one Navigation bar with four variables at different values: whether the bar background is hidden, the scroll edge effect, the title mode, and the button arrangement.',
      'Describe a request in three layers: component (Navigation bar) + appearance state (large title / hidden bar background / soft scroll edge) + implementation (`NavigationStack` + `.toolbar`).',
    ],
    aliases: ['Nav bar', 'Gradient navigation bar (misnomer)', 'Header'],
    states: {
      'inline title':
        'The title is centered, and the bar is 44 pt tall; it does not change when the content scrolls.',
      'large title':
        'The title is left-aligned at 34 pt and collapses into an inline title as the user scrolls up.',
      'navigation subtitle': 'A small line of supporting text appears below the title.',
      'toolbar background visibility':
        'Material, fully transparent, and scroll-dependent are three values of the same setting.',
      'scroll edge effect':
        'The transition when content scrolls under the bar: soft blurs and fades, while hard cuts off content with a 1 px dividing line.',
    },
    apiTerms: {
      容器: 'Container',
      标题: 'Title',
      按钮位: 'Button placement',
    },
    prompt:
      'Build an iOS 27 Settings screen. Use a Navigation bar at the top with a large title, a hidden bar background, and a soft scroll edge effect. Place two circular bar button items on the trailing side with the Liquid Glass appearance. Do not draw a custom gradient navigation bar.',
    pitfalls: [
      '“Gradient navigation bar” is not a system component. It is a custom navigation header, and AI models often render it in an Android style.',
      'The scroll edge effect belongs to `UIScrollView`, not `UINavigationBar`.',
    ],
    confusable: {
      toolbar:
        'Toolbar is an action bar that can appear in different locations; Navigation bar is the top bar that carries the title and Back button.',
      'tab-bar':
        'Tab bar switches between top-level sections at the bottom; Navigation bar manages the current screen hierarchy at the top.',
    },
  },
  'tab-bar': {
    quote: 'That bottom navigation bar—four tabs.',
    summary:
      'A bar at the bottom of the screen for switching between top-level sections. Each tab represents a primary area of the app.',
    detail: [
      'The most common misnomer is “bottom navigation bar,” which refers to Material Design’s Bottom navigation bar. iOS has two very different bars at the bottom: Tab bar switches between top-level sections, while Toolbar holds actions for the current screen.',
      'What looks like “6 kinds of tab bars” is usually one bar with several independent settings: whether it uses the floating Liquid Glass material, whether it minimizes on scroll (`minimizeBehavior`), whether it has a `UITabAccessory`, whether it becomes a sidebar in wide layouts, and whether Search is a separate tab.',
      'A tab bar holds at most five tabs; additional tabs move into a More tab. Starting in iOS 26, Search is often separated into a dedicated Search tab that floats on the trailing side of the bar.',
    ],
    aliases: ['Bottom navigation bar (misnomer)', 'TabBar'],
    states: {
      'opaque tab bar':
        'The default appearance through iOS 25: pinned to the bottom with a solid or material background.',
      'liquid glass tab bar':
        'The default appearance starting in iOS 26: it floats above content and scrolls with it.',
      minimizeBehavior:
        'The bar collapses into a small capsule when the user swipes down and expands when they swipe up.',
      'tab accessory':
        'An additional strip above the tab bar, such as a playback control.',
      'tab sidebar':
        'The same set of tabs expands into a sidebar on iPad and in wide layouts.',
      'search tab':
        'Search moves out of the regular tab list into a dedicated circular Search button.',
    },
    apiTerms: {
      容器: 'Container',
      '单个 tab': 'Individual tab',
      角标: 'Badge',
      收起: 'Minimize',
    },
    prompt:
      'Use a Tab bar at the bottom with four tabs: Home, Search, Notifications (badge 3), and Profile. Use the default iOS 26 floating Liquid Glass appearance and minimize the bar on scroll (`minimizeBehavior = onScrollDown`). Do not draw a custom bottom navigation bar.',
    pitfalls: [
      'The system moves tabs beyond the first five into a More tab; do not expect six tabs to appear side by side.',
      'Starting in iOS 26, the tab bar floats above content. Reserve the safe area at the bottom of the screen instead of adding your own placeholder bar.',
      'Use SF Symbols for tab bar icons; do not mix in custom full-color PNGs.',
    ],
    confusable: {
      toolbar:
        'Toolbar contains actions for the current screen; Tab bar switches between top-level sections.',
      'navigation-bar':
        'Tab bar switches sections at the bottom; Navigation bar manages the current screen hierarchy at the top.',
      sidebar:
        'The same tabs can expand into a sidebar in wide layouts, but a sidebar is a separate container.',
    },
  },
  toolbar: {
    quote: 'The row of action buttons at the bottom—add three icons.',
    summary:
      'A row of controls for the actions used most often on the current screen. It can appear at the top, at the bottom, above the keyboard, or floating above content.',
    detail: [
      'Toolbar and Navigation bar are often both called the “top bar.” Their responsibilities differ: Navigation bar handles the title and Back navigation (hierarchy), while Toolbar handles actions (commands). In the iOS 26 Liquid Glass design, Toolbar floats above content and can minimize on scroll, so the bar at the bottom is not necessarily a Toolbar.',
      'Buttons in a Toolbar are called bar button items: a single circular glass button uses `.glass` with `.buttonBorderShape(.circle)`, several icons can share a capsule through `ToolbarItemGroup`, and when an icon is replaced by a short label and a capsule, the command list that opens is a Menu.',
      'The HIG groups Toolbar under “Menus and actions,” but it looks similar to Tab bar: Tab bar switches top-level sections and remains after selection; Toolbar contains actions for the current screen and can minimize on scroll.',
    ],
    aliases: ['Bottom bar', 'Action bar (misnomer)'],
    states: {
      'top toolbar': 'Places actions in the same region as the navigation bar.',
      'bottom toolbar': 'A row of actions at the bottom of the screen.',
      'liquid glass button':
        'Starting in iOS 26, buttons use the Liquid Glass material by default.',
      'border shape':
        'Use a circle for a single icon and a capsule for an icon paired with text.',
    },
    apiTerms: {
      容器: 'Container',
      顶部位置: 'Top placement',
      外形: 'Shape',
    },
    prompt:
      'Place a Toolbar at the bottom of the screen with three bar button items: Share, Favorite (selected), and More, using circular Liquid Glass buttons. Allow the bar to minimize while content scrolls (`minimizeBehavior`). Do not draw a custom gradient bar at the bottom.',
    pitfalls: [
      'Starting in iOS 26, system bars float above content; Toolbar is no longer a solid bar pinned to the bottom.',
      'Do not turn Toolbar into a fixed-height custom gradient bar. AI models often render it like an Android action bar.',
    ],
    confusable: {
      'navigation-bar':
        'Navigation bar carries the title and Back button; Toolbar carries actions for the current screen.',
      'tab-bar':
        'Tab bar switches between top-level sections; Toolbar contains actions specific to the current screen.',
      menu: 'The command list that appears after tapping a Toolbar button is a Menu.',
    },
  },
  sheet: {
    quote: 'Make a drawer that slides up from the bottom.',
    summary:
      'A floating layer that slides up from the bottom of the screen for a focused task. It can rest at half height or full height and can be resized by dragging.',
    detail: [
      '“Bottom drawer” is Material terminology. The iOS equivalent is Sheet, which keeps the current screen visible behind it instead of completely covering the previous screen. It is not an alert; iOS uses Alert and Action sheet for those interactions.',
      'What looks like “6 kinds of sheets” is mainly two variables: detent height (medium or large) and interaction settings (whether the grabber is visible, whether the background dims, and whether interaction remains enabled behind the sheet). A single Sheet can register multiple detents and let the user drag between them.',
      'Selection guidance: use medium when the user needs to keep seeing the background, use large for a full form or long content, and use `fullScreenCover` only when the content must fill the screen and cannot be dismissed midway.',
    ],
    aliases: ['Bottom sheet (misnomer)', 'Modal'],
    states: {
      'medium detent':
        'Covers about half the screen while keeping the background content visible.',
      'large detent':
        'Covers nearly the full screen, leaving a small portion of the parent view visible at the top.',
      'multiple detents':
        'Registers several heights so the user can drag between them.',
      grabber: 'The short horizontal line at the top that indicates the sheet can be dragged.',
      'undimmed background':
        'Content behind the sheet remains visible and interactive.',
      'page sheet': 'A sheet that covers the full screen and does not support a half-height detent.',
    },
    apiTerms: {
      呈现: 'Presentation',
      停靠高度: 'Detent',
      拖拽条: 'Grabber',
    },
    prompt:
      'When the user taps New, slide up a Sheet from the bottom with both medium and large detents, show the grabber, and keep the background visible and interactive while the sheet rests at medium. The Sheet contains a form with three text fields and a Done button in the top-right corner. Do not use an Android-style bottom drawer.',
    pitfalls: [
      'Content inside a medium detent is clipped; the scroll view must scroll so all content remains reachable.',
      'SwiftUI’s `.fullScreenCover` has no medium or large detent and no grabber.',
      'When using multiple detents, handle the callback after the user drags between heights (`selectedDetentIdentifier`).',
    ],
    confusable: {
      alert:
        'Alert interrupts the flow for a critical confirmation; Sheet supports a task the user can continue.',
      popover:
        'Popover is anchored to a control; Sheet always slides up from the bottom.',
      'action-sheet':
        'Action sheet presents a set of one-time choices; Sheet can contain forms and long content.',
    },
  },
  alert: {
    quote: 'Show a dialog asking “Are you sure you want to delete this?”',
    summary:
      'A modal warning that interrupts the current flow and requires an immediate decision: a title, a message, and one to three buttons.',
    detail: [
      'In everyday usage, every floating layer may be called a “popup,” but Alert is the strictest kind in iOS: it interrupts the current flow and requires a choice before the user can continue. Its purpose differs from Action sheet: Alert reports something and asks for confirmation, while Action sheet lets the user choose from a set of actions.',
      'Button count determines layout: two buttons sit side by side, while three or more stack vertically. `preferredAction` emphasizes one button as the recommended choice, `destructive` uses red to signal danger, and `critical` indicates a more severe consequence.',
      'An Alert can include a single text field, such as for renaming or entering a passcode. Avoid overuse: if a lightweight, nonmodal response is sufficient, do not interrupt the user with an Alert.',
    ],
    aliases: ['Dialog (misnomer)', 'Prompt'],
    states: {
      'two buttons': 'Two buttons appear side by side and share the available width.',
      'stacked buttons':
        'More than two buttons stack vertically and are separated by dividers.',
      preferredAction:
        'Marks one button in bold to indicate the recommended choice.',
      destructive: 'Red text indicates deletion or an irreversible action.',
      critical: 'A stronger warning than a destructive action.',
      'text field in alert':
        'Adds a text field to the Alert, commonly used for renaming or entering a passcode.',
    },
    apiTerms: {
      呈现: 'Presentation',
      按钮: 'Button',
      输入框: 'Text field',
    },
    prompt:
      'When the user taps Delete, present an Alert titled “Delete this record?” with the message “This action cannot be undone” and two buttons side by side: Cancel (cancel) and Delete (destructive, red). Do not use a custom `UIAlertView` or style it as a bottom sheet.',
    pitfalls: [
      'Label Alert buttons with the action they perform (“Delete”), not “Yes” or “No.”',
      'An Alert supports only one text field; use a Sheet when you need multiple inputs.',
      'iOS has no system Toast component, so do not use an Alert as a lightweight notification.',
    ],
    confusable: {
      'action-sheet':
        'Alert reports information and asks for confirmation; Action sheet lets the user choose from a set of actions.',
      sheet:
        'Sheet supports a task the user can continue; Alert is a single critical confirmation.',
      notification:
        'Notification is a system-level alert; Alert is a modal dialog inside the app.',
    },
  },
  'action-sheet': {
    quote: 'After tapping Share, show a row of choices from the bottom.',
    summary:
      'A list of choices presented after the user initiates an action, usually sliding up from the bottom with a separate Cancel button.',
    detail: [
      'Action sheet answers the question “Which variant of the action you just started do you want?” It is not an Alert: Alert asks whether to confirm something that happened, while Action sheet asks the user to choose from several ways to proceed.',
      'Its Cancel button forms a separate group with a gap above it, which is its most recognizable feature. On iPad and other wide layouts, the system can adapt it into an anchored Popover through `popoverPresentationController`.',
      'In SwiftUI, the API is `.confirmationDialog`. The name is misleading: it presents an Action sheet, not an Alert.',
    ],
    aliases: ['ActionSheet', 'Choice sheet'],
    states: {
      anchored:
        'Appears next to a toolbar button instead of sliding up from the bottom of the screen.',
      'with cancel':
        'The Cancel button forms a separate group and is separated by a gap from the other choices.',
      'destructive action': 'Red text indicates an irreversible action.',
      'title and message':
        'A small block of text at the top explains the consequences of the action.',
      'no cancel button':
        'When there are fewer than two choices, Cancel can be omitted; tapping outside also dismisses the sheet.',
    },
    apiTerms: {
      呈现: 'Presentation',
      取消: 'Cancel',
      宽屏锚定: 'Wide-screen anchoring',
    },
    prompt:
      'When the user taps the More button in the top-right corner of a photo, present an Action sheet anchored next to the button with Save to Library, Copy Link, and Delete (destructive red), plus a separate Cancel button at the bottom. Adapt it into a Popover on iPad.',
    pitfalls: [
      'SwiftUI’s `.confirmationDialog` presents an Action sheet, not an Alert; the name is easy to misread.',
      'On iPad, failing to provide an anchor through `popoverPresentationController` can crash the Action sheet or place it incorrectly.',
      'Keep the list to five choices or fewer; move longer lists into a Sheet.',
    ],
    confusable: {
      alert:
        'Alert confirms a single event; Action sheet lets the user choose from a set of actions.',
      menu: 'Menu is a command list attached to a button; Action sheet follows an action the user just initiated.',
      'activity-view':
        'Activity view is the system share sheet; Action sheet is an app-defined list of choices.',
    },
  },
  popover: {
    quote: 'Tap a button, show a small bubble beside it, and put a list inside.',
    summary:
      'A temporary floating layer anchored to a control, with an arrow pointing to the source and room for arbitrary content.',
    detail: [
      'Menu and Popover are easy to confuse: Menu contains commands only (a text label and optional icon), while Popover can contain lists, forms, a small canvas, or even images. If the bubble needs controls, use a Popover.',
      'Popover originated on iPad and in wide layouts. On iPhone, the system adapts it into a Sheet that slides up from the bottom, so the same code looks different across devices. This is expected behavior, not a bug.',
      'The arrow direction, anchor (`sourceView` or `sourceItem`), and `passthroughViews` (views that remain interactive when the popover is open) are controlled by `UIPopoverPresentationController`.',
    ],
    aliases: ['Tooltip (misnomer)', 'Popover menu'],
    states: {
      'arrow direction':
        'The arrow points to the source control automatically and changes direction when space is limited.',
      'source item': 'The control or bar button item to which the arrow points.',
      'passthrough views':
        'Tapping certain views outside the popover does not dismiss it.',
      'adaptive sheet': 'Automatically becomes a bottom Sheet on iPhone.',
    },
    apiTerms: {
      呈现: 'Presentation',
      锚点: 'Anchor',
      尺寸: 'Size',
    },
    prompt:
      'On iPad, when the user taps Filter in the trailing side of the navigation bar, present a Popover below the button with an upward-pointing arrow. Set the width to 320 pt and include a multi-select filter list with an Apply button at the bottom. Let it adapt into a Sheet on iPhone.',
    pitfalls: [
      'Without `sourceView` or `sourceItem`, a Popover can appear in the middle of the screen or crash.',
      'Give Popover content an explicit width and height; otherwise the system sizes it unpredictably around its content.',
      'Popover becomes a Sheet on iPhone, so do not assume the design will always include an arrow.',
    ],
    confusable: {
      menu: 'Menu contains commands only; Popover can contain lists, forms, images, and other arbitrary content.',
      'context-menu':
        'Context menu appears after a long press on content; Popover appears after tapping a button.',
      sheet: 'Sheet slides up from the bottom; Popover is anchored to a control and includes an arrow.',
    },
  },
  menu: {
    quote: 'Tap the three dots and show a list of options.',
    summary:
      'A command list that opens from a button. Each item represents a command and can include an icon, checkmark, keyboard shortcut, or submenu.',
    detail: [
      'A Menu contains commands only. If the floating layer needs toggles, text fields, or lists, it is a Popover or Sheet. This boundary determines what AI renders: asking for a “dropdown menu” often produces a form-like panel.',
      'What looks like “6 kinds of menus” is generally one menu configuration: `displayInline` flattens a submenu, `UIMenu` nesting creates groups, `singleSelection` adds a checkmark to one item, `displayAsPalette` arranges items as a palette, submenus add another level, and iOS 27 adds `preferredImageVisibility` to control whether item icons appear.',
      'Menu and Context menu differ in how they are triggered: Menu is attached to a button and opens on tap; Context menu is attached to content and opens on long press.',
    ],
    aliases: ['Dropdown menu (misnomer)', 'Command menu'],
    states: {
      displayInline:
        'Flattens the items from a submenu into the current level instead of showing a submenu arrow.',
      'nested menu': 'A menu item with a trailing arrow opens another level when selected.',
      singleSelection:
        'The selected item shows a checkmark, which moves when another item is selected.',
      displayAsPalette:
        'Menu items appear as a horizontal row of icon buttons, suited to color or brush selection.',
      preferredImageVisibility:
        'Controls whether menu item icons are visible (iOS 27).',
      'destructive item': 'Red text placed at the end of a group.',
    },
    apiTerms: {
      呈现: 'Presentation',
      菜单项: 'Menu item',
      显示方式: 'Display style',
    },
    prompt:
      'Place a circular glass More button on the trailing side of the navigation bar. Tapping it opens a Menu: the first three items are a single-selection sort order (Newest, Most Popular, Following, with a checkmark on the current item), followed by a divider, Share, and Delete (destructive red). Include SF Symbols icons for the menu items.',
    pitfalls: [
      'Menus become hard to use beyond one level; nesting should not exceed two levels.',
      'Use `singleSelection` for single-choice menus instead of maintaining checkmark state yourself.',
      'Anchor menus to their button on iPad; otherwise they can appear in the middle of the screen.',
    ],
    confusable: {
      popover: 'Menu contains commands only; Popover can contain arbitrary controls.',
      'context-menu':
        'Menu is attached to a button and opens on tap; Context menu is attached to content and opens on long press.',
      'action-sheet':
        'Action sheet follows an action the user just initiated; Menu is a command list attached to a button.',
    },
  },
  'context-menu': {
    quote: 'That menu with a preview image when I long press a photo.',
    summary:
      'A menu that opens after a long press or right-click on a specific content item. It is attached to content rather than a button and can include a preview.',
    detail: [
      'Context menu is attached to an object: an image, message, or list row. It opens on long press and often shows a content preview above the menu (rich), though it can also show commands only (compact). That is the entire difference from Menu: trigger and target.',
      'Secondary actions can be separated into a second group, and the system can reorder items by priority, such as moving Pin to the front.',
      'On iPad, long press and pointer right-click are both supported: a mouse right-click opens the same Context menu.',
    ],
    aliases: ['Right-click menu', 'Preview menu'],
    states: {
      rich: 'Shows a large preview above the menu; swiping the preview moves through related actions.',
      compact: 'Hides the preview and shows only the command list.',
      'second group': 'Separates infrequent or dangerous actions into a second group.',
      priority: 'The system reorders menu items according to priority.',
    },
    apiTerms: {
      呈现: 'Presentation',
      预览: 'Preview',
      菜单: 'Menu',
    },
    prompt:
      'When the user long-presses any row in the chat list, show a Context menu with a preview card of the message above it. The menu has two groups: Reply, Pin, and Copy in the first; Delete (red) in the second. Use the rich presentation rather than a button menu.',
    pitfalls: [
      'Long-press gestures can conflict with drag-to-reorder gestures in a list, so coordinate them explicitly.',
      'The Context menu preview is not interactive; use Popover or Sheet when the user needs to interact with the content.',
      'Do not add a Context menu to every row; reserve it for objects users would reasonably long-press to act on.',
    ],
    confusable: {
      menu: 'Menu is attached to a button and opens on tap; Context menu is attached to content and opens on long press.',
      'edit-menu':
        'Edit menu is the system menu for selected text (Cut, Copy, Paste); Context menu is a custom menu opened by long-pressing content.',
      'home-screen-quick-action':
        'Home Screen quick action opens by long-pressing the app icon; Context menu opens by long-pressing content inside the app.',
    },
  },
  'search-field': {
    quote: 'Add a search box at the top with a Cancel button.',
    summary:
      'A text field dedicated to entering search terms. It includes a magnifying glass, a clear button, and a Cancel button, and can support a scope bar, tokens, and suggestions.',
    detail: [
      '“Search bar” is Android terminology; the standard iOS name is Search field. It can sit directly on the page or be integrated into the navigation bar in the iOS 26 integrated style.',
      'What looks like “6 kinds of search boxes” is one component with several variables: stacked full-width or collapsed and integrated, with or without a scope bar, with or without tokens, with a circular close button when active, and with or without suggestions.',
      'Screens with search often use `UISearchController` to move results below the navigation bar as the user types. Do not assemble a custom search field from a Text field and a magnifying glass icon.',
    ],
    aliases: ['Search bar (misnomer)', 'SearchField'],
    states: {
      stacked: 'The search field occupies a separate row below the navigation bar.',
      integrated:
        'The search field collapses into the navigation bar and expands when activated.',
      'scope bar':
        'A row of categories below the search field that narrows the search scope.',
      tokens:
        'Removable capsule labels inside the field represent selected search conditions.',
      suggestions: 'A list of suggested results shown while the user types.',
    },
    apiTerms: {
      呈现: 'Presentation',
      范围栏: 'Scope bar',
      词元: 'Token',
    },
    prompt:
      'Place a stacked Search field below the navigation bar with the placeholder “Search orders” and show Cancel on the trailing side when active. Add a scope bar below it with All, Orders, and Support. Replace the page content with the results list as the user types. Do not build a custom Text field with a magnifying glass.',
    pitfalls: [
      'Do not create a search field from a Text field and an icon; it loses system behaviors such as clear, cancel, and suggestions.',
      'Search results should replace or cover the underlying list instead of appearing alongside it.',
      'Limit scope bar choices to two to five; move larger sets into a filter panel.',
    ],
    confusable: {
      'text-field':
        'Text field is a general-purpose input; Search field includes search semantics, a Cancel button, and suggestions.',
      'tab-bar':
        'iOS 26 often presents search as a dedicated Search tab, but the field is still a Search field, not part of Tab bar.',
    },
  },
  picker: {
    quote: 'Make a dropdown selector—tap it and choose a value.',
    summary:
      'A control for selecting one or more values from a finite set of options. It can appear as a wheel, compact button, inline list, segmented control, or palette.',
    detail: [
      'Picker is often mistaken for a dropdown. iOS has no dropdown component, but the wheel, compact date field, and inline list you see are the same Picker with different display styles: wheels, compact, inline, segmented, menu, and palette.',
      'Date selection belongs to the same family: the wheels, compact, and inline styles of `UIDatePicker` are date-specific appearances.',
      'Use a Segmented control for a few mutually exclusive choices such as Today, Tomorrow, and Next Week. Use a Picker when there are more options and scrolling is required.',
    ],
    aliases: ['Dropdown (misnomer)', 'Date picker', 'Wheel picker'],
    states: {
      wheels:
        'A wheel list slides up from the bottom, with the selected value highlighted in the center.',
      compact:
        'Normally appears as a tappable button; tapping it reveals the wheel.',
      inline: 'Expands a calendar or option list directly on the page.',
      segmented:
        'Arranges options in a horizontal row and works best with two to five choices.',
      palette:
        'Shows options as a row of icons or color swatches, suited to color selection.',
    },
    apiTerms: {
      通用选择: 'General selection',
      日期选择: 'Date selection',
      显示样式: 'Display style',
    },
    prompt:
      'Create a Birthday form row. Tapping it opens a Picker in the wheels style, with the selected value highlighted in the center and today selected by default. On the same page, add a Reminder Time DatePicker using the compact style as a tappable button. Do not draw a custom dropdown.',
    pitfalls: [
      'Wheel pickers become error-prone when options exceed one screen; provide a sensible default and ordering.',
      'Do not use a Picker for navigation; use a Tab bar to switch top-level sections.',
      'A date picker’s locale and time zone affect the default selection, so test in non-Chinese environments.',
    ],
    confusable: {
      'segmented-control':
        'Use a Segmented control when two to five options should all remain visible; use a Picker when there are more options and scrolling is needed.',
      menu: 'Menu contains commands that execute when selected; Picker contains values that are written back to the app.',
      'pop-up-button':
        'Pop-up button is the macOS dropdown control; use a Picker or Menu for the equivalent need on iOS.',
    },
  },
  'segmented-control': {
    quote: 'Three tabs at the top: All / Videos / Articles.',
    summary:
      'A single-selection control that arranges two to five mutually exclusive options horizontally. The selected option is highlighted and switches between views of the same content.',
    detail: [
      'Segmented control is often called a set of tabs. It does look like a row of small tabs, but it switches presentation modes for the same screen (All, Videos, Articles), not top-level sections. Those belong in a Tab bar or a search scope bar.',
      'Its semantics are single selection with immediate effect, so do not add a confirm button. With more than five options, labels become cramped; switch to a Picker or Menu.',
      'A Segmented control can appear in a navigation bar’s title area, but it remains the same segmented control.',
    ],
    aliases: ['Tabs (misnomer)', 'SegmentedControl', 'Segmented button'],
    states: {
      'selected segment':
        'The selected option has a white background and bold text.',
      tinted: 'The entire control uses a brand color instead of the system blue.',
      momentary:
        'Does not retain a selection after tapping, suited to commands such as Previous and Next.',
      'icon segments': 'Uses SF Symbols in place of text.',
    },
    apiTerms: {
      控件: 'Control',
      选中: 'Selection',
    },
    prompt:
      'Place a Segmented control at the top of the page, below the navigation bar, with three segments: All, Videos, and Articles. Select All by default and switch the list below immediately when the selection changes. Do not show a confirm button or draw a custom row of rounded buttons.',
    pitfalls: [
      'Do not use it for page navigation; Back behavior becomes confusing after switching.',
      'Keep segment labels short (two to four words); longer labels are truncated.',
      'With more than five segments, use a Picker or Menu instead of shrinking the text.',
    ],
    confusable: {
      'tab-bar':
        'Tab bar switches top-level sections; Segmented control switches views within the same page.',
      picker:
        'Use a Picker when there are many options requiring scrolling; use Segmented control for two to five options that should all remain visible.',
      'search-field':
        'The scope bar below a search field is also segmented, but its scope is limited to search results.',
    },
  },
  toggle: {
    quote: 'The sliding switch in that row of settings.',
    summary:
      'A circular sliding control that switches between on and off, with a green track. It is called `UISwitch` in UIKit and Toggle in SwiftUI.',
    detail: [
      '“Switch” is the UIKit class name, while the HIG and SwiftUI call it Toggle. When speaking with designers or AI, add “the sliding switch in Settings” to avoid confusion with a network switch or a Swift switch statement.',
      'A Toggle represents only on and off, and changes take effect immediately. If the user must tap Apply afterward, that is not Toggle semantics; design it as a switch plus a save action.',
      'In a list, place the Toggle at the trailing edge of the row. In a form, it can include an explanatory label.',
    ],
    aliases: ['Switch', 'UISwitch'],
    states: {
      on: 'Green track with the knob on the trailing side.',
      off: 'Gray track with the knob on the leading side.',
      tinted: 'Green by default; can use a brand color instead.',
      'in list row':
        'Placed at the trailing edge of a settings row, while the row itself remains tappable.',
    },
    apiTerms: {
      控件: 'Control',
      轨道色: 'Track tint',
      开关动画: 'Toggle animation',
    },
    prompt:
      'Build a settings list where each row has a title and subtitle on the leading side and a Toggle on the trailing side, enabled by default. Changes take effect immediately without a separate Save button. Use the system Toggle appearance and do not draw a custom circular knob.',
    pitfalls: [
      'On and off must have clear consequences; do not use Toggle for non-Boolean interactions such as Show More.',
      'Do not add a confirm button to a Toggle; that indicates the wrong control semantics.',
      'Do not place both a Toggle and a checkmark accessory on the trailing side of the same row.',
    ],
    confusable: {
      slider: 'Toggle has only on and off; Slider represents a continuous value.',
      'list-table':
        'Toggle often appears in a list row, but it is an independent control, not part of the list.',
    },
  },
  slider: {
    quote: 'Add a draggable progress bar for volume.',
    summary:
      'A horizontal control for choosing a value along a continuous or stepped range, made up of a track and a circular knob.',
    detail: [
      'Slider adjusts a value, not progress; progress belongs to Progress indicator. Both have a horizontal track, but a Slider is draggable while a Progress indicator is read-only.',
      'It can include minimum and maximum icons, such as small and large speaker symbols for volume, and can use a step value to turn a continuous range into discrete increments.',
      'In the iOS 26 Liquid Glass design, the Slider knob uses a glass material, but the control semantics are unchanged.',
    ],
    aliases: ['Seek bar (misnomer)', 'UISlider'],
    states: {
      continuous: 'The value changes continuously while dragging.',
      stepped:
        'Snaps to fixed increments, suited to discrete values such as a score from 0 to 10.',
      'min / max images':
        'Places an icon at each end of the track to indicate the range.',
      'tinted track': 'The filled portion uses a brand color.',
    },
    apiTerms: {
      控件: 'Control',
      两端图标: 'End icons',
    },
    prompt:
      'Add a Volume row to a settings screen with a small speaker icon on the leading side, a large speaker icon on the trailing side, and a Slider between them. Set the range to 0–100, the initial value to 60, and the step to 5, with the current value shown on the trailing side. Apply changes while dragging, not only on release.',
    pitfalls: [
      'Give the Slider a large enough hit area, at least 44 pt tall, so it is easy to drag accurately.',
      'Show the current value nearby instead of expecting users to estimate it from the track.',
      'When using steps, write the rounded value back to the model so the knob does not rest between steps.',
    ],
    confusable: {
      'progress-indicator':
        'Slider is draggable and sets a value; Progress indicator only displays progress.',
      stepper:
        'Stepper increments or decrements one step at a time; Slider adjusts a value continuously.',
    },
  },
  stepper: {
    quote: 'Put plus and minus buttons next to the quantity.',
    summary:
      'A control with decrement and increment buttons that change a value one step at a time. It suits small ranges that require precise integer changes.',
    detail: [
      'Stepper and Slider both adjust a value, but Stepper moves one step at a time and guarantees integer values, making it the better choice for quantities and servings.',
      'It does not display the current value by default, so add a Label beside it. A common layout groups the controls as “− 3 +” in one row.',
      'Disable the appropriate button at the minimum or maximum value and show that disabled state; otherwise users cannot tell they have reached the limit.',
    ],
    aliases: ['Quantity stepper', 'UIStepper'],
    states: {
      'decrement disabled': 'The minus button is dimmed and cannot be tapped.',
      'increment disabled': 'The plus button is dimmed and cannot be tapped.',
      'with value label':
        'Shows the current value between or beside the increment and decrement buttons.',
      autorepeat: 'The value changes continuously while a button is held.',
    },
    apiTerms: {
      控件: 'Control',
      范围: 'Range',
    },
    prompt:
      'Place a Stepper on the trailing side of a cart row with 32 pt circular glass decrement and increment buttons and the quantity between them. Set the range to 1–99 and disable the minus button at 1. Update the quantity immediately on tap without showing the keyboard.',
    pitfalls: [
      '`UIStepper` does not display its value; pair it with a Label.',
      'Implement the disabled appearance at the minimum and maximum values so users do not think the control is broken.',
      'When the step is not 1, show the unit clearly so tapping +1 does not unexpectedly change the value by 0.5.',
    ],
    confusable: {
      slider: 'Slider adjusts continuously; Stepper moves in discrete steps and guarantees integer values.',
      'text-field':
        'Text field accepts direct numeric input; Stepper only increments or decrements.',
    },
  },
  'text-field': {
    quote: 'Add an input for the user to enter a phone number.',
    summary:
      'A single-line text input control with optional placeholder text, keyboard type, clear button, and secure text mode for passwords.',
    detail: [
      'Text field is for single-line input; multiline, scrollable input uses Text view. When a form request says “input,” AI often renders both cases the same way, which breaks once the content grows.',
      'It differs from Search field in semantics: Search field includes search behaviors such as a Cancel button, suggestions, and result replacement, while Text field is general-purpose input.',
      'Specify the keyboard type and content format for phone numbers, email addresses, and verification codes. Otherwise the default keyboard appears and the experience suffers.',
    ],
    aliases: ['Input (misnomer)', 'UITextField'],
    states: {
      placeholder: 'Gray hint text shown before the user enters anything.',
      focused: 'Shows an insertion point when focused and raises the keyboard.',
      'clear button': 'Shows a circular × button on the trailing side after text is entered.',
      secure: 'Displays entered characters as dots.',
      'keyboard type': 'Uses a numeric keyboard, email keyboard, and other input-specific layouts.',
    },
    apiTerms: {
      单行输入: 'Single-line input',
      键盘: 'Keyboard',
      占位与清除: 'Placeholder and clear button',
    },
    prompt:
      'Create a Phone Number field with a rounded input, the placeholder “Enter a phone number,” a numeric keyboard, and a clear button that appears after typing. Show red validation text below the field when the format is invalid. Do not draw a custom field border.',
    pitfalls: [
      'Do not use the same keyboard for every field; specify numeric, email, and verification-code keyboards as appropriate.',
      'The keyboard pushes the page up when a field gets focus, so long forms need scroll avoidance.',
      'Use `SecureField` or `isSecureTextEntry` for passwords instead of masking text with custom dots.',
    ],
    confusable: {
      'search-field':
        'Search field includes search semantics and a Cancel button; Text field is general-purpose input.',
      'text-view':
        'Text field is single-line; Text view supports multiple lines and scrolling.',
      'text-input-menu':
        'The Cut and Paste menu that appears when a field is focused is a Text input menu, not the field itself.',
    },
  },
  'list-table': {
    quote: 'Make a list control that supports swipe to delete.',
    summary:
      'A scrolling list that displays content row by row. The overall style controls density and insets, while cell configuration controls the row layout and trailing accessories.',
    detail: [
      'The HIG calls this control Lists and tables. What looks like “6 kinds of lists” is one component with three sets of variables: overall style (plain, grouped, inset grouped), row text layout (`UITableViewCellStyle`), and trailing accessory (`UICellAccessory`).',
      'Swipe to delete, swipe actions, drag to reorder, and multi-select circles all attach to the same list. Entering editing mode (`setEditing`) shows selection circles at the leading edge of rows.',
      'Use a list for single-column, scrollable data. Use a Collection for grids, multiple columns, or custom layouts.',
    ],
    aliases: ['Table view', 'UITableView', 'Settings list'],
    states: {
      plain: 'Rows span the full width with only thin separators between them.',
      grouped: 'Rows are divided into groups with optional headers and footers.',
      insetGrouped:
        'The most common settings style: grouped cards are inset from the screen edges.',
      'cell style': 'Places text as title, subtitle, or detail layouts.',
      'cell accessory':
        'Adds a chevron, checkmark, detail button, delete control, or reorder handle.',
      editing:
        'Shows selection circles at the leading edge and delete or reorder controls at the trailing edge.',
    },
    apiTerms: {
      容器: 'Container',
      行尾配件: 'Trailing accessory',
      样式: 'Style',
    },
    prompt:
      'Build a My Orders screen with the `insetGrouped` list style. Each row has a thumbnail on the leading side, a title and subtitle in the middle, and status text plus a chevron on the trailing side. Swiping left reveals Delete (red) and Pin. Entering editing mode shows selection circles at the leading edge.',
    pitfalls: [
      'Do not nest a List inside another List; use Sections for groups.',
      'Swipe actions use long press or right-click on iPad, so test those interactions.',
      'Avoid fixed row heights and enable dynamic sizing so long text is not clipped.',
    ],
    confusable: {
      collection:
        'A list is a single column of rows; Collection supports grids, multiple columns, and custom layouts.',
      'scroll-view':
        'Scroll view is a scrollable container; a list provides rows, accessories, and editing behavior.',
      'disclosure-control':
        'Disclosure control is the chevron that expands or collapses a list row, not the list itself.',
    },
  },
  collection: {
    quote: 'Make a grid like the Photos app.',
    summary:
      'A container that displays a set of items in a grid, multiple columns, or a custom layout. Photo grids, product walls, and horizontal card rows all use Collections.',
    detail: [
      'Grids, masonry layouts, and card walls are all Collections in iOS. The biggest difference from a list is that placement is determined by a layout object, which can produce a grid, horizontal rows, masonry layouts, or pinned group headers.',
      'Changing the layout can turn the same Collection from a grid into a horizontally scrolling view, so a grid on one screen and a horizontal carousel on another may share the same code.',
      'Product feeds and photo libraries with large data sets, pull to refresh, and pagination generally use `UICollectionView` underneath.',
    ],
    aliases: ['Grid view', 'Masonry layout', 'UICollectionView'],
    states: {
      'grid layout': 'Multiple equal-width columns with adjustable row and column spacing.',
      'orthogonal scrolling':
        'Groups scroll horizontally within a vertically arranged collection.',
      'group header / footer':
        'Each group can have a pinned header or footer.',
      'supplementary decoration':
        'Views such as backgrounds and separators that do not carry data.',
    },
    apiTerms: {
      容器: 'Container',
      排布: 'Layout',
      单元格: 'Cell',
    },
    prompt:
      'Build a product wall with a Collection in a two-column grid, 12 pt spacing, and cells with 12 pt corner radii that show an image, title, and price. Add a horizontally scrolling row of category cards at the top using orthogonal scrolling. Support pull to refresh and load more at the bottom.',
    pitfalls: [
      'Collection cells must be reused through `reuseIdentifier`; otherwise large lists stutter noticeably.',
      'Masonry layouts require explicit height calculation; inaccurate estimates cause jumps.',
      'Do not mix horizontal groups and vertical scrolling in the same group; their gestures conflict.',
    ],
    confusable: {
      'list-table':
        'A list is a single column of rows; Collection handles grids, horizontal groups, and custom layouts.',
      boxes:
        'Boxes are individual container views; Collection arranges and scrolls a group of content.',
    },
  },
  'scroll-view': {
    quote: 'This page should scroll up and down.',
    summary:
      'A container that lets content larger than the screen scroll into view. It handles scrolling, zooming, momentum, bounce, and scroll edge effects.',
    detail: [
      'Scroll view does not display data itself; it is only a container. Lists, grids, and image previews are subclasses or are hosted inside it. When you ask for scrolling, specify whether the whole page scrolls or only a region.',
      'The scroll edge effect belongs to the scroll view, not the navigation bar. When content scrolls under the bar, the system applies a soft or hard transition between them.',
      'Pull to refresh (`UIRefreshControl`) also attaches to the scroll view, so the scroll view’s refresh control handles refreshing in a list.',
    ],
    aliases: ['ScrollView', 'Scrollable area', 'UIScrollView'],
    states: {
      'vertical / horizontal':
        'The scroll axis; a scroll view can scroll along only one axis.',
      paging: 'Each swipe stops at a full page and is often paired with a Page control.',
      bounce: 'Pulling past the end produces an elastic bounce before snapping back.',
      'scroll edge effect':
        'The soft or hard transition when content scrolls under a bar.',
      'refresh control': 'A loading indicator appears on pull and starts refreshing on release.',
      zoom: 'Pinch to zoom content, such as in an image preview.',
    },
    apiTerms: {
      容器: 'Container',
      刷新: 'Refresh',
      边缘效果: 'Edge effect',
    },
    prompt:
      'Make the entire page scroll vertically with a Scroll view, use a soft scroll edge effect at the top, and support pull to refresh with `UIRefreshControl`. Reserve the tab bar safe area at the bottom of the content. Allow pinch to zoom in the image preview area.',
    pitfalls: [
      'Do not nest Scroll views that scroll along the same axis; their gestures fight each other.',
      'Reserve the safe area at the bottom of the page so the tab bar does not cover the last row.',
      'Apply the scroll edge effect to the scroll view, not the navigation bar; it has no effect there.',
    ],
    confusable: {
      'list-table':
        'A list includes rows, accessories, and editing behavior; Scroll view is only a scrollable container.',
      'scroll-edge-effect':
        'Scroll edge effect is a transition applied to a scroll view, not a scroll container.',
      collection:
        'Collection handles multiple columns or grid layouts; Scroll view only handles scrolling.',
    },
  },
  'activity-view': {
    quote: 'Tap Share and show the system share sheet.',
    summary:
      'The system share sheet for sending content to other apps, copying it, saving it to Photos, printing it, and performing other actions matched to the content type.',
    detail: [
      'Many people call it a “share dialog,” but it is not an Alert or Action sheet. It shows actions that the system matches to the content type (image, link, or text), with app icons in the first row and an action list below.',
      'Custom actions join through a `UIActivity` subclass and appear after the system actions. Unwanted system actions can be removed with `excludedActivityTypes`.',
      'On iPad, it appears as a Popover and requires an anchor. Do not draw a Sheet that imitates the system share sheet.',
    ],
    aliases: ['Share sheet', 'UIActivityViewController'],
    states: {
      'share actions':
        'The first row shows icons for apps that can accept the shared content.',
      'custom action': 'Appends app-defined actions after the system actions.',
      'excluded activity types':
        'Hides specific system actions such as Print or Save to Files.',
      'popover on iPad': 'Appears as a Popover anchored beside a button on iPad.',
    },
    apiTerms: {
      呈现: 'Presentation',
      自定义动作: 'Custom action',
      排除: 'Exclusion',
    },
    prompt:
      'When the user taps Share on the trailing side of the navigation bar, present the system Activity view (`UIActivityViewController`) with an image and a link. Exclude Print and Save to Files, and append a custom Add to My List action at the end of the action list. Do not draw a custom share sheet.',
    pitfalls: [
      'On iPad, you must set an anchor on `popoverPresentationController` for the Activity view or the app can crash.',
      'Provide multiple content types (image, link, and text) so more target apps can accept the share.',
      'Do not draw a custom share sheet; you cannot reproduce the system action and app matching.',
    ],
    confusable: {
      'action-sheet':
        'Action sheet contains app-defined choices; Activity view is the system share sheet matched to content type.',
      sheet: 'Sheet is an app-composed floating layer; Activity view actions are generated by the system.',
      menu: 'Menu contains app-defined commands; Activity view actions come from the system.',
    },
  },
  button: {
    quote: 'Add a blue filled button with rounded corners.',
    summary:
      'A control that triggers an action. Its appearance is defined by three groups of parameters: material (12 styles), shape (capsule, rounded rectangle, or circle), and size (mini through large).',
    detail: [
      'What looks like one button is actually a combination of three dimensions. `UIButtonConfiguration` provides 12 appearances: `plain`, `tinted`, `gray`, `filled`, `borderless`, `bordered`, `borderedTinted`, and `borderedProminent`, plus the Liquid Glass styles introduced in iOS 26: `glass`, `prominentGlass`, `clearGlass`, and `prominentClearGlass`.',
      'After choosing a material, you can apply a shape (`capsule`, `roundedRectangle`, or `circle`) and size (mini, small, medium, or large). Describing a “blue rounded button” is therefore incomplete; specify the material and size as well.',
      'Buttons and bar button items in a Navigation bar serve different roles: the latter are managed by the toolbar and appear in fixed positions, while buttons can appear anywhere.',
    ],
    aliases: ['Btn', 'CTA', 'UIButton'],
    states: {
      plain: 'Text or an icon with no background.',
      tinted: 'A light brand-color background with brand-color text.',
      gray: 'A neutral gray background, suited to secondary actions.',
      filled: 'A solid brand-color background with white text, used for a screen’s primary action.',
      bordered: 'A border with no background.',
      borderedTinted: 'A border with a light background tint.',
      borderedProminent: 'A filled background with an additional border.',
      glass: 'The Liquid Glass material introduced in iOS 26.',
      prominentGlass: 'Brand-colored glass, commonly used for primary buttons.',
      clearGlass: 'A more transparent glass, suited to buttons floating above content.',
      prominentClearGlass: 'Brand color combined with transparent glass.',
      shape: '`capsule`, `roundedRectangle`, or `circle`.',
      size: 'Mini, small, medium, or large.',
    },
    apiTerms: {
      配置: 'Configuration',
      形状: 'Shape',
      尺寸: 'Size',
    },
    prompt:
      'Place a primary Buy Now button at the bottom of the page using the `prominentGlass` appearance, `capsule` shape, large size, and a width of 320 pt. Add a secondary Maybe Later button with the gray appearance, `capsule` shape, and medium size. Do not draw a custom gradient button with rounded corners.',
    pitfalls: [
      'Show only one prominent or filled primary button per screen; otherwise users cannot tell which action is primary.',
      'Give buttons a hit area of at least 44 × 44 pt; smaller targets are difficult to tap.',
      'Do not build buttons with gradients and custom corner radii; you lose press feedback and the glass material.',
    ],
    confusable: {
      toolbar:
        'Bar button items in a Toolbar are managed by the toolbar; Button can appear anywhere.',
      menu: 'The command list that opens from a button is a Menu; the button itself only triggers it.',
      toggle: 'Toggle represents a persistent on or off state; Button performs a one-time action.',
    },
  },
  label: {
    quote: 'Make this line of text one size smaller and gray.',
    summary:
      'A control for displaying static text with support for multiple lines, font styles, and Dynamic Type. It is not editable.',
    detail: [
      '“Label” is a general design term for a line of text. In iOS, distinguish two cases: use a Label for a short single line, and use a Text view for rich text, data detection, or long scrollable passages.',
      'The key aspects of a Label are its text style (font, weight, color) and Dynamic Type support. Fixed font sizes overflow at large accessibility sizes, so use text styles that scale.',
      'The distinction from Text field and Text view is editability: Label is read-only, while Text field and Text view accept input.',
    ],
    aliases: ['Caption', 'UILabel'],
    states: {
      'single line':
        'Text is truncated or abbreviated according to `lineBreakMode` when it exceeds the available width.',
      'multi line': 'Text wraps automatically with no line limit.',
      'dynamic type': 'Scales with the user’s preferred text size.',
      'secondary label': 'Gray supporting text, commonly used as a subtitle.',
    },
    apiTerms: {
      只读文字: 'Read-only text',
      行数: 'Line count',
      富文本: 'Rich text',
    },
    prompt:
      'At the top of a settings page, place a title Label (17 pt semibold) and a description Label (13 pt secondary). Limit the description to two lines and truncate its tail when needed. Support Dynamic Type and do not hard-code the height.',
    pitfalls: [
      'Do not hard-code Label heights; long text will be clipped.',
      'When supporting Dynamic Type, the layout must reflow as text grows.',
      'Use Text view data detection for tappable links, phone numbers, and addresses instead of assembling them manually.',
    ],
    confusable: {
      'text-view':
        'Label displays static read-only text; Text view can edit, scroll, and display rich text.',
      'text-field': 'Text field accepts input; Label only displays it.',
      button: 'A button can display text, but it represents a tappable action.',
    },
  },
  'image-view': {
    quote: 'Add a rounded image that can open into a larger view.',
    summary:
      'A control for displaying a single image. It handles clipping, content mode, corner radius, and loading placeholders, and can support a pinch-to-zoom preview.',
    detail: [
      'There are two layers to an image in iOS: the image data (`UIImage` or SwiftUI Image) and the Image view that displays it. “Add an image” is usually enough for AI to choose the right element, but specify the content mode (`aspectFill` or `aspectFit`) to avoid stretching.',
      'Rounded clipping, placeholders, and retry after a failed load are common Image view requirements. For a zoomable preview, host the Image view inside a Scroll view.',
      'A bordered circular avatar is not a separate component; it is an Image view with clipping and a border.',
    ],
    aliases: ['Image', 'Thumbnail', 'UIImageView'],
    states: {
      'content mode':
        '`scaleToFill` stretches, `aspectFit` shows the entire image, and `aspectFill` crops to fill.',
      placeholder: 'A gray block or skeleton shown before the image loads.',
      'clipped / rounded': 'Clips the image to a rounded rectangle or circle.',
      zoomable: 'Supports pinch to inspect the image at full size.',
    },
    apiTerms: {
      显示: 'Display',
      缩放: 'Scaling',
      圆角: 'Corner radius',
    },
    prompt:
      'Place a 48 × 48 Image view at the leading edge of a list row with a 12 pt corner radius, `aspectFill`, and a gray placeholder while loading. Tapping it opens a preview screen where the image supports pinch to zoom and double-tap to reset.',
    pitfalls: [
      'If the image aspect ratio differs from the view, omitting `contentMode` causes stretching.',
      'Load large images asynchronously and reuse views in lists; otherwise scrolling stutters.',
      'Pair rounded corners with `clipsToBounds`; otherwise the radius affects only the background, not the image.',
    ],
    confusable: {
      collection:
        'A photo wall in a gallery is a Collection; displaying a single image uses Image view.',
      'web-view': 'Web view renders a web page; Image view displays only an image asset.',
      label: 'Label displays text; Image view displays an image.',
    },
  },
  'text-view': {
    quote: 'That large input where I can type a lot and scroll.',
    summary:
      'A scrollable area for displaying or editing long-form text. It supports rich text, data detection for links, phone numbers, and addresses, and multiline input.',
    detail: [
      'Text view and Text field are often both called “input fields.” The distinction is simple: use Text field for one line and Text view for multiline, scrollable input such as comments and notes.',
      'Text view can also display read-only content, including rich text layout, data detection that opens links or places calls when tapped, and text selection. Label cannot provide these behaviors.',
      'Since iOS 17, SwiftUI’s TextField can be multiline through its `axis` parameter, but full rich-text editing and scrolling still require `UITextView`, which can be bridged into SwiftUI.',
    ],
    aliases: ['Multiline input', 'UITextView', 'Rich text'],
    states: {
      editable: 'Shows an insertion point and keyboard when tapped.',
      'read-only': 'Displays content without editing, with support for scrolling and selection.',
      'data detectors': 'Turns URLs, phone numbers, and addresses into tappable links.',
      selectable: 'Long-pressing selected text opens the Edit menu.',
    },
    apiTerms: {
      多行输入: 'Multiline input',
      只读富文本: 'Read-only rich text',
      数据识别: 'Data detection',
    },
    prompt:
      'Create a Notes input using a multiline, scrollable Text view with a minimum height of 88 pt. Let it grow with content up to 240 pt, then scroll internally. Add the placeholder “Write something…” and a character count in the top-right corner. Do not substitute a single-line Text field.',
    pitfalls: [
      '`UITextView` has no built-in placeholder; overlay a Label and show or hide it based on content.',
      'Adjust `textContainerInset` as content grows; otherwise text sits against the edges.',
      'The keyboard can cover the bottom input area, so long-form screens need avoidance behavior.',
    ],
    confusable: {
      'text-field':
        'Text field is single-line; Text view is multiline, scrollable, and can display rich text.',
      label: 'Label only displays content; Text view can edit text and detect links and phone numbers.',
      'web-view': 'Web view renders web pages; Text view handles text only.',
    },
  },
  'web-view': {
    quote: 'Embed a web page in the app.',
    summary:
      'A control that loads and displays web content inside an app, with support for forward and back navigation, progress, JavaScript interaction, and the same rendering engine as Safari.',
    detail: [
      'The standard way to embed a web page is `WKWebView` from WebKit, not a custom browser shell. Focus on three essentials: a navigation bar title, loading progress, and back navigation.',
      'Use `SFSafariViewController` when opening external links while preserving sign-in state. It provides the system address bar, password autofill, and Reader, and looks like a streamlined version of Safari.',
      'For embedded web content, agree on cookie, cache, and JavaScript bridge behavior up front; otherwise sign-in state can be lost between the two containers.',
    ],
    aliases: ['Embedded web content', 'WebView', 'WKWebView'],
    states: {
      loading: 'A progress indicator appears at the top while the page is blank.',
      loaded: 'The progress indicator disappears and the page becomes interactive.',
      error: 'Shows an error page with a retry action.',
      'in-app browser': 'A system browser window with an address bar and toolbar.',
    },
    apiTerms: {
      内嵌网页: 'Embedded web content',
      系统浏览器: 'System browser',
      进度: 'Progress',
    },
    prompt:
      'Build a Terms of Service screen that embeds a `WKWebView` to load a URL. Show the page title in the navigation bar, a progress bar while loading, and an error page with Retry if loading fails. Do not draw a custom browser shell or open the URL in Safari.',
    pitfalls: [
      '`WKWebView` and `SFSafariViewController` do not share cookies, so sign-in state can be lost.',
      'Do not let Web view insets cover the safe area; the home indicator can obscure content at the bottom.',
      'Define error codes for JavaScript callbacks; otherwise native code will not receive web-side failures.',
    ],
    confusable: {
      'scroll-view': 'Web view scrolls its own content; Scroll view is only a scrollable container.',
      'image-view': 'Image view displays an image; Web view renders an entire web page.',
      'text-view': 'Text view handles text only; Web view renders HTML, JavaScript, and media.',
    },
  },
  'progress-indicator': {
    quote: 'Add a spinning loading animation.',
    summary:
      'A control that communicates that work is in progress or complete. Use a spinner for indeterminate work and a horizontal bar for determinate progress.',
    detail: [
      'Loading spinners and progress bars represent two different cases: use an Activity indicator when duration is unknown and a Progress view when a percentage is available. Making a progress bar animate endlessly is a common mistake.',
      'These are status components, not interactive controls. They cannot be dragged (that is a Slider) and they are not decoration. Remove them promptly when work finishes.',
      'Use a progress bar for uploads, downloads, and syncing; use a spinner for tasks whose duration cannot be estimated, such as fetching data.',
    ],
    aliases: ['Loading indicator', 'Spinner'],
    states: {
      indeterminate: 'A spinning indicator that cannot show a percentage.',
      determinate: 'A horizontal bar that shows the completed proportion.',
      'circular progress': 'Draws determinate progress as a ring.',
      'refresh control': 'A spinner attached to a scroll view.',
    },
    apiTerms: {
      转圈: 'Spinner',
      进度条: 'Progress bar',
      下拉刷新: 'Pull to refresh',
    },
    prompt:
      'Add a determinate Progress view at the top of the page that shows 0–100% during a file upload and disappears when complete. Use a spinning Activity indicator instead while fetching data. Do not animate the progress bar in an infinite loop.',
    pitfalls: [
      'Using a spinner for determinate work leaves users unable to estimate the wait.',
      'Hide the indicator when work completes; otherwise it looks like the app is stuck.',
      'Do not stack multiple loading indicators on the same screen.',
    ],
    confusable: {
      'activity-ring':
        'Activity ring is a ring chart showing goal completion, such as the three Fitness rings; it is not a loading animation.',
      slider: 'Slider is draggable and sets a value; Progress indicator is read-only.',
      gauge: 'Gauge shows where a current value falls within a range, not task progress.',
    },
  },
  'activity-ring': {
    quote: 'Three rings nested together like in the Fitness app.',
    summary:
      'A control that uses concentric rings to show progress toward goals. The outer, middle, and inner rings each represent a metric.',
    detail: [
      'The three-ring layout is the classic Activity ring, but it has nothing to do with a loading spinner: it shows how much of today’s goal has been completed, not that data is loading.',
      'A common misunderstanding is treating it as a circular Progress indicator. The semantics differ: Activity ring represents goal completion, can exceed 100% by adding another lap, and remains on the screen.',
      'SwiftUI Gauge provides a ring style (`accessoryCircular`) for a single ring. Multiple concentric rings require composing the ring views yourself.',
    ],
    aliases: ['Fitness rings', 'Activity ring', 'Apple Watch rings'],
    states: {
      'three rings': 'Outer, middle, and inner rings represent three metrics in different colors.',
      'single ring': 'Collapses to one ring when tracking a single metric.',
      'over 100%': 'The ring adds another lap when progress exceeds the goal.',
      closed: 'The ring is fully closed, indicating the goal was met.',
    },
    apiTerms: {
      单环: 'Single ring',
      三环: 'Three rings',
    },
    prompt:
      'Place an Activity ring at the top of a Health screen with three concentric rings (red, green, and blue) for Move, Exercise, and Stand. Show progress of 80%, 45%, and 100%, with a 12 pt stroke and 2 pt gaps between rings. Add another lap when progress exceeds 100%. Do not animate it like a loading spinner.',
    pitfalls: [
      'Do not add a rotation animation to an Activity ring; it is not a loading state.',
      'Use distinct colors for distinct metrics; do not make all rings the same color.',
      'There is no system class for the three-ring layout, so draw it yourself and manage stacking order and gaps carefully.',
    ],
    confusable: {
      'progress-indicator':
        'Activity ring shows goal completion; Progress indicator shows that a task is underway.',
      gauge: 'Gauge is a single ring or dial; Activity ring commonly uses multiple concentric rings.',
    },
  },
  gauge: {
    quote: 'Make a gauge like a car dashboard.',
    summary:
      'A control that shows where a value falls within a range using a circular dial, horizontal bar, or capacity indicator, with optional safe-range markings.',
    detail: [
      'Gauge answers “Where is this value now?” It does not show how much work has been done (Progress indicator) or goal completion (Activity ring).',
      'SwiftUI Gauge offers several styles: `accessoryCircular` for a ring dial, `accessoryLinear` for a horizontal bar, and `accessoryCapacity` for a capacity bar, with labels for the current value and range ticks.',
      'Gauges suit live values such as CPU usage, battery level, and temperature. Do not use a Gauge for upload progress.',
    ],
    aliases: ['Dial', 'Speedometer'],
    states: {
      accessoryCircular: 'A circular dial with the current value and tick marks.',
      accessoryLinear: 'A horizontal scale that fits narrow spaces.',
      accessoryCapacity: 'A segmented capacity bar that changes color near the limit.',
      'tinted range': 'Uses color to mark normal and warning ranges.',
    },
    apiTerms: {
      控件: 'Control',
      样式: 'Style',
    },
    prompt:
      'Place a Gauge on a device status screen to show CPU usage with the `accessoryCircular` dial style, a range of 0–100, a current value of 72, and “72%” below it. Turn the entire ring red when usage exceeds 80%. Do not animate it like a loading spinner.',
    pitfalls: [
      'Gauge does not represent task progress; do not use a dial for upload progress.',
      'Set the range (`in:`) correctly; otherwise values are clamped.',
      'Show the warning color only after crossing the threshold; keep the normal state neutral.',
    ],
    confusable: {
      'progress-indicator':
        'Gauge shows the position of a current value; Progress indicator shows task progress.',
      'activity-ring':
        'Activity ring expresses goal completion; Gauge expresses a live value.',
      slider: 'Slider is draggable and changes a value; Gauge is read-only.',
    },
  },
  'color-well': {
    quote: 'Tap it to open a color picker.',
    summary:
      'A small circular button that displays the current color. Tapping it opens the system color panel for choosing, saving, and adjusting color opacity.',
    detail: [
      'The iOS color picker is a Color well: a circular button that opens the system Color picker panel. For a color-selection request, specify Color well plus the system color panel so AI does not draw a custom slider palette.',
      'The system panel includes swatches, an eyedropper, HEX input, and an opacity slider; none of these need custom implementation.',
      'It belongs to the same family as Picker, which selects a value. Color well simply selects a color value.',
    ],
    aliases: ['Color picker', 'UIColorWell'],
    states: {
      collapsed: 'Shows only a circular swatch of the current color.',
      active: 'Opens the system color panel when tapped.',
      'supports alpha': 'Adds an opacity slider to the panel.',
    },
    apiTerms: {
      控件: 'Control',
      透明度: 'Opacity',
    },
    prompt:
      'Place a Color well in a drawing toolbar that displays the current brush color (blue by default). Tapping it opens the system color panel with an eyedropper and opacity slider. Update the brush color immediately after selection. Do not draw a custom color palette.',
    pitfalls: [
      'Do not draw a custom color panel; you would need to reimplement swatches, the eyedropper, and HEX input.',
      'Write the selected color back to app state; otherwise it reverts when the panel closes.',
      'When supporting opacity, account for the actual rendered color after compositing.',
    ],
    confusable: {
      picker: 'Picker selects from discrete options; Color well selects an arbitrary color value.',
      popover: 'The color panel is provided by the system; a custom bubble is a Popover.',
    },
  },
  'page-control': {
    quote: 'The row of dots below the carousel.',
    summary:
      'A row of dots that indicates the current page and total page count, typically paired with a horizontally paging Scroll view.',
    detail: [
      'The standard name for the row of dots is Page control. It is only an indicator: it does not host content and is not a general navigation control. Tapping dots can be enabled, but that behavior is configured separately from `currentPageIndicatorTintColor`.',
      'It belongs with a paging Scroll view: the dots update as the user swipes between pages. A standalone row of dots has no meaning.',
      'When the page count exceeds the available width, the system condenses the dots instead of wrapping them. Do not expect ten dots for ten pages.',
    ],
    aliases: ['Page indicator', 'UIPageControl'],
    states: {
      'current page': 'The dot for the current page is highlighted and the others are gray.',
      'indicator tint': 'Uses separate colors for the current page and other pages.',
      continuous: 'The dots update continuously while the user drags between pages.',
      'background style': 'Adds a backing plate behind the dots for use over images.',
    },
    apiTerms: {
      控件: 'Control',
      当前页: 'Current page',
      配色: 'Color scheme',
    },
    prompt:
      'Add a three-page horizontal carousel at the top of the Home screen. Each page fills the width and swipes one page at a time. Place a Page control below it with a white current-page dot over a translucent backing plate. Do not draw a custom row of dots.',
    pitfalls: [
      'A Page control that does not follow content changes is the most common bug; keep `currentPage` in sync.',
      'With many pages, dots become condensed; consider a numeric “1 of 12” style instead.',
      'Add a backing plate or outline when the control sits over images so white dots remain visible.',
    ],
    confusable: {
      'scroll-view': 'Scroll view handles paging; Page control only indicates the current page.',
      'segmented-control':
        'Segmented control can be tapped to switch content; Page control only shows the current page.',
      'tab-bar': 'Tab bar switches sections; Page control shows carousel pagination.',
    },
  },
  'virtual-keyboard': {
    quote: 'The keyboard that appears when I tap an input field.',
    summary:
      'The system keyboard that slides up from the bottom during text entry. Its type is determined by the expected content, and its layout varies by device, language, and input method.',
    detail: [
      'The HIG calls the software keyboard a Virtual keyboard. It is a system component and cannot be drawn by the app. You can specify its type (numeric, email, search) and an accessory toolbar with a Done button above it.',
      'The keyboard changes the visible area of the page: an input field must not be covered, and long forms need keyboard avoidance. Since iOS 15, `keyboardLayoutGuide` is the simplest solution.',
      'The keyboard also provides dictation, autocorrection, and suggestions. The system controls these features; the app only declares the kind of keyboard it needs.',
    ],
    aliases: ['Soft keyboard', 'Keyboard'],
    states: {
      'keyboard type':
        'Default, numeric, email, search, and other types determine the key layout.',
      'return key':
        'The label and behavior of the key in the bottom-right corner (Done, Search, or Next).',
      'input accessory view':
        'A row of buttons above the keyboard, such as Previous, Next, and Done.',
      dictation: 'A microphone button that converts speech to text.',
    },
    apiTerms: {
      键盘类型: 'Keyboard type',
      回车键: 'Return key',
      避让: 'Keyboard avoidance',
    },
    prompt:
      'Use a numeric keyboard for the phone number field, an email keyboard for the email field, and a Search return key for the search field. When the keyboard appears, move the page so the focused field stays visible. Add an accessory toolbar above the keyboard with Previous, Next, and Done.',
    pitfalls: [
      'The keyboard covering an input field is the most common issue; use `keyboardLayoutGuide` for avoidance.',
      'Do not draw a custom keyboard; you cannot reproduce suggestions, dictation, or language switching.',
      'Dismissing the keyboard after tapping outside requires adding a gesture yourself.',
    ],
    confusable: {
      'text-field': 'Text field is the input control; Virtual keyboard is the keyboard it raises.',
      'text-input-menu':
        'The Cut and Paste menu shown when a field is focused is not the keyboard.',
      toolbar:
        'The toolbar above the keyboard is an input accessory view, not the screen’s Toolbar.',
    },
  },
  'status-bar': {
    quote: 'The strip at the very top that shows the time and battery.',
    summary:
      'The system area at the top of the screen that displays the time, battery, signal, and current status. The system controls its content; apps can only declare its style and visibility.',
    detail: [
      'The status bar is not an app component. You cannot draw it, and you should not. Apps control only three things: light or dark content, whether it is hidden, and reserving its height as part of the safe area.',
      'The notch and Dynamic Island are part of the system area occupied by the status bar. Do not place content or tappable elements there.',
      'Many design mockups include a fake status bar for presentation. It is a visual aid, not a component.',
    ],
    aliases: ['StatusBar', 'Notch area'],
    states: {
      'light / dark content':
        'Chooses white or black text and icons according to the background.',
      hidden: 'Hides the status bar during full-screen video or games.',
      'in-call / location indicator':
        'A pill or colored indicator that appears during a call or active location use.',
    },
    apiTerms: {
      样式: 'Style',
      隐藏: 'Visibility',
      安全区: 'Safe area',
    },
    prompt:
      'When the page background is a dark image, use light status bar content (`preferredStatusBarStyle = .lightContent`). Hide the status bar during full-screen video. Reserve the safe area at the top and do not place buttons in the status bar region.',
    pitfalls: [
      'Do not draw a fake status bar; it will overlap the real system status bar.',
      'When hiding the status bar, handle the top safe area yourself or content will sit against the top edge.',
      'Status bar content color is determined by the system in relation to the background, not arbitrarily.',
    ],
    confusable: {
      'navigation-bar':
        'Navigation bar is an app navigation control; Status bar is the system area for time and battery.',
      'live-activity':
        'Live Activity can display content below the status bar region, but it is not the status bar.',
    },
  },
  sidebar: {
    quote: 'That column of menu items on the left side of iPad.',
    summary:
      'A hierarchical navigation column on the leading side in wide layouts. It lists top-level content or groups, and selecting an item shows details on the trailing side.',
    detail: [
      'The sidebar is often called a left menu or drawer, but it is not a drawer in iOS: it stays on the leading side, can collapse, and becomes a bottom Tab bar or a collapsed button in compact layouts.',
      'Starting in iOS 26, a Tab bar can expand into a sidebar in wide layouts (`tabSidebar`), so four tabs at the bottom and a four-item list on the leading side can come from the same data.',
      'Sidebars suit iPad and Mac. On iPhone, provide an equivalent Tab bar or list instead of trying to force a sidebar into a compact screen.',
    ],
    aliases: ['Navigation drawer (misnomer)', 'Sidebar'],
    states: {
      expanded: 'The leading column remains visible while details appear on the trailing side.',
      collapsed: 'Collapses to a single button in compact layouts or when manually hidden.',
      'sidebar list style':
        'A list appearance with groups and rounded selection highlights.',
      'tab sidebar': 'The same set of tabs becomes a sidebar in wide layouts.',
    },
    apiTerms: {
      容器: 'Container',
      列表外观: 'List appearance',
    },
    prompt:
      'On iPad, use a `NavigationSplitView` with a Sidebar on the leading side for groups such as Inbox, Starred, and Drafts. Highlight the selected group and show the corresponding message list on the trailing side. On iPhone, map the same data to a bottom Tab bar. Do not use a slide-out drawer.',
    pitfalls: [
      'iPhone does not provide a sidebar; supply an equivalent Tab bar or list.',
      'Do not turn it into a drawer; iOS does not use that navigation pattern.',
      'Keep sidebar selection in sync with the trailing content; otherwise taps appear to do nothing.',
    ],
    confusable: {
      'tab-bar':
        'Tab bar is at the bottom; Sidebar is on the leading side in wide layouts, and both can be driven by the same data.',
      'split-view':
        'Split view is the two-column container; Sidebar is the navigation column inside it.',
      'list-table':
        'The contents of a Sidebar are a list; they simply use the sidebar appearance.',
    },
  },
  'split-view': {
    quote: 'List on the left, details on the right, both visible.',
    summary:
      'A container that divides the interface into a primary column and a detail column. Wide layouts show both side by side; compact layouts merge them into one column with Back navigation.',
    detail: [
      'Split view is the container for the list-and-detail structure, while Sidebar is the leading content column. They are often conflated, but one is the container and the other is its content.',
      'Its value is automatic adaptation: landscape iPad shows two columns, portrait iPad can show one, and iPhone shows one with a Back button, all through the same controller.',
      'A precise request is “list on the left and details on the right on iPad, with one navigable column on iPhone,” rather than “make a split layout.”',
    ],
    aliases: ['Master-detail', 'UISplitViewController'],
    states: {
      'two column': 'The primary and detail columns appear side by side.',
      'three column': 'A sidebar, content column, and detail column appear together.',
      compact: 'Merges into one column in compact layouts and uses Back navigation.',
      overlay:
        'The primary column floats above the detail column, common on portrait iPad.',
    },
    apiTerms: {
      容器: 'Container',
      栏可见性: 'Column visibility',
    },
    prompt:
      'On iPad, use a two-column Split view with a category list in the leading column (320 pt wide) and the selected category’s details in the trailing column. On iPhone, merge to a single column and push the detail when a row is tapped. Preserve the selection across orientation changes.',
    pitfalls: [
      'When both columns contain scrollable lists, handle scrolling separately instead of scrolling the whole page.',
      'Keep Back behavior consistent after collapsing to a single column.',
      'Do not force a two-column layout on iPhone.',
    ],
    confusable: {
      sidebar: 'Sidebar is the leading navigation column; Split view is the container that hosts it.',
      collection: 'Collection handles grid layout; Split view handles the two-column structure.',
    },
  },
  charts: {
    quote: 'Make a bar chart and a line chart.',
    summary:
      'A component that visualizes relationships in data with bars, lines, points, or sectors. It supports axes, legends, selection details, and animated transitions.',
    detail: [
      'In iOS 26 and 27, charts use Swift Charts: place `BarMark`, `LineMark`, `AreaMark`, and other marks inside a Chart, then add axes and a legend. UIKit has no equivalent system chart class.',
      'A chart request should specify three things: chart type (bar, line, area, or pie), what the horizontal axis represents, and whether interaction is needed, such as showing a value when a day is selected.',
      'Charts are content components. Do not use them in place of a progress bar or gauge: use Progress indicator for progress and Gauge for a single value.',
    ],
    aliases: ['Bar chart', 'Line chart', 'Pie chart', 'Swift Charts'],
    states: {
      bar: 'Compares values across discrete categories.',
      line: 'Shows a trend over time.',
      area: 'Fills the area below a line to emphasize accumulated values.',
      'sector / pie': 'Shows proportions.',
      selection: 'Shows the current value when the user taps or drags.',
    },
    apiTerms: {
      容器: 'Container',
      图形: 'Mark',
      选中: 'Selection',
    },
    prompt:
      'Create a Study Time for the Last 7 Days chart with Swift Charts and `BarMark`, 18 pt bar widths, and 4 pt corner radii. Use Monday through Sunday on the horizontal axis and minutes on the vertical axis. Show the selected day’s exact value above the chart when a bar is tapped (`chartXSelection`), and add a legend below.',
    pitfalls: [
      'Do not hard-code axis ranges; bars can draw outside the plot when the data changes.',
      'Charts must handle Dynamic Type and empty data.',
      'UIKit has no system chart class; bridge Swift Charts when needed.',
    ],
    confusable: {
      gauge: 'Gauge shows where one value falls within a range; Charts show relationships across data.',
      'activity-ring':
        'Activity ring shows goal completion; Charts show data distribution.',
      'progress-indicator':
        'Progress indicator shows task progress; Charts display data.',
    },
  },
  'disclosure-control': {
    quote: 'That small arrow at the end of the row—tap it to show more.',
    summary:
      'A chevron button at the trailing edge of a list row that expands or collapses additional content below the row. The arrow flips direction with the state.',
    detail: [
      'The small arrow at the end of a row has two meanings. Disclosure control is a chevron that flips and expands content; a disclosure indicator, the rounded right arrow, only signals that tapping opens the next level and does not expand content.',
      'It may look like a Navigation bar Back arrow or a right chevron for the next page, but the semantics differ: expand in place, move deeper, or go back.',
      'A common use is an Advanced Options row in Settings that reveals a group of switches in place rather than navigating.',
    ],
    aliases: ['Expansion arrow', 'Disclosure indicator', 'Disclosure triangle'],
    states: {
      collapsed: 'The chevron points to the trailing side and the content below is hidden.',
      expanded: 'The chevron points down and the content below is visible.',
      'disclosure indicator':
        'A right chevron indicating that tapping navigates to the next level.',
    },
    apiTerms: {
      展开容器: 'Expandable container',
      进入下级: 'Navigate deeper',
    },
    prompt:
      'Place a Disclosure control at the trailing edge of an Advanced Options row in a settings list. Tapping it expands three switches directly below the row and flips the chevron downward; tapping again collapses them. Do not navigate to a new page or substitute a right chevron.',
    pitfalls: [
      'Do not mix a disclosure chevron with a right chevron for navigation; their semantics differ.',
      'Synchronize the expansion animation with the arrow flip; otherwise it looks janky.',
      'When expanded content is long, avoid making the page require two separate scrolls.',
    ],
    confusable: {
      'list-table':
        'Disclosure control is an accessory at the trailing edge of a list row, not the list itself.',
      'navigation-bar':
        'The Back arrow in Navigation bar returns to the previous level; Disclosure control expands content in place.',
      menu: 'Menu opens a floating command list; Disclosure control reveals inline content.',
    },
  },
  boxes: {
    quote: 'Put this section inside a box with a title.',
    summary:
      'A visual container that groups related content with a title, rounded corners, and a border to divide information into sections.',
    detail: [
      'Cards have no dedicated component name in iOS; the HIG groups them under Boxes, a container that groups content with a title and border. Cards, panels, and information blocks in design files all belong here.',
      'Unlike Sheet or Popover, a Box is a static group within the page. It does not float or own interaction; those are floating layers.',
      'SwiftUI `GroupBox` is the closest implementation. For titled settings groups, an `insetGrouped` list is usually the better choice.',
    ],
    aliases: ['Group box', 'GroupBox', 'Card container'],
    states: {
      titled: 'A short title above or inside the box describes the grouped content.',
      bordered: 'A rounded border or light background encloses the content.',
      glass: 'Starting in iOS 26, containers can also use the Liquid Glass material.',
    },
    apiTerms: {
      容器: 'Container',
      材质: 'Material',
    },
    prompt:
      'Place a Box in the middle of a page with a 16 pt corner radius, a 1 px border, and 16 pt padding. Put the title Monthly Summary at the top inside the box and three rows of name-and-value data below. It is a static group within the page, not a draggable card or floating layer.',
    pitfalls: [
      'Boxes have no system class; implement the corner radius, border, and padding yourself.',
      'Do not stack too many Boxes on one screen; the page becomes fragmented.',
      'Let content scale with Dynamic Type and avoid fixed heights.',
    ],
    confusable: {
      'list-table':
        'An inset grouped list provides its own group appearance; Box is a custom content-grouping container.',
      collection:
        'Collection arranges scrollable content; Box is a single static container.',
      sheet: 'Sheet is a floating layer; Box is an in-page group.',
    },
  },
  'scroll-edge-effect': {
    quote: 'That blur transition when content scrolls under the navigation bar.',
    summary:
      'A transition the system applies when content scrolls to the edge of a system bar (navigation bar, toolbar, or tab bar): soft fades gradually, while hard cuts off cleanly with a 1 px line.',
    detail: [
      'The thin line at the bottom of a bar and the blur that appears after scrolling are not navigation bar styles; they are values of the scroll edge effect: automatic (system-decided), soft (blurs outward), and hard (clean cutoff with a dividing line).',
      'It belongs to the scroll view, not the navigation bar: in SwiftUI use `.scrollEdgeEffectStyle(.soft, for: .top)`, and in UIKit use `UIScrollView.topEdgeEffect`. Applying it in the wrong place is a common bug.',
      'Several of the “5 kinds of navigation bars” differ only through this setting: a material background with hard produces a 1 px line, while hidden bar background with soft has no visible boundary.',
    ],
    aliases: ['Scroll edge', 'ScrollEdgeEffectStyle'],
    states: {
      automatic: 'Lets the system choose based on the page context.',
      soft: 'Blurs outward with no hard boundary.',
      hard: 'Cuts the blur off cleanly at the bottom of the bar and adds a dividing line.',
      'dividing line': 'The 1 px line included with hard mode.',
      hidden: 'Disables the transition so content scrolls directly under the bar.',
    },
    apiTerms: {
      样式: 'Style',
      设置: 'Configuration',
      位置: 'Placement',
    },
    apiNotes: {
      位置: 'Applied to the Scroll view, not the Navigation bar.',
    },
    prompt:
      'Use a Navigation bar with a hidden background at the top of the page and set the scroll edge effect to soft: content fades gradually as it scrolls under the bar, with no 1 px separator. Keep the default scroll edge treatment for the bottom Tab bar.',
    pitfalls: [
      'It has no effect when applied to the navigation bar; it belongs to `UIScrollView`.',
      'Choose either soft or hard; do not request both a fade and a 1 px line.',
      'Set it separately for each scroll view on a page; the top and bottom can use different effects.',
    ],
    confusable: {
      'navigation-bar':
        'Scroll edge effect is a transition layer on the scroll view, not a navigation bar style.',
      'scroll-view':
        'Scroll view is the container; Scroll edge effect is a transition applied to it.',
      'liquid-glass':
        'Liquid Glass is the bar material; Scroll edge effect is the transition between content and the bar.',
    },
  },
  'liquid-glass': {
    quote: 'That translucent glass look in iOS 26.',
    summary:
      'The system material introduced in iOS 26: translucent glass with highlights and refraction, used for navigation bars, toolbars, buttons, and floating layers.',
    detail: [
      'Frosted glass is the older blur material. Starting in iOS 26, the official name is Liquid Glass: it does more than blur, refracting nearby content and producing highlights as it floats above the interface.',
      'It is a material, not a component. Navigation bar, Tab bar, Toolbar, Button, Sheet, and Popover can all use it, so specify which component should receive the glass treatment.',
      'Ensure text remains legible over glass. The system adjusts contrast automatically; a custom translucent background does not.',
    ],
    aliases: ['Glass material', 'LiquidGlass'],
    states: {
      regular: 'The standard translucency, used for bars and buttons by default.',
      'prominent / tinted': 'Glass tinted with a brand color, used for primary buttons.',
      clear: 'A more transparent variant, suited to floating above images.',
      'glass container':
        'Coordinates highlights and spacing when multiple glass elements appear together.',
    },
    apiTerms: {
      材质: 'Material',
      按钮: 'Button',
      容器: 'Container',
    },
    prompt:
      'Use Liquid Glass (the iOS 26 default) for the navigation bar, bottom Tab bar, and two circular buttons on the trailing side, with `prominentGlass` for the primary button. Let the image behind the content show through the glass while scrolling. Do not simulate glass with a custom translucent white background.',
    pitfalls: [
      'Do not fake glass with translucency and blur; without refraction and highlights it looks very different.',
      'Maintain text contrast on glass; use light content over dark images.',
      'Glass elements placed too close together show through one another and produce conflicting highlights.',
    ],
    confusable: {
      'scroll-edge-effect':
        'Scroll edge effect is the transition between content and a bar; Liquid Glass is the bar material itself.',
      button: 'Button can use the glass material, but glass itself is not a button.',
      boxes: 'Box can also use the glass material, but Box is a container and glass is a material.',
    },
  },
  'live-activity': {
    quote: 'That food delivery progress bar on the Lock Screen.',
    summary:
      'A system component that continuously shows real-time progress for an active task on the Lock Screen and in the Dynamic Island, such as food delivery, rides, or sports scores.',
    detail: [
      'The progress view on the Lock Screen is a Live Activity. The app updates it with ActivityKit, it can run for hours, and it disappears when the task ends.',
      'Its difference from a Widget is timeliness: Widget shows static content refreshed on a schedule, while Live Activity represents an ongoing task and updates in real time.',
      'In the Dynamic Island it has compact (two side-by-side regions) and expanded (after long press) layouts, and on the Lock Screen it is a full card. Design both sets of layouts.',
    ],
    aliases: ['Live Activity', 'Dynamic Island', 'Real-time progress'],
    states: {
      'lock screen': 'The full card layout on the Lock Screen.',
      'dynamic island compact': 'The small two-region layout in the Dynamic Island.',
      'dynamic island expanded':
        'The full layout revealed after a long press on the Dynamic Island.',
      'ended / dismissed': 'Disappears or remains briefly after the task completes.',
    },
    apiTerms: {
      框架: 'Framework',
      数据: 'Data',
      更新: 'Update',
    },
    prompt:
      'Create a food delivery Live Activity. The Lock Screen card shows the courier’s distance and estimated arrival time (ETA). The compact Dynamic Island shows a courier icon on the leading side and minutes remaining on the trailing side, and expands after a long press to show the order number and progress bar. End the activity within five seconds after delivery completes.',
    pitfalls: [
      'Live Activities have a time limit and are not suitable for persistent interfaces.',
      'Design separate layouts for the Lock Screen and Dynamic Island; one layout will render incorrectly in the other.',
      'Push or foreground updates are required; otherwise the content stops at its last state when offline.',
    ],
    confusable: {
      widget:
        'Widget is static content refreshed on a schedule; Live Activity updates in real time for an ongoing task.',
      notification:
        'Notification is a one-time alert; Live Activity remains visible for a period of time.',
      'status-bar':
        'The Dynamic Island occupies the status bar region, but Live Activity is a separate component.',
    },
  },
  widget: {
    quote: 'The weather card on the Home Screen.',
    summary:
      'An app content card shown on the Home Screen, Lock Screen, or in Notification Center. It refreshes on a timeline and opens the app when tapped.',
    detail: [
      'A Widget is not a view inside the app. WidgetKit renders it separately and refreshes it on a timeline. It cannot provide continuous interaction; buttons can be tappable, but they open deep links.',
      'Home Screen widgets come in small, medium, and large sizes, while the Lock Screen adds circular, rectangular, and inline accessory styles. Specify the size and content priority in a request.',
      'A Widget shows a snapshot. If content stops refreshing, users may think the app is broken, so timeline and refresh policy are critical.',
    ],
    aliases: ['Home Screen widget'],
    states: {
      'small / medium / large':
        'The three Home Screen sizes, with content prioritized differently for each.',
      'lock screen accessories':
        'The circular, rectangular, and inline Lock Screen sizes.',
      placeholder: 'The skeleton state shown before content loads.',
      'deep link': 'Tapping the card opens the corresponding screen in the app.',
    },
    apiTerms: {
      框架: 'Framework',
      时间线: 'Timeline',
      配置: 'Configuration',
    },
    prompt:
      'Create a weather Widget that supports the `systemSmall` and `systemMedium` sizes. The small size shows the city, current temperature, and weather icon. The medium size adds a three-hour forecast. Refresh every 30 minutes, and open the app’s detail page for that city when the card is tapped.',
    pitfalls: [
      'Widgets cannot contain interactive controls such as switches or sliders; tapping can only open the app.',
      'Refresh timing is scheduled by the system and cannot be guaranteed in real time.',
      'Lay out each size separately; do not simply scale one layout.',
    ],
    confusable: {
      'live-activity':
        'Widget is static content refreshed on a schedule; Live Activity updates in real time for an ongoing task.',
      'control-widget':
        'Widget displays information; Control widget lives in Control Center and performs an action directly.',
      snippet:
        'Snippet is a content excerpt shown in system search or Siri results; Widget stays on the Home Screen.',
    },
  },
  notification: {
    quote: 'The app pushes a message to Notification Center.',
    summary:
      'A reminder the system displays outside the app: banners, Notification Center entries, Lock Screen cards, and badges, with optional actions and quick reply.',
    detail: [
      'A push is only a delivery method for a notification (remote APNs or a local `UNNotificationRequest`). The system decides how it appears: banner, sound, badge, or Lock Screen.',
      'Notifications require authorization. Explain what notifications are used for in the first permission prompt; a denial is difficult to recover from.',
      'Notifications can include action buttons (revealed by long press or pull-down) and a text field for replying without opening the app.',
    ],
    aliases: ['Push notification', 'Local notification', 'Notification banner'],
    states: {
      banner: 'Appears briefly at the top of the screen and then retracts.',
      'notification center': 'The notification list shown after pulling down from the top.',
      badge: 'The number displayed on the app icon.',
      actionable: 'Expands action buttons on long press and can support direct reply.',
      'time sensitive': 'A high-priority notification that can break through Focus.',
    },
    apiTerms: {
      授权与调度: 'Authorization and scheduling',
      内容: 'Content',
      操作按钮: 'Action buttons',
    },
    prompt:
      'After the user places an order, send a local notification titled “Order Shipped” with the tracking number in the body and a badge increment of 1. Support two actions on long press, Track Shipment and Stop Reminders, plus direct text reply from the notification. Request notification authorization on first launch with a message that explains the purpose.',
    pitfalls: [
      'Sending notifications without requesting authorization means users will not receive them.',
      'Maintain the badge count yourself (+1 or reset); the system does not calculate it.',
      'Do not use notifications for marketing; users will disable authorization.',
    ],
    confusable: {
      alert: 'Alert is a modal dialog inside the app; Notification is displayed by the system outside the app.',
      'live-activity':
        'Notification is a one-time alert; Live Activity remains visible for a period of time.',
      widget:
        'Widget stays on the Home Screen; Notification appears and then moves to Notification Center.',
    },
  },
  'app-shortcut': {
    quote: 'The Scan action that appears when I long-press the icon.',
    summary:
      'A shortcut that exposes an app feature in Siri, Spotlight search, and the icon’s long-press menu, so users can run it with a phrase or a tap.',
    detail: [
      'Shortcuts in iOS has two layers: the Shortcuts app can compose workflows from many actions, while an App Shortcut exposes one or two app features that users can invoke without building a workflow.',
      'Its typical entry points are the app icon’s long-press menu, Spotlight suggestions, and Siri voice. Give it a phrase that can be spoken naturally.',
      'Unlike a Home Screen quick action, which is only a menu item after long-pressing the icon, an App Shortcut uses App Intents and also appears in Siri and Spotlight.',
    ],
    aliases: ['App Shortcut', 'Siri shortcut', 'Spotlight shortcut'],
    states: {
      'siri phrase': 'Users can say, for example, “Scan with XX.”',
      'spotlight suggestion': 'Appears while typing in Spotlight.',
      'long press menu': 'Appears in the menu after long-pressing the app icon.',
    },
    apiTerms: {
      注册: 'Registration',
      意图: 'Intent',
      图标入口: 'Icon entry point',
    },
    prompt:
      'Register two App Shortcuts for the app: Scan and View Today’s Bill. Use the Siri phrases “Scan with XX” and “Show my bill with XX,” and make both appear in Spotlight search. Tapping a shortcut should open the corresponding screen directly, not the Home screen first.',
    pitfalls: [
      'Siri phrases should sound natural and avoid conflicts with system actions; otherwise they will not be recognized.',
      'A shortcut should complete its task directly instead of opening Home and making the user tap again.',
      'Limit the count to two to five; too many shortcuts dilute the primary features.',
    ],
    confusable: {
      'home-screen-quick-action':
        'Home Screen quick action is a menu item after long-pressing the icon; App Shortcut also appears in Siri and Spotlight.',
      snippet:
        'Snippet is a content excerpt shown in system results; App Shortcut is an entry point that performs a feature.',
      widget: 'Widget is a content card on the Home Screen; App Shortcut is a feature entry point.',
    },
  },
  'control-widget': {
    quote: 'Add that kind of switch to Control Center.',
    summary:
      'A control placed in Control Center, on the Lock Screen, or on the Action button that lets users run an app action or view state directly from the system interface.',
    detail: [
      'The HIG calls the control in Control Center a Control, implemented as a WidgetKit Control widget. It is not a switch inside the app, but a shortcut control on the system interface.',
      'There are two kinds: button controls that perform an action, such as Start Focus Session, and toggle controls that show state and switch it, such as Bedroom Light. The system re-renders the control after state changes.',
      'Users choose whether and where to place controls, so each must be self-explanatory: one icon and a short title.',
    ],
    aliases: ['Control widget', 'Control Center control'],
    states: {
      'button control': 'Performs a single action when tapped.',
      'toggle control': 'Shows the current state and can switch it.',
      'value state': 'Displays the latest state after an action completes.',
    },
    apiTerms: {
      框架: 'Framework',
      配置: 'Configuration',
      动作: 'Action',
    },
    prompt:
      'Add a Control Center control (Control widget) for the app as a toggle control. Use the light SF Symbol as the icon and “Study Light” as the title. Tapping it toggles the light and displays the current state, and the control refreshes within one second of a state change. Support adding the same control to the Lock Screen.',
    pitfalls: [
      'Control content is a snapshot; request a refresh after performing an action.',
      'Keep titles short because Control Center controls have very little space.',
      'Not every action suits Control Center; long-running actions or actions that require confirmation do not.',
    ],
    confusable: {
      widget:
        'Widget displays information; Control widget performs an action directly from Control Center.',
      toggle: 'Toggle is a switch inside the app; Control widget is a control on the system interface.',
      'app-shortcut':
        'App Shortcut is triggered through Siri or Spotlight; Control widget is triggered from Control Center.',
    },
  },
  snippet: {
    quote: 'That little content block shown when I find it in Spotlight.',
    summary:
      'A small content presentation that an app provides in system search, Siri, or shortcut results, letting users see an answer without opening the app.',
    detail: [
      'Snippet is part of the system experience: it appears in Spotlight results, Siri answers, and Shortcuts output, with content supplied by the app through App Intents.',
      'Its difference from a Widget is how it is invoked: Widget stays on the Home Screen, while Snippet appears only when the user searches or asks a question.',
      'For exact API names and snippet details, consult current Apple documentation. This entry only lists verifiable entry points: App Intents, `AppEntity`, and view return values. Do not copy unconfirmed implementation names.',
    ],
    aliases: ['Snippet', 'Search result snippet', 'Siri snippet'],
    states: {
      'search result snippet': 'A card shown when Spotlight finds app content.',
      'siri answer': 'A result view shown after a spoken question.',
      'shortcut output': 'Content returned after a shortcut action finishes.',
    },
    apiTerms: {
      入口: 'Entry point',
    },
    apiNotes: {
      入口:
        'Use only snippet view API names confirmed in current Apple documentation.',
    },
    prompt:
      'Make Today’s Bill discoverable in Spotlight. When the user searches for “bill,” show a card with today’s total spending and the most recent transaction, and open the app’s bill page when tapped. Provide the content through App Intents and do not draw a custom search result.',
    pitfalls: [
      'Snippet implementation API names change between system versions; check Apple documentation before building.',
      'Content must be self-explanatory because users cannot see the app’s surrounding context.',
      'Do not put an entire page into a snippet; show one to three key pieces of information.',
    ],
    confusable: {
      widget: 'Widget stays on the Home Screen; Snippet appears only in search or Siri results.',
      'app-shortcut':
        'App Shortcut is an entry point that performs a feature; Snippet is a content presentation.',
      notification: 'Notification is a system alert; Snippet is content shown in search results.',
    },
  },
  'pull-down-button': {
    quote: 'Tap the button and pull down a list of commands.',
    summary:
      'A button that opens a list of commands directly from the button, with no separate More icon. The menu pulls down from the button when tapped.',
    detail: [
      'Pull-down button is listed alongside Menus in the HIG’s Menus and actions category. It is a common macOS button in which the button itself is the menu. On iOS, similar needs are usually implemented with Menu or Pop-up button.',
      'The relationship is straightforward: Menu is the command list, while Pull-down button describes the button appearance that hosts it. “A button that opens a list of commands” is enough for a request.',
      'On iOS, do not draw a custom dropdown just because the term pull-down button was used. There is no iOS-specific class; use Menu or Picker.',
    ],
    aliases: ['Pull-down button', 'Command button'],
    states: {
      closed: 'Shows the button title and a small downward chevron.',
      open: 'Pulls the command list down from below the button.',
    },
    apiTerms: {
      'iOS 实现': 'iOS implementation',
      macOS: 'macOS',
    },
    prompt:
      'Place a Sort button in the toolbar with a small downward chevron next to the title. Tapping it opens a command list below the button: Newest, Most Popular, and Following, with a checkmark on the current item. Implement it with Menu on iOS and do not draw a custom dropdown.',
    pitfalls: [
      'iOS has no separate Pull-down button class; do not let AI draw a custom dropdown.',
      'Make the button title clearly describe what will open; otherwise users cannot predict the commands.',
      'Do not place input controls in the command list; that is the role of Popover.',
    ],
    confusable: {
      'pop-up-button':
        'Pull-down button opens commands that execute when selected; Pop-up button opens values that are written back to the app.',
      menu: 'Menu is the command list itself; Pull-down button is the button appearance that hosts it.',
      picker: 'Picker selects a value; Pull-down button performs commands.',
    },
  },
  'pop-up-button': {
    quote: 'The button that shows the current option and opens to change it.',
    summary:
      'A button that displays the current value and opens a set of mutually exclusive options. The button label updates when the selection changes.',
    detail: [
      'Pop-up button and Pull-down button look almost identical, but their semantics differ: Pop-up button opens values and displays the selected value on the button; Pull-down button opens commands that execute when selected.',
      'On macOS it maps to `NSPopUpButton`. iOS has no equivalent class; use Picker (menu or inline style) or Menu with a manual write-back.',
      '“A button that shows the current choice and opens to change it” is closer to the iOS implementation than “dropdown.”',
    ],
    aliases: ['Pop-up button', 'Value selection button'],
    states: {
      'showing current value': 'The button title is the currently selected value.',
      'open with checkmark': 'The current value has a checkmark in the option list.',
    },
    apiTerms: {
      'iOS 实现': 'iOS implementation',
      macOS: 'macOS',
    },
    prompt:
      'Place a button on the trailing side of the toolbar that displays the current font size, “14.” Tapping it opens four options: 12, 14, 16, and 18, with a checkmark on the current value. Update the button label immediately when the selection changes. Implement it with the menu style of Picker or with Menu on iOS, and do not draw a custom dropdown.',
    pitfalls: [
      'iOS has no `NSPopUpButton` equivalent; use Picker or Menu.',
      'With more than five options, use the menu style of Picker or a list in a Sheet.',
      'Write the selected value back to the button title; otherwise users cannot tell what is selected.',
    ],
    confusable: {
      'pull-down-button':
        'Pop-up button opens values and writes the selection back; Pull-down button opens commands that execute when selected.',
      picker:
        'Picker is the standard iOS control for selecting a value; Pop-up button describes a button appearance.',
      menu: 'Menu is a command list; Pop-up button presents a set of mutually exclusive values.',
    },
  },
  'edit-menu': {
    quote: 'The Cut, Copy, and Paste menu after selecting text.',
    summary:
      'A system menu that appears after selecting text or long-pressing editable content, with commands such as Cut, Copy, Paste, Select, Look Up, and Translate.',
    detail: [
      'The HIG calls the Cut, Copy, and Paste menu the Edit menu. The system provides it, and its contents vary by context: selected text, an editable field, a link, or an image.',
      'It often appears alongside Context menu. Long-pressing text first shows a Context menu with a preview and commands, then releasing shows the Edit menu. Inside text, the two can merge into one menu.',
      'Apps can add custom items to the Edit menu, such as Highlight or Add to Vocabulary, but cannot remove the system’s essential items.',
    ],
    aliases: ['Edit menu', 'Text action menu'],
    states: {
      'text selection':
        'Appears after selecting text: Copy, Look Up, Translate, Share.',
      'editable field':
        'Appears when a field is focused: Cut, Copy, Paste, Replace.',
      'custom items': 'Appends app-defined commands after the system items.',
    },
    apiTerms: {
      呈现: 'Presentation',
      '旧 API': 'Legacy API',
      系统动作: 'System actions',
    },
    prompt:
      'In a notes screen, add a custom Add to Vocabulary item with a book icon to the Edit menu shown after selecting text. It should appear after the system Copy, Look Up, and Translate items. Do not draw a custom selection menu.',
    pitfalls: [
      'The essential system items (Cut, Copy, and Paste) cannot be removed; you can only append custom items.',
      '`UIMenuController` is deprecated; new code should use `UIEditMenuInteraction`.',
      'The system determines menu content and position; do not hard-code its appearance.',
    ],
    confusable: {
      'context-menu':
        'Context menu is a custom menu opened by long-pressing content; Edit menu is the system editing menu shown after selecting text.',
      'text-input-menu':
        'Text input menu appears when an input field is focused; Edit menu appears after selecting editable content, and the two often appear together.',
      menu: 'Menu is a command list opened from a button; Edit menu is generated by the system for a selection.',
    },
  },
  'home-screen-quick-action': {
    quote: 'Those shortcuts that appear when I long-press the icon.',
    summary:
      'A list of shortcuts that appears after long-pressing an app icon on the Home Screen. Each item opens a specific feature in the app.',
    detail: [
      'The standard name is Home Screen quick actions, represented by `UIApplicationShortcutItem` in UIKit. Apps can register them statically at launch or update them dynamically at runtime.',
      'They are easy to confuse with App Shortcuts: quick actions appear only in the icon’s long-press menu, while App Shortcuts use App Intents and also appear in Siri and Spotlight.',
      'Keep the list to four items or fewer. Each should have an icon and a short title and open its destination directly.',
    ],
    aliases: ['Quick actions', 'Icon shortcut menu', '3D Touch menu'],
    states: {
      static: 'Defined in `Info.plist` and available as soon as the app launches.',
      dynamic: 'Replaced at runtime based on context, such as recently opened documents.',
      'with icon': 'Each item has a system or custom icon on its leading side.',
    },
    apiTerms: {
      注册: 'Registration',
      图标: 'Icon',
      回调: 'Callback',
    },
    prompt:
      'Register three Home Screen quick actions for the app: Scan (qrcode icon), New Order (plus icon), and My Wallet (wallet icon). Long-pressing the icon should show the menu, and tapping any item should open its destination directly. Keep the menu to four items or fewer.',
    pitfalls: [
      'The system truncates lists beyond four items; do not register extra actions.',
      'Remove dynamic items when no longer relevant; otherwise they remain in the menu.',
      'Open the destination directly after a tap instead of launching Home first.',
    ],
    confusable: {
      'app-shortcut':
        'Quick action appears only in the icon’s long-press menu; App Shortcut also appears in Siri and Spotlight.',
      'context-menu':
        'Context menu opens by long-pressing content inside the app; quick action opens by long-pressing the Home Screen icon.',
      menu: 'Menu opens from a button inside the app; quick action appears on the Home Screen.',
    },
  },
  'text-input-menu': {
    quote: 'The Replace and Paste row that appears when I long-press in a text field.',
    summary:
      'A menu that appears when long-pressing or selecting text in an input field. It contains input-specific commands such as Paste, Replace, Dictation, and suggestions.',
    detail: [
      'The menu in a text input is not the same as the Edit menu for ordinary text. It adds commands that only make sense during input, such as Paste, Replace, Dictation, and autocorrection. The HIG lists this menu separately.',
      'Since iOS 16, implementation is unified around `UIEditMenuInteraction`; `UIMenuController` is deprecated. System actions are defined by `UIResponderStandardEditActions`.',
      'Apps can append custom items such as Insert Common Phrase, but cannot modify system items.',
    ],
    aliases: ['Text input menu', 'Paste menu', 'Input field menu'],
    states: {
      paste: 'Appears when the clipboard contains content.',
      'replace / suggest': 'Suggestions and replacement candidates offered while typing.',
      dictation: 'The microphone on the keyboard that converts speech to text.',
      'custom item': 'An app-defined command such as Insert Common Phrase.',
    },
    apiTerms: {
      呈现: 'Presentation',
      系统动作: 'System actions',
      输入配置: 'Input configuration',
    },
    prompt:
      'In a chat input field, add a custom Insert Common Phrase item to the menu shown after long-pressing text. Tapping it inserts “Hi, are you there?” at the insertion point. Preserve system items such as Paste and Replace. Do not draw a custom long-press menu.',
    pitfalls: [
      'The HIG naming and iOS implementation details (`UIEditMenuInteraction`) change across versions; verify against current documentation.',
      'Do not draw a custom long-press menu; you cannot reproduce system item availability, such as hiding Paste when the clipboard is empty.',
      'Autocorrection and suggestions are controlled by the system; do not implement a custom version.',
    ],
    confusable: {
      'edit-menu':
        'Edit menu appears after selecting editable content; Text input menu is the input-field variant with Paste, Replace, and Dictation.',
      'virtual-keyboard':
        'Virtual keyboard is the keyboard itself; Text input menu appears when long-pressing input content.',
      'text-field':
        'Text field is the input control; Text input menu is the menu that appears over it.',
    },
  },
}
