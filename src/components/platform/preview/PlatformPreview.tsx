import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Moon, RotateCcw, Sun } from 'lucide-react'
import type {
  AndroidSkin,
  LocalizedPlatformEntry,
  PlatformDemoScenario,
} from '../../../platforms/types'
import { AndroidScenario } from './AndroidScenario'
import { HarmonyScenario } from './HarmonyScenario'

const DESIGN_WIDTH = 360
const FULL_HEIGHT = 610
const COMPACT_HEIGHT = 322

export function PlatformPreview({
  entry,
  skin,
  theme,
  compact = false,
  variantId,
  stateId,
}: {
  entry: LocalizedPlatformEntry
  skin: AndroidSkin
  theme: 'light' | 'dark'
  compact?: boolean
  variantId?: string
  stateId?: string
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(compact ? 0.78 : 1)
  const effectiveSkin = entry.skins?.[0] ?? skin
  const height = compact ? COMPACT_HEIGHT : FULL_HEIGHT
  const selectedVariant = variantId ?? entry.demo.initialVariant ?? entry.variants[0]?.id ?? ''
  const selectedState =
    stateId ?? entry.demo.initialState ?? entry.states[0]?.id ?? 'default'

  useLayoutEffect(() => {
    const host = hostRef.current
    if (!host) return
    const measure = () => {
      const width = host.clientWidth
      if (width) setScale(Math.min(compact ? 1 : 1.35, width / DESIGN_WIDTH))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(host)
    return () => observer.disconnect()
  }, [compact])

  return (
    <div
      ref={hostRef}
      className="platform-preview"
      data-compact={compact || undefined}
      style={{ height: Math.round(height * scale) }}
      aria-hidden={compact || undefined}
    >
      <div
        className="platform-preview-device"
        inert
        data-platform={entry.platform}
        data-skin={effectiveSkin}
        data-theme={theme}
        data-state={selectedState}
        style={{
          width: DESIGN_WIDTH,
          height,
          transform: `translateX(-50%) scale(${scale})`,
        }}
        role={compact ? undefined : 'img'}
        aria-label={compact ? undefined : entry.name}
      >
        <div className="ad-device-buttons" aria-hidden />
        <div className="ad-device-screen">
          {entry.platform === 'harmony' ? (
            <HarmonyScenario
              entry={entry}
              variant={selectedVariant}
              state={selectedState}
              compact={compact}
            />
          ) : (
            <AndroidScenario
              entry={entry}
              skin={effectiveSkin}
              variant={selectedVariant}
              state={selectedState}
              compact={compact}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export function PlatformLiveDemo({
  entry,
  skin,
  theme: siteTheme,
  labels,
}: {
  entry: LocalizedPlatformEntry
  skin: AndroidSkin
  theme: 'light' | 'dark'
  labels: {
    variant: string
    state: string
    light: string
    dark: string
    reset: string
    note: string
  }
}) {
  const [variantId, setVariantId] = useState(
    entry.demo.initialVariant ?? entry.variants[0]?.id ?? '',
  )
  const [stateId, setStateId] = useState(
    entry.demo.initialState ?? entry.states[0]?.id ?? 'default',
  )
  const [theme, setTheme] = useState<'light' | 'dark'>(
    entry.demo.initialTheme ?? siteTheme,
  )
  const selectedState = stateId === 'dynamic-light' || stateId === 'dynamic-dark'
    ? `dynamic-${theme}`
    : stateId

  useEffect(() => {
    setVariantId(entry.demo.initialVariant ?? entry.variants[0]?.id ?? '')
    setStateId(entry.demo.initialState ?? entry.states[0]?.id ?? 'default')
    setTheme(entry.demo.initialTheme ?? siteTheme)
  }, [
    entry.id,
    entry.demo.initialVariant,
    entry.demo.initialState,
    entry.demo.initialTheme,
    entry.states,
    siteTheme,
  ])

  const selectVariant = (variant: string) => {
    setVariantId(variant)
    if (entry.demo.scenario === 'checkbox') setStateId(variant)
  }

  const selectState = (state: string) => {
    setStateId(state)
    if (state === 'dynamic-dark') setTheme('dark')
    if (state === 'dynamic-light') setTheme('light')
    if (entry.demo.scenario === 'checkbox' && entry.variants.some((item) => item.id === state)) {
      setVariantId(state)
    }
  }

  const reset = () => {
    setVariantId(entry.demo.initialVariant ?? entry.variants[0]?.id ?? '')
    setStateId(entry.demo.initialState ?? entry.states[0]?.id ?? 'default')
    setTheme(entry.demo.initialTheme ?? siteTheme)
  }

  return (
    <div className="platform-live-demo">
      <div className="platform-demo-controls">
        {entry.variants.length > 1 ? (
          <div className="platform-control-group" role="group" aria-label={labels.variant}>
            <span>{labels.variant}</span>
            <div className="platform-control-options">
              {entry.variants.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  data-active={variant.id === variantId || undefined}
                  onClick={() => selectVariant(variant.id)}
                >
                  {variant.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        <div className="platform-control-group" role="group" aria-label={labels.state}>
          <span>{labels.state}</span>
          <div className="platform-control-options">
            {entry.states.map((state) => (
              <button
                key={state.id}
                type="button"
                data-active={state.id === selectedState || undefined}
                onClick={() => selectState(state.id)}
              >
                {state.label}
              </button>
            ))}
          </div>
        </div>
        <div className="platform-demo-toolbar">
          <button
            type="button"
            onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
            aria-label={theme === 'light' ? labels.dark : labels.light}
            title={theme === 'light' ? labels.dark : labels.light}
          >
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <button type="button" onClick={reset} aria-label={labels.reset} title={labels.reset}>
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
      <PlatformPreview
        entry={entry}
        skin={skin}
        theme={theme}
        variantId={variantId}
        stateId={selectedState}
      />
      <p className="platform-demo-note">{labels.note}</p>
    </div>
  )
}

export function scenarioLabel(scenario: PlatformDemoScenario) {
  return scenario.replace(/-/g, ' ')
}
