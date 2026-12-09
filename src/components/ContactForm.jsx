/**
 * Contact section: email first (send or copy), then a plain message form.
 *
 * Email delivery via Formspree (free tier — 50 submissions/month).
 * Setup:
 *   1. Go to https://formspree.io → New Form → set email to emilio.guadarrama@outlook.com
 *   2. Copy the form ID (e.g. "xkgwlrpb") from the endpoint URL
 *   3. Replace FORMSPREE_ID below with your actual ID
 */

import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MapPin, Copy, Check, FileText } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './icons'
import { Reveal } from './Reveal'

const FORMSPREE_ID = 'xpqoveeo' // ← replace with your Formspree form ID
const ENDPOINT     = `https://formspree.io/f/${FORMSPREE_ID}`
const EMAIL        = 'emilio.guadarrama@outlook.com'

/* ── Main component ────────────────────────────────────────────────── */
export default function ContactForm() {
  const { t, i18n } = useTranslation()
  const [form,   setForm]   = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const refocusName = useRef(false) // set by "Write another message"

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name:    form.name,
          email:   form.email,
          message: form.message,
          _replyto: form.email,
          _subject: `Portfolio contact from ${form.name}`,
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

  const fields = [
    { key: 'name',    type: 'text',     autoComplete: 'name'  },
    { key: 'email',   type: 'email',    autoComplete: 'email' },
    { key: 'message', type: 'textarea' },
  ]

  const cvHref = i18n.language === 'es' ? '/brand_assets/Resume_Spanish.pdf' : '/brand_assets/Resume_English.pdf'

  return (
    <section id="contact" style={{ padding: '96px 0', borderTop: '1px solid #1a1a1a' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>

        <Reveal y={10}>
          <h2 className="section-heading" style={{ marginBottom: 12 }}>
            {t('contact.getInTouch')}
          </h2>
          <p style={{ fontSize: 16, color: '#c8c8c8', lineHeight: 1.6, marginBottom: 40, maxWidth: '60ch' }}>
            {t('contact.intro')}
          </p>
        </Reveal>

        <div className="contact-grid">

          {/* ── Left: email first, then the other ways to reach me */}
          <Reveal>
            <div>
              <a href={`mailto:${EMAIL}`} className="contact-email">{EMAIL}</a>
              <div className="contact-email-actions">
                <a href={`mailto:${EMAIL}`} className="hero-btn hero-btn-primary">
                  <Mail size={16} aria-hidden="true" /> {t('contact.emailMe')}
                </a>
                <CopyEmailButton label={t('contact.copyEmail')} doneLabel={t('contact.copied')} />
              </div>

              <ul className="contact-list">
                <li>
                  <a href="https://www.linkedin.com/in/emilioguadarrama/" target="_blank" rel="noopener noreferrer" className="contact-row">
                    <span className="contact-icon"><LinkedInIcon size={15} /></span>
                    linkedin.com/in/emilioguadarrama
                  </a>
                </li>
                <li>
                  <a href="https://github.com/Emilio-Guadarrama" target="_blank" rel="noopener noreferrer" className="contact-row">
                    <span className="contact-icon"><GitHubIcon size={15} /></span>
                    github.com/Emilio-Guadarrama
                  </a>
                </li>
                <li>
                  <a href={cvHref} target="_blank" rel="noopener noreferrer" className="contact-row">
                    <span className="contact-icon"><FileText size={15} strokeWidth={1.75} aria-hidden="true" /></span>
                    {t('contact.cv')}
                  </a>
                </li>
                <li>
                  <div className="contact-row is-static">
                    <span className="contact-icon"><MapPin size={15} strokeWidth={1.75} aria-hidden="true" /></span>
                    {t('contact.location')}
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* ── Right: message form */}
          <Reveal delay={0.12}>
            <div className="contact-card">
              <h3 className="subheading" style={{ marginBottom: 20 }}>{t('contact.form.title')}</h3>

              {/* Announces progress; stays mounted so changes are read out */}
              <div role="status" className="sr-only">
                {status === 'idle' ? '' : t(`contact.status.${status}`)}
              </div>

              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div key="sent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ minHeight: 280 }}>
                    <p style={{ fontSize: 18, fontWeight: 600, color: '#f0f0f0', marginBottom: 24 }}>{t('contact.form.sent')}</p>
                    <button
                      // The submit button is gone, so give keyboard users a place to be
                      autoFocus
                      type="button"
                      className="hero-btn hero-btn-secondary"
                      onClick={() => { refocusName.current = true; setStatus('idle') }}
                    >
                      {t('contact.form.newMessage')}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit}>
                    {fields.map((field) => (
                      <div key={field.key} className="contact-field">
                        <label htmlFor={`contact-${field.key}`} className="contact-label">
                          {t(`contact.form.labels.${field.key}`)}
                        </label>
                        {field.type === 'textarea' ? (
                          <textarea
                            id={`contact-${field.key}`}
                            className="contact-input"
                            name={field.key}
                            value={form[field.key]}
                            onChange={handleChange}
                            rows={5}
                            required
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
                            required
                          />
                        )}
                      </div>
                    ))}

                    {status === 'error' && (
                      <p role="alert" style={{ fontSize: 14, color: '#f0f0f0', marginBottom: 12 }}>
                        {t('contact.form.failed')}
                      </p>
                    )}
                    <button
                      type="submit"
                      // aria-disabled keeps keyboard focus on the button while sending
                      aria-disabled={status === 'sending'}
                      className="hero-btn hero-btn-secondary contact-submit"
                    >
                      {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ── Copy-email button: copies the address, confirms for 2 s ──────── */
function CopyEmailButton({ label, doneLabel }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      // Older browsers: fall back to a hidden textarea
      const ta = document.createElement('textarea')
      ta.value = EMAIL
      ta.setAttribute('readonly', '')
      ta.style.position = 'absolute'; ta.style.left = '-9999px'
      document.body.appendChild(ta); ta.select()
      try { document.execCommand('copy') } finally { ta.remove() }
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button type="button" onClick={copy} className="hero-btn hero-btn-secondary" aria-live="polite">
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      {copied ? doneLabel : label}
    </button>
  )
}
