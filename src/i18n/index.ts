import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { resources } from './resources'

const saved =
  typeof window !== 'undefined' ? window.localStorage.getItem('ioshub:lang') : null

i18n.use(initReactI18next).init({
  resources,
  lng: saved === 'en' ? 'en' : 'zh-CN',
  fallbackLng: 'zh-CN',
  interpolation: { escapeValue: false },
})

export default i18n
