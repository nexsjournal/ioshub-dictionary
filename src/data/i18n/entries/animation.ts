import type { EntryTranslationMap } from '../types'

export const entriesEn: EntryTranslationMap = {
  'implicit-animation': {
    quote: "I didn't write anything, but it started moving on its own.",
    summary:
      'When you change the value of an animatable property, the system automatically generates a transition from the old value to the new value without an explicit animation declaration.',
    detail: [
      "In SwiftUI, whether a property change is animated depends on the current transaction. If the change occurs inside withAnimation, SwiftUI uses that animation. Otherwise, it uses the default transition. You can also use .animation(_:value:) to associate an animation with a value so that changes to that value are animated automatically. In UIKit, the corresponding behavior is the implicit animation of CALayer. When you directly change a layer's position or opacity, Core Animation automatically interpolates between the values.",
      'When something moves on its own, it usually means that the property is animatable by design. Conversely, a fixed value, including a custom property that does not declare animatable data, does not animate.',
    ],
    aliases: ['implicit', 'CALayer implicit animation'],
    states: {
      animatable: 'The property is declared animatable, so changes to it are interpolated.',
      transaction: 'Determines which animation applies to this change.',
    },
    apiTerms: {
      跟随事务: 'Follows the transaction',
      可动画属性: 'Animatable property',
    },
    prompt:
      "Make the thumb slide into place when the switch changes: use SwiftUI's .animation(.spring, value: isOn) to associate the animation with this state instead of writing a timer.",
    pitfalls: [
      'A custom property without animatableData does not animate when its value changes.',
      '.animation(_:value:) animates all changes related to that value, including changes you may not want to animate.',
    ],
    confusable: {
      'explicit-animation': "Implicit animation changes only the value and lets the system generate the animation. Explicit animation declares the animation's scope and parameters in code.",
    },
  },
  'explicit-animation': {
    quote: 'Add an animation to this change.',
    summary:
      "Code explicitly declares the animation's scope and parameters by wrapping the state changes to animate in an animation call. Only those changes are interpolated.",
    detail: [
      'SwiftUI uses withAnimation(_:_:) to wrap a state change. UIKit uses UIView.animate(withDuration:animations:) to submit an animation block. Core Animation explicitly adds a CABasicAnimation to a layer.',
      'The distinction from implicit animation is who declares the animation. With explicit animation, you control the parameters and scope. With implicit animation, you only change the value. When a requirement says that a toggle should use a spring, it refers to explicit animation.',
    ],
    aliases: ['withAnimation', 'UIView.animate'],
    stateNames: {
      动画块: 'Animation block',
      完成回调: 'Completion',
    },
    states: {
      动画块: 'Only changes inside the block participate in this animation.',
      完成回调: 'Runs the finalization code after the animation finishes.',
    },
    apiTerms: {
      动画块: 'Animation block',
      图层动画: 'Layer animation',
    },
    prompt:
      'Use explicit animation when the user taps “Expand”: wrap isExpanded.toggle() in withAnimation(.spring) so that only this change is animated.',
    pitfalls: [
      'Putting too many state changes in the animation block can animate unrelated parts of the interface.',
      'Changing state from the animation completion callback can unintentionally start a second animation.',
    ],
    confusable: {
      'implicit-animation': 'Explicit animation is declared by your code. Implicit animation changes only the value and lets the system generate the animation.',
      'with-animation': 'withAnimation is the SwiftUI syntax for explicit animation. The UIKit equivalent is UIView.animate.',
    },
  },
  'spring-animation': {
    quote: "Give it a little bounce so it doesn't feel stiff.",
    summary:
      'A spring model drives the animation, using mass, stiffness, and damping to produce natural deceleration and potentially some overshoot, or bounce.',
    detail: [
      "SwiftUI's .spring(duration:bounce:) describes a spring using duration and bounce. The older form is .spring(response:dampingFraction:). Starting in iOS 17, the Spring structure can also participate directly in calculations. In UIKit, use UISpringTimingParameters with UIViewPropertyAnimator.",
      'iOS uses springs extensively by default because they can incorporate gesture velocity, so an animation does not abruptly change direction when the user releases their touch. Presenting a sheet, snapping a dragged view back into place, and toggling a switch are all fundamentally spring animations.',
    ],
    aliases: ['spring'],
    states: {
      bounce: 'The amount of overshoot. A value of 0 reaches the destination without bouncing.',
      dampingFraction: 'A value of 1 produces critical damping without overshoot. Smaller values produce a longer-lasting bounce.',
    },
    apiTerms: {
      弹簧: 'Spring',
      执行: 'Perform',
    },
    prompt:
      'Use a spring animation to return a card to its original position after the user releases it: withAnimation(.spring(duration: 0.4, bounce: 0.2)). Avoid a linear translation.',
    pitfalls: [
      'A bounce value that is too large can make the interface feel cheap. Values from 0 to 0.2 are usually sufficient.',
      'A damping value that is too small can make the animation bounce for too long. Take extra care when using it extensively in lists.',
    ],
    confusable: {
      'animation-curve': 'A spring can overshoot and incorporate gesture velocity. A timing curve reaches its destination within the specified duration.',
      'timing-curve': 'A timing curve controls only how progress changes over time. A spring provides physical deceleration and can overshoot.',
    },
  },
  'with-animation': {
    quote: 'Make it transition smoothly when I tap it.',
    summary:
      'In SwiftUI, wrap a state change in an animation context so that every animatable change inside the closure uses the specified Animation.',
    detail: [
      'The syntax is withAnimation(.spring) { state.toggle() }. The animation is applied to this state change rather than to the view, so changes to the same view elsewhere are not animated by it.',
      'The difference from .animation(_:value:) is that withAnimation means “use this animation for this change,” whereas .animation(_:value:) means “use this animation whenever this value changes.” The latter can unintentionally animate unrelated changes.',
    ],
    aliases: ['withAnimation(_:_:)'],
    stateNames: {
      动画上下文: 'Animation context',
    },
    states: {
      动画上下文: 'Changes inside the closure share the same animation.',
      completion: 'Runs the finalization code after the animation finishes.',
    },
    apiTerms: {
      动画上下文: 'Animation context',
      事务: 'Transaction',
    },
    prompt:
      'Make a favorite star bounce and change color when the user taps “Favorite”: wrap isFavorite.toggle() in withAnimation(.spring(duration: 0.3, bounce: 0.3)) instead of animating the entire card.',
    pitfalls: [
      'Unrelated state changes made inside the closure also use the same animation.',
      'The animation does not take effect if the view changes outside the hierarchy covered by the closure.',
    ],
    confusable: {
      'implicit-animation': 'withAnimation applies to this one change. .animation(_:value:) applies to every change of the associated value.',
      'explicit-animation': 'withAnimation is the concrete SwiftUI syntax for explicit animation.',
    },
  },
  'animation-curve': {
    quote: 'Start slowly, speed up, and then slow down a little.',
    summary:
      'Describes how animation progress changes over time using curves such as linear, ease-in, ease-out, ease-in-out, and spring curves with overshoot.',
    detail: [
      "SwiftUI's Animation provides built-in curves such as .linear, .easeIn, .easeOut, .easeInOut, and .spring. In UIKit, the corresponding options are the curve options in UIView.AnimationOptions. In Core Animation, use CAMediaTimingFunction.",
      'As a rule of thumb, use easeInOut for interface state changes, spring for objects settling into place and gesture-driven bounce-back, and linear for constant-speed elements such as progress bars. The clearest sign of an unsuitable curve is that the animation appears to hesitate.',
    ],
    aliases: ['easing', 'timing function'],
    states: {
      linear: 'Progress is proportional to time.',
      easeInOut: 'The animation starts and ends slowly, with faster motion in the middle.',
      spring: 'The animation can overshoot and incorporate gesture velocity.',
    },
    apiTerms: {
      曲线: 'Curve',
    },
    prompt:
      'Use linear for a progress bar, easeInOut for expanding a panel, and spring for a card settling into place. Do not use the same curve for every animation.',
    pitfalls: [
      'Using linear for every animation can make the interface feel mechanical.',
      'Using easeIn for a large movement can make the animation visibly hesitate at the start.',
    ],
    confusable: {
      'timing-curve': 'An animation curve selects a built-in curve. A timing curve uses control points to define a custom curve.',
      'spring-animation': 'A spring is the member of the curve family that provides physically based overshoot.',
    },
  },
  'timing-curve': {
    quote: 'Give me a custom Bézier curve.',
    summary:
      'A cubic Bézier timing curve defined by two control points that precisely controls how quickly the animation starts and ends.',
    detail: [
      'In SwiftUI, use .timingCurve(_:_:_:_:duration:) with four values representing the x and y coordinates of the two control points. Starting in iOS 17, the UnitCurve structure can also describe a curve directly. In UIKit and Core Animation, use CAMediaTimingFunction(name:controlPoints:).',
      'The difference between a timing curve and a spring is that a timing curve controls only how progress changes over time and always reaches its destination within the specified duration. A spring can overshoot and incorporate gesture velocity.',
    ],
    aliases: ['Bézier curve', 'timingCurve', 'UnitCurve'],
    states: {
      'control points': 'The two control points determine the starting and ending slopes.',
      duration: 'A timing curve always completes within the specified duration.',
    },
    apiTerms: {
      曲线: 'Curve',
    },
    prompt:
      'Use timingCurve(0.25, 0.1, 0.25, 1, duration: 0.35) to expand the panel over 0.35 seconds with a slow start and an even slower finish.',
    pitfalls: [
      'The x values of the control points must be between 0 and 1. Otherwise, the curve is not a function.',
      'If you cannot recall the four values, use the built-in easeInOut curve.',
    ],
    confusable: {
      'animation-curve': 'A timing curve uses custom control points. An animation curve selects a built-in curve.',
      'spring-animation': 'A timing curve completes within its specified duration. A spring can overshoot and incorporate gesture velocity.',
    },
  },
  'phase-animator': {
    quote: 'It scales up, rotates a little, comes back, and repeats.',
    summary:
      'A looping animation that progresses through multiple phases in sequence, with each phase defining its own target state and animation parameters.',
    detail: [
      'PhaseAnimator(phases) { phase in … } animation: { phase in … }: phase advances in order, and each phase can use a different animation. It works well for multistep loops such as onboarding, loading, and emphasis effects.',
      'The difference from KeyframeAnimator is that phases switch between individual states, while keyframes describe a continuous trajectory. Use phases when you have a few clearly defined forms.',
    ],
    aliases: ['phase'],
    states: {
      phase: 'The state that is currently active.',
      animation: 'The animation specified for each phase.',
    },
    apiTerms: {
      动画器: 'Animator',
    },
    prompt:
      'Use PhaseAnimator for a three-phase looping arrow in an onboarding flow: stationary → move up by 6 pt → return to its original position, with a spring animation for each phase.',
    pitfalls: [
      'Infinite phase loops can affect performance, so use them sparingly in lists.',
      'Stop looping phases when Reduce Motion is enabled.',
    ],
    confusable: {
      'keyframe-animator': 'Phases represent individual states, while keyframes represent a continuous trajectory.',
      'animation-repeat': 'Repetition plays the same animation segment multiple times. A phase animation can use a different form for each segment.',
    },
  },
  'keyframe-animator': {
    quote: 'Move through the points I give you once.',
    summary:
      'An animation divided into multiple keyframes, with each segment defining its own timing and curve while the value interpolates continuously between keyframes.',
    detail: [
      "In KeyframeAnimator(initialValue:trigger:content:keyframes:), use KeyframeTrack to describe an attribute's trajectory. Track elements can be LinearKeyframe, CubicKeyframe, SpringKeyframe, or MoveKeyframe.",
      'It is lower-level than phase animation. Phases switch states, while keyframes draw a trajectory. Multiple attributes can also follow their own tracks.',
    ],
    aliases: ['KeyframeTrack', 'CubicKeyframe'],
    states: {
      track: 'A sequence of keyframes for an attribute.',
      segment: 'A linear, cubic, spring-based, or direct transition to the target value.',
    },
    apiTerms: {
      动画器: 'Animator',
      轨道: 'Track',
    },
    prompt:
      'Use KeyframeAnimator for a one-time badge entrance: scale it up to 1.3 and spring it back to 1.0 while its opacity changes from 0 to 1, with separate keyframes for each track.',
    pitfalls: [
      'Align the timing across tracks to avoid visual offsets.',
      'Too many keyframes make the animation harder to maintain. Use phases when they are sufficient.',
    ],
    confusable: {
      'phase-animator': 'Keyframes describe a continuous trajectory, while phases switch between several states.',
      'core-animation': "SwiftUI's KeyframeAnimator operates on view values, while CAKeyframeAnimation operates on CALayer.",
    },
  },
  'matched-geometry': {
    quote: 'Tap the thumbnail, and it becomes a full-page image.',
    summary:
      'Gives two views the same geometric identity so that when one disappears and the other appears, their positions and sizes transition continuously between them.',
    detail: [
      'Apply matchedGeometryEffect(id:in:) to two views with the same id and Namespace. Once the thumbnail in a list is paired with the large image on the detail page, the system handles the translation and scaling during the transition.',
      'It is not a transition API. It represents two forms of the same item. Only one view can use a given id at a time. If both exist simultaneously, they can conflict.',
    ],
    aliases: ['matched geometry'],
    states: {
      'id + namespace': 'A pair of views with the same id performs the transition.',
      isSource: 'Only one view acts as the source at a time.',
    },
    apiTerms: {
      配对: 'Pairing',
      转场来源: 'Transition source',
    },
    prompt:
      'Create a shared-element transition when opening a photo in a large view. Apply matchedGeometryEffect(id:in:) with the same values to the list thumbnail and the detail image, and let the system handle the translation and scaling instead of writing a manual frame animation.',
    pitfalls: [
      'Using the same id on two views at the same time can cause jumps.',
      'The paired views must use the same Namespace. Pass it down when the views are in different parts of the hierarchy.',
    ],
    confusable: {
      'view-transition': 'Matched geometry continuously transforms between two views, while a view transition controls a page-level transition.',
      'transition-modifier': 'transition controls how a single view appears and disappears, while matched geometry aligns two views with each other.',
    },
  },
  'content-transition': {
    quote: "When the text changes, don't make it jump abruptly.",
    summary:
      'A transition for replacing view content, such as fading the old content out and the new content in or rolling digits individually.',
    detail: [
      'In SwiftUI, apply .contentTransition(_:) to the text. Use .identity for an immediate replacement, .opacity for a fade, .interpolate for interpolation, and .numericText() for numeric rolling.',
      'The difference from .transition is that contentTransition handles changes to the content within the same view, while transition handles the view itself appearing and disappearing.',
    ],
    aliases: ['interpolate', 'contentTransition'],
    states: {
      identity: 'The content changes immediately without a transition.',
      opacity: 'The old content fades out and the new content fades in.',
      interpolate: 'The text transitions through interpolated values.',
      numericText: 'Digits roll individually.',
    },
    apiTerms: {
      文本: 'Text',
      符号: 'Symbol',
    },
    prompt:
      'When the status text changes from “Saved” to “Syncing,” use .contentTransition(.interpolate) for a smooth replacement instead of flashing the entire block.',
    pitfalls: [
      'Applying the content transition to a container has no effect. Apply it to the text view.',
      'Interpolating long text can produce a confusing result. It works best for short labels.',
    ],
    confusable: {
      'numeric-text-transition': 'numericText is the content transition specifically intended for numeric values.',
      'transition-modifier': 'contentTransition handles content replacement, while transition handles a view appearing and disappearing.',
    },
  },
  'numeric-text-transition': {
    quote: 'When the number changes, let it roll like a slot machine.',
    summary:
      'A transition that rolls changing digits individually, commonly used for counts, amounts, and progress values.',
    detail: [
      'In SwiftUI, use .contentTransition(.numericText()). The version with value can specify the direction of change. In a counter, only the digits that change roll while the others remain still.',
      'Do not use it to replace an entire text string. It is meaningful for numbers, while text should use .interpolate.',
    ],
    aliases: ['numericText', 'rolling digits'],
    states: {
      numericText: 'Only the digits that change roll.',
      'numericText(value:)': 'Specifies the numeric direction, which determines the rolling direction.',
    },
    apiTerms: {
      效果: 'Effect',
      动画: 'Animation',
    },
    prompt:
      'When an unread badge changes from 12 to 13, use .contentTransition(.numericText(value:)) to roll the digits individually. Use monospaced digits to prevent width changes from shifting the layout.',
    pitfalls: [
      'If digit widths vary, the rolling effect can make adjacent layout shift.',
      'Rolling many digits at once can look busy. For changes involving more than two digits, consider a simple fade instead.',
    ],
    confusable: {
      'content-transition': 'numericText is the content-transition variant intended specifically for numbers.',
      'symbol-animation': 'symbolEffect animates an SF Symbol graphic, while numeric text transition animates text content.',
    },
  },
  'symbol-animation': {
    quote: 'The bell icon gives a little bounce on its own.',
    summary:
      'Animation effects for SF Symbols, including bouncing, pulsing, color changes, and replacement, without replacing the icon itself.',
    detail: [
      'In SwiftUI, apply .symbolEffect(_:options:value:) to an Image(systemName:). Common effects include .bounce, .pulse, .variableColor, .appear, .disappear, and .replace. An effect can be triggered by a value change or loop continuously.',
      'It applies only to SF Symbols and is not a general-purpose icon animation. Use another animation approach for custom images.',
    ],
    aliases: ['symbolEffect'],
    states: {
      bounce: 'The icon bounces once.',
      pulse: 'The icon pulses.',
      variableColor: 'The layers light up in sequence.',
      replace: 'One symbol is replaced by another.',
    },
    apiTerms: {
      效果: 'Effect',
      选项: 'Options',
    },
    prompt:
      'When a new notification arrives, make the bell icon bounce with .symbolEffect(.bounce, value: unreadCount). When the network status changes, use .replace to switch between two SF Symbols.',
    pitfalls: [
      'Custom images cannot use symbolEffect. The image must be an SF Symbol.',
      'Looping effects can continue to consume power. Stop them when the page is no longer visible.',
    ],
    confusable: {
      'content-transition': 'symbolEffect animates an SF Symbol graphic, while contentTransition animates text content.',
      'phase-animator': 'Symbol effects are a set of predefined effects, while phase animation uses a sequence of states that you define.',
    },
  },
  'transition-modifier': {
    quote: 'This view needs an animation when it appears and disappears.',
    summary:
      'The `.transition` modifier attached to a view determines how that view appears when inserted and disappears when removed.',
    detail: [
      'Write `.transition(_:)` on the view that will be removed, together with conditional rendering using `if` or insertion and removal in `ForEach`. Without it, the view appears and disappears immediately.',
      'A common mistake is to write it on the container. The transition belongs on the view that is being removed, and the state change must occur within the same animation.',
    ],
    aliases: ['.transition', 'Transition'],
    states: {
      insertion: 'The transition used when a view appears.',
      removal: 'The transition used when a view disappears.',
    },
    apiTerms: {
      修饰符: 'Modifier',
      协议: 'Protocol',
    },
    prompt:
      'Make the notification bar that appears after a tap slide in from the top with `.transition(.move(edge: .top))`. Use the same transition when it disappears, and wrap the state change in `withAnimation`.',
    pitfalls: [
      'Writing `.transition` on the parent container prevents the transition from taking effect.',
      'If the state change is not wrapped in an animation, the transition will not play.',
    ],
    confusable: {
      'any-transition': '`.transition` is the attachment point. `AnyTransition` is the type-erased wrapper for a transition value.',
      'asymmetric-transition': 'The default uses the same transition for insertion and removal. `asymmetric` lets you use different transitions for the two directions.',
    },
  },
  'any-transition': {
    quote:
      'After I store the transition in a variable, its type is no longer recognized.',
    summary:
      'A type-erased wrapper for concrete transitions that makes them easier to store, combine, or pass elsewhere.',
    detail: [
      '`.slide` and `.opacity` are concrete transition values. Wrap them in `AnyTransition` when combining them, storing them in a variable, or passing them between functions, such as `AnyTransition.slide.combined(with: .opacity)`.',
      'A combined transition cannot be separated again. Decide where to combine transitions, and avoid hiding the combination deep inside a utility function.',
    ],
    aliases: ['AnyTransition', 'combined(with:)'],
    states: {
      combined: 'Two transitions take effect at the same time.',
      'type erased': 'A unified type that makes a value easier to store and pass around.',
    },
    apiTerms: {
      类型擦除: 'Type Erasure',
      组合: 'Combination',
    },
    prompt:
      'Encapsulate a reusable “slide in and fade in” transition with `AnyTransition.slide.combined(with: .opacity)`, then reference it with `.transition` on multiple views.',
    pitfalls: [
      'A combined transition cannot be separated for debugging.',
      'Storing a concrete transition directly in a variable can produce a complex type. Use `AnyTransition` as the common type.',
    ],
    confusable: {
      'transition-modifier': '`AnyTransition` is the value. `.transition` is the modifier that attaches it to a view.',
      'asymmetric-transition': '`combined` layers two transitions together at the same time. `asymmetric` uses different transitions for insertion and removal.',
    },
  },
  'asymmetric-transition': {
    quote: 'It slides in from the right, then simply fades out when it leaves.',
    summary:
      'Insertion and removal use different transitions. One transition controls the entrance, and another controls the exit.',
    detail: [
      'SwiftUI uses `.transition(.asymmetric(insertion: .slide, removal: .opacity))` for this behavior. A common example is sliding in while fading out, so the view does not remain on screen during removal.',
      'A symmetric transition is the default. Use `asymmetric` when insertion and removal clearly need different behavior, because otherwise it can be difficult to identify which side has a problem while debugging.',
    ],
    aliases: ['asymmetric'],
    states: {
      insertion: 'The transition used when a view appears.',
      removal: 'The transition used when a view disappears.',
    },
    apiTerms: {
      非对称: 'Asymmetric',
      容器: 'Container',
    },
    prompt:
      'Make the notification bar slide in from the right with `insertion: .slide` and fade out with `removal: .opacity`, using `.transition(.asymmetric(insertion:removal:))`.',
    pitfalls: [
      'If the insertion and removal animations differ too much, users may perceive them as two unrelated animations.',
      'During the `removal` phase, the view is already leaving the hierarchy. Do not depend on it to read external state.',
    ],
    confusable: {
      'any-transition': '`asymmetric` selects one transition for insertion and another for removal. `combined` layers two transitions together.',
      'transition-modifier': '`.transition` is the attachment point. `asymmetric` is one of the values it can take.',
    },
  },
  'view-transition': {
    quote:
      'When navigating from a list to a detail page, what do you call the transition between them?',
    summary:
      'The complete change from one view or view controller to another, including responsibility for the animation, timing curve, and gesture-driven, interruptible progress.',
    detail: [
      'In SwiftUI, page-level transitions are determined by mechanisms such as `NavigationStack` and sheet presentation. Starting in iOS 18, use `NavigationTransition` for a zoom transition with `.zoom(sourceID:in:)`, and mark the source with `matchedTransitionSource`.',
      'In UIKit, `UIViewControllerTransitioningDelegate` and `UIViewControllerAnimatedTransitioning` provide the animation. Use `UIPercentDrivenInteractiveTransition` to let a gesture drive the progress and cancel the transition midway.',
    ],
    aliases: ['NavigationTransition', 'UIViewController transition'],
    states: {
      zoom: 'The selected element in a list expands into a full page.',
      interactive: 'A gesture drives the transition progress and can cancel it.',
    },
    apiTerms: {
      缩放转场: 'Zoom Transition',
      自定义转场: 'Custom Transition',
      交互进度: 'Interactive Progress',
    },
    prompt:
      'Create a zoom transition when navigating from a list to a detail view. Add `.matchedTransitionSource(id:in:)` to the list thumbnail and use `.navigationTransition(.zoom(sourceID:in:))` on the detail view. Support cancellation midway through a swipe-back gesture.',
    pitfalls: [
      'If a gesture-driven transition does not handle cancellation, it can become stuck halfway through.',
      'A custom transition must provide both an animation path and an interactive progress path for gestures to work.',
    ],
    confusable: {
      'matched-geometry': 'Matched geometry creates a continuous transformation between two views. A view transition is the mechanism for transitioning between entire pages.',
      'uikit-property-animator': 'A property animator manages the animation itself. A view transition also needs to handle progress and cancellation.',
    },
  },
  'scroll-transition': {
    quote:
      'As a card scrolls into the center, it becomes sharp, while the cards on either side fade.',
    summary:
      'A transition that changes a view’s appearance based on its scroll position. The system provides a phase and progress based on the view’s position in the scrollable region.',
    detail: [
      'In SwiftUI, use `.scrollTransition(_:axis:transition:)`. The closure provides a `ScrollTransitionPhase` such as `.top`, `.center`, and `.bottom`, or `identity`, `willAppear`, and `didDisappear`, together with progress. Use them to control scale and opacity.',
      'Unlike manually calculating an offset, this approach uses the system-provided phase for the visible region. It works well for stacked cards, carousels, and horizontal galleries.',
    ],
    aliases: ['scrollTransition', 'ScrollTransitionPhase'],
    states: {
      'top / center / bottom': 'The view’s relative position in the scrollable region.',
      'identity / willAppear / didDisappear': 'The view’s phase as it enters or leaves the visible region.',
    },
    apiTerms: {
      修饰符: 'Modifier',
      相位: 'Phase',
    },
    prompt:
      'In a horizontal gallery, use `.scrollTransition(.interactive)` to scale each card by phase. Set the centered card to `scale` 1.0, and set the cards on either side to `scale` 0.85 with reduced opacity.',
    pitfalls: [
      'Complex calculations in the closure can slow scrolling.',
      'Phase and progress are separate values. Do not use progress as though it were a phase.',
    ],
    confusable: {
      'scroll-driven-animation': '`scrollTransition` receives its phase from the system. A scroll-driven animation calculates progress from the scroll offset itself.',
      'parallax-effect': 'Parallax moves multiple layers at different speeds. A scroll transition changes the appearance of a single view based on its phase.',
    },
  },
  'scroll-driven-animation': {
    quote: 'As I scroll down, the title gradually shrinks into a single line.',
    summary:
      'An animation whose progress is determined directly by the scroll position. The animation advances to the point represented by the current scroll position.',
    detail: [
      'A common approach is to read scroll geometry with SwiftUI’s `.onScrollGeometryChange` or `.scrollPosition`, or with UIKit’s `scrollViewDidScroll`. Map the offset to progress from 0 to 1, then drive a navigation bar, header parallax effect, or progress indicator.',
      'Unlike `scrollTransition`, which provides a system-defined phase and progress, this approach calculates progress from the offset itself. Use it when you need precise control or coordination across multiple views.',
    ],
    aliases: ['onScrollGeometryChange', 'scroll offset'],
    states: {
      'offset → progress': 'Convert the scroll offset into animation progress.',
      'scroll phase': 'Whether scrolling is in progress, decelerating, or has reached an edge.',
    },
    apiTerms: {
      读取几何: 'Read Geometry',
      阶段: 'Phase',
      代理: 'Delegate',
    },
    prompt:
      'As the user scrolls down, shrink the large title into a small navigation bar title. Use `.onScrollGeometryChange` to read the offset, map it to progress from 0 to 1, and drive the title’s font size and opacity instead of using an animation with a fixed duration.',
    pitfalls: [
      'Expensive work in a scroll callback can cause dropped frames.',
      'Clamp the offset mapping to the range 0 to 1 so it cannot go past either end state.',
    ],
    confusable: {
      'scroll-transition': 'A scroll-driven animation calculates progress from the offset itself. `scrollTransition` uses the phase provided by the system.',
      'parallax-effect': 'Parallax is one use of a scroll-driven animation in which multiple layers move at different speeds.',
    },
  },
  'parallax-effect': {
    quote: 'The background image scrolls a little more slowly than the text.',
    summary:
      'A sense of depth created by moving multiple layers at different speeds, with the foreground moving faster than the background. The motion is driven by scrolling or device tilt.',
    detail: [
      "iOS has no dedicated parallax component. Parallax results from mapping scroll offset, using SwiftUI's `.visualEffect` or `.scrollTransition`, or UIKit's `scrollViewDidScroll`, or device tilt, using `UIInterpolatingMotionEffect`, to multiple content layers.",
      'Parallax is a motion effect. When Reduce Motion is enabled, remove it entirely and preserve only the static layout.',
    ],
    aliases: ['motion effect'],
    stateNames: {
      滚动视差: 'Scroll parallax',
      倾斜视差: 'Tilt parallax',
    },
    states: {
      滚动视差: 'Each layer follows scrolling at a different rate.',
      倾斜视差: 'The layers shift slightly when the device moves.',
    },
    apiTerms: {
      倾斜视差: 'Tilt parallax',
      滚动视差: 'Scroll parallax',
      偏移: 'Offset',
    },
    prompt:
      "Add parallax to the detail page's header image. Move the image at 0.5 times the scroll speed and the title at 1 times the scroll speed. Remove the parallax effect when Reduce Motion is enabled.",
    pitfalls: [
      'Excessive parallax can cause discomfort. Keep the motion factor between 0.3 and 0.6.',
      'Failing to remove parallax when Reduce Motion is enabled is a common accessibility oversight.',
    ],
    confusable: {
      'scroll-driven-animation': 'Parallax is a type of scroll-driven animation in which multiple layers move at different speeds.',
      'scroll-transition': 'A scroll transition changes the appearance of an individual view. Parallax changes the relative positions of multiple layers.',
    },
  },
  'blur-transition': {
    quote: 'The background blurs when it appears.',
    summary:
      'A transition that changes the blur radius, causing content to change from sharp to blurred or the reverse. It is often used with a translucent material.',
    detail: [
      'In SwiftUI, `.blur(radius:)` is animatable. Changing `radius` automatically interpolates between values. In UIKit, use `UIVisualEffectView`, typically with `UIViewPropertyAnimator` to animate changes to `effect`.',
      'Be mindful of performance. Full-screen blur is expensive, so avoid changing a large blur radius during scrolling.',
    ],
    aliases: ['blur radius'],
    states: {
      radius: 'A value of 0 is sharp. Larger values produce more blur.',
      material: 'The system material provides blur and saturation automatically.',
    },
    apiTerms: {
      模糊: 'Blur',
      可动画: 'Animatable',
    },
    prompt:
      'When the overlay appears, animate the underlying content from a blur radius of 0 to 20 while fading in the overlay. Use `.blur(radius:)` with `withAnimation`, and avoid stacking two blur effects.',
    pitfalls: [
      'Applying blur to every row in a scrolling list can cause significant frame drops.',
      'Rapid changes to the blur radius can cause flicker. Prefer an `easeInOut` timing curve.',
    ],
    confusable: {
      'opacity-transition': 'A blur transition changes sharpness. An opacity transition changes visibility. They are often used together.',
      'scale-transition': 'Both are commonly used for appearance transitions. Blur is better suited to large background areas.',
    },
  },
  'scale-transition': {
    quote: 'It grows into view from a tiny point.',
    summary:
      'A transition in which a view grows from a reduced scale into place when it appears and reverses when it disappears.',
    detail: [
      'In SwiftUI, use `.transition(.scale)`. You can specify the scale and anchor with `.scale(scale:anchor:)`. The default scale transition also uses opacity, which creates a popping-in effect.',
      '`scale` changes the size of a single view. `matchedGeometryEffect` creates a continuous transformation between two views.',
    ],
    aliases: ['scale', 'zoom in'],
    states: {
      scale: 'The view scales up when appearing and scales down when disappearing.',
      'scale(scale:anchor:)': 'Specifies the starting point and scale factor.',
    },
    apiTerms: {
      过渡: 'Transition',
    },
    prompt:
      'Make the bubble pop into view with `.transition(.scale(scale: 0.6, anchor: .bottom))`, scaling from the anchor point. Reverse the scale when it disappears.',
    pitfalls: [
      'An incorrect anchor point can make the view appear to grow from an unexpected location.',
      'A linear timing curve makes a scale transition feel abrupt. Prefer a spring animation.',
    ],
    confusable: {
      'move-transition': '`scale` changes the size. `move` changes the position. They can be combined.',
      'matched-geometry': '`scale` scales a single view. `matchedGeometryEffect` creates a continuous transformation between two views.',
    },
  },
  'slide-transition': {
    quote: 'The new page slides in from the right.',
    summary:
      'A transition in which a view slides in from or out toward an edge, combining movement with a fade.',
    detail: [
      'In SwiftUI, use `.transition(.slide)`. The view slides in from the trailing side and fades in when inserted, then slides out when removed. It is a general-purpose slide transition with a fixed direction.',
      '`.slide` includes fading. `.move(edge:)` changes only the position.',
    ],
    aliases: ['slide'],
    states: {
      slide: 'Movement combined with a fade, with the direction determined by the system.',
    },
    apiTerms: {
      过渡: 'Transition',
    },
    prompt:
      'Use `.transition(.slide)` for an inline detail section that expands and collapses. If it must enter from the bottom, use `.move(edge: .bottom)` instead.',
    pitfalls: [
      'The direction of `.slide` cannot be specified. Use `move` when you need a specific direction.',
      "Combining it with the navigation stack's built-in push transition can make the animation feel redundant.",
    ],
    confusable: {
      'move-transition': '`slide` includes fading. `move` changes only the position and lets you specify the direction.',
      'asymmetric-transition': '`slide` uses the same transition on insertion and removal. `asymmetric` lets you use different transitions for entering and exiting.',
    },
  },
  'move-transition': {
    quote: 'Push it up from the bottom without fading it in.',
    summary:
      'A transition in which a view moves into or out of the interface from a specified edge, changing only its position.',
    detail: [
      'In SwiftUI, use `.transition(.move(edge: .bottom))`. You can specify `top`, `leading`, `trailing`, or `bottom`.',
      'To combine movement with a fade, use `.slide` or `.combined(with: .opacity)`.',
    ],
    aliases: ['move(edge:)'],
    states: {
      'top / bottom': 'The view enters from above or below.',
      'leading / trailing': 'The view enters from the leading or trailing side.',
    },
    apiTerms: {
      过渡: 'Transition',
    },
    prompt:
      'Use `.transition(.move(edge: .bottom))` for a bottom notification bar so it pushes up from the bottom of the screen without fading in. When it disappears, push it back down.',
    pitfalls: [
      'With `move` alone, the view appears abruptly. Adding a small opacity change can make the transition feel more natural.',
      'The movement direction must match the layout direction. Otherwise, the animation can reverse in right-to-left layouts.',
    ],
    confusable: {
      'slide-transition': '`move` changes only the position and lets you specify the direction. `slide` includes fading and uses a fixed direction.',
      'scale-transition': '`move` changes the position. `scale` changes the size.',
    },
  },
  'opacity-transition': {
    quote: "A fade is enough. Don't move it around.",
    summary:
      'A transition that uses only opacity changes when a view appears or disappears. It is also a general-purpose alternative when Reduce Motion is enabled.',
    detail: [
      'In SwiftUI, use `.transition(.opacity)`. When Reduce Motion is enabled, replace many movement and scale transitions with an opacity transition.',
      'An opacity transition does not change layout. If the view continues to occupy space, update the layout at the same time to avoid leaving an empty area.',
    ],
    aliases: ['fade', 'cross fade'],
    states: {
      opacity: 'Changes only the opacity. The position stays the same.',
      'cross fade': "A fade transition based on the user's preference.",
    },
    apiTerms: {
      过渡: 'Transition',
      系统偏好: 'System preference',
    },
    prompt:
      'Use `.transition(.opacity)` to fade the overlay in and out without moving it. When Reduce Motion is enabled, switch all transitions to this style.',
    pitfalls: [
      'If the view still occupies layout space, remove it from the layout along with the fade-out.',
      'A fade that is too slow can feel unresponsive. A duration of 0.2 to 0.3 seconds is usually sufficient.',
    ],
    confusable: {
      'reduce-motion-animation': 'Opacity is the most common replacement. Reduce Motion describes the overall replacement behavior.',
      'blur-transition': 'A blur transition changes sharpness. An opacity transition changes visibility.',
    },
  },
  'animation-delay': {
    quote: 'Let the next few enter a little later.',
    summary:
      'A delay parameter that postpones the start of an animation to create staggered timing and sequencing.',
    detail: [
      'In SwiftUI, chain .delay(_:) onto the animation. In UIKit, use the delay parameter of UIView.animate(withDuration:delay:options:animations:completion:). In Core Animation, use CAMediaTiming.beginTime.',
      'Use a short delay of 0.05–0.15 seconds for staggered entrances. A longer delay can make the interface feel sluggish.',
    ],
    aliases: ['delay', 'stagger'],
    states: {
      delay: 'The amount of time to wait before the animation begins.',
    },
    apiTerms: {
      延迟: 'Delay',
      图层时间: 'Layer timing',
    },
    prompt:
      "Stagger the entrance of three list rows. Add .delay(index * 0.08) to each row's withAnimation, keeping the total delay under 0.3 seconds.",
    pitfalls: [
      'Accumulated delays that are too long can make the interface feel unresponsive.',
      'The delay belongs on the animation. Applying it to the view has no effect.',
    ],
    confusable: {
      'animation-repeat': 'Delay controls when the animation starts. Repeat controls how many times it plays.',
      'phase-animator': 'A phase animator advances through an ordered sequence of phases. Delay only postpones the start of the same animation.',
    },
  },
  'animation-repeat': {
    quote: 'Keep flashing, then stop after three flashes.',
    summary:
      'Controls how an animation repeats, either stopping after a specified number of repetitions or looping indefinitely, with optional automatic reversal.',
    detail: [
      'In SwiftUI, use .repeatCount(_:autoreverses:) and .repeatForever(autoreverses:). In UIKit, use .repeat and .autoreverse from UIView.AnimationOptions.',
      'An indefinitely repeating animation can consume significant power in a list. Stop it when Reduce Motion is enabled.',
    ],
    aliases: ['repeatCount', 'repeatForever'],
    states: {
      repeatCount: 'Stops at the end after playing the specified number of times.',
      repeatForever: 'Plays continuously, and can alternate direction with autoreverses.',
    },
    apiTerms: {
      重复: 'Repeat',
      时间线: 'Timeline',
    },
    prompt:
      "Use .repeatForever(autoreverses: true) to make the recording indicator's red dot pulse. Play the instructional animation three times with .repeatCount(3).",
    pitfalls: [
      'An indefinitely repeating animation in a list can noticeably increase power consumption.',
      'When autoreverses is enabled, a round trip counts as two plays. Make sure to calculate the repetition count correctly.',
    ],
    confusable: {
      'phase-animator': 'Repeat plays the same animation repeatedly. Each phase can have a different form.',
      'reduce-motion-animation': 'A looping animation should stop when Reduce Motion is enabled.',
    },
  },
  'interruptible-animation': {
    quote: "The animation hasn't finished, and the user tapped again.",
    summary:
      'An animation that can be interrupted and retargeted while it is running, continuing from its current position and velocity instead of restarting from the beginning.',
    detail: [
      'SwiftUI animations are interruptible by default. When the state changes again, the animation retargets itself from the current value and velocity. In UIKit, use UIViewPropertyAnimator, set isInterruptible to true, and combine it with fractionComplete or continueAnimation(withTimingParameters:durationFactor:).',
      'Interruptibility is essential for gesture-driven transitions. Otherwise, releasing a gesture midway can produce a visible jump.',
    ],
    aliases: ['retarget', 'isInterruptible'],
    states: {
      retarget: 'Turns toward a new target from the current value and velocity.',
      interruptible: 'Allows a gesture or new state to take control of the animation.',
    },
    apiTerms: {
      中断: 'Interruption',
      进度: 'Progress',
    },
    prompt:
      'Tapping the card again while it is expanding should smoothly collapse it. The animation must be interruptible, retargeting from its current position and velocity instead of restarting from the beginning.',
    pitfalls: [
      "Restarting from the beginning after an interruption is the most obvious cause of an animation that does not follow the user's interaction.",
      'UIViewPropertyAnimator is not interruptible by default. Set it explicitly.',
    ],
    confusable: {
      'uikit-property-animator': 'A property animator is the implementation mechanism. Interruptibility is a behavior it can provide.',
      'spring-animation': 'A spring preserves velocity, so retargeting after an interruption feels especially natural.',
    },
  },
  'uikit-property-animator': {
    quote: 'I need to be able to drag the animation back halfway through.',
    summary:
      'A UIKit animation object that can be paused, resumed, reversed, and queried for progress, turning an animation into state that can be controlled directly.',
    detail: [
      'Create one with UIViewPropertyAnimator(duration:timingParameters:). You can control it with startAnimation, pauseAnimation, and continueAnimation, or set fractionComplete directly so a gesture can take over the progress. isInterruptible determines whether the animation can be interrupted.',
      'The difference from UIView.animate is that UIView.animate performs a one-shot animation, while UIViewPropertyAnimator represents an animation object that can be controlled at any time. Transitions and gesture-driven animations use it.',
    ],
    aliases: ['property animator', 'fractionComplete'],
    states: {
      fractionComplete: 'A value from 0 to 1 that a gesture can write directly.',
      isInterruptible: 'Determines whether the animation can be interrupted and retargeted.',
      'timing parameters': 'The timing curve or spring.',
    },
    apiTerms: {
      创建: 'Creation',
      进度: 'Progress',
      弹簧: 'Spring',
    },
    prompt:
      'Create the transition with UIViewPropertyAnimator. Write to fractionComplete while the user drags, then call continueAnimation to complete or reverse the transition when the user releases.',
    pitfalls: [
      'Call pauseAnimation before changing fractionComplete directly. Otherwise, the value can be overwritten.',
      'If you forget to call finishAnimation when the animation ends, it can leave the interface in an intermediate state.',
    ],
    confusable: {
      'core-animation': 'A property animator operates on UIViews. Core Animation operates directly on CALayers.',
      'interruptible-animation': 'A property animator is an object. Interruptibility is one of its behaviors.',
    },
  },
  'core-animation': {
    quote: 'What handles all the animations at the lower level?',
    summary:
      'The low-level animation framework on iOS. CALayer handles rendering, CABasicAnimation and CAKeyframeAnimation describe animations, and CATransaction controls submission.',
    detail: [
      'SwiftUI and UIKit animations ultimately use Core Animation. Changing a CALayer property can trigger an implicit animation. Use CABasicAnimation or CAKeyframeAnimation for explicit animations, and CATransaction to submit them together or disable implicit animations.',
      'Use Core Animation directly when you need effects that UIKit cannot provide, such as path animations or per-frame control.',
    ],
    aliases: ['CALayer', 'CABasicAnimation', 'Quartz Core'],
    states: {
      CALayer: 'The object that is rendered and animated.',
      CABasicAnimation: 'A single animation from fromValue to toValue.',
      CATransaction: 'Submits changes together and can disable implicit animations.',
    },
    apiTerms: {
      图层: 'Layer',
      动画: 'Animation',
      事务: 'Transaction',
      曲线: 'Timing curve',
    },
    prompt:
      'Implement a stroke animation that moves along a Bézier path with CAKeyframeAnimation.path, runs for 1.2 seconds, and remains at the endpoint when it finishes.',
    pitfalls: [
      'If you do not set fillMode and isRemovedOnCompletion correctly, the animation can snap back to its original value when it ends.',
      'Performing a large number of layer animations directly on the main thread can cause dropped frames.',
    ],
    confusable: {
      'uikit-property-animator': 'A property animator operates on UIViews. Core Animation operates directly on CALayers.',
      'implicit-animation': 'Changing a CALayer property produces an implicit animation. Using CABasicAnimation produces an explicit animation.',
    },
  },
  'reduce-motion-animation': {
    quote: "Reduce Motion is enabled. Should this page's transition change?",
    summary:
      'Animation adaptation rules for when Reduce Motion is enabled. Replace movement, scaling, and parallax with cross-fades, stop looping animations, and preserve state changes.',
    detail: [
      "Read the accessibilityReduceMotion environment value in SwiftUI or UIAccessibility.isReduceMotionEnabled in UIKit, then switch between two animation strategies. Replace movement with opacity, scaling with opacity, and parallax with no movement. Stop looping animations. iOS also provides UIAccessibility.prefersCrossFadeTransitions to indicate the user's preference for cross-fade transitions.",
      'The goal is to preserve the state change while removing motion. Otherwise, users may think the interface is stuck.',
    ],
    aliases: ['prefersCrossFadeTransitions', 'a11y animation'],
    stateNames: {
      '位移 → 淡入淡出': 'Motion → Crossfade',
      '循环 → 停止': 'Loop → Stop',
    },
    states: {
      '位移 → 淡入淡出': 'Replace slide or move transitions with opacity.',
      '循环 → 停止': 'Stop indefinitely repeating decorative animations.',
    },
    apiTerms: {
      读取: 'Read',
      淡入淡出偏好: 'Cross-fade preference',
      替代过渡: 'Alternative transition',
    },
    prompt:
      'Use .transition(.opacity) for every transition when accessibilityReduceMotion is enabled. Do not move pushes, do not scale sheets, remove parallax, and stop looping animations.',
    pitfalls: [
      'Disabling every animation can make users think the interface is broken.',
      'If only some screens are adapted, an overlooked transition can still trigger motion discomfort.',
    ],
    confusable: {
      'reduce-motion': 'That entry describes the system setting itself. This entry describes how animations should change when the setting is enabled.',
      'opacity-transition': 'An opacity transition is the most common alternative.',
    },
  },
}
