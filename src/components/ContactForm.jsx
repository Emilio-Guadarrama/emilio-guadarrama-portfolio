// Terminal-style contact form, delivered by Formspree (free tier: 50 submissions a month)
import { Fragment, useState, useRef } from 'react'
import { flushSync } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'
import { Mail, MapPin } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './icons'
import { Reveal } from './Reveal'

const ENDPOINT = 'https://formspree.io/f/xpqoveeo'

const FIELDS = [
  { key: 'name',    type: 'text',     maxLength: 100,  autoComplete: 'name'  },
  { key: 'email',   type: 'email',    maxLength: 254,  autoComplete: 'email' },
  { key: 'message', type: 'textarea', maxLength: 5000 },
]

/* ── Contact info rows ─────────────────────────────────────────────── */
const contactInfo = [
  {
    Icon: Mail,
    label: 'emilio@emilioguadarrama.com',
    href: 'mailto:emilio@emilioguadarrama.com',
  },
  {
    Icon: LinkedInIcon,
    label: 'linkedin.com/in/emilioguadarrama',
    href: 'https://www.linkedin.com/in/emilioguadarrama/',
  },
  {
    Icon: GitHubIcon,
    label: 'github.com/Emilio-Guadarrama',
    href: 'https://github.com/Emilio-Guadarrama',
  },
  {
    Icon: MapPin,
    labelKey: 'contact.location',
    href: null,
  },
]

/* ── Blinking cursor ───────────────────────────────────────────────── */
function Cursor() {
  const still = useReducedMotion()
  return (
    <m.span
      animate={still ? undefined : { opacity: [1, 0, 1] }}
      transition={{ duration: 1, repeat: Infinity, ease: 'steps(1)' }}
      style={{
        display: 'inline-block',
        width: 7, height: 13,
        background: '#d8d8d8',
        verticalAlign: 'middle',
        marginLeft: 2,
      }}
    />
  )
}

