import type { ReactNode } from 'react'

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode
  title: string
  description: ReactNode
  action?: ReactNode
}) {
  return (
    <section
      className="empty-state"
      style={{
        marginTop: 40,
        padding: '56px 24px',
        border: '1px dashed var(--ds-line-strong)',
        borderRadius: 'var(--ds-radius-lg)',
        background: 'var(--ds-surface-subtle)',
        textAlign: 'center',
      }}
    >
      {icon ? (
        <div
          className="empty-state-icon"
          aria-hidden
          style={{
            width: 44,
            height: 44,
            margin: '0 auto 18px',
            borderRadius: 'var(--ds-radius-md)',
            border: '1px solid var(--ds-line)',
            background: 'var(--ds-surface)',
            color: 'var(--ds-text-2)',
            display: 'grid',
            placeItems: 'center',
            boxShadow: 'var(--ds-shadow-xs)',
          }}
        >
          {icon}
        </div>
      ) : null}
      <h2 style={{ fontSize: 17, fontWeight: 650, lineHeight: 1.4, color: 'var(--ds-text)' }}>
        {title}
      </h2>
      <div
        style={{
          maxWidth: 460,
          margin: '6px auto 0',
          fontSize: 14,
          lineHeight: '23px',
          color: 'var(--ds-text-2)',
        }}
      >
        {description}
      </div>
      {action ? <div className="empty-state-action">{action}</div> : null}
    </section>
  )
}
