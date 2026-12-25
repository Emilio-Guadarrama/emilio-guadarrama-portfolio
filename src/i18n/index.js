import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'

// False while the pages are rendered to HTML at build time
const inBrowser = typeof window !== 'undefined'

// Spanish is a separate file, downloaded only by visitors who use it
let wanted
export async function setLanguage(lng) {
  wanted = lng
  if (!i18n.hasResourceBundle(lng, 'translation')) {
    const { default: texts } = await import('./es.json')
    i18n.addResourceBundle(lng, 'translation', texts)
  }
  // A newer choice made while the texts were downloading wins
  if (wanted === lng) await i18n.changeLanguage(lng)
}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en } },
  // src/main.jsx switches to the language of the address before the first render
  lng: 'en',
  // Texts are bundled, so be ready at once: hydration must not wait
  initAsync: false,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

if (inBrowser) {
  i18n.on('languageChanged', (lng) => { document.documentElement.lang = lng })
}

export default i18n
