/* ── Shared UI primitives ──────────────────────────────────────────────
 * Tag and SectionLabel are used across every page. Keep them here.
 *
 * SectionLabel props:
 *   animate {boolean} — wrap in scroll-reveal (use on Home page sections)
 *   mb      {number}  — marginBottom in px (default 24; Home uses 48)
 * ─────────────────────────────────────────────────────────────────── */

import { Reveal } from './Reveal'

export function Tag({ children, amber }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: '0.06em',
        padding: '3px 8px',
        border: `1px solid ${amber ? 'var(--amber-border)' : 'var(--border)'}`,
        color: amber ? 'var(--amber)' : 'var(--text-muted)',
        background: amber ? 'var(--amber-bg)' : 'transparent',
        borderRadius: 'var(--radius-sm)',
      }}
    >
      {children}
    </span>
  )
}

/* SectionHeading: the real <h2> for a section (Inter, large). Use it
 * instead of SectionLabel wherever the label is the section's title. */
export function SectionHeading({ children, id, animate = false, mb }) {
  const inner = (
    <h2 id={id} className="section-heading" style={mb != null ? { marginBottom: mb } : undefined}>
      <span className="section-slash" aria-hidden="true">//</span>{children}
    </h2>
  )
  return animate ? <Reveal y={10}>{inner}</Reveal> : inner
}

export function SectionLabel({ children, animate = false, mb = 24 }) {
  const inner = (
    <div
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginBottom: mb,
      }}
    >
      {children}
    </div>
  )

  return animate ? <Reveal y={10}>{inner}</Reveal> : inner
}
