import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import he from './locales/he.json'
import en from './locales/en.json'
import ar from './locales/ar.json'

export type Language = 'he' | 'en' | 'ar'
export const RTL_LANGS: Language[] = ['he', 'ar']

const savedLang = (localStorage.getItem('lang') as Language) || 'he'

i18n.use(initReactI18next).init({
  resources: {
    he: { translation: he },
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: savedLang,
  fallbackLng: 'he',
  interpolation: { escapeValue: false },
})

export function setLanguage(lang: Language) {
  i18n.changeLanguage(lang)
  localStorage.setItem('lang', lang)
  const dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr'
  document.documentElement.lang = lang
  document.documentElement.dir = dir
}

const initDir = RTL_LANGS.includes(savedLang) ? 'rtl' : 'ltr'
document.documentElement.lang = savedLang
document.documentElement.dir = initDir

export default i18n
