import type { EntryTranslationMap } from '../types'

export const entriesEn: EntryTranslationMap = {
  zstack: {
    quote: 'Layer text over an image for a stacked effect.',
    summary:
      'A container that stacks its child views along the z-axis, with later children appearing on top.',
    detail: [
      'ZStack has a single core parameter, alignment, which determines how all child views align inside the container. The default is .center, so this requirement often omits it—but if the two children have different sizes, centering them can expose a visible offset.',
      'alignment has nine values (topLeading, top, topTrailing, leading, center, trailing, bottomLeading, bottom, and bottomTrailing). When specifying a design, “align to the top trailing corner” is much less ambiguous than “stack them.”',
      "Don't treat ZStack as a general-purpose layering solution. Use .background to add one background layer and .overlay to add one foreground layer. Use ZStack only when you need three or more layers or explicit control over their order.",
    ],
    aliases: ['ZStack', 'layering container', 'overlay (misnomer)'],
    states: {
      center: 'Aligns all child views using their centers.',
      topLeading: "Pins child views to the container's top-leading corner.",
      topTrailing: 'A common position for badges and close buttons.',
      bottomLeading: 'A common position for titles over images.',
      bottomTrailing: 'A common position for prices and action buttons.',
    },
    apiTerms: {
      '容器': 'Container',
      '对齐': 'Alignment',
      '单层背景': 'Single-layer background',
      '单层前景': 'Single-layer foreground',
    },
    apiNotes: {
      '对齐': 'UIKit has no equivalent concept; alignment must be expressed with constraints.',
    },
    prompt:
      'Build a product card: fill it with a hero image, place the title at the bottom-leading corner of a ZStack(alignment: .bottomLeading), and overlay a circular favorite button at the top-trailing corner. Do not compose two layers with .overlay, and do not let the title default to the center.',
    pitfalls: [
      "ZStack's size is determined by its child views, so adding a full-screen image also resizes the container. Apply an explicit .frame if the outer view must keep its original size.",
      'The default alignment is .center, which can misalign children of different sizes.',
      'Children in a ZStack share one alignment guide; they do not automatically become equal in width.',
    ],
    confusable: {
      'overlay-background':
        '.background and .overlay add a single decorative layer; ZStack is a true multi-layer container.',
      'vstack': 'VStack arranges views vertically; ZStack places them in the same position.',
    },
  },
  vstack: {
    quote: 'Arrange content from top to bottom with tighter row spacing.',
    summary:
      'A container that arranges child views in a vertical column; alignment controls horizontal alignment, and spacing controls the gaps between rows.',
    detail: [
      'The two VStack parameters are often described incorrectly. alignment controls horizontal alignment (leading, center, or trailing) and defaults to .center. spacing sets a fixed gap between child views; by default, the system chooses it based on Dynamic Type.',
      "Express “tighter row spacing” through spacing, not by adding .padding to every row. Padding each row can add unwanted space before the first row and after the last.",
      'VStack renders all of its child views at once. For many rows—dozens or hundreds—use LazyVStack, and place it inside a ScrollView for lazy loading to take effect.',
    ],
    aliases: ['VStack', 'vertical stack', 'column container'],
    states: {
      alignment: 'leading aligns to the left, center centers (the default), and trailing aligns to the right.',
      spacing:
        'A fixed value. Pass nil to let the system choose a value based on Dynamic Type.',
      lazy: 'LazyVStack creates only the rows in or near the visible area, making it suitable for long lists.',
    },
    apiTerms: {
      '容器': 'Container',
      '懒加载版': 'Lazy variant',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Place three lines of text in a VStack(alignment: .leading, spacing: 8) so the group is left-aligned with 8-point row spacing. Do not add padding to each line individually.',
    pitfalls: [
      'alignment controls horizontal alignment, not vertical alignment. Control vertical placement with frame or alignmentGuide.',
      'spacing applies only between child views, not before the first or after the last. Use .padding separately for container insets.',
      "For large numbers of rows, avoid VStack; creation cost and memory use grow linearly.",
    ],
    confusable: {
      'lazy-vstack':
        'VStack creates every row at once; LazyVStack creates only visible rows and is better for long lists.',
      'hstack': 'VStack arranges views vertically; HStack arranges them horizontally.',
      'list-layout':
        'List provides separators, swipe actions, and editing. VStack is only a layout container.',
    },
  },
  hstack: {
    quote: 'Lay out an icon and text side by side, with the text left-aligned.',
    summary:
      'A container that arranges child views in a horizontal row; alignment controls vertical alignment, and spacing controls the gaps between columns.',
    detail: [
      'HStack alignment defaults to .center, so two children with different heights are vertically centered. To align text with the bottom of an icon, use .bottom or .firstTextBaseline.',
      '“Left-align the text” is not actually controlled by alignment in an HStack. HStack alignment is vertical; horizontal placement depends on each child’s frame or on Spacer.',
      'To keep one group of content on the leading side and another on the trailing side, place a Spacer() between them. This is more reliable than assigning frames to both groups.',
    ],
    aliases: ['HStack', 'horizontal stack', 'row container'],
    states: {
      alignment:
        'top, center (the default), bottom, or firstTextBaseline (aligned to the first line’s text baseline).',
      spacing: 'A fixed value, or nil for the system default.',
      lazy: 'LazyHStack is used for long horizontal content.',
    },
    apiTerms: {
      '容器': 'Container',
      '懒加载版': 'Lazy variant',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Place a 36-point avatar and two lines of text in an HStack(alignment: .top, spacing: 10): put the avatar on the leading side, top-align the text block, and add a Spacer() on the trailing side. Do not vertically center the two lines of text.',
    pitfalls: [
      "HStack alignment is vertical, so .leading has no effect.",
      'To make children in a row share the available width, use frame(maxWidth: .infinity) or layoutPriority.',
      'If text is truncated with an ellipsis, first check whether HStack is allocating width to another child.',
    ],
    confusable: {
      'vstack': 'HStack arranges views horizontally; VStack arranges them vertically.',
      'lazy-hstack':
        'LazyHStack creates only visible columns and is suitable for long horizontal content.',
      'grid-row':
        'GridRow is a row of grid cells with column-spanning alignment; HStack simply lays out children in sequence.',
    },
  },
  'lazy-vstack': {
    quote: 'A long list feels sluggish while scrolling.',
    summary:
      'A lazy version of VStack that creates and lays out only the rows visible or nearly visible inside a scroll container.',
    detail: [
      'LazyVStack provides lazy loading only inside a ScrollView. Used on its own, it creates all child views at once just like VStack.',
      'Before switching to LazyVStack, confirm that hundreds of rows are not already inside a VStack. With LazyVStack, row views are created only as they approach the visible area.',
      'Lazy containers do not support layouts that require measuring everything in one pass, such as a fixed container height or a common measurement for all rows. Use VStack or Grid when you need that behavior.',
    ],
    aliases: ['LazyVStack', 'lazy vertical stack', 'lazy list'],
    stateNames: {
      '非滚动环境': 'Outside a scroll view',
    },
    states: {
      pinnedViews: "Pins a Section's header or footer to the top or bottom edge of the container.",
      '非滚动环境':
        'Outside a ScrollView, LazyVStack creates every child view at once.',
    },
    apiTerms: {
      '容器': 'Container',
      '配合滚动': 'Scroll integration',
      'UIKit 对应': 'UIKit equivalent',
    },
    apiNotes: {
      'UIKit 对应': 'UIKit uses cell reuse for similar semantics.',
    },
    prompt:
      'Build a vertical list with 500 items inside a ScrollView using LazyVStack(alignment: .leading, spacing: 12), and pin section headers with pinnedViews: [.sectionHeaders]. Do not render all rows at once with VStack.',
    pitfalls: [
      'LazyVStack must be inside a ScrollView to load lazily.',
      'Do not give LazyVStack a fixed height; a lazy container must size itself to its content.',
      'Using GeometryReader to measure each row inside LazyVStack defeats the benefits of lazy loading.',
    ],
    confusable: {
      'vstack':
        'Use VStack for a small amount of content that does not scroll; use LazyVStack for larger scrolling content.',
      'list-layout':
        'List provides lazy loading, system row styles, and swipe actions; LazyVStack provides only lazy layout.',
      'scroll-container':
        'LazyVStack supplies the rows, and ScrollView supplies the scrolling container. Use them together.',
    },
  },
  'lazy-hstack': {
    quote: 'A horizontal row of cards that loads later cards as you scroll.',
    summary:
      'A lazy version of HStack that creates only the child views visible within the horizontal viewport.',
    detail: [
      'LazyHStack requires a horizontally scrolling ScrollView(.horizontal). Placing LazyHStack inside a vertical scroll container provides no lazy-loading benefit.',
      'The standard horizontal card feed is LazyHStack plus ScrollView(.horizontal). Add .scrollTargetBehavior(.viewAligned) to snap each card into place.',
      'As with LazyVStack, do not give a horizontal lazy container a fixed size.',
    ],
    aliases: ['LazyHStack', 'lazy horizontal stack', 'card carousel'],
    stateNames: {
      '吸附滚动': 'Snap scrolling',
    },
    states: {
      pinnedViews: "Pins a Section's header or footer to the leading or trailing edge during horizontal scrolling.",
      吸附滚动: 'Works with scrollTargetBehavior to stop on one card at a time.',
    },
    apiTerms: {
      '容器': 'Container',
      '横向滚动': 'Horizontal scrolling',
      '吸附停靠': 'Snap behavior',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Build a horizontal card feed with ScrollView(.horizontal) { LazyHStack(spacing: 12) { … } }, give each card a width of 220 points, and add .scrollTargetBehavior(.viewAligned) so scrolling stops at card boundaries.',
    pitfalls: [
      'Place it inside a horizontally scrolling ScrollView.',
      'Give children in LazyHStack an explicit width; otherwise they can be compressed.',
      'Do not apply a fixed frame to a lazy container.',
    ],
    confusable: {
      'lazy-vstack':
        'LazyHStack loads horizontally, while LazyVStack loads vertically.',
      'hstack':
        'Use HStack for a small, fixed set of cards; use LazyHStack when the number of cards is dynamic.',
    },
  },
  grid: {
    quote: 'Build a table with aligned rows and columns.',
    summary:
      'A container that lays out views in a row-and-column grid. Views in the same column align to that column’s width, making it suitable for table-like layouts.',
    detail: [
      'The difference between Grid and LazyVGrid is whether the layout scrolls. Grid renders every cell at once and suits a non-scrolling table with a few dozen cells; LazyVGrid is a lazily loaded scrolling grid for large collections of cards.',
      'A Grid column’s width is determined by the content in every row of that column, so the same column aligns precisely from the first row to the fifth. This is why Grid handles table layouts better than nested HStacks and VStacks.',
      'Wrap each row in GridRow. If a row contains more children than there are columns, the extras wrap onto the next row.',
    ],
    aliases: ['Grid', 'grid layout', 'table container'],
    states: {
      Grid: 'Creates all cells at once and does not scroll.',
      LazyVGrid: 'Works with ScrollView to build a scrolling grid of cards.',
      GridItem:
        'A fixed-width, flexible, or adaptive column definition. The adaptive case determines the column count.',
    },
    apiTerms: {
      '容器': 'Container',
      '懒加载网格': 'Lazy grid',
      '列定义': 'Column definition',
      '跨列': 'Column span',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Build a non-scrolling three-column comparison table with Grid(horizontalSpacing: 12, verticalSpacing: 8). Wrap each row in a GridRow, and make the header span all three columns with .gridCellColumns(3).',
    pitfalls: [
      'Grid does not load lazily; switch to LazyVGrid for large data sets.',
      'If a row has more children than there are columns, the extras wrap to the next row. This is expected, not a rendering error.',
      'To make a row span the full width, use .gridCellColumns(colCount) instead of inserting empty placeholder views.',
    ],
    confusable: {
      'grid-row': 'Grid is the container; GridRow is one row within it.',
      'lazy-vstack':
        'Use Grid or LazyVGrid for a multi-column grid; use LazyVStack when the layout has a single column.',
    },
  },
  'grid-row': {
    quote: 'Make this row two cells wide.',
    summary:
      'A row inside a Grid whose children align by column. Cells can span columns or override alignment within a cell.',
    detail: [
      'GridRow is the row unit of Grid. It has no concept of a column count itself; the widest row in the Grid determines the columns. To span two cells, apply .gridCellColumns(2).',
      'To change alignment for one cell, use .gridCellAnchor(.top). To change alignment for the entire column, use .gridColumnAlignment(.leading).',
      'To keep a cell out of column-width calculations, use .gridCellUnsizedAxes(.horizontal). Otherwise, its content can widen the whole column.',
    ],
    aliases: ['GridRow', 'grid row', 'column span'],
    stateNames: {
      '跨列': 'Column span',
      '单元格对齐': 'Cell alignment',
      '列对齐': 'Column alignment',
      '不参与列宽': 'Excluded from column width',
    },
    states: {
      '跨列': 'A cell spans N columns, often for a header or divider row.',
      '单元格对齐': 'Overrides the anchor used by that cell.',
      '列对齐': 'Changes the default alignment for the column containing the cell.',
      '不参与列宽': 'Excludes the cell from the column-width calculation.',
    },
    apiTerms: {
      '行': 'Row',
      '跨列': 'Column span',
      '单元对齐': 'Cell alignment',
      '列对齐': 'Column alignment',
      '排除列宽': 'Excluded column width',
    },
    prompt:
      'Add a header row to a Grid: place only Text("Basic Information") in a GridRow, and add .gridCellColumns(3) so it spans all three columns. Align the price column to the trailing edge with .gridColumnAlignment(.trailing).',
    pitfalls: [
      'GridRow cannot be used outside a Grid.',
      'After spanning columns, any extra children in the row are pushed into later columns. Add placeholders only when necessary.',
      'The widest cell sets the column width, so long text can widen the entire column. Use lineLimit or fixedSize as appropriate.',
    ],
    confusable: {
      grid: 'GridRow is only one row in a Grid and cannot stand alone.',
      hstack:
        'HStack does not guarantee column alignment. Use GridRow when you need column spans or shared column alignment.',
    },
  },
  spacer: {
    quote: 'Push the button to the far right.',
    summary:
      'A flexible view that consumes remaining space in a stack container, commonly used to push content to one side.',
    detail: [
      'A Spacer does not have a fixed size; it consumes the remaining space along the container’s main axis. In an HStack, placing a Spacer() between leading and trailing content pushes them to opposite ends.',
      'You can also move content to the trailing edge with .frame(maxWidth: .infinity, alignment: .trailing), which is equivalent in simple cases. Spacer is clearer when multiple children must divide the remaining space elastically.',
      'Use minLength to guarantee a minimum gap, preventing adjacent content from touching.',
    ],
    aliases: ['Spacer', 'flexible space', 'spacer view', 'spring (misnomer)'],
    stateNames: {
      '默认': 'Default',
      '多 Spacer': 'Multiple Spacers',
    },
    states: {
      '默认': 'Expands as much as possible along the main axis.',
      minLength: 'Keeps at least the specified distance so content does not touch.',
      '多 Spacer':
        'When a container has multiple Spacers, they divide the remaining space according to their flexibility.',
    },
    apiTerms: {
      '弹性占位': 'Flexible spacing',
      '等效写法': 'Equivalent approach',
      'UIKit 对应': 'UIKit equivalent',
    },
    apiNotes: {
      'UIKit 对应': 'UIKit has no Spacer; use constraint priorities or filler views instead.',
    },
    prompt:
      'Align both ends of a row: place a title on the leading side, a Done button on the trailing side, and Spacer(minLength: 8) between them. Do not give the title a fixed width.',
    pitfalls: [
      'In a container with no remaining space, Spacer shrinks to minLength (0 by default), so adjacent content can still touch.',
      'A Spacer in a VStack needs a container with a determinate height; otherwise it will not expand.',
      'Avoid using many Spacers for complex distribution. Prefer .frame(alignment:) or Grid.',
    ],
    confusable: {
      'padding-modifier':
        'Spacer is flexible occupied space; padding is a fixed inset.',
      'frame-modifier':
        '.frame(maxWidth: .infinity, alignment:) can also push content to an edge, but it does not express Spacer’s flexible allocation semantics.',
    },
  },
  divider: {
    quote: 'Add a thin line between two rows.',
    summary:
      'A thin rule inserted automatically in a stack: horizontal in a VStack and vertical in an HStack.',
    detail: [
      'Divider chooses its orientation from the containing stack’s main axis: horizontal in a VStack and vertical in an HStack. Elsewhere, you need to manage orientation yourself.',
      'The system divider uses a translucent separator color and adapts automatically to Dark Mode. To change its color, use .foregroundStyle rather than drawing a 1-point Rectangle yourself.',
      'List controls its own row separators through listRowSeparator. Do not add a Divider inside a List row.',
    ],
    aliases: ['Divider', 'separator line', 'rule', 'separator'],
    stateNames: {
      '横线': 'Horizontal',
      '竖线': 'Vertical',
      '自定义': 'Custom',
    },
    states: {
      '横线': 'The default form in a VStack; spans the available width.',
      '竖线': 'Automatically becomes vertical in an HStack.',
      '自定义':
        'Draw a custom divider for dashed lines or different thicknesses, but keep its color consistent with the system separator color.',
    },
    apiTerms: {
      '系统分隔线': 'System separator',
      '列表行分隔': 'List row separator',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Insert Divider() between two blocks of text, use the system separator color (do not hard-code gray), and place both blocks in a VStack(spacing: 12).',
    pitfalls: [
      'Divider consumes the remaining space along the main axis, so one placed in an HStack can become a very long vertical line.',
      'Do not draw a Rectangle with a fixed color; it will become a bright line in Dark Mode.',
      'Do not add a Divider inside a List row; the system separator is already present.',
    ],
    confusable: {
      'list-layout':
        'List controls its row separators with listRowSeparator; Divider is for custom stacks.',
      spacer: 'Divider is a visible rule; Spacer is invisible flexible space.',
    },
  },
  'alignment-guide': {
    quote: 'Align the bottom of the text with the centerline of the icon.',
    summary:
      'Changes the reference position a child reports when its parent aligns views, enabling custom alignments such as centerline or baseline alignment.',
    detail: [
      'When a container calculates alignment, each child reports an alignment-guide value, defaulting to its leading, center, or bottom edge. alignmentGuide moves that reference without changing the child’s size.',
      'For example, .alignmentGuide(.leading) { d in d.width / 2 } moves the “leading” reference to half the view’s width, so the view aligns to the centerline of the other views in the group.',
      'To align across containers, promote the custom guide to a custom Alignment and use it in the parent container. Applying alignmentGuide only at the same level does not affect outer alignment.',
    ],
    aliases: [
      'alignmentGuide',
      'alignment guide',
      'custom alignment',
      'firstTextBaseline',
    ],
    stateNames: {
      '单视图偏移': 'Per-view offset',
      '自定义 Alignment': 'Custom alignment',
    },
    states: {
      '单视图偏移':
        'Moves the reference position for one child without affecting other children.',
      '自定义 Alignment':
        'Defines a custom Alignment that multiple levels of containers can share.',
      firstTextBaseline:
        'Aligns text of different sizes along the first-line baseline.',
    },
    apiTerms: {
      '改写参考线': 'Custom reference guide',
      '自定义对齐': 'Custom alignment',
      '文字基线': 'Text baseline',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Align an icon and two lines of text along the text’s first-line baseline using HStack(alignment: .firstTextBaseline). The icon is taller than the text; do not vertically center it.',
    pitfalls: [
      'alignmentGuide affects only the immediate parent container’s alignment and does not propagate outward automatically.',
      'computeValue returns an offset relative to ViewDimensions. An incorrect value causes misalignment rather than a compile-time error.',
      'Be especially careful with alignmentGuide inside LazyVStack or LazyHStack; lazy containers do not guarantee that every row participates in the same calculation.',
    ],
    confusable: {
      zstack:
        'alignment determines how a whole group aligns; alignmentGuide determines the reference guide one child reports.',
      'frame-modifier':
        '.frame(alignment:) positions content within a given area; alignmentGuide participates in parent alignment calculations.',
    },
  },
  'safe-area': {
    quote: 'Keep content clear of the notch and the home indicator.',
    summary:
      'The layout region the system reserves outside the status bar, navigation bar, notch, and Home indicator.',
    detail: [
      'The safe area is a rectangle supplied by the system, and SwiftUI keeps content inside it by default. To extend under the notch, use .ignoresSafeArea(edges: .top). If only the background should extend while content stays safe, add a dedicated background layer inside a ZStack and apply .ignoresSafeArea to that layer.',
      'To add your own bar within the safe area, use .safeAreaInset(edge: .bottom) { … }. It inserts content at the edge of the safe area and moves other content away, effectively adding a bottom toolbar that does not cover content.',
      '.ignoresSafeArea ignores the safe area entirely, while .safeAreaPadding only adds padding in a chosen direction. Avoid mixing them; doing so can push content under the notch.',
    ],
    aliases: [
      'safe area',
      'safe-area insets',
      'notch clearance',
      'Home indicator clearance',
    ],
    stateNames: {
      '默认': 'Default',
      '忽略安全区': 'Ignore safe area',
      '安全区内插': 'Safe-area inset',
      '安全区加边距': 'Safe-area padding',
    },
    states: {
      '默认':
        'The system automatically avoids the status bar, navigation bar, and bottom Home indicator.',
      '忽略安全区':
        'A background image extends behind the notch and the home indicator.',
      '安全区内插':
        'Content is inserted at the top or bottom edge while other content is pushed away from that region.',
      '安全区加边距':
        'Adds inset padding without inserting content at the edge.',
    },
    apiTerms: {
      '忽略安全区': 'Ignore safe area',
      '安全区内插': 'Safe-area inset',
      '安全区加边距': 'Safe-area padding',
      '读取安全区': 'Read safe area',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Build a full-screen cover image: extend the background image behind the notch and home indicator with .ignoresSafeArea(), keep the text and buttons inside the safe area, and insert the bottom action bar with .safeAreaInset(edge: .bottom). Do not use .ignoresSafeArea on the text.',
    pitfalls: [
      'Applying .ignoresSafeArea() to the entire content view moves text and buttons under the notch and Home indicator.',
      'safeAreaInset pushes other content away from the edge. Do not combine it with a fixed-height frame.',
      'Safe-area values inside a ScrollView can change as it scrolls; be mindful of when GeometryProxy reads them.',
    ],
    confusable: {
      'padding-modifier':
        '.padding is an inset you apply; the safe area is protected space supplied by the system.',
      'overlay-background':
        'Use a background layer with ignoresSafeArea for a full-screen backdrop; do not ignore the safe area for the entire content container.',
    },
  },
  'geometry-reader': {
    quote: 'Get the actual width and height of this view.',
    summary:
      'Passes a child’s available space and position to a closure as a GeometryProxy, enabling layouts based on measured dimensions.',
    detail: [
      'GeometryReader reports the space its parent offers: proxy.size is the available size, proxy.frame(in: .global) is the rectangle in global coordinates, and proxy.safeAreaInsets contains the safe-area insets. GeometryReader does not choose its own size; its child determines it.',
      'Use it when the column count must be calculated from the actual width. To simply fill a parent, use .frame(maxWidth: .infinity). Avoid wrapping an entire page in GeometryReader just to read its size, because all descendants lose layout flexibility.',
      'GeometryReader aligns its child to the top-leading corner by default, unlike most containers. Content inside does not center automatically.',
    ],
    aliases: ['GeometryReader', 'GeometryProxy', 'geometry measurement'],
    states: {
      size: 'The size of the region offered by the parent container.',
      frame: 'The position and size in a specified coordinate space.',
      safeAreaInsets: 'The safe-area insets that apply to the region.',
      geometryGroup:
        'Shares one set of geometry calculations across a group of views.',
    },
    apiTerms: {
      '读取几何': 'Read geometry',
      '尺寸': 'Size',
      '坐标': 'Coordinates',
      'UIKit 对应': 'UIKit equivalent',
    },
    apiNotes: {
      'UIKit 对应': 'UIKit reads properties directly without wrapping views.',
    },
    prompt:
      'When a card’s width is unknown, derive the column count from a 160-point minimum: read proxy.size.width in an outer GeometryReader, calculate max(1, Int(width / 160)), and use that count for LazyVGrid. Do not hard-code two columns.',
    pitfalls: [
      'GeometryReader aligns its child to topLeading by default and does not center it automatically.',
      'Wrapping every row in GeometryReader inside a ScrollView or List can cause noticeable frame drops.',
      'GeometryReader fills the available space. Overusing it can disrupt the size negotiation that automatic layout depends on.',
    ],
    confusable: {
      'container-relative-frame':
        'Prefer containerRelativeFrame when a view should size itself relative to its container; use GeometryReader when you need measurements for other calculations.',
      'size-class':
        'Size classes are coarse device-level values (compact or regular); GeometryReader reports actual view-level dimensions.',
    },
  },
  'view-that-fits': {
    quote: 'Switch to a shorter version when space runs out.',
    summary:
      'Takes an ordered set of candidate views and renders the first one that fits in the available space.',
    detail: [
      'ViewThatFits has a simple rule: measure candidates in the order written and choose the first one whose size fits. It is the official approach for requirements such as showing the full label when space allows and a shorter label otherwise.',
      'Order candidates from largest to smallest: full version, abbreviated version, then icon-only version. Reversing the order can cause only the smallest candidate to be shown.',
      'ViewThatFits performs size measurements only; it does not read environment values. To switch layouts by device or size class, use size classes or adaptive layout.',
    ],
    aliases: ['ViewThatFits', 'fit-based layout', 'adaptive fallback'],
    stateNames: {
      '候选顺序': 'Candidate order',
      'in: 限定轴': 'Axis constraint',
    },
    states: {
      '候选顺序': 'If the first candidate does not fit, the next one is tried.',
      'in: 限定轴':
        'Both axes are measured by default; you can constrain the evaluation to the horizontal axis.',
    },
    apiTerms: {
      '容器': 'Container',
      '候选': 'Candidate',
      'UIKit 对应': 'UIKit equivalent',
    },
    apiNotes: {
      'UIKit 对应':
        'The semantics are similar, but UIKit relies on constraint priorities rather than substituting candidates.',
    },
    prompt:
      'Make a toolbar title adapt on narrow screens: place the full title, a truncated short title, and an icon-only alternative in ViewThatFits(in: .horizontal), ordered from largest to smallest. Do not branch on screen width with if statements.',
    pitfalls: [
      'If the candidates are ordered from smallest to largest, only the smallest will ever be shown.',
      'A candidate containing .fixedSize or an infinite width may never fit, preventing later candidates from being considered.',
      'ViewThatFits measures its candidates on every layout pass; avoid placing expensive views inside it.',
    ],
    confusable: {
      'adaptive-layout':
        'ViewThatFits chooses a candidate based on actual available space; adaptive layout switches based on size classes or environment values.',
      'layout-priority':
        'layoutPriority determines how children compete for space in one container; ViewThatFits replaces the entire candidate.',
    },
  },
  'container-relative-frame': {
    quote: 'Make this cell one quarter of the container’s width.',
    summary:
      'Sizes a view relative to its nearest container rather than its parent. It supports proportional sizing and columns that span part of the container.',
    detail: [
      'A regular .frame responds to the size proposed by the parent. containerRelativeFrame uses the nearest container—for example, the scrollable content width in a ScrollView or the grid width in a LazyVGrid.',
      'There are two forms: .containerRelativeFrame(.horizontal) { width, _ in width / 4 } calculates proportionally, while .containerRelativeFrame(.horizontal, count: 4, span: 1, spacing: 8) divides the container into columns and assigns spans.',
      'For requirements such as “the card occupies three quarters of the screen,” avoid GeometryReader plus screen-width math. Container-relative sizing is more robust and handles safe areas without extra work.',
    ],
    aliases: [
      'containerRelativeFrame',
      'container-relative sizing',
      'container-relative layout',
    ],
    stateNames: {
      '比例': 'Proportion',
      '分格': 'Column division',
    },
    states: {
      '比例': 'The closure receives the container size and returns the view’s size.',
      '分格': 'Divides the container into count columns and gives the view a span of them.',
    },
    apiTerms: {
      '比例': 'Proportion',
      '分格': 'Column division',
      'UIKit 对应': 'UIKit equivalent',
    },
    apiNotes: {
      'UIKit 对应': 'UIKit implements proportional sizing with constraint multipliers.',
    },
    prompt:
      'Make each card in a horizontal carousel occupy 85 percent of the container width by applying .containerRelativeFrame(.horizontal) { width, _ in width * 0.85 } inside a horizontal ScrollView. Do not read the screen width.',
    pitfalls: [
      'The container must provide a determinate size, such as the content area of a horizontal ScrollView or a grid; otherwise a proportion cannot be calculated.',
      'The count/span form requires every view in the same container to use the same parameters, or gaps will appear.',
      'It does not handle the safe area automatically. Combine it with ignoresSafeArea when content must extend under the notch.',
    ],
    confusable: {
      'geometry-reader':
        'containerRelativeFrame only sizes the view. Use GeometryReader when measurements are needed for other calculations.',
      'frame-modifier':
        '.frame uses absolute or parent-proposed sizes; containerRelativeFrame derives a proportion of the container size.',
    },
  },
  'layout-priority': {
    quote: 'Let the title take priority and allow the icon to compress.',
    summary:
      'Determines which child in the same stack gets its preferred size first when views compete for space.',
    detail: [
      'When a row runs out of space, SwiftUI compresses or clips its children. Every child has priority 0 by default; a child with .layoutPriority(1) receives its ideal size first, and the remaining space is divided among the others.',
      'For “the title takes priority and the icon can compress,” give the title .layoutPriority(1) and leave the icon unchanged. The value need not be large; 1 is enough to establish the difference.',
      'This works in the opposite direction from fixedSize. fixedSize says “do not compress me,” while layoutPriority says “compress the others first.”',
    ],
    aliases: ['layoutPriority', 'layout priority', 'compression resistance'],
    stateNames: {
      '默认': 'Default',
      '提高': 'Raised',
      'UIKit 对应': 'UIKit equivalent',
    },
    states: {
      '默认': 'Siblings share the remaining space elastically.',
      '提高': 'A higher-priority child receives its ideal size first.',
      'UIKit 对应':
        'UIKit uses separate priorities for compression resistance and content hugging.',
    },
    apiTerms: {
      '布局优先级': 'Layout priority',
      '固定尺寸': 'Fixed size',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Lay out a row with a long title on the leading side and an icon button on the trailing side. Add .layoutPriority(1) to the title and none to the icon; truncate the title with .lineLimit(1) and preserve the icon with .fixedSize().',
    pitfalls: [
      'Priority applies only within the same stack and does not cross container boundaries.',
      'Equal priorities fall back to elastic distribution; assigning many identical numbers has no effect.',
      'Priority alone will not prevent truncation. Add lineLimit to define how the title compresses.',
    ],
    confusable: {
      'fixed-size':
        'fixedSize says “never compress me”; layoutPriority says “compress the others first.”',
      spacer: 'Spacer consumes remaining space; layoutPriority determines who gets space first.',
    },
  },
  'fixed-size': {
    quote: 'Do not let this text be compressed.',
    summary:
      'Renders a view at its ideal size instead of the size proposed by its parent. The behavior can be limited to one axis.',
    detail: [
      'SwiftUI sizing is a negotiation: the parent proposes a size, and the child responds. fixedSize disables that negotiation on one or both axes, so the view takes exactly the space its ideal size requires.',
      'The most common use is text. .fixedSize(horizontal: false, vertical: true) lets text grow vertically to fit its content instead of being compressed onto a single line.',
      'The tradeoff is that the view may overflow its parent. This is usually fine for buttons or labels, but use caution with long text.',
    ],
    aliases: ['fixedSize', 'fixed size', 'ideal size', 'no compression'],
    stateNames: {
      '默认': 'Default',
      '单轴': 'Single axis',
    },
    states: {
      '默认':
        'Uses the size proposed by the parent and can be compressed or truncated.',
      'fixedSize()': 'Rejects compression and may overflow its parent.',
      '单轴':
        'Often used so text can grow vertically while remaining compressible horizontally.',
    },
    apiTerms: {
      '固定尺寸': 'Fixed size',
      '文字截断': 'Text truncation',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Prevent text inside a button from being truncated: apply .fixedSize(horizontal: true, vertical: false) to the label and .layoutPriority(1) to the button. Do not hard-code the button’s width.',
    pitfalls: [
      'fixedSize can make a view overflow its parent and break the layout.',
      'Applying fixedSize to rows in a LazyVStack disables lazy loading because all content must be measured first.',
      'When combined with .lineLimit, apply lineLimit before fixedSize; otherwise truncation may not take effect.',
    ],
    confusable: {
      'layout-priority':
        'fixedSize refuses negotiation; layoutPriority increases a view’s weight in that negotiation.',
      'frame-modifier':
        '.frame(width: 120) fixes an explicit size; fixedSize uses the content’s ideal size.',
    },
  },
  'padding-modifier': {
    quote: 'Leave 16 points of space on every side.',
    summary:
      'Adds space between a view’s content and its outer edge. You can apply it to all edges, specific edges, or an axis.',
    detail: [
      'padding pushes content inward and increases the space the view occupies without changing the content’s own size. “16 points on every side” maps to .padding(16); “16 points on the leading and trailing sides” maps to .padding(.horizontal, 16).',
      'padding and spacing are often confused. VStack(spacing: 12) controls the distance between children, while .padding controls the distance from the view to its parent or surrounding content. Extra whitespace before the first and after the last child usually means padding was used where spacing was intended.',
      'System components such as List, the navigation bar, and sheets already provide their own insets. Avoid layering additional padding onto them.',
    ],
    aliases: ['padding', 'inset', 'inner spacing'],
    stateNames: {
      '整体': 'All edges',
      '按边': 'Per edge',
      '默认值': 'Default',
    },
    states: {
      '整体': 'Applies the same length to every edge.',
      '按边':
        'Can target top, bottom, leading, trailing, horizontal, or vertical edges, individually or in combination.',
      '默认值': 'Uses the platform’s recommended inset when no length is provided.',
    },
    apiTerms: {
      '内边距': 'Padding',
      '边集合': 'Edge set',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Give a card’s content 16 points of padding on every side with .padding(16). Use VStack(spacing: 8) for the gaps between its three lines of text; do not add padding to each line separately.',
    pitfalls: [
      'Padding increases the space a view occupies and can push content out of a fixed-size container.',
      'Adding padding inside a List row stacks on top of the system row insets.',
      'Mixing padding and spacing can leave extra space before the first and after the last child.',
    ],
    confusable: {
      'safe-area':
        'padding is an inset you apply; the safe area is protected space supplied by the system.',
      spacer: 'padding is a fixed value; Spacer is flexible occupied space.',
      'frame-modifier':
        '.frame sets the outer size; padding sets the distance from content to the outer edge.',
    },
  },
  'frame-modifier': {
    quote: 'Make this image a fixed 120×120 and center it.',
    summary:
      'Wraps a view in an outer frame with a fixed size or flexible bounds. alignment determines where the content sits inside the frame.',
    detail: [
      'frame has two forms: .frame(width:height:alignment:) specifies an absolute size, while .frame(minWidth:idealWidth:maxWidth:minHeight:idealHeight:maxHeight:alignment:) specifies flexible bounds. To fill the parent, use .frame(maxWidth: .infinity, alignment: .leading).',
      'alignment positions the content inside the frame and defaults to .center. “A fixed 120×120, centered” can omit it, but “fill the width and align leading” requires alignment: .leading; otherwise the content remains centered.',
      'frame participates in size negotiation, so the parent’s proposal still matters. maxWidth: .infinity does not create infinite width; it expands to the width offered by the parent.',
    ],
    aliases: ['frame', 'view frame', 'fixed width and height'],
    stateNames: {
      '绝对尺寸': 'Absolute size',
      '弹性范围': 'Flexible bounds',
    },
    states: {
      '绝对尺寸': 'Specifies an exact width and height.',
      '弹性范围': 'Participates in the parent’s size negotiation.',
      'alignment':
        'Defaults to .center. Specify it explicitly when filling available space.',
    },
    apiTerms: {
      '绝对尺寸': 'Absolute size',
      '弹性范围': 'Flexible bounds',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Make an avatar a fixed 120×120 circle by applying .frame(width: 120, height: 120) and .clipShape(Circle()). Make the name row below fill the width and align leading with .frame(maxWidth: .infinity, alignment: .leading).',
    pitfalls: [
      'Using .frame(maxWidth: .infinity) without alignment leaves the content centered.',
      'Hard-coded dimensions can clip content when Dynamic Type enlarges text. Prefer flexible bounds when possible.',
      'Modifier order matters: padding then frame produces a different result from frame then padding.',
    ],
    confusable: {
      'padding-modifier':
        '.frame changes the outer size; padding is the distance from content to the frame edge.',
      'fixed-size': 'fixedSize uses the content’s ideal size; frame uses an assigned size.',
      'container-relative-frame':
        'frame responds to the space proposed by the parent; containerRelativeFrame uses a proportion of the container size.',
    },
  },
  'overlay-background': {
    quote: 'Add a translucent scrim to this image.',
    summary:
      'Places one layer behind (background) or in front of (overlay) a view, automatically matching the original view’s size.',
    detail: [
      '.background and .overlay are shorthand for a single-layer ZStack. They match the original view’s size by default, and alignment determines which edge the layer aligns to.',
      'The standard “translucent scrim plus text” pattern is .overlay { Color.black.opacity(0.35) } with the text supplied by a ZStack(alignment: .bottomLeading), rather than adding the scrim as another sibling ZStack layer.',
      'Use background or overlay for a single layer. Use ZStack only when you need three or more layers or multiple elements with different alignments.',
    ],
    aliases: ['overlay', 'background', 'background layer', 'foreground layer', 'scrim'],
    stateNames: {
      '忽略安全区': 'Ignore safe area',
    },
    states: {
      background: 'Matches the original view’s size and centers by default.',
      overlay: 'Commonly used for scrims, badges, and gradients.',
      '忽略安全区':
        'A background layer can ignore the safe area independently while content remains inside it.',
    },
    apiTerms: {
      '背景层': 'Background layer',
      '前景层': 'Foreground layer',
      '多层叠加': 'Multi-layer composition',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Add a translucent black scrim over a cover image using .overlay { Color.black.opacity(0.35) }. Place the title in a ZStack(alignment: .bottomLeading) with 12 points of bottom padding. Do not add a separate full-screen ZStack layer for the scrim.',
    pitfalls: [
      'background and overlay match the original view by default. To extend a scrim across the full screen, apply ignoresSafeArea to that layer.',
      'Interactive controls inside an overlay can conflict with gestures because the overlay sits above the original view.',
      'When composing multiple layers, set alignment on each modifier; they do not inherit a ZStack’s alignment.',
    ],
    confusable: {
      zstack:
        'background and overlay add one layer with an automatically matched size; ZStack is a multi-layer container.',
      'safe-area':
        'Use a background layer with ignoresSafeArea for a full-screen backdrop; do not ignore the safe area for content.',
    },
  },
  'matched-geometry-effect': {
    quote: 'Make a thumbnail expand smoothly into a full-size image.',
    summary:
      'Tags two views with the same ID and Namespace so one transitions smoothly into the other’s shape and position.',
    detail: [
      'matchedGeometryEffect handles the case where the same element appears in two places. Give both views the same ID and Namespace, and SwiftUI interpolates position and size during the state change instead of fading each view independently.',
      'The key parameter is isSource. Only one view for a given ID should be the source that defines the geometry; the others follow it. Using multiple sources can cause both frames to compete.',
      'This modifier establishes a structural pairing and is commonly combined with withAnimation or .animation. Animation parameters such as curves and durations belong to the animation category.',
    ],
    aliases: ['matchedGeometryEffect', 'matched geometry', 'shared element', 'hero animation'],
    states: {
      'id + Namespace':
        'Both views must use the same ID and the same Namespace to match.',
      isSource:
        'Only one view per ID can be the source; the others follow it.',
      properties:
        'Interpolates position and size by default. You can interpolate only position or only size.',
    },
    apiTerms: {
      '匹配几何': 'Matched geometry',
      '命名空间': 'Namespace',
      'UIKit 对应': 'UIKit equivalent',
    },
    apiNotes: {
      'UIKit 对应': 'UIKit requires a custom transition animation.',
    },
    prompt:
      'Expand a list thumbnail into a large image on the detail screen: apply .matchedGeometryEffect(id: item.id, in: namespace) to both views, set isSource: false on the detail image, and wrap the state change in withAnimation(.spring).',
    pitfalls: [
      'Two sources with the same ID compete for geometry and cause the animation to jitter.',
      'Both views must use the same Namespace. Pass a @Namespace across view boundaries when needed.',
      'Without an enclosing animation, the views switch instantly and no transition is visible.',
    ],
    confusable: {
      'matched-geometry':
        'This entry covers the structural pairing; matched-geometry in the animation category covers transitions and animation parameters.',
      'hero-transition':
        'A hero transition is a navigation-level effect; matchedGeometryEffect is a view-level pairing tool.',
      zstack:
        'ZStack is static layering; matchedGeometryEffect interpolates geometry between two views.',
    },
  },
  'scroll-container': {
    quote: 'Let content scroll when it extends beyond the screen.',
    summary:
      'A scrolling container responsible for scrolling and snapping. Its content is supplied by LazyVStack, LazyHStack, or Grid.',
    detail: [
      'ScrollView does not lay out content itself; it gives its child a canvas that can extend beyond the viewport. Keep the layers distinct: ScrollView is the scrolling container, while LazyVStack and LazyHStack are row containers. A ScrollView alone does not provide lazy loading.',
      'Three commonly used modern modifiers are .scrollIndicators(.hidden) to hide scroll indicators, .scrollTargetBehavior(.viewAligned) to snap to view boundaries, and .scrollDismissesKeyboard(.interactively) to dismiss the keyboard while scrolling.',
      'The difference between a scroll container and List is important: List provides row styles, separators, swipe actions, and editing. ScrollView contains custom layout, so you add interactions yourself.',
    ],
    aliases: ['ScrollView', 'scroll container', 'scrolling view'],
    stateNames: {
      '轴向': 'Axis',
    },
    states: {
      '轴向': 'Vertical by default; specify .horizontal for a horizontal card feed.',
      scrollIndicators: 'Show, hide, or automatically manage scroll indicators.',
      scrollTargetBehavior: 'Snap by page or to view boundaries.',
      scrollDismissesKeyboard: 'Dismiss the keyboard while scrolling.',
    },
    apiTerms: {
      '容器': 'Container',
      '滚动条': 'Scroll indicators',
      '吸附停靠': 'Snap behavior',
      '收起键盘': 'Keyboard dismissal',
      '滚动位置': 'Scroll position',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Build a vertical scrolling content area with ScrollView { LazyVStack(spacing: 12) { … } }, then add .scrollIndicators(.hidden) and .scrollDismissesKeyboard(.interactively). Do not use List.',
    pitfalls: [
      'A ScrollView without a lazy container can still stutter when it contains many rows.',
      'Give children in a horizontal ScrollView explicit widths; otherwise they can be compressed.',
      'GeometryReader values inside a ScrollView change as it scrolls, so account for the coordinate space.',
    ],
    confusable: {
      'scroll-view':
        'The System Components entry scroll-view covers the component’s appearance; this entry covers its role in the layout structure and the containers used with it.',
      'list-layout':
        'List combines lazy loading, system row styles, and swipe actions; ScrollView is only a scrolling container.',
      'lazy-vstack':
        'LazyVStack supplies rows, and ScrollView supplies scrolling. Use them together.',
    },
  },
  'list-layout': {
    quote: 'The system-style list with separators and swipe-to-delete.',
    summary:
      'A system list container with built-in row styles, sections, lazy loading, swipe actions, selection, and editing.',
    detail: [
      'List combines a scrolling container, row styles, and interaction. Lazy loading, row separators, swipe actions, multiple selection, and drag-to-reorder are all provided by the system, so you do not need to assemble them with VStack.',
      'The style is controlled by listStyle: .plain, .insetGrouped, .grouped, or .sidebar. Use Section for grouping, with header and footer for section content.',
      'If you want system list behavior with custom row appearance, use List with a custom row. If you need only scrolling and layout without system interaction, use ScrollView with LazyVStack.',
    ],
    aliases: ['List', 'system list', 'table (UIKit)'],
    states: {
      listStyle:
        'plain for full-width rows, grouped for grouped sections, insetGrouped for rounded inset groups, and sidebar for a sidebar layout.',
      Section: 'A grouping unit with an optional header and footer.',
      listRowSeparator: 'Shows, hides, or limits separators to specified edges.',
      swipeActions: 'Reveals action buttons when the user swipes a row.',
      selection: 'Single selection, multiple selection, or a bound Set.',
    },
    apiTerms: {
      '容器': 'Container',
      '风格': 'Style',
      '行分隔': 'Row separator',
      '行内边距': 'Row insets',
      '滑动操作': 'Swipe actions',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Build a settings list with List { Section("Appearance") { … } }.listStyle(.insetGrouped), add a Delete action with .swipeActions(edge: .trailing), and keep the default row separators.',
    pitfalls: [
      'Rows in List ignore outer padding and frames in specific ways; forcing them can cause misalignment.',
      'Adding Divider inside a List row overlaps the system separator.',
      'Lazy loading in List requires stable value types for rows; random IDs cause rows to be recreated repeatedly.',
    ],
    confusable: {
      'list-table':
        'The System Components entry list-table covers the component’s appearance; this entry covers its role in the layout structure and the containers used with it.',
      'lazy-vstack':
        'List includes system row styles and interaction; LazyVStack provides only lazy layout.',
      divider:
        'List manages row separators with listRowSeparator. Do not add a Divider inside each row.',
    },
  },
  'adaptive-layout': {
    quote: 'Use two columns in landscape and one in portrait.',
    summary:
      'Switches the layout structure itself—not merely its dimensions—based on size classes or available space, reusing the same data with different containers.',
    detail: [
      'Adaptive layout has three levels: change dimensions (frame or containerRelativeFrame), change content (ViewThatFits), or change structure (AnyLayout with size classes). “Two columns in landscape” refers to the third level.',
      'AnyLayout lets one container switch between structures. Use @Environment(\\.horizontalSizeClass) to choose HStack or VStack, and wrap the state change in withAnimation to animate the transition smoothly.',
      'Base decisions on size classes rather than specific device models or screen dimensions. Size classes change with Split View, rotation, and external displays.',
    ],
    aliases: ['adaptive layout', 'responsive layout', 'AnyLayout'],
    stateNames: {
      '尺寸类': 'Size class',
    },
    states: {
      AnyLayout: 'Switches the same children between HStack and VStack.',
      '尺寸类': 'Provides a separate value for the horizontal and vertical axes.',
      ViewThatFits:
        'Chooses a view based on actual available space without reading size classes.',
    },
    apiTerms: {
      '切换容器': 'Switch containers',
      '横向尺寸类': 'Horizontal size class',
      '纵向尺寸类': 'Vertical size class',
      '按空间择优': 'Fit-based selection',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Arrange the same set of cards vertically at compact width and horizontally at regular width. Use @Environment(\\.horizontalSizeClass) to choose AnyLayout(HStack()) or AnyLayout(VStack()), and wrap the switch in withAnimation. Do not check the device model.',
    pitfalls: [
      'Decisions based on device models or screen dimensions fail in Split View and on external displays.',
      'When switching container types, recheck child order and spacing to avoid abrupt jumps.',
      'AnyLayout changes animate smoothly only when wrapped in an animation.',
    ],
    confusable: {
      'size-class':
        'A size class is the input; adaptive layout is the practice of switching structure based on it.',
      'view-that-fits':
        'ViewThatFits substitutes candidates based on actual space; adaptive layout switches container types based on size classes.',
      'navigation-split-view':
        'NavigationSplitView provides split navigation; adaptive layout switches ordinary containers.',
    },
  },
  'size-class': {
    quote: 'Treat iPad as wide and iPhone portrait as narrow.',
    summary:
      'A coarse description of available space supplied by the system: compact or regular on each axis, used to choose a layout structure.',
    detail: [
      'A size class is not a screen size; it abstracts how much space is currently available. iPhone portrait is compact wide and regular tall, iPhone landscape is compact tall, iPad full screen is regular on both axes, and Split View can reduce a dimension to compact.',
      'SwiftUI exposes size classes as environment values, such as @Environment(\\.horizontalSizeClass). UIKit reads them from UITraitCollection and observes changes with registerForTraitChanges.',
      'Size classes answer coarse questions such as “how many columns should this use?” For precise dimensions, such as calculating a column count, use GeometryReader or containerRelativeFrame.',
    ],
    aliases: [
      'size class',
      'horizontalSizeClass',
      'verticalSizeClass',
      'trait collection',
    ],
    states: {
      compact: 'Limited space, typically a single column with collapsed navigation.',
      regular: 'Ample space, typically multiple columns or a persistent sidebar.',
      verticalSizeClass: 'iPhone landscape uses a compact vertical size class.',
    },
    apiTerms: {
      '横向': 'Horizontal',
      '纵向': 'Vertical',
      '类型': 'Type',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Show two columns in a regular-width list and one column at compact width. Branch on @Environment(\\.horizontalSizeClass), not if device == iPad, and make sure Split View correctly falls back to one column.',
    pitfalls: [
      'Do not use size classes to calculate pixels; they only distinguish compact from regular.',
      'Split View, rotation, and external displays can change the size class, so layouts must adapt in both directions.',
      'In UIKit, size classes live in the trait collection. Be mindful of when you read them.',
    ],
    confusable: {
      'adaptive-layout':
        'A size class is the input; adaptive layout is the practice of switching structure based on it.',
      'geometry-reader':
        'Size classes are coarse device-level descriptions; GeometryReader reports actual view-level dimensions.',
    },
  },
  'aspect-ratio': {
    quote: 'Keep the image at 16:9 without stretching it.',
    summary:
      'Constrains a view’s width and height to a ratio. contentMode determines whether the content fills the frame or fits inside it.',
    detail: [
      'aspectRatio has two forms. Pass a ratio, as in .aspectRatio(16 / 9, contentMode: .fit), to calculate size proportionally. Pass a size, as in .aspectRatio(proxy.size, contentMode: .fill), to derive the ratio from an existing size.',
      'contentMode controls how content fits inside the frame. .fit shows all content and may leave empty space; .fill covers the frame and may crop content. Stretched images usually indicate a missing contentMode.',
      'This is another way to express .scaledToFit() or .scaledToFill(): the modifiers apply the behavior generically, while the convenience methods are available on Image.',
    ],
    aliases: ['aspectRatio', 'aspect ratio', 'contentMode'],
    stateNames: {
      '比例值': 'Aspect ratio',
    },
    states: {
      '比例值': 'The container determines the width, and the ratio determines the height.',
      'contentMode: .fit': 'Shows all content, possibly with empty space around it.',
      'contentMode: .fill': 'Covers the frame and crops any overflow.',
    },
    apiTerms: {
      '宽高比': 'Aspect ratio',
      '完整显示': 'Fit',
      '填满裁切': 'Fill and clip',
      '裁切形状': 'Clip shape',
      'UIKit 对应': 'UIKit equivalent',
    },
    prompt:
      'Keep a cover image at 16:9 and fill its card by applying .aspectRatio(16 / 9, contentMode: .fill) and .clipped(). Let the card’s width adapt to its container, and do not allow the image to stretch.',
    pitfalls: [
      'Omitting contentMode can stretch the image.',
      '.scaledToFill() without .clipped() overflows the frame and disrupts the layout.',
      'When calculating image ratios in a lazy list, keep dimensions stable or the row height will jump.',
    ],
    confusable: {
      'frame-modifier':
        'frame assigns absolute or flexible dimensions; aspectRatio assigns a ratio and derives height from the container’s width.',
      'container-relative-frame':
        'containerRelativeFrame sets width relative to the container; aspectRatio sets height from the width-to-height ratio.',
    },
  },
}
