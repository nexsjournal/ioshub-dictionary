import type { EntryTranslationMap } from '../types'

export const entriesEn: EntryTranslationMap = {
  'tap-gesture': {
    quote: 'Everyone knows what “tap” means—why give it a name?',
    summary:
      'The shortest gesture: touch the screen and lift without moving. It is the default response for buttons, list rows, icons, and every other tappable area.',
    detail: [
      'The system distinguishes taps from presses carefully. Tap recognizes only touch-down followed by lift; if the finger moves beyond the allowed threshold, the gesture becomes a Drag or Swipe. When a tap has no effect, the button may be fine—a parent view’s drag, scrolling, or another gesture may have claimed it first.',
      'Keep three requirements separate: “tap to trigger an action” is a Tap gesture; “press and hold to respond” is a Long press gesture; “change color while pressed” is a button’s pressed appearance state, not a gesture.',
    ],
    aliases: ['tap', 'single tap', 'click (misnomer)'],
    states: {
      recognized:
        'Touch-down and lift both occur within the allowed threshold, so the gesture succeeds.',
      failed:
        'The finger moves outside the threshold or another gesture wins first, invalidating the tap.',
    },
    apiTerms: {
      '手势': 'Gesture',
      '带位置与次数': 'Location and tap count',
    },
    prompt:
      'Build an iOS 27 list page: each row supports a tap gesture that triggers on a single tap, not a long press, and shows a subtle pressed highlight at the moment of touch. Place a star button on the trailing side of the row; tapping it toggles the favorite state without opening the detail view.',
    pitfalls: [
      'A gesture attached to a parent view can consume taps intended for child buttons. Watch for conflicts between gesture and Button.',
      'UIButton already handles taps; do not add a UITapGestureRecognizer on top of it.',
    ],
    confusable: {
      'long-press':
        'Tap triggers on lift; Long press triggers only after the finger is held beyond minimumDuration.',
      'drag-gesture':
        'If the finger moves beyond the threshold, Tap gives way to Drag. This is why “the tap did nothing” often means a drag claimed it.',
    },
  },
  'long-press': {
    quote: 'What is the menu that appears when you press and hold called?',
    summary:
      'A gesture that triggers after a finger is held in the same position for a set duration, used to reveal a Context menu, begin a drag, or show a preview.',
    detail: [
      'Long press has two common paths. Holding still until the duration elapses triggers an action, such as a Context menu, preview, or drag session. Continuing to move hands control to a Drag gesture. The standard HIG name for “press and hold to show a menu” is Context menu, not “long-press menu.”',
      'The difference from Tap is duration. minimumDuration sets the threshold and is approximately 0.5 seconds by default. Requirements such as “hold to delete” need clear feedback; otherwise users may think their touch was not registered.',
    ],
    aliases: ['long press', 'press and hold'],
    states: {
      minimumDuration:
        'How long the finger must be held, approximately 0.5 seconds by default.',
      recognized:
        'After the duration elapses, the follow-up action begins, such as a menu, preview, or drag.',
    },
    apiTerms: {
      '手势': 'Gesture',
      '时长': 'Duration',
    },
    prompt:
      'Support a Long press gesture in an image list: holding for 0.5 seconds raises a Context menu with a preview and Copy, Share, and Delete actions; continuing to drag after the hold starts reordering. Give the image a subtle scale-up and one haptic feedback while the press is held.',
    pitfalls: [
      'When long press and drag are attached to the same view, coordinate minimumPressDuration with the drag threshold, or they will compete.',
      'Do not make long press the only path to an action. Provide a tap path as well, or keyboard and assistive-technology users may be unable to reach it.',
    ],
    confusable: {
      'tap-gesture':
        'The gestures differ by duration: Tap triggers on lift, while Long press requires holding until minimumDuration.',
      'context-menu-preview':
        'Long press is the gesture; Context menu is the menu component it reveals.',
    },
  },
  'drag-gesture': {
    quote: 'The gesture where you drag with a finger—isn’t that the same as a swipe?',
    summary:
      'A gesture that reports position and translation continuously while a finger is pressed and moved, used for dragging content, reordering, and custom sliders.',
    detail: [
      'Drag, called pan in UIKit, differs from Swipe in whether the content tracks the finger. Drag follows the finger throughout and reports continuous updates; Swipe recognizes a direction once and then releases. Revealing buttons by swiping a list row is a Swipe action. Moving a card with a finger is a Drag gesture.',
      'A drag gesture needs an initial threshold, such as SwiftUI’s minimumDistance, or it will conflict with taps and scrolling.',
    ],
    aliases: ['drag', 'pan', 'drag gesture'],
    states: {
      began:
        'The translation exceeds the minimum threshold and the gesture becomes active.',
      changed: 'Reports a new translation and location on every frame.',
      ended:
        'The finger lifts; a spring animation commonly returns the view to a snapped position.',
    },
    apiTerms: {
      '手势': 'Gesture',
      '位移': 'Translation',
    },
    prompt:
      'Support dragging cards on a canvas: after the finger moves 10 points, the card follows it, and on release a spring returns it to the nearest snap position. Do not trigger a tap during the drag.',
    pitfalls: [
      'Attaching a drag gesture directly to a scrollable list can steal scrolling. Restrict its direction or use simultaneousGesture.',
      'Restore state when dragging ends. Do not store the temporary translation in the data model.',
    ],
    confusable: {
      'swipe-action':
        'Drag tracks the finger and reports continuous translation; a Swipe action recognizes a direction once and reveals fixed actions.',
      'drag-and-drop':
        'A Drag gesture is the gesture itself; Drag and drop is the full system capability for lifting, hovering, and dropping.',
    },
  },
  'pinch-gesture': {
    quote: 'The two-finger gesture for zooming—is it called pinch-to-zoom?',
    summary:
      'A two-finger gesture in which the fingers move closer together or farther apart, driving continuous scale changes.',
    detail: [
      'HIG and UIKit call this gesture pinch; UIPinchGestureRecognizer reports scale. SwiftUI names the same gesture MagnifyGesture and reports magnification. Both names describe the same interaction. In a requirement, “two-finger pinch to zoom” is the clearest phrasing and avoids confusion with a single-finger magnifier.',
      'Pinch is a continuous gesture, with scale changing every frame and a spring usually settling the final value. Photos and Maps allow pinch, drag, and rotation to succeed simultaneously.',
    ],
    aliases: ['pinch', 'pinch to zoom'],
    states: {
      scale:
        'The relative scale reported on each frame. Normalize it when the gesture ends.',
    },
    apiTerms: {
      '手势': 'Gesture',
      '比例': 'Scale',
    },
    prompt:
      'Support pinch-to-zoom in an image viewer: provide continuous 1x–4x scaling, allow two-finger dragging at the same time, and spring back to 1x when the gesture ends below 1x.',
    pitfalls: [
      'Declare pinch, rotation, and drag as simultaneous gestures, or only one can be used at a time.',
      'Scale is relative. Normalize it when the gesture ends instead of accumulating it indefinitely.',
    ],
    confusable: {
      'magnify-gesture':
        'These are two names for one interaction: HIG and UIKit call it pinch; SwiftUI calls it MagnifyGesture.',
      'rotation-gesture':
        'Pinch changes scale and rotation changes angle; the two are usually declared simultaneous.',
    },
  },
  'rotation-gesture': {
    quote: 'Rotate two fingers and the image rotates with them.',
    summary:
      'A gesture in which two fingers rotate around their center, driving continuous angle changes.',
    detail: [
      'Rotation often occurs together with pinch, so Apple recommends declaring them as simultaneous gestures and combining angle and scale into one transform in the callback.',
      'UIKit’s UIRotationGestureRecognizer reports rotation in radians; SwiftUI’s RotateGesture reports an angle. When rotation ends, a spring commonly snaps the angle back to 0° or the nearest 90°.',
    ],
    aliases: ['rotate', 'two-finger rotation'],
    states: {
      angle:
        'The relative rotation angle reported on each frame. Take the modulo when snapping.',
    },
    apiTerms: {
      '手势': 'Gesture',
      '角度': 'Angle',
    },
    prompt:
      'Support two-finger rotation in an image editor: rotate continuously with the fingers, spring to the nearest 90° on release, and allow pinch-to-zoom at the same time.',
    pitfalls: [
      'If rotation is installed without pinch, moving two fingers rotates but does not scale.',
      'Angles accumulate. Take the modulo when snapping, or the view may spin several extra turns.',
    ],
    confusable: {
      'pinch-gesture':
        'Rotation changes angle and pinch changes scale. They often occur together and should be declared simultaneous.',
    },
  },
  'magnify-gesture': {
    quote: 'The zoom gesture—doesn’t SwiftUI call it something other than pinch?',
    summary:
      'SwiftUI’s official name for two-finger pinch zoom, with a reported value called magnification. The system accessibility Zoom feature uses the same kind of interaction.',
    detail: [
      'The same operation has two naming systems. HIG and UIKit call it pinch and report scale; SwiftUI calls it MagnifyGesture and reports magnification. When aligning with developers or AI, “two-finger pinch to zoom (SwiftUI: MagnifyGesture)” is the least ambiguous phrasing.',
      'Do not confuse it with the Magnifier control. Magnifier is a system accessibility Zoom feature, not an in-app gesture component.',
    ],
    aliases: ['MagnifyGesture', 'magnification', 'magnifier (misnomer)'],
    states: {
      magnification:
        'A relative value; you maintain the accumulated scale yourself.',
    },
    apiTerms: {
      '手势': 'Gesture',
      '倍数': 'Magnification',
    },
    prompt:
      'Build a zoomable canvas in SwiftUI: use MagnifyGesture to read magnification and scale from 0.5x to 3x, combine it with dragging to pan, and do not implement the two-finger pinch math yourself.',
    pitfalls: [
      'Treating MagnifyGesture as a Magnifier control leads you to look for a component that does not exist.',
      'magnification is relative; maintain the accumulated scale yourself.',
    ],
    confusable: {
      'pinch-gesture':
        'MagnifyGesture is SwiftUI’s name; pinch is the HIG and UIKit name. Both refer to the same interaction.',
    },
  },
  'gesture-recognizer': {
    quote: 'Who actually recognizes a gesture—the system or my code?',
    summary:
      'A recognizer that translates a sequence of touches into “this gesture succeeded or failed,” moving from possible to ended or cancelled.',
    detail: [
      'Gestures do not take effect by themselves. Touch events reach a recognizer, which applies its rules and, if the gesture succeeds, changes state to began, changed, or ended. If it fails, the state becomes failed. Understanding this explains why a tap sometimes produces no response or why a gesture is consumed by another view.',
      'SwiftUI wraps recognizers as Gesture values such as TapGesture and DragGesture. UIKit uses UIGestureRecognizer and its subclasses. The concepts are equivalent: a recognizer, a delegate, and relationships with other gestures.',
    ],
    aliases: ['UIGestureRecognizer', 'gesture engine'],
    states: {
      possible: 'A touch has been received but the gesture has not been recognized.',
      began: 'The gesture succeeded and a continuous gesture enters its active phase.',
      changed: 'A continuous gesture reports a new value on each frame.',
      ended: 'The gesture completed normally.',
      'cancelled / failed':
        'Another gesture won or the gesture’s conditions were not met.',
    },
    apiTerms: {
      '识别器': 'Recognizer',
      '状态': 'State',
      '委托': 'Delegate',
    },
    prompt:
      'Attach a gesture recognizer to a custom view, resolve conflicts with the parent scroll view through UIGestureRecognizerDelegate, and display possible, began, changed, and ended in a debug panel as the state changes.',
    pitfalls: [
      'A cancelled gesture usually means a parent view recognized another gesture first; it is not necessarily a coding error.',
      'When a view has multiple recognizers, declare priorities and dependencies explicitly.',
    ],
    confusable: {
      'simultaneous-gesture':
        'A recognizer determines whether a gesture succeeds; simultaneous gesture configuration determines whether two gestures can run together.',
      'gesture-priority':
        'Recognizers are the mechanism; priority describes the rules when multiple recognizers compete.',
    },
  },
  'simultaneous-gesture': {
    quote: 'Move two fingers and let scaling and rotation take effect together.',
    summary:
      'Allows two gestures to succeed at the same time—such as pinch, rotation, and drag—instead of one winning over the other.',
    detail: [
      'Gestures are mutually exclusive by default: once one is recognized, the other fails. To allow scaling and rotation at the same time, use simultaneousGesture in SwiftUI or return true from the delegate in UIKit.',
      'The most common combinations are pinch, rotation, and drag in an image viewer, and two-finger zoom plus rotation in a map.',
    ],
    aliases: ['simultaneousGesture', 'parallel gestures'],
    stateNames: {
      '同时成立': 'Simultaneous',
    },
    states: {
      '同时成立':
        'Both recognizers enter began or changed at the same time.',
    },
    apiTerms: {
      '并行': 'Simultaneous recognition',
      '限定范围': 'Gesture scope',
    },
    prompt:
      'In an image viewer, make pinch-to-zoom, rotation, and two-finger dragging simultaneous gestures so they can be combined at any time. Do not let them cancel one another.',
    pitfalls: [
      'The more simultaneous gestures you enable, the more carefully you must normalize combined state such as scale, rotation, and translation.',
      'When simultaneous gestures coexist with a scroll view, list scrolling can accidentally become part of the combination.',
    ],
    confusable: {
      'gesture-priority':
        'Simultaneous gestures determine whether gestures can run together; priority determines which one wins when only one can.',
    },
  },
  'gesture-priority': {
    quote: 'Both the parent and child views have gestures—which one wins?',
    summary:
      'Rules for determining which of several competing gestures succeeds first: child views win by default, a parent can be given higher priority, or one gesture can be required to fail first.',
    detail: [
      'The default rule is nearest view wins, so a button’s tap takes precedence over a parent view’s drag. To reverse the order, use highPriorityGesture. To make gesture A fail before gesture B is attempted in UIKit, use require(toFail:).',
      'Priority and simultaneous recognition are separate axes: priority answers “who wins,” while simultaneous gesture configuration answers “can they run together.”',
    ],
    aliases: ['highPriorityGesture', 'gesture conflict'],
    stateNames: {
      '默认（子视图优先）': 'Default (child first)',
    },
    states: {
      '默认（子视图优先）':
        'The gesture on the view nearest the touch succeeds first.',
      'high priority': 'Lets the parent view’s gesture claim recognition first.',
    },
    apiTerms: {
      '提高优先级': 'Raise priority',
      '限定范围': 'Gesture scope',
    },
    prompt:
      'A card supports dragging, and a button in its top-trailing corner supports tapping. Give the button’s tap priority over the card’s drag gesture, and ensure the button area does not start a drag.',
    pitfalls: [
      'Adding highPriorityGesture indiscriminately can disable the parent scroll and interactive pop gestures.',
      'require(toFail:) waits asynchronously and delays recognition. Avoid it on high-frequency interaction paths.',
    ],
    confusable: {
      'simultaneous-gesture':
        'Priority determines who wins; simultaneous gestures determine whether both can run. They solve different problems.',
    },
  },
  'pointer-hover': {
    quote: 'What is the effect called when a pointer moves over something on iPad?',
    summary:
      'Hover feedback shown while a mouse or trackpad pointer rests over a control: the control lifts, changes shape, or highlights its background.',
    detail: [
      'This is an iPadOS and macOS interaction called a pointer effect, not the hover state of a web page. The system provides lift, where the control rises and follows the pointer, and highlight, which changes the background color. You can also define custom effects.',
      'Do not treat it as desktop-web hover. Touch input on iOS has no hover; only pointer devices do. For touch, use the pressed state.',
    ],
    aliases: ['hover', 'pointer effect', 'UIPointerInteraction'],
    states: {
      lift: 'The control lifts and follows the pointer, and its shape can morph.',
      highlight: 'The background changes color without changing the control’s shape.',
    },
    apiTerms: {
      '交互': 'Interaction',
      '效果': 'Effect',
      '悬停手势': 'Hover gesture',
    },
    prompt:
      'Add a pointer hover effect to toolbar buttons on iPad: when the pointer enters, the button lifts with a circular highlight, and it returns to normal when the pointer leaves. Touch interactions should still use the pressed state.',
    pitfalls: [
      'If you implement hover without a pressed state, touch users receive no feedback.',
      'Keep the hit region unchanged for a custom hover effect; otherwise the pointer can flicker.',
    ],
    confusable: {
      'focus-state':
        'Hover means the pointer is over a control; focus means keyboard input is directed to that control.',
    },
  },
  'pencil-input': {
    quote: 'What is it called when an Apple Pencil line gets thicker with pressure?',
    summary:
      'Apple Pencil input channels such as pressure, tilt, and double-tap, plus Scribble handwriting recognition.',
    detail: [
      'Apple Pencil is not simply a more precise finger. It provides pressure (force), tilt (altitudeAngle and azimuthAngle), and double-tap (UIPencilInteraction). A canvas can use these values to determine stroke width and appearance.',
      'Double-tap is a system-level interaction that switches between the current tool and the eraser by default. An app can customize it with UIPencilInteractionDelegate. Scribble is the system’s handwriting-to-text feature and is independent of your controls.',
    ],
    aliases: ['Apple Pencil', 'pressure sensitivity', 'Scribble'],
    states: {
      force: 'Determines stroke width and intensity.',
      'altitude / azimuth': 'Determines the direction of stroke shading.',
      'double tap': 'Switches between the current tool and the eraser by default.',
    },
    apiTerms: {
      '笔身交互': 'Pencil interaction',
      '触摸数据': 'Touch data',
    },
    prompt:
      'Support Apple Pencil on a drawing canvas: use UITouch force to determine line width and tilt to determine stroke shading. Use double-tap on the Pencil body to switch between brush and eraser with UIPencilInteraction.',
    pitfalls: [
      'Drawing from position alone without reading pressure produces strokes that look mouse-drawn.',
      'Apple Pencil touches and finger touches follow different input paths; do not handle them with the same checks.',
    ],
    confusable: {
      'drag-gesture':
        'Pencil input includes pressure and tilt in addition to location. Do not calculate strokes from Drag translation alone.',
    },
  },
  'swipe-action': {
    quote: 'Swipe a list row left to reveal two buttons.',
    summary:
      'The row-level action area revealed by swiping a list row horizontally, with actions such as Mark, Archive, or Delete. A full swipe can trigger the default action.',
    detail: [
      'The official name is swipe action, exposed by SwiftUI’s .swipeActions and UIKit’s UISwipeActionsConfiguration. It is not a “side menu” or a “drawer.” Swipe actions appear only on list rows, and their buttons use system styling.',
      'The difference from a Drag gesture is the interaction model. A swipe action recognizes a swipe and reveals fixed actions; Drag makes content follow the finger. Moving an entire row elsewhere is Drag and drop.',
    ],
    aliases: ['swipe actions', 'row actions', 'contextual row actions'],
    states: {
      'leading edge':
        'Swiping from leading to trailing reveals actions on the leading side of the row.',
      'trailing edge':
        'Swiping from trailing to leading reveals actions on the trailing side of the row.',
      'full swipe': 'Swiping all the way triggers the default action immediately.',
    },
    apiTerms: {
      '行内动作': 'Row actions',
    },
    prompt:
      'Support swipe actions in a mail list: swiping right reveals Mark as Read, swiping left reveals Archive and Delete, and Delete uses the destructive red style. A full left swipe triggers Archive immediately.',
    pitfalls: [
      'Swipe actions and drag-to-reorder can conflict when both are enabled.',
      'More than three actions are folded into a menu, so put important actions first.',
    ],
    confusable: {
      'swipe-to-delete':
        'Swipe actions are a group of row buttons; swipe to delete is the destructive variant.',
      'drag-gesture':
        'Swipe actions reveal fixed buttons; a drag gesture moves content with the finger.',
    },
  },
  'swipe-to-delete': {
    quote: 'Swipe left to reveal a red Delete button.',
    summary:
      'The most common swipe action: swipe left to reveal a red destructive Delete button, or swipe fully to delete immediately.',
    detail: [
      'This is not a separate component; it is a swipe action with a trailing edge and destructive styling. Specify “swipe to delete (destructive swipe action)” so the implementation includes a red button and full-swipe behavior.',
      'A list should offer two deletion paths: swipe to delete and the red minus control in edit mode. Provide both when appropriate so users are not limited to a long-press menu.',
    ],
    aliases: ['swipe delete', 'delete gesture'],
    states: {
      destructive: 'A red button that communicates an irreversible action.',
      'full swipe':
        'Deletes immediately when swiped all the way, suitable for undoable actions.',
    },
    apiTerms: {
      '动作': 'Action',
    },
    prompt:
      'Support swipe-to-delete in a to-do list: swipe left to reveal a red destructive Delete button, and a full swipe deletes immediately. After deletion, show an undo affordance instead of a confirmation alert.',
    pitfalls: [
      'Do not enable full-swipe deletion for irreversible actions; users can trigger it accidentally.',
      'Keep the deletion animation and data source in sync, or the list may flicker or crash.',
    ],
    confusable: {
      'swipe-action':
        'Swipe to delete is one swipe action: trailing edge plus destructive style.',
      'edit-mode':
        'Swipe to delete is a quick per-row action; edit mode supports batch deletion and reordering. Provide both.',
    },
  },
  'drag-to-reorder': {
    quote: 'Press and drag a row to change its order.',
    summary:
      'Press and drag a row in a list to change the order of its items.',
    detail: [
      'Use the list’s built-in reordering support: List with .onMove in SwiftUI, or drag reordering in UITableView or UICollectionView. Entering edit mode reveals a reorder control on each row.',
      'This differs from Drag and drop. Reordering changes the order within one list and updates the data source when the item is dropped. Moving content between apps or containers is Drag and drop.',
    ],
    aliases: ['reorder', 'onMove', 'drag reorder'],
    states: {
      'reorder control':
        'The reorder handle that appears on a row in edit mode.',
    },
    apiTerms: {
      '列表重排': 'List reordering',
    },
    prompt:
      'Support drag-to-reorder in a Frequently Used settings list: entering edit mode reveals a drag handle on the trailing side of each row, pressing and dragging changes the order, and the new order is saved when editing ends.',
    pitfalls: [
      'Reorder the data source as well as the views. Moving only the view makes it snap back.',
      'When reordering and swipe actions coexist, distinguish horizontal swipes from vertical drags.',
    ],
    confusable: {
      'drag-and-drop':
        'Reordering changes order only within one list; Drag and drop lifts, hovers, and drops content and can cross app boundaries.',
      'drag-gesture':
        'A drag gesture is the underlying gesture; drag-to-reorder is the list’s built-in reordering capability.',
    },
  },
  'pull-to-refresh': {
    quote: 'Pull down at the top of a list to show a spinner and reload.',
    summary:
      'Pull farther down from the top of scrollable content to trigger a reload and show the system’s loading indicator.',
    detail: [
      'Do not draw the spinner yourself. Pull to refresh is built into lists and scroll views through .refreshable in SwiftUI and UIRefreshControl in UIKit. The system controls when refresh starts and when the indicator disappears.',
      'Pull to refresh is for fetching the latest content, not for loading more. Loading more is pagination at the bottom of the list; keep the two interactions separate.',
    ],
    aliases: ['refreshable', 'UIRefreshControl', 'pull down to refresh'],
    states: {
      pulling:
        'The threshold has not been reached, and the indicator follows the finger.',
      triggered: 'Releasing beyond the threshold starts the refresh.',
      refreshing:
        'The indicator spins and dismisses automatically when the refresh completes.',
    },
    apiTerms: {
      '触发': 'Trigger',
    },
    prompt:
      'Support pull-to-refresh on a home feed: pulling at the top of the list shows the system loading indicator, which dismisses automatically when the refresh completes. Do not draw your own spinner in the navigation bar.',
    pitfalls: [
      'Always end the refresh when work completes; otherwise the spinner remains indefinitely.',
      'Do not perform synchronous blocking requests inside the refresh handler.',
    ],
    confusable: {
      'scroll-edge-interaction':
        'Pull to refresh is a loading action at the top of a list; scroll edge interaction covers transitions and bounce as content scrolls under a bar.',
    },
  },
  'swipe-back': {
    quote: 'Swipe right from the left edge of the screen to go back.',
    summary:
      'A navigation gesture that swipes from the left screen edge to the right, interactively returning to the previous page and cancelable before completion.',
    detail: [
      'This gesture is provided by the navigation stack; you do not implement it yourself. In UIKit it is UINavigationController’s interactivePopGestureRecognizer, a subclass of UIScreenEdgePanGestureRecognizer. SwiftUI’s NavigationStack supports it by default.',
      'A custom back button or hidden navigation bar can break the gesture. Restore it explicitly, or users will have to use the button to go back.',
    ],
    aliases: [
      'edge swipe back',
      'interactivePopGestureRecognizer',
      'swipe right to go back',
    ],
    states: {
      'interactive pop':
        'Tracks the finger continuously and can be canceled if released before completion.',
    },
    apiTerms: {
      '手势': 'Gesture',
    },
    prompt:
      'Keep the system swipe-back gesture on a detail page, using a rightward swipe from the left edge. You can provide a custom back button, but do not disable interactivePopGestureRecognizer.',
    pitfalls: [
      'A custom leftBarButtonItem can disable swipe back. Restore the gesture delegate manually if needed.',
      'If a custom edge drag claims the gesture, users may be able to go back only with the button.',
    ],
    confusable: {
      'swipe-action':
        'Swipe back is a navigation-stack edge gesture; a swipe action reveals actions inside a list row.',
    },
  },
  'scroll-edge-interaction': {
    quote: 'How does that transition appear when content scrolls under the navigation bar?',
    summary:
      'Interaction at a scroll view’s edges: bounce, the scroll edge effect, and transitions in bar backgrounds.',
    detail: [
      'There are two layers here. One is the scroll view’s own bounce and content inset behavior. The other is the scroll edge effect that appears when content passes beneath a navigation or toolbar: a soft fade or a hard cutoff with a dividing line. The first is scrolling behavior; the second is appearance.',
      'When specifying a design, distinguish bounce from edge effect. Bounce is controlled by UIScrollView’s bounces property, while the edge effect is controlled by its scroll edge effect style. Implementations often handle only one of the two.',
    ],
    aliases: ['scroll edge', 'bounce', 'scroll edge effect'],
    states: {
      bounce: 'Pulling past the end produces a bounce and returns the content.',
      soft: 'Content fades softly beneath the bar without a hard boundary.',
      hard: 'Content cuts off cleanly at the bar and shows a dividing line.',
    },
    apiTerms: {
      '边缘过渡': 'Scroll edge effect',
      '回弹': 'Bounce',
    },
    prompt:
      'Use a soft scroll edge effect when content scrolls beneath the navigation bar, while keeping the system bounce behavior on the list itself. Do not draw a custom gradient mask.',
    pitfalls: [
      'The scroll edge effect is attached to the scroll view, not the navigation bar.',
      'Disabling bounce also breaks pull to refresh and edge transitions.',
    ],
    confusable: {
      'scroll-edge-effect':
        'The scroll edge effect is the appearance; this entry covers the scrolling interaction formed by that effect and bounce.',
    },
  },
  'edit-mode': {
    quote: 'Tap Edit in the top-right corner and selection circles appear on every row.',
    summary:
      'Switches a list into an editable state: selection circles appear on the leading side, delete and reorder controls on the trailing side, and the navigation button becomes Done.',
    detail: [
      'Edit mode is a state of a list, not a separate component. UIKit uses UITableView’s setEditing(_:animated:), and SwiftUI uses EditMode from the environment. Selection circles, red minus buttons, and drag handles are accessories that belong to this state.',
      'Edit mode and swipe-to-delete are different paths. Edit mode suits batch operations and reordering; swipe actions suit quick actions on a single row. Important operations should provide both.',
    ],
    aliases: ['edit mode', 'setEditing', 'EditMode'],
    states: {
      inactive: 'No editing controls appear at the leading or trailing edges.',
      active:
        'Selection circles, delete controls, and reorder controls appear.',
    },
    apiTerms: {
      '切换': 'Toggle',
      '行尾配件': 'Trailing accessories',
    },
    prompt:
      'Add an Edit button to the top-trailing corner of a contacts list. Entering edit mode shows selection circles on the leading side and delete and drag handles on the trailing side, and the button changes to Done. Leaving edit mode restores the normal list.',
    pitfalls: [
      'If you provide edit mode without swipe-to-delete, users may not find a quick delete path.',
      'Do not keep normal row-tap navigation active while in edit mode.',
    ],
    confusable: {
      'selection-mode':
        'Edit mode changes structure through deletion and reordering; selection mode selects a set for batch actions such as sharing or moving.',
      'swipe-to-delete':
        'Edit mode applies to the whole list; swipe to delete is a quick per-row action. Provide both.',
    },
  },
  'selection-mode': {
    quote: 'Long-press one item, then select more items and see “3 selected” at the bottom.',
    summary:
      'Puts a list into a multiple-selection state with checkmarks or circles on rows and a bottom action bar showing the selection count.',
    detail: [
      'Multiple selection often appears alongside edit mode, but they are separate concepts. Edit mode changes structure through deletion and reordering; selection mode selects a set for batch actions such as sharing or moving.',
      'A common system pattern is a long press to enter selection mode, followed by a bottom action bar and an exit through Done or Cancel.',
    ],
    aliases: ['multiple selection', 'batch selection', 'allowsMultipleSelection'],
    states: {
      single: 'Selects one row at a time.',
      multiple:
        'Shows checkmarks on rows and a bottom action bar.',
    },
    apiTerms: {
      '选择': 'Selection',
      '行选中样式': 'Row selection style',
    },
    prompt:
      'Support multiple selection in a photo grid: a long press enters selection mode, selected items show blue checkmarks, and a bottom bar appears with a “N selected” label and Share, Delete, and Add to Album actions. Done exits selection mode.',
    pitfalls: [
      'Make row taps behave consistently during selection; do not navigate for some rows and select others.',
      'The enabled state of bottom-bar actions must reflect the current selection.',
    ],
    confusable: {
      'edit-mode':
        'Selection mode selects a set; edit mode changes structure. Either can appear without the other.',
    },
  },
  'drag-and-drop': {
    quote: 'Drag an image from one app to another.',
    summary:
      'The interaction for lifting content and dropping it at another location or in another app, with lift, hover feedback, and drop phases.',
    detail: [
      'Drag and drop is more than a drag gesture; it is a system capability that transfers data through Transferable or NSItemProvider, highlights valid destinations, and supports cross-app and cross-window transfers. Reordering within one list is called reordering, not drag and drop.',
      'All three phases need feedback. The source lifts when the drag begins, valid destinations highlight on hover, and destinations perform their action on drop.',
    ],
    aliases: [
      'drag-and-drop',
      'draggable / dropDestination',
      'UIDragInteraction',
    ],
    states: {
      lifting: 'The source view lifts and follows the finger.',
      hovering: 'A valid drop destination is highlighted.',
      dropping: 'The destination performs its action and accepts the item.',
    },
    apiTerms: {
      '源': 'Source',
      '目标': 'Destination',
      '数据': 'Data',
    },
    prompt:
      'Drag images from a photo library into a Favorites folder: images are draggable, the folder is a drop destination, the folder highlights and scales while hovered, and dropping adds the image to the folder. Support dragging to another app.',
    pitfalls: [
      'Implementing dragging without destination highlighting leaves users unsure where they can drop.',
      'Cross-app drag and drop requires declaring a UTType; otherwise items can move only within the app.',
    ],
    confusable: {
      'drag-to-reorder':
        'Drag and drop can cross app and container boundaries; reordering changes order within one list.',
      'drag-gesture':
        'A drag gesture only tracks the finger; drag and drop also transfers data and highlights destinations.',
    },
  },
  'context-menu-preview': {
    quote: 'The menu with a preview that appears after a long press.',
    summary:
      'A menu shown after pressing and holding a content object, optionally with a preview of that object (rich) or as a menu alone (compact).',
    detail: [
      'The official name is Context menu, and it is attached to a content object rather than a button. A menu with a preview is rich; one without is compact. A preview can also expose a set of secondary actions.',
      'This differs from Menu and Action sheet. A Menu opens from a button, an Action sheet follows an action the user just initiated, and a Context menu opens by pressing and holding content.',
    ],
    aliases: ['context menu', 'long-press menu', 'preview menu'],
    states: {
      rich: 'A preview of the pressed object appears above the menu.',
      compact: 'The menu appears without a preview.',
    },
    apiTerms: {
      '菜单': 'Menu',
      '预览': 'Preview',
    },
    prompt:
      'Show a rich Context menu after pressing and holding an image: display a rounded preview above the menu, with Copy, Share, Set as Wallpaper, and Delete below. Use the destructive red style for Delete and place it in a second group.',
    pitfalls: [
      'Menus with more than five items are folded, so place secondary actions in a second group.',
      'Do not make a Context menu the only path to an action; keyboard and assistive-technology users may not be able to reach it.',
    ],
    confusable: {
      'long-press':
        'Long press is the gesture that reveals the menu; Context menu is the menu component itself.',
      'share-sheet-action':
        'A Context menu opens by pressing content; the share sheet is triggered by a Share button and hands content to other apps.',
    },
  },
  'haptic-feedback': {
    quote: 'What is that brief buzz when you tap something?',
    summary:
      'A short haptic produced by the Taptic Engine to confirm an action, indicate a state change, or simulate a physical impact.',
    detail: [
      'Haptics on iOS are not simply “vibration.” The system provides three preset feedback families: impact (light, medium, or heavy), notification (success, warning, or error), and selection (changing a picker value). Choosing the wrong family can make an interaction feel cheap or excessive.',
      'Use impact for button presses and items landing, notification for task completion or validation failure, and selection for picker or segmented-control changes. Use Core Haptics only when you need more detailed patterns.',
    ],
    aliases: ['haptics', 'haptic feedback', 'Taptic Engine'],
    states: {
      impact:
        'light, medium, heavy, soft, or rigid, used for presses and items landing.',
      notification: 'success, warning, or error, used to communicate results.',
      selection:
        'A light selection tick used for pickers and segmented controls.',
    },
    apiTerms: {
      '碰撞': 'Impact',
      '通知': 'Notification',
      '选择': 'Selection',
    },
    prompt:
      'Play medium impact haptic feedback when the Done button is tapped, error notification feedback when validation fails, and selection feedback when a segmented control changes. Do not substitute a long vibration.',
    pitfalls: [
      'Adding haptics to high-frequency interactions quickly becomes noise.',
      'Haptics work only on physical devices and cannot be verified in Simulator.',
    ],
    confusable: {
      'haptic-engine':
        'Preset feedback has only a few fixed sensations; custom patterns require the Core Haptics haptic engine.',
    },
  },
  'haptic-engine': {
    quote: 'To create a custom vibration pattern, do I have to use one of the system’s three presets?',
    summary:
      'Core Haptics’ haptic engine, which composes custom haptic patterns from transient and continuous events and envelopes.',
    detail: [
      'Preset feedback, provided by UIFeedbackGenerator subclasses, offers only a few fixed sensations. For patterns such as light, heavy, then sustained, play a CHHapticPattern through CHHapticEngine. Events can include intensity and sharpness curves.',
      'The engine must be started and stopped manually, and interruptions such as incoming calls or moving to the background must be handled. This is its biggest engineering difference from preset feedback.',
    ],
    aliases: ['Core Haptics', 'CHHapticEngine', 'custom haptics'],
    states: {
      transient: 'A short, single tap sensation.',
      continuous: 'A sustained haptic with a duration and an optional envelope.',
      envelope: 'A curve describing how intensity or sharpness changes over time.',
    },
    apiTerms: {
      '引擎': 'Engine',
      '图案': 'Pattern',
      '预置反馈': 'Preset feedback',
    },
    prompt:
      'Create a custom haptic sequence with Core Haptics: begin with a light impact, follow 0.2 seconds later with a continuous haptic that grows stronger, and finish with a heavy impact. Stop the engine when the app enters the background and restart it when the app returns.',
    pitfalls: [
      'Failing to handle engine interruptions such as stopped or reset produces no haptics.',
      'Custom haptics work only on devices that support the Taptic Engine.',
    ],
    confusable: {
      'haptic-feedback':
        'Preset feedback provides fixed sensations; the haptic engine composes custom patterns from events and envelopes.',
    },
  },
  'keyboard-shortcut': {
    quote: 'Press ⌘N to create a new item when a hardware keyboard is connected.',
    summary:
      'Declares a hardware keyboard combination for a button or menu item so pressing the keys triggers its action directly.',
    detail: [
      'Keyboard shortcuts are efficiency features on iPad and Mac. Use .keyboardShortcut in SwiftUI or UIKeyCommand in UIKit. Menu items and toolbar buttons automatically display their key equivalents.',
      'A shortcut is only one entry point. It must correspond to a visible button or menu item; otherwise users have no way to discover it.',
    ],
    aliases: ['keyboard shortcut', 'keyboardShortcut', 'UIKeyCommand'],
    states: {
      'key hint': 'Menus and toolbars display the key combination automatically.',
    },
    apiTerms: {
      '声明': 'Declaration',
    },
    prompt:
      'Add the ⌘N keyboard shortcut to the New button and ⌘F to Search, and show their key equivalents in the menu. The corresponding buttons must remain visible in the interface.',
    pitfalls: [
      'Shortcuts that conflict with reserved system combinations are ignored.',
      'Adding a shortcut without a visible entry point makes it undiscoverable.',
    ],
    confusable: {
      'focus-state':
        'A keyboard shortcut triggers an action directly; focus determines which control receives keyboard input.',
    },
  },
  'focus-state': {
    quote: 'What is the blue ring around a selected text field called?',
    summary:
      'The state in which a control receives input focus: it shows a focus ring, the keyboard appears, and subsequent input goes to that control.',
    detail: [
      'Focus has two layers on Apple platforms. On iOS, it is keyboard-input focus through @FocusState in SwiftUI or the first responder in UIKit. On tvOS and in keyboard navigation, a separate focus engine, UIFocusSystem, lifts and highlights the focused control.',
      'In forms, use @FocusState to track the current field and move focus back to a field that fails validation.',
    ],
    aliases: ['focus', 'FocusState', 'first responder'],
    states: {
      focused:
        'Shows a focus ring, and keyboard input is directed to this control.',
      unfocused: 'Shows no focus ring and does not receive keyboard input.',
    },
    apiTerms: {
      '输入焦点': 'Input focus',
      '焦点引擎': 'Focus engine',
    },
    prompt:
      'Manage focus in a sign-in form with @FocusState: focus the account field automatically when the page opens, move to the password field when Return is pressed, and return focus to a field that fails validation. Show a blue focus ring while a field is focused.',
    pitfalls: [
      'Taking focus manually can conflict with automatic system focus and cause the keyboard to flash.',
      'Do not hard-code the focus ring color; it may become invisible in Dark Mode.',
    ],
    confusable: {
      'pointer-hover':
        'Focus is the destination for keyboard input; hover means the pointer is resting over a control.',
    },
  },
  'shake-to-undo': {
    quote: 'Shake the phone to show Undo.',
    summary:
      'Shaking the device triggers the system undo prompt, which offers Undo or Redo and can roll back the previous operation.',
    detail: [
      'This is a system-level interaction. When the device detects a shake, it delivers a motionShake event to the current responder. The app responds by asking UndoManager to present the undo prompt. Destructive operations such as deletion, editing, and clearing content are good candidates.',
      'Do not rely on shake to undo as the only undo path. Users may have disabled the setting or may be using iPad. Keep a visible Undo button or affordance in the interface.',
    ],
    aliases: ['shake', 'motionShake', 'shake to undo'],
    states: {
      motionShake: 'The system delivers the shake event to the current responder.',
      'undo banner': 'Shows the Undo or Redo prompt.',
    },
    apiTerms: {
      '事件': 'Event',
      '撤销': 'Undo',
    },
    prompt:
      'After deleting a to-do, show a “Deleted · Undo” notice at the bottom and also support shake to undo: observe motionShake and call UndoManager to present the system undo banner.',
    pitfalls: [
      'Shake to undo depends on a system setting. Provide a visible alternative in case it is disabled.',
      'Register undo operations when data changes, or shaking will have nothing to undo.',
    ],
    confusable: {
      'swipe-to-delete':
        'Swipe to delete is an entry point for the action; shake to undo is an entry point for rolling it back. They are often paired.',
    },
  },
  'share-sheet-action': {
    quote: 'Tap Share and a row of app icons appears.',
    summary:
      'The system sharing panel, with a preview of the shared content and suggested contacts at the top and app extensions and actions below.',
    detail: [
      'The official name is Activity view, commonly called Share sheet, and it is triggered by a Share button. Use ShareLink in SwiftUI or UIActivityViewController in UIKit. It automatically includes system-suggested apps and actions.',
      'This differs from Action sheet and Menu. An Activity view hands content to other apps, an Action sheet offers choices within the current app, and a Menu presents commands from a button.',
    ],
    aliases: [
      'Activity view',
      'share sheet',
      'UIActivityViewController',
    ],
    states: {
      'activity view':
        'Shows system-suggested apps together with custom activities.',
    },
    apiTerms: {
      '触发': 'Trigger',
      '自定义操作': 'Custom activity',
    },
    prompt:
      'Place a Share button in the top-trailing corner of a detail page. Tapping it presents the system Activity view with a title, URL, and thumbnail. Do not draw your own row of app icons.',
    pitfalls: [
      'A custom share panel loses system-suggested apps and actions.',
      'On iPad, provide an anchor or the popover may appear in the wrong place.',
    ],
    confusable: {
      'context-menu-preview':
        'The share sheet is triggered by a Share button and hands content to other apps; a Context menu is revealed by pressing content.',
    },
  },
  'accessibility-label': {
    quote: 'What does VoiceOver read for an icon button with no text?',
    summary:
      'The spoken name for a control. VoiceOver reads this label instead of attempting to describe the graphic or decorative text.',
    detail: [
      'Icon buttons, image-only controls, and custom-drawn controls must provide an accessibilityLabel; otherwise VoiceOver may read only “button.” Describe what the control does, not “button” or “icon.”',
      'Keep three properties distinct: label is the name, value is the current state such as “on” or “off,” and hint describes how to interact with the control.',
    ],
    aliases: ['a11y label', 'accessibilityLabel', 'screen reader label'],
    states: {
      label: 'What the control is; VoiceOver reads it first.',
      value: 'The current value, such as a switch’s on/off state or a slider’s value.',
      hint: 'Additional guidance about how to use the control.',
    },
    apiTerms: {
      '名称': 'Label',
      '值与提示': 'Value and hint',
    },
    prompt:
      'Give every toolbar icon button an accessibilityLabel, such as Close, Search, or More. Give switches an accessibilityValue of On or Off, and hide decorative images so VoiceOver does not read them.',
    pitfalls: [
      'Writing “button” or “icon” as the label can make VoiceOver say “button, button.”',
      'Handle decorative images as well; otherwise VoiceOver may read a filename aloud.',
    ],
    confusable: {
      'dynamic-type':
        'A label determines what VoiceOver reads; Dynamic Type determines how large text appears. Both are accessibility features, but at different layers.',
    },
  },
  'dynamic-type': {
    quote: 'When the system text size increases, don’t let the interface break.',
    summary:
      'The capability to scale text and layout with the system Text Size setting, from xSmall through xxxLarge and the accessibility sizes.',
    detail: [
      'Dynamic Type is not simply “make the font bigger.” Text follows system settings only when it uses system fonts and semantic styles such as .body or .headline; text with hard-coded point sizes does not respond.',
      'Layouts must hold up at large sizes: allow text to wrap, let icons scale, and switch from horizontal to vertical arrangements when needed. SwiftUI reads and constrains Dynamic Type with dynamicTypeSize; UIKit uses UIFontMetrics.',
    ],
    aliases: ['DynamicTypeSize', 'font scaling', 'dynamic text'],
    states: {
      'xSmall … xxxLarge':
        'The standard text-size range available in Settings.',
      'accessibility sizes':
        'The larger accessibility sizes, which typically require layout changes.',
    },
    apiTerms: {
      '读取与限定': 'Read and constrain',
      '语义字号': 'Semantic text style',
    },
    prompt:
      'Use semantic system text styles such as body and headline throughout a settings page, and support Dynamic Type through xxxLarge. At large sizes, allow subtitles to wrap instead of truncating them or using a fixed row height.',
    pitfalls: [
      'Text with a hard-coded font size does not follow system settings.',
      'Fixed-height layouts clip content when text becomes larger.',
    ],
    confusable: {
      'accessibility-label':
        'Dynamic Type controls display size; accessibility labels control what VoiceOver reads.',
    },
  },
  'reduce-motion': {
    quote: 'The user enabled Reduce Motion. Should I turn off my animations?',
    summary:
      'A system accessibility setting. When enabled, apps should replace motion, scaling, and parallax animations with fades or omit them.',
    detail: [
      'Reduce Motion does not mean “turn off all animation.” Read accessibilityReduceMotion from the SwiftUI environment or UIAccessibility.isReduceMotionEnabled in UIKit, and replace only effects that can cause dizziness: translation, scaling, parallax, and spring overshoot.',
      'A common approach is to preserve state changes while removing movement: change push transitions from slides to fades, present modals with fades instead of scales, and stop looping animation entirely.',
    ],
    aliases: ['accessibilityReduceMotion', 'reduced motion'],
    states: {
      'reduce motion on':
        'Replaces translation, scaling, and parallax with crossfades.',
      'reduce motion off': 'Uses the full system animations.',
    },
    apiTerms: {
      '读取': 'Read setting',
      '替换': 'Substitute animation',
    },
    prompt:
      'When Reduce Motion is enabled, change all page transitions to crossfades: read accessibilityReduceMotion, use spring-based translation when it is off, and switch to opacity transitions without parallax when it is on.',
    pitfalls: [
      'Turning off every animation can make the interface appear broken. Keep crossfades.',
      'Decorative looping animations should stop when Reduce Motion is enabled.',
    ],
    confusable: {
      'reduce-motion-animation':
        'This entry describes the system setting itself; the animation category explains how to adapt animation when it is enabled.',
    },
  },
}
