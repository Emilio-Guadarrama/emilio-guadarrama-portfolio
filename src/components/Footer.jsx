import { useTranslation } from 'react-i18next'
import { GitHubIcon, LinkedInIcon, EmailIcon } from './icons'
import { useBrowserValue } from '../hooks/useBrowserValue'

/* global __BUILD_YEAR__ */ // set in vite.config.js

export default function Footer() {
  const { t } = useTranslation()
  // The prerendered page carries the build's year until the browser takes over
  const year = useBrowserValue(() => new Date().getFullYear(), __BUILD_YEAR__)

  return (
    <footer
      style={{
        borderTop: '1px solid #1a1a1a',
        padding: '40px 0',
        background: '#070707',
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        {/* Left: name + role */}
        <div>
          <div
            style={{
              fontWeight: 600,
              fontSize: 15,
              color: '#f0f0f0',
              marginBottom: 4,
            }}
          >
            Emilio Guadarrama
          </div>
          <div
            style={{
              fontSize: 13,
              color: '#8a8a8a',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {t('footer.role')}
          </div>
        </div>

        {/* Center: social links */}
        <div className="footer-icons" style={{ display: 'flex', gap: 4, alignItems: 'center', margin: '0 -12px' }}>
          <a
            href="mailto:emilio@emilioguadarrama.com"
            aria-label={t('footer.email')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 44,
              height: 44,
              color: '#8a8a8a',
              fontSize: 13,
              transition: 'color 0.15s ease',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#c8c8c8')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#8a8a8a')}
          >
            <EmailIcon />
          </a>
          <a
            href="https://github.com/Emilio-Guadarrama"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('footer.github')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 44,
              height: 44,
              color: '#8a8a8a',
              fontSize: 13,
              transition: 'color 0.15s ease',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#c8c8c8')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#8a8a8a')}
          >
            <GitHubIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/emilioguadarrama/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('footer.linkedin')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 44,
              height: 44,
              color: '#8a8a8a',
              fontSize: 13,
              transition: 'color 0.15s ease',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#c8c8c8')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#8a8a8a')}
          >
            <LinkedInIcon />
          </a>
        </div>

        {/* Right: copyright */}
        <div
          style={{
            fontSize: 12,
            color: '#8a8a8a',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {t('footer.copyright', { year })}
        </div>
      </div>
    </footer>
  )
}
