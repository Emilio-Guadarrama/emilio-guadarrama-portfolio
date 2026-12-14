import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import es from './es.json'

// False while the home page is rendered to HTML at build time
const inBrowser = typeof window !== 'undefined'

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: (inBrowser && localStorage.getItem('lang')) || 'en',
  // Texts are bundled, so be ready at once: hydration must not wait
  initAsync: false,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

if (inBrowser) {
  document.documentElement.lang = i18n.language

  i18n.on('languageChanged', (lng) => {
    localStorage.setItem('lang', lng)
    document.documentElement.lang = lng
  })
}

export default i18n
