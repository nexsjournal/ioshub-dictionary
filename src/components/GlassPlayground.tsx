/**
 * Liquid Glass 词条详情页里的可调参实验室：
 * 背后放一张彩色条纹 + 文字的"可折射背景"，前面一块真正的 LiquidGlass，
 * 拖滑杆改 bezel / ior / 色散 / 高光，直观看到折射与高光怎么变。
 */
import { useState } from 'react'
import { LiquidGlass, supportsSvgBackdrop } from './LiquidGlass'
import { useLocale } from '../lib/useLocale'

const STRIPES =
  'repeating-linear-gradient(115deg, #f75c03 0 14px, #ffd8bf 14px 28px, #1f2937 28px 42px, #fff3e8 42px 56px)'

export function GlassPlayground() {
  const { t } = useLocale()
  const [bezel, setBezel] = useState(22)
  const [ior, setIor] = useState(1.5)
  const [dispersion, setDispersion] = useState(0.08)
  const [specular, setSpecular] = useState(0.55)
  const [blur, setBlur] = useState(6)
  const [radius, setRadius] = useState(28)

  const svgOk = supportsSvgBackdrop()

  return (
    <section style={{ marginTop: 32 }}>
      <h2 className="section-title">{t('glass.title')}</h2>
      <div
        style={{
          position: 'relative',
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid var(--ds-line)',
        }}
      >
        <div
          style={{
            position: 'relative',
            minHeight: 220,
            padding: 28,
            display: 'grid',
            placeItems: 'center',
            background: STRIPES,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              placeItems: 'center',
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: 'rgba(255,255,255,.92)',
              textShadow: '0 2px 12px rgba(0,0,0,.25)',
              userSelect: 'none',
            }}
          >
            Liquid Glass
          </div>
          <LiquidGlass
            radius={radius}
            bezel={bezel}
            ior={ior}
            dispersion={dispersion}
            specular={specular}
            blur={blur}
            interactive
            style={{ width: 'min(420px, 86%)', height: 84 }}
          >
            <div
              style={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 18,
                fontSize: 15,
                fontWeight: 600,
                color: '#18181b',
              }}
            >
              <span>{t('glass.refraction')}</span>
              <span>·</span>
              <span>{t('glass.dispersion')}</span>
              <span>·</span>
              <span>{t('glass.specular')}</span>
              <span>·</span>
              <span>{t('glass.spring')}</span>
            </div>
          </LiquidGlass>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '14px 20px',
            padding: '16px 18px',
            background: 'var(--ds-surface)',
            borderTop: '1px solid var(--ds-line)',
          }}
        >
          <Slider label={t('glass.bezel')} value={bezel} min={4} max={48} step={1} unit="px" onChange={setBezel} />
          <Slider label={t('glass.ior')} value={ior} min={1.1} max={2.2} step={0.05} onChange={setIor} />
          <Slider label={t('glass.dispersionControl')} value={dispersion} min={0} max={0.2} step={0.01} onChange={setDispersion} />
          <Slider label={t('glass.specularControl')} value={specular} min={0} max={1} step={0.05} onChange={setSpecular} />
          <Slider label={t('glass.blur')} value={blur} min={0} max={24} step={1} unit="px" onChange={setBlur} />
          <Slider label={t('glass.radius')} value={radius} min={0} max={42} step={1} unit="px" onChange={setRadius} />
        </div>
      </div>
      <p style={{ fontSize: 13, color: 'var(--ds-text-2)', marginTop: 10 }}>
        {svgOk ? t('glass.svgActive') : t('glass.fallback')}
      </p>
    </section>
  )
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit = '',
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  unit?: string
  onChange: (v: number) => void
}) {
  return (
    <label style={{ display: 'grid', gap: 6, fontSize: 12.5, color: 'var(--ds-text-2)' }}>
      <span style={{ display: 'flex', justifyContent: 'space-between' }}>
        {label}
        <b style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--ds-text)' }}>
          {value}
          {unit}
        </b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ accentColor: 'var(--ds-accent)', width: '100%' }}
      />
    </label>
  )
}
