import { Link as RouterLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { pathIn } from '../seo/routes'

// A link to another page of the site, in the language on screen. Use it instead of
// the router's own Link, which would send a Spanish reader to the English page.
export default function Link({ to, ...props }) {
  const { i18n } = useTranslation()
  return <RouterLink to={pathIn(i18n.language, to)} {...props} />
}