/* ── Main component ────────────────────────────────────────────────── */
export default function ContactForm() {
  const { t } = useTranslation()
  const [form,   setForm]   = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})     // per field: 'required' | 'email'
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [focused, setFocused] = useState(null)
  const [open, setOpen] = useState(false) // phones only: the form starts closed
  const refocusName = useRef(false) // set by "New message"

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const { elements } = e.currentTarget
    const data = {
      name:    form.name.trim(),
      email:   form.email.trim(),
      message: form.message.trim(),
    }
    // Our own checks (the form has noValidate), so the messages follow the site's language
    const found = {}
    for (const { key } of FIELDS) {
      if (!data[key]) found[key] = 'required'
    }
    if (data.email && elements.email.validity.typeMismatch) found.email = 'email'
    const first = FIELDS.find(({ key }) => found[key])
    // Draw the messages before moving focus, so a screen reader reads them with the field
    flushSync(() => setErrors(found))
    if (first) {
      elements[first.key].focus()
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          _replyto: data.email,
          _subject: `Portfolio contact from ${data.name}`,
          // Spam trap: people never see this field, so Formspree drops what fills it
          _gotcha: elements._gotcha.value,
        }),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" style={{ padding: '96px 0', borderTop: '1px solid #1a1a1a' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <Reveal y={10}>
          <h2 className="section-heading" style={{ marginBottom: 48 }}>
            {t('contact.getInTouch')}
          </h2>
        </Reveal>

        {/* Two-column layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
            gap: 48,
            alignItems: 'start',
          }}
          className="contact-form-grid"
        >

          {/* Phones: the contact links show at once, the form opens on request */}
          <button
            type="button"
            className="hero-btn hero-btn-secondary contact-toggle"
            aria-expanded={open}
            aria-controls="contact-panel"
            onClick={() => setOpen((o) => !o)}
          >
            {t(open ? 'contact.closeForm' : 'contact.openForm')}
          </button>

          {/* ── Left: Terminal form panel */}
          <div id="contact-panel" className={`contact-panel${open ? ' is-open' : ''}`}>
          <Reveal>
            <div style={{
              border: '1px solid #242424',
              background: '#0a0a0a',
              overflow: 'hidden',
              borderRadius: 'var(--radius-md)',
            }}>
              {/* Terminal chrome */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '10px 14px',
                borderBottom: '1px solid #1a1a1a',
                background: '#0d0d0d',
              }}>
                {/* Traffic-light dots */}
                {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => (
                  <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.85 }} />
                ))}
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12, color: '#8a8a8a',
                  letterSpacing: '0.1em', marginLeft: 8,
                }}>
                  {t('contact.terminal.title')}
                </span>
              </div>

              {/* Announces progress; stays mounted so changes are read out */}
              <div role="status" className="sr-only">
                {status === 'idle' ? '' : t(`contact.status.${status}`)}
              </div>

              {/* Form body */}
              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  /* ── Success state */
                  <m.div
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ padding: '32px 20px', minHeight: 320 }}
                  >
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12, color: '#d8d8d8', lineHeight: 2,
                    }}>
                      <div style={{ color: '#8a8a8a' }}>$ transmit --status</div>
                      <div>{t('contact.terminal.received')}</div>
                      <div>{t('contact.terminal.routing', { email: 'emilio@emilioguadarrama.com' })}</div>
                      <div style={{ marginTop: 16, color: '#d8d8d8' }}>
                        {t('contact.terminal.sent')} <Cursor />
                      </div>
                      <button
                        // The submit button is gone, so give keyboard users a place to be
                        autoFocus
                        type="button"
                        onClick={() => { refocusName.current = true; setStatus('idle') }}
                        style={{
                          marginTop: 24,
                          background: 'none', border: '1px solid #242424',
                          padding: '6px 14px',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 12, color: '#8a8a8a', cursor: 'pointer',
                          letterSpacing: '0.08em',
                          transition: 'color 0.15s ease, border-color 0.15s ease',
                          borderRadius: 'var(--radius-sm)',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = '#d8d8d8'; e.currentTarget.style.borderColor = '#3a3a3a' }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = '#8a8a8a'; e.currentTarget.style.borderColor = '#242424' }}
                      >
                        {t('contact.terminal.newMessage')}
                      </button>
                    </div>
                  </m.div>
                ) : (
                  /* ── Form */
                  <m.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    noValidate
                    style={{ padding: '4px 0 0' }}
                  >
                    <div className="sr-only" aria-hidden="true">
                      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                    </div>
                    {FIELDS.map((field, i) => {
                      const isFocused = focused === field.key
                      const hasVal    = form[field.key].length > 0
                      const error     = errors[field.key]
                      const errorId   = `contact-${field.key}-error`
                      return (
                        <div
                          key={field.key}
                          style={{
                            borderBottom: i < FIELDS.length - 1 ? '1px solid #1a1a1a' : 'none',
                            padding: '8px 20px',
                            background: isFocused ? '#0f0f0f' : 'transparent',
                            transition: 'background 0.12s ease',
                          }}
                        >
                          {/* Prompt label */}
                          <label htmlFor={`contact-${field.key}`} style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 12,
                            color: isFocused || hasVal ? '#d8d8d8' : '#8a8a8a',
                            letterSpacing: '0.06em',
                            marginBottom: 6,
                            display: 'flex', alignItems: 'center', gap: 6,
                            transition: 'color 0.15s ease',
                          }}>
                            <span aria-hidden="true" style={{ color: isFocused ? '#d8d8d8' : '#242424' }}>›</span>
                            {t(`contact.terminal.vars.${field.key}`)}:
                            <span className="sr-only">{t(`contact.fields.${field.key}`)}</span>
                          </label>

                          {/* Input */}
                          {field.type === 'textarea' ? (
                            <textarea
                              id={`contact-${field.key}`}
                              className="contact-input"
                              name={field.key}
                              value={form[field.key]}
                              onChange={handleChange}
                              onFocus={() => setFocused(field.key)}
                              onBlur={() => setFocused(null)}
                              placeholder={t(`contact.terminal.placeholders.${field.key}`)}
                              rows={5}
                              required
                              maxLength={field.maxLength}
                              aria-invalid={error ? true : undefined}
                              aria-describedby={error ? errorId : undefined}
                              style={{
                                width: '100%',
                                background: 'none', border: 'none',
                                padding: '6px 0',
                                resize: 'none',
                                fontFamily: "'JetBrains Mono', monospace",
                                color: '#f0f0f0', lineHeight: 1.7,
                                caretColor: '#d8d8d8',
                              }}
                            />
                          ) : (
                            <input
                              id={`contact-${field.key}`}
                              className="contact-input"
                              ref={field.key === 'name' ? (el) => {
                                if (el && refocusName.current) { refocusName.current = false; el.focus() }
                              } : undefined}
                              name={field.key}
                              type={field.type}
                              autoComplete={field.autoComplete}
                              value={form[field.key]}
                              onChange={handleChange}
                              onFocus={() => setFocused(field.key)}
                              onBlur={() => setFocused(null)}
                              placeholder={t(`contact.terminal.placeholders.${field.key}`)}
                              required
                              maxLength={field.maxLength}
                              aria-invalid={error ? true : undefined}
                              aria-describedby={error ? errorId : undefined}
                              style={{
                                width: '100%',
                                background: 'none', border: 'none',
                                padding: '13px 0', margin: '-7px 0',
                                fontFamily: "'JetBrains Mono', monospace",
                                color: '#f0f0f0',
                                caretColor: '#d8d8d8',
                              }}
                            />
                          )}
                          {error && (
                            <div id={errorId} className="contact-error">
                              {t(`contact.terminal.errors.${error}`)}
                            </div>
                          )}
                        </div>
                      )
                    })}

                    {/* Submit */}
                    <div style={{ padding: '16px 20px', borderTop: '1px solid #1a1a1a' }}>
                      {status === 'error' && (
                        <div style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 12, color: '#c8c8c8', marginBottom: 12,
                          letterSpacing: '0.04em',
                        }}>
                          {t('contact.terminal.failed')}
                        </div>
                      )}
                      <SubmitButton sending={status === 'sending'} />
                    </div>
                  </m.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
          </div>

          {/* ── Right: Contact info */}
          <Reveal delay={0.12}>
            <div style={{ display: 'flex', flexDirection: 'column', paddingTop: 8 }}>
              {contactInfo.map(({ Icon, label, labelKey, href }, i) => (
                <ContactInfoRow
                  key={i}
                  Icon={Icon}
                  label={labelKey ? t(labelKey) : label}
                  href={href}
                  isLast={i === contactInfo.length - 1}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>

    </section>
  )
}

/* ── Contact info row ──────────────────────────────────────────────── */
function ContactInfoRow({ Icon, label, href, isLast }) {
  const [hovered, setHovered] = useState(false)

  const inner = (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 16,
      padding: '20px 0',
      borderBottom: isLast ? 'none' : '1px solid #1a1a1a',
    }}>
      <div style={{ width: 16, flexShrink: 0, display: 'flex', justifyContent: 'center' }}>
        <Icon size={16} color={hovered ? '#c8c8c8' : '#8a8a8a'} strokeWidth={1.75} />
      </div>
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 13,
        color: hovered ? '#f0f0f0' : '#c8c8c8',
        letterSpacing: '0.01em', lineHeight: 1.4,
        minWidth: 0, overflowWrap: 'anywhere', // the longest address wraps on 320 px phones
        transition: 'color 0.15s ease',
      }}>
        {/* On the narrowest phones an address breaks after a slash, not inside a name */}
        {label.split(/(?<=\/)/).map((part, i) => <Fragment key={i}>{i > 0 && <wbr />}{part}</Fragment>)}
      </span>
    </div>
  )

  if (!href) return inner

  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      style={{ textDecoration: 'none', display: 'block' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {inner}
    </a>
  )
}

/* ── Submit button ─────────────────────────────────────────────────── */
function SubmitButton({ sending }) {
  const { t } = useTranslation()
  const [hovered, setHovered] = useState(false)
  return (
    <button
      type="submit"
      // aria-disabled keeps keyboard focus on the button while sending
      aria-disabled={sending}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        background: hovered && !sending ? '#141414' : 'transparent',
        border: `1px solid ${hovered && !sending ? '#3a3a3a' : '#242424'}`,
        padding: '13px 20px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12, fontWeight: 500,
        color: sending ? '#8a8a8a' : hovered ? '#f0f0f0' : '#d8d8d8',
        letterSpacing: '0.1em',
        cursor: sending ? 'not-allowed' : 'pointer',
        transition: 'background 0.12s ease, border-color 0.12s ease, color 0.12s ease',
        borderRadius: 'var(--radius-sm)',
      }}
    >
      {sending ? (
        <>
          <m.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            ›_
          </m.span>
          {t('contact.terminal.sending')}
        </>
      ) : (
        t('contact.terminal.submit')
      )}
    </button>
  )
}
