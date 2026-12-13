import type { EntryTranslationMap } from '../types'

export const entriesEn: EntryTranslationMap = {
  'sf-symbols': {
    quote: 'Use the built-in icon library—the one that looks like a heart.',
    summary:
      'Apple’s system-provided symbol library. A single symbol can use different weights, sizes, rendering modes, and animations, and automatically adapts to Dynamic Type.',
    detail: [
      'In iOS, “system icon” specifically means SF Symbols. It is not an image asset but a set of symbols designed to work with the San Francisco typeface, so symbols can scale, take color, and gain weight like text.',
      'Its value is one symbol with many states: weight, scale, rendering mode, and variant can produce more than a dozen appearances without exporting a separate asset for each state.',
      'A request should cover three layers: symbol name, appearance parameters (weight and rendering mode), and usage (`Image(systemName:)`).',
    ],
    aliases: ['SFSymbols', 'system symbol', 'symbol'],
    states: {
      'system provided':
        'Symbols ship with the system, so apps do not need to bundle image assets.',
      'custom symbol':
        'A symbol you export yourself, with access to the same parameters as system symbols.',
      availability:
        'Some symbols were added in later system versions and appear blank on older systems.',
    },
    apiTerms: {
      符号: 'Symbol',
      查找: 'Finding symbols',
      自定义: 'Custom symbols',
    },
    apiNotes: {
      查找: 'Search by name in the SF Symbols app, a macOS tool.',
    },
    prompt:
      'Use the SF Symbols heart symbol for the favorite button in a list (`Image(systemName: "heart")`). Change it to `heart.fill` with `symbolEffect` when selected. Do not use PNG icons.',
    pitfalls: [
      'Avoid vague descriptions such as “heart icon”; specify the exact symbol name (`heart` or `heart.fill`).',
      'New symbols do not exist on older systems, so add an availability check or provide a fallback symbol.',
      'Symbol names are case-sensitive and include dots; a typo produces an empty image.',
    ],
    confusable: {
      'symbol-name':
        'SF Symbols is the entire icon library; a symbol name identifies one symbol in that library.',
      'app-icon':
        'SF Symbols are small interface symbols; App icon is the icon on the Home Screen.',
      'template-image':
        'Template image tints an arbitrary image as a mask; SF Symbols have built-in rendering modes.',
    },
  },
  'symbol-name': {
    quote: 'What is the name of that heart icon inside a frame?',
    summary:
      'The unique name of each SF Symbol and the argument to `Image(systemName:)`. Names follow consistent suffix conventions.',
    detail: [
      '“What is the icon called?” is often the hardest part of writing a request. SF Symbols naming is systematic: suffixes distinguish variants of the same concept, such as `heart`, `heart.fill`, `heart.slash`, and `heart.circle`.',
      'Common suffixes include `.fill` for a filled shape, `.circle` or `.square` for an enclosing shape, `.slash` for a diagonal strike-through, `.badge` for a badge, and `.arrow` for direction. Supplying the exact symbol name helps AI choose the right one.',
      'When unsure of a name, search the SF Symbols app rather than guessing from memory.',
    ],
    aliases: ['systemName', 'symbol identifier'],
    states: {
      'base name': 'The outline form without a suffix, such as `heart`.',
      '.fill': 'The filled form, the most commonly used variant of a symbol.',
      '.circle / .square': 'Places a circle or square around the symbol.',
      '.slash': 'Indicates off or disabled.',
    },
    apiTerms: {
      按名取符号: 'Look up by name',
      安全兜底: 'Fallback',
    },
    apiNotes: {
      安全兜底: 'Returns `nil` when the name does not exist, so provide a fallback.',
    },
    prompt:
      'Use SF Symbols for the four tabs in a bottom Tab bar: `house`, `magnifyingglass`, `bell` (with a `.badge`), and `person`. Use the corresponding `.fill` variants for the selected state (`house.fill` and `person.fill`).',
    pitfalls: [
      'A misspelled symbol name does not throw an error; it simply produces an empty icon.',
      'Do not treat the `.fill` suffix as bold; it is a separate outline.',
      'When collaborating with designers, put symbol names in annotations instead of relying only on screenshots.',
    ],
    confusable: {
      'sf-symbols':
        'SF Symbols is the icon library; a symbol name identifies one symbol in it.',
      'symbol-variant':
        '`symbolVariant` toggles variants of the same symbol; a symbol name identifies a different symbol.',
    },
  },
  'symbol-weight': {
    quote: 'This icon is too thin—make it bolder.',
    summary:
      'The stroke weight of a symbol. It aligns with the weight of the surrounding text and ranges from ultraLight through black in nine steps.',
    detail: [
      'Icon thickness is called weight in SF Symbols. It uses the same nine steps as text font weight (ultraLight, thin, light, regular, medium, semibold, bold, heavy, and black), so symbols and adjacent text look like they belong together.',
      'This is not simple stroke thickening: every weight is a separately designed outline with consistent proportions. That distinguishes it from adding a stroke to a PNG.',
      'By default, weight follows the surrounding text. Set it explicitly only when you need emphasis.',
    ],
    aliases: ['symbol weight', 'stroke width'],
    states: {
      ultraLight: 'The thinnest weight, best suited to large sizes.',
      regular: 'The default weight, matching body text.',
      semibold: 'Commonly used for navigation bar buttons.',
      black: 'The heaviest weight, used for emphasis.',
    },
    apiTerms: {
      字重: 'Weight',
      跟随文字: 'Match surrounding text',
    },
    prompt:
      'Use SF Symbols for the icon buttons on both sides of the navigation bar and set their weight to semibold to match the navigation title’s text weight. Do not simulate bold with a custom stroke.',
    pitfalls: [
      'ultraLight is difficult to see at small sizes; do not sacrifice legibility for refinement.',
      'Match weight to nearby text or the icons will look out of place.',
      'Do not add a stroke to PNG icons to imitate weight; the proportions will distort.',
    ],
    confusable: {
      'symbol-scale':
        'Weight is stroke thickness; scale is the relative size step.',
      'symbol-variant':
        'Variant changes the outline (fill or slash); weight changes the thickness of the same outline.',
    },
  },
  'symbol-scale': {
    quote: 'Make the icon one step larger than the text.',
    summary:
      'Three size steps relative to text: small, medium, and large. Scale determines whether a symbol appears larger or smaller than adjacent text.',
    detail: [
      'Icon size is not an arbitrary point value in SF Symbols; it is one of three scale steps: small, medium, or large. The step works with the text size so icons and text have matching visual weight.',
      'For a larger or smaller absolute size, use frame or font size instead of scale. Scale is a relative proportion, not an absolute dimension.',
      'A symbol’s outline details adjust slightly at different scales, so scaling looks better than hard-scaling with a frame.',
    ],
    aliases: ['symbol scale', 'icon scale'],
    states: {
      small: 'Slightly smaller than text, suited to inline icons.',
      medium: 'The default step, matching text size.',
      large: 'Slightly larger than text, suited to leading icons in list rows.',
    },
    apiTerms: {
      缩放档位: 'Scale step',
      绝对尺寸: 'Absolute size',
    },
    prompt:
      'Use SF Symbols for the leading icons in list rows with `imageScale` set to large and the font matched to body text. Use small for the trailing chevron. Do not hard-scale icons with a frame.',
    pitfalls: [
      'Scale has only three steps; use font size or frame for more precise sizing.',
      'Large icons paired with thin weights look unanchored; consider the combination carefully.',
      'Use the same scale for the same kind of icon throughout a list.',
    ],
    confusable: {
      'symbol-weight': 'Scale is a size step; weight is stroke thickness.',
      'symbol-configuration':
        'A symbol configuration bundles weight, point size, and scale; scale is only one component.',
    },
  },
  'symbol-rendering-mode': {
    quote: 'This icon should be in color, not monochrome.',
    summary:
      'The four modes that determine how a symbol is colored: monochrome, hierarchical, palette, and multicolor.',
    detail: [
      'Whether an icon is colorful is controlled by its rendering mode. There are four: monochrome (one color for the whole symbol), hierarchical (depth within one hue), palette (a separate color for each layer), and multicolor (the symbol’s built-in colors).',
      'This is easy to describe incorrectly. Saying “colorful” can produce either multicolor or a monochrome symbol with a colored background. Name the rendering mode explicitly.',
      'Rendering mode is applied to the image (`Image(systemName:).symbolRenderingMode(...)`), not to a color.',
    ],
    aliases: ['rendering mode', 'symbol rendering'],
    states: {
      monochrome: 'Draws the whole symbol in one color. This is the most common mode.',
      hierarchical: 'Uses different shades of one hue to express depth.',
      palette: 'Assigns a color to each layer.',
      multicolor: 'Uses the symbol’s built-in colors, such as the colored bars in Wi-Fi.',
    },
    apiTerms: {
      SwiftUI: 'SwiftUI',
      调色板: 'Palette',
    },
    prompt:
      'Use multicolor rendering for the Wi-Fi symbol in the status area so it keeps its built-in colors. Use hierarchical rendering for folder icons in a list. Use monochrome for the favorite button and turn it red when selected.',
    pitfalls: [
      'Not every symbol supports multicolor; the library indicates which ones do.',
      'The number of palette colors must match the symbol’s layer count; extra colors are ignored.',
      'Apply rendering mode to the image, not a color; it has no effect on color alone.',
    ],
    confusable: {
      'image-rendering-mode':
        'Symbol rendering mode applies to SF Symbols; image rendering mode applies to ordinary images (original or template).',
      'palette-rendering':
        'Palette rendering is one rendering mode; there are four modes in total.',
      'template-image':
        'Template image turns an image into a tintable mask; symbol rendering uses the symbol’s built-in layers.',
    },
  },
  'hierarchical-rendering': {
    quote: 'The icon needs depth, not one flat color.',
    summary:
      'Uses lighter and darker shades of one hue to express a symbol’s internal layers, with the foreground darkest and background layers progressively lighter.',
    detail: [
      'Depth is hierarchical rendering: provide one primary color and the system derives lighter and darker shades for each layer, so you do not specify colors layer by layer.',
      'It sits between monochrome and multicolor: it conveys more than monochrome without competing for attention like multicolor, making it a reliable choice for lists and navigation.',
      'Use palette rendering when you need explicit colors per layer, and multicolor when the symbol’s built-in colors are appropriate.',
    ],
    aliases: ['hierarchical', 'hierarchical symbol'],
    states: {
      'primary layer': 'The symbol’s core element, drawn in the primary color.',
      'secondary / tertiary':
        'Background and supporting strokes, progressively lighter.',
    },
    apiTerms: {
      设置: 'Configuration',
      主色: 'Primary color',
    },
    prompt:
      'Use hierarchical rendering for the leading icons in a settings list and set the primary color to system blue, preserving the built-in depth. Do not draw two color variants of every icon.',
    pitfalls: [
      'If the primary color is too light, secondary layers can become nearly invisible; check contrast.',
      'Layer count is defined by the symbol, and not every symbol has pronounced depth.',
      'Do not apply opacity on top of hierarchical rendering; it flattens the layers.',
    ],
    confusable: {
      'palette-rendering':
        'Hierarchical takes one primary color and derives shades; palette requires a color for each layer.',
      'multicolor-rendering':
        'Multicolor uses the symbol’s built-in colors; hierarchical uses the primary color you provide.',
    },
  },
  'palette-rendering': {
    quote: 'Give the icon one color for the foreground and one for the background.',
    summary:
      'Assigns a color to each layer of a symbol: one for the foreground, one for the background, and additional colors according to the symbol’s layer count.',
    detail: [
      'A color for the foreground and a color for the background corresponds to palette rendering. You provide colors in layer order and the system applies them to the symbol.',
      'The difference from hierarchical is who chooses the shades: hierarchical derives them from one primary color, while palette uses the colors you specify for each layer.',
      'It is useful for brand-colored icons and stateful icons, such as charging with a different color for the bolt and the battery.',
    ],
    aliases: ['palette', 'paletteColors'],
    states: {
      'two colors': 'One color each for the foreground and background.',
      'three colors':
        'Some symbols have a third layer; provide colors in layer order.',
    },
    apiTerms: {
      SwiftUI: 'SwiftUI',
      UIKit: 'UIKit',
    },
    prompt:
      'Use palette rendering for a charging status icon: white for the foreground bolt and system green for the battery outline, using `foregroundStyle(.white, .green)`. Do not fill the entire icon with one color.',
    pitfalls: [
      'Color order corresponds to layer order; reversing it swaps foreground and background.',
      'When fewer colors are provided than layers, extra layers use the last color.',
      'Prepare separate colors for light and dark appearance.',
    ],
    confusable: {
      'hierarchical-rendering':
        'Hierarchical takes one primary color and derives shades; palette specifies colors per layer.',
      'multicolor-rendering':
        'Multicolor uses fixed built-in colors; palette lets you choose the colors.',
      'color-well':
        'Color well is a color-selection control; palette rendering is a way to color a symbol.',
    },
  },
  'multicolor-rendering': {
    quote: 'The Wi-Fi icon should have colors like the system one.',
    summary:
      'Uses a symbol’s built-in color scheme. Symbols such as Wi-Fi, battery, and cloud have predefined system colors.',
    detail: [
      '“Colored like the system” means multicolor: the symbol itself defines its colors, chosen by its designers in SF Symbols. You neither need nor can change them per layer.',
      'The advantage is an immediately system-native look; the limitation is lack of customization. To use brand colors, switch to palette rendering.',
      'Not every symbol has a multicolor treatment; the symbol library indicates which ones do.',
    ],
    aliases: ['multicolor', 'system colors'],
    states: {
      'system colors': 'The symbol’s built-in colors, which cannot be changed per layer.',
      'partially multicolor':
        'Only some layers have fixed colors; the rest follow the foreground color.',
    },
    apiTerms: {
      SwiftUI: 'SwiftUI',
      UIKit: 'UIKit',
    },
    prompt:
      'Use multicolor rendering for the Wi-Fi, battery, and cloud symbols in the status area so they keep their built-in system colors. Do not color each layer manually.',
    pitfalls: [
      'Not all symbols support multicolor; verify before using it.',
      'Multicolor symbols keep fixed colors in dark mode, so check their legibility against the background.',
      'Do not apply `foregroundStyle` over multicolor; it overrides the built-in colors.',
    ],
    confusable: {
      'palette-rendering':
        'Multicolor uses the symbol’s built-in colors; palette uses colors you specify.',
      'hierarchical-rendering':
        'Hierarchical derives shades from one primary color; multicolor uses several fixed colors.',
    },
  },
  'symbol-variant': {
    quote: 'The same icon should become filled when selected.',
    summary:
      'Toggles an outline variant of the same symbol: fill, slash, or an enclosing circle, square, or rectangle.',
    detail: [
      'Changing to a filled icon when selected does not require a different symbol; `symbolVariant` toggles variants of the same symbol while preserving its meaning.',
      'It is commonly tied to selection: `heart` when unselected and `heart.fill` when selected can be expressed with `.symbolVariant(.fill)` instead of choosing between two symbol names.',
      'Variants can also be set for an entire environment, such as making all symbols in a tab bar filled, without changing each one individually.',
    ],
    aliases: ['variant', 'fill variant', 'symbolVariant'],
    states: {
      none: 'The default outline form.',
      fill: 'The most common variant, often used for selection.',
      slash: 'Indicates off or unavailable.',
      'circle / square / rectangle': 'Adds an enclosing shape around the symbol.',
    },
    apiTerms: {
      变体: 'Variant',
      按环境: 'Environment-based',
    },
    prompt:
      'Switch Tab bar icons to the fill variant when selected using `symbolVariant(.fill)`, and use outlines when unselected. Do not prepare a separate set of PNG icons for selection.',
    pitfalls: [
      'Not every symbol has every variant; the library shows supported combinations.',
      'Variants can be combined (fill plus circle), but verify that the symbol supports the result.',
      '`symbolVariants` in the environment affects every symbol in the subtree; set its scope carefully.',
    ],
    confusable: {
      'symbol-name':
        'Symbol name identifies a different symbol; symbol variant toggles the outline of the same symbol.',
      'symbol-weight': 'Weight is stroke thickness; variant is outline form.',
    },
  },
  'symbol-effect': {
    quote: 'Make the icon bounce when I tap Favorite.',
    summary:
      'A system animation attached to a symbol: bounce, pulse, wiggle, breathe, replace, draw, and more.',
    detail: [
      'An icon that bounces is a symbol effect in iOS. The system implements the animation and reshapes the symbol according to its outline, with color transitions and no frame-by-frame assets required.',
      'Distinguish one-shot effects, such as a bounce on tap, from active effects that play continuously, such as a pulse while loading.',
      'The replace effect is specifically for switching symbols (`heart` to `heart.fill`); the system animates the outline transition, which looks much better than a hard cut.',
    ],
    aliases: ['symbolEffect', 'symbol animation'],
    states: {
      bounce: 'A one-shot effect commonly used for tap feedback.',
      pulse: 'Scales up and down continuously, suited to in-progress states.',
      wiggle: 'Moves side to side to draw attention.',
      replace: 'Transitions between two symbols instead of cutting abruptly.',
      draw: 'Draws the outline progressively, suited to completion states.',
    },
    apiTerms: {
      动效: 'Animation',
      替换过渡: 'Replace transition',
    },
    prompt:
      'Use `symbolEffect(.bounce, value: count)` for a one-shot bounce when the favorite button is tapped. Transition from `heart` to `heart.fill` with `contentTransition(.symbolEffect(.replace))`. Do not build a custom bounce with `scaleEffect`.',
    pitfalls: [
      'Continuous effects consume resources indefinitely; remove them when the task ends.',
      'Bounce requires a changing value (`value:`) to trigger; otherwise it will not play.',
      'Pair animations with haptic feedback; animation alone feels lightweight.',
    ],
    confusable: {
      'symbol-animation-trigger':
        'Symbol effect is the animation itself; trigger determines when it plays.',
      'variable-symbol':
        'Variable symbol changes shape with a value; symbol effect animates over time.',
    },
  },
  'variable-symbol': {
    quote: 'The volume icon should change with the volume level.',
    summary:
      'A symbol whose shape is driven by a value from 0 to 1. Symbols for volume, signal strength, and battery can change continuously as the value changes.',
    detail: [
      'A volume icon that changes with volume corresponds to a variable symbol: the symbol contains several layers, and a value from 0 to 1 determines which layers are visible.',
      'It provides continuous variation without preparing four separate images, and the system ensures smooth transitions between layers.',
      'It works only with symbols marked as variable in the SF Symbols library and is configured through `variableValue`.',
    ],
    aliases: ['variableValue', 'variable symbol'],
    states: {
      'variableValue 0': 'Shows only the base layer.',
      'variableValue 1': 'Shows all layers.',
      'animated change': 'Animates smoothly as the value changes.',
    },
    apiTerms: {
      取值: 'Value',
      驱动: 'Driving value',
    },
    apiNotes: {
      驱动: 'Drive the symbol with a value from 0 to 1, such as volume or signal strength.',
    },
    prompt:
      'Use the variable symbol `speaker.wave.3` for the icon to the right of the volume slider and bind `variableValue` to the current volume (0–1). Animate changes with the default transition. Do not prepare four PNGs for different volume levels.',
    pitfalls: [
      'Only symbols marked as variable support this behavior; passing a value to other symbols has no effect.',
      'The value range is 0–1; normalize values outside that range.',
      'Very frequent changes can make the animation jitter; throttle updates as needed.',
    ],
    confusable: {
      'symbol-effect':
        'Variable symbol changes shape in response to a value; symbol effect animates over time.',
      gauge:
        'Gauge is a control that displays a value; variable symbol is only an icon driven by a value.',
    },
  },
  'symbol-configuration': {
    quote: 'Set this group of icons to 20 pt, semibold, and one scale larger.',
    summary:
      'A bundle of symbol parameters such as weight, point size, scale, and color that can be applied consistently to a group of symbols.',
    detail: [
      '“Set them all to 20 pt semibold” maps to `SymbolConfiguration` in UIKit: configure once and reuse it instead of repeating parameters for every icon.',
      'In SwiftUI, the equivalent is a combination of `.font`, `.fontWeight`, and `.imageScale`. For consistency across screens, extract it into a modifier.',
      'Configurations can be merged: a base configuration plus local overrides, where the latter replace the earlier values.',
    ],
    aliases: ['SymbolConfiguration', 'UIImage.SymbolConfiguration'],
    states: {
      'point size': 'Specifies symbol size in points.',
      weight: 'The stroke weight step.',
      scale: 'Small, medium, or large.',
      'text style': 'Sizes symbols according to text styles such as body or caption.',
    },
    apiTerms: {
      配置: 'Configuration',
      合并: 'Merging',
    },
    prompt:
      'Use one SymbolConfiguration for all navigation bar icons: 20 pt, semibold, and large scale. Use 17 pt, regular, and medium scale for icons in lists. Do not specify different parameters for every icon.',
    pitfalls: [
      'Inconsistent icon parameters on the same screen are a leading cause of an unpolished interface.',
      'When merging configurations, later values override earlier ones; order matters.',
      'A `textStyle` configuration follows Dynamic Type; do not combine it with a fixed `pointSize`.',
    ],
    confusable: {
      'symbol-weight':
        'Weight is one item inside a configuration; symbol configuration is the complete parameter set.',
      'symbol-scale': 'Scale is one item inside a configuration.',
    },
  },
  'image-rendering-mode': {
    quote: 'Do not show this image in its original colors; use it as a template.',
    summary:
      'The two display modes for ordinary images: original preserves their colors, while template ignores color and uses only the alpha mask, tinted by the foreground color.',
    detail: [
      'Original versus template is image rendering mode, which is separate from symbol rendering mode: the former applies to arbitrary images, the latter to SF Symbols.',
      'Template mode treats the image as an alpha mask whose color comes entirely from code. It is the standard approach for dark mode adaptation and consistent icon tinting.',
      'A PNG icon that must change with the theme needs template mode; otherwise a bright, out-of-place icon appears in dark mode.',
    ],
    aliases: ['renderingMode', 'original / template', 'UIImage.RenderingMode'],
    states: {
      original: 'Preserves the image’s built-in colors.',
      template: 'Ignores color and tints the image with the foreground color.',
    },
    apiTerms: {
      SwiftUI: 'SwiftUI',
      UIKit: 'UIKit',
      着色: 'Tinting',
    },
    prompt:
      'Use template rendering for custom PNG tab bar icons and let their color follow `tabBarItem.tintColor`, adapting automatically in dark mode. Do not prepare separate light and dark images for every icon.',
    pitfalls: [
      'A PNG in original mode can stand out badly in dark mode.',
      'Template mode discards every color in the image, including brand colors.',
      'Only images with an alpha channel work as templates; a solid color block will not.',
    ],
    confusable: {
      'symbol-rendering-mode':
        'Symbol rendering mode provides four layered color treatments for symbols; image rendering mode chooses original or template for images.',
      'template-image':
        'Template image is an image already treated as a template; rendering mode is the setting that enables that behavior.',
    },
  },
  'template-image': {
    quote: 'This icon should change with the text color.',
    summary:
      'An image used as an alpha mask whose color comes from the foreground color. It suits icons that need to update with the theme.',
    detail: [
      'Following the text color is implemented with a template image: the system uses only the image’s shape, and the color comes from `foregroundStyle` or `tintColor`.',
      'It can look identical to monochrome rendering for SF Symbols, but the source differs: a template image is your own asset, while SF Symbols come from the system library.',
      'Prefer SF Symbols when possible; symbols support weight and animation, while images do not.',
    ],
    aliases: ['template', 'tinted image', 'mask image'],
    states: {
      tinted: 'Fills the shape with the foreground color.',
      'with alpha': 'The source image’s opacity determines the tint strength.',
      'dark mode': 'Changes color automatically between light and dark appearance.',
    },
    apiTerms: {
      设置模板: 'Template configuration',
      颜色: 'Color',
    },
    prompt:
      'Set the custom navigation bar icon (a PNG with alpha) as a template image so its color follows `.foregroundStyle(.primary)` and switches automatically in dark mode. Do not prepare separate images for light and dark appearance.',
    pitfalls: [
      'An image without an alpha channel becomes a solid block in template mode.',
      'Template images discard brand colors; use original mode when brand colors are required.',
      'Do not use template mode for multicolor icons; all colors are replaced by the tint.',
    ],
    confusable: {
      'image-rendering-mode':
        'Rendering mode is the setting; template image is the kind of image produced when that setting is enabled.',
      'sf-symbols':
        'SF Symbols is the system symbol library; template image is an asset you provide.',
    },
  },
  'app-icon': {
    quote: 'The rounded-square icon on the Home Screen.',
    summary:
      'The icon that represents the app on the Home Screen. The system applies the rounded squircle mask, so provide a single square source image.',
    detail: [
      'The system creates the rounded shape. It masks the submitted square image into a squircle, so do not bake rounded corners into the artwork.',
      'The app icon has variants for the main icon, notification badge, and Settings, but you only need one 1024 × 1024 square source image for the primary artwork.',
      'You can provide separate light, dark, and tinted icon variants.',
    ],
    aliases: ['AppIcon', 'launcher icon'],
    states: {
      light: 'The default appearance.',
      dark: 'The icon used in dark mode.',
      tinted: 'A monochrome version that follows the system accent color.',
      'squircle mask': 'The system applies a superellipse mask; do not draw rounded corners yourself.',
    },
    apiTerms: {
      资源: 'Asset',
      SwiftUI: 'SwiftUI',
    },
    apiNotes: {
      资源:
        'Use the AppIcon set in an asset catalog with a 1024 × 1024 square image.',
    },
    prompt:
      'Design an App icon with a 1024 × 1024 square image and no custom rounded corners; the system masks it into a squircle. Provide light and dark variants. Keep the main artwork inside the safe area with about 8% padding around it.',
    pitfalls: [
      'Drawing your own rounded corners can produce a white edge after the system masks the image.',
      'Artwork that reaches the edge can be clipped; keep the main subject inside the safe area.',
      'Do not put text in the icon; it becomes unreadable at small sizes.',
    ],
    confusable: {
      'icon-grid':
        'Icon grid is the size and padding specification for app icon artwork; App icon is the finished icon.',
      'sf-symbols':
        'SF Symbols are small interface symbols; App icon is the icon on the Home Screen.',
    },
  },
  'icon-grid': {
    quote: 'How large should the artwork be, and how much padding should it have?',
    summary:
      'The grid specification for drawing icons: how much space the artwork occupies, how much safe-area padding to leave, and which size to export.',
    detail: [
      'There is a standard answer for icon size: the icon grid defines the artwork bounds and safe area, and Apple’s template includes the keylines.',
      'Export one 1024 × 1024 image for the App Store. The system scales it as needed, so do not manually export a range of sizes.',
      'The grid makes a set of icons look optically consistent. Matching the visual size of the artwork matters more than matching canvas dimensions.',
    ],
    aliases: ['icon grid', 'safe area', 'icon size'],
    states: {
      canvas: 'A 1024 × 1024 square canvas.',
      'safe area': 'The artwork must remain inside the safe area with padding around it.',
      keyline: 'Reference lines for aligning circular, square, and other key shapes.',
    },
    apiTerms: {
      模板: 'Template',
      导出: 'Export',
    },
    apiNotes: {
      模板: 'Use the App Icon template in Apple Design Resources (Sketch or Figma).',
      导出: 'Export a 1024 × 1024 square PNG with no rounded corners.',
    },
    prompt:
      'Draw the icon using Apple’s icon grid template on a 1024 × 1024 canvas. Keep the artwork inside the safe area so circular and square shapes have matching optical size, and export a square image without rounded corners.',
    pitfalls: [
      'Icons must match in optical size; matching canvas dimensions is not enough.',
      'Do not fill the canvas with artwork; it will be clipped after masking.',
      'Do not export rounded corners or transparent edges.',
    ],
    confusable: {
      'app-icon':
        'App icon is the finished icon; icon grid is the specification used to draw it.',
      collection:
        'Collection is a grid container in the interface; icon grid is an icon design specification.',
    },
  },
  'glyph-vs-symbol': {
    quote: 'Is this icon a character in a font or a symbol from the library?',
    summary:
      'A glyph is a character shape in a font; a symbol is an icon with meaning. SF Symbols lets both follow the same typographic rules.',
    detail: [
      'Whether an icon counts as text has a clear answer in iOS: SF Symbols share the baseline, weight, and scaling rules of San Francisco, so they align naturally when mixed with text.',
      'Traditionally, icons are image assets, either bitmaps or vector paths, laid out separately from text. Symbols bring icons into the typographic system.',
      'Implementation still differs: glyphs come from a font file, while symbols come from the SF Symbols library. A custom symbol is a symbol you export yourself.',
    ],
    aliases: ['glyph', 'glyph vs symbol', 'font glyph'],
    states: {
      glyph: 'A character shape from a font that participates in text layout.',
      symbol: 'An icon with meaning that also participates in layout.',
      'bitmap icon':
        'A traditional icon that does not participate in layout and must be aligned manually.',
    },
    apiTerms: {
      符号: 'Symbol',
      自定义符号: 'Custom symbol',
    },
    prompt:
      'Use SF Symbols when mixing icons with text so they follow the text baseline, weight, and scale. Do not align bitmap icons manually.',
    pitfalls: [
      'Bitmap icons mixed with text often fail to align on the baseline, a common source of visual roughness.',
      'Export custom symbols to specification; otherwise weight and scaling will not match.',
      'Do not load SF Symbols as an ordinary font file.',
    ],
    confusable: {
      'symbol-name':
        'Symbol name is an identifier; glyph vs symbol concerns the relationship between glyphs and symbols.',
      'custom-symbol': 'Custom symbol is an exported symbol; a glyph comes from a font.',
    },
  },
  'custom-symbol': {
    quote: 'We want our brand icons to support the same system parameters.',
    summary:
      'Export your own vector artwork as a symbol with the SF Symbols app. Custom symbols support weight, scale, rendering modes, and animations like system symbols.',
    detail: [
      'To make brand icons support system parameters, export the vector artwork as a custom symbol with the specified layer structure. At runtime it behaves like an SF Symbol.',
      'Annotate each layer according to the SF Symbols template, including foreground, background, and path groups. Otherwise rendering modes and animations will not work.',
      'Once exported, a custom symbol is used exactly like a system symbol, and code no longer distinguishes between them.',
    ],
    aliases: ['custom symbol', 'custom SF Symbol', 'symbol export'],
    states: {
      'exported symbol': 'Exported as a symbol file according to the specification.',
      monochrome: 'Supports rendering modes like any other symbol.',
      'hierarchical / palette':
        'Supports layered coloring when exported with layers.',
    },
    apiTerms: {
      使用: 'Usage',
      导出工具: 'Export tool',
    },
    apiNotes: {
      导出工具: 'Use the export feature in the SF Symbols app on macOS.',
    },
    prompt:
      'Export the brand icon as a custom symbol using the SF Symbols template and layer structure. Use `Image("brand.symbol")` at runtime and support font weight and hierarchical rendering. Do not turn the brand icon into a PNG.',
    pitfalls: [
      'If the artwork is not exported with template layers, rendering modes and animations will not work.',
      'After export, verify on a device that weight and scaling match system symbols.',
      'Do not reuse a system symbol name for a custom symbol.',
    ],
    confusable: {
      'sf-symbols':
        'SF Symbols is the system library; custom symbol is one you export and add to it.',
      'glyph-vs-symbol':
        'A glyph comes from a font; custom symbol is an exported symbol file.',
    },
  },
  'symbol-animation-trigger': {
    quote: 'Animate the icon when loading finishes.',
    summary:
      'Determines when a symbol animation plays: once when a value changes, or continuously while active.',
    detail: [
      'The trigger determines when the animation runs. A symbol effect is only the animation; the value you provide determines when it plays.',
      'There are two approaches: inactive effects play once when a changing value updates, while active effects play continuously while `isActive` is true.',
      'A common mistake is setting `symbolEffect` without a value, which means the animation never plays.',
    ],
    aliases: ['trigger', 'symbolEffect value', 'one-shot animation'],
    states: {
      inactive: 'Plays once when the value changes.',
      active: 'Loops while `isActive` is true.',
      transition: 'Plays a transition when a symbol is replaced.',
    },
    apiTerms: {
      一次性: 'One-shot',
      持续: 'Continuous',
      切换过渡: 'Transition',
    },
    prompt:
      'Play a one-shot bounce when the Like button is tapped (`symbolEffect(.bounce, value: likeCount)`). While data is loading, keep the loading icon pulsing with `isActive: isLoading`, and stop after loading completes.',
    pitfalls: [
      'Without a value or `isActive`, `symbolEffect` will not animate.',
      'Continuous effects in lists can slow scrolling; limit their scope.',
      'Frequent value changes can retrigger the effect repeatedly; deduplicate updates.',
    ],
    confusable: {
      'symbol-effect':
        'Symbol effect is the animation itself; trigger is the condition that makes it play.',
      'symbol-variant':
        'Variant changes the symbol’s form; trigger controls when an animation plays.',
    },
  },
  'symbol-color': {
    quote: 'The icon should follow system blue and turn red when selected.',
    summary:
      'Ways to color a symbol: monochrome uses a foreground color directly, palette and hierarchical assign colors by layer, and multicolor uses system-provided colors.',
    detail: [
      'How to color an icon depends on its rendering mode: use `foregroundStyle` for monochrome, provide colors in order for hierarchical or palette, and supply no color for multicolor.',
      'Colors should come from semantic values (`.primary`, `.secondary`, or a brand color), not hard-coded hexadecimal values, which break dark mode.',
      'Changing color for state, such as gray when unselected and blue when selected, is a variation of the same symbol, not two different icons.',
    ],
    aliases: ['foregroundStyle', 'tintColor', 'icon color'],
    states: {
      'semantic color': '`.primary` and `.secondary` adapt automatically to light and dark appearance.',
      accent: 'Follows the system or brand accent color.',
      'state color': 'Uses separate colors for selected, warning, and destructive states.',
      'layer colors': 'Assigns colors by layer in palette mode.',
    },
    apiTerms: {
      单色: 'Monochrome',
      分层: 'Layered',
      强调色: 'Accent color',
    },
    prompt:
      'Use the `.secondary` semantic color for the favorite icon when unselected and the brand orange when selected. Use the same symbol with `symbolVariant(.fill)` for both states instead of preparing two images.',
    pitfalls: [
      'Hard-coded hexadecimal colors can become unreadable in dark mode.',
      'Applying a foreground color over a multicolor symbol overrides its system colors.',
      'Change the variant along with the color; a color change alone may not clearly indicate selection.',
    ],
    confusable: {
      'symbol-rendering-mode':
        'Rendering mode determines how many layers are colored; symbol color determines which colors are used.',
      'palette-rendering':
        'Palette is one rendering mode; symbol color is the color value supplied to it.',
    },
  },
}
