import { useTranslation } from 'react-i18next'
import { focusTarget } from '../utils/focusTarget'

/* First focusable element on every page: lets keyboard users jump past the
 * navigation. Hidden until it receives focus. Handled in JS so the URL does
 * not pick up a #main-content hash. */
export default function SkipLink() {
  const { t } = useTranslation()

  function handleClick(e) {
    e.preventDefault()
    const main = document.getElementById('main-content')
    main?.scrollIntoView({ behavior: 'instant' })
    focusTarget(main)
  }

  return (
    <a href="#main-content" className="skip-link" onClick={handleClick}>
      {t('nav.skip')}
    </a>
  )
}
