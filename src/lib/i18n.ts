import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import HttpBackend from 'i18next-http-backend'

// Language code normalization mapping (Optimized - removed Vietnamese)
const languageMapping: Record<string, string> = {
  'en': 'en',
  'en-US': 'en',
  'en-GB': 'en',
  'en-CA': 'en',
  'en-AU': 'en',
  'zh-CN': 'zh-CN',
  'zh-TW': 'zh-TW',
  'zh-HK': 'zh-TW',
  'zh-SG': 'zh-CN'
}

const getLanguageCode = (detectedLng: string): string => {
  const baseCode = detectedLng.split('-')[0] || detectedLng

  // Skip Vietnamese codes and fallback to English
  if (baseCode === 'vi' || detectedLng.startsWith('vi')) {
    return 'en'
  }

  return languageMapping[detectedLng] || languageMapping[baseCode] || baseCode
}

void i18n
  .use(HttpBackend) // Load translations using http
  .use(LanguageDetector) // Detect user language
  .use(initReactI18next) // Pass i18n instance to react-i18next
  .init({
    fallbackLng: 'en',
    debug: import.meta.env.DEV,

    // Supported languages - optimized without Vietnamese and duplicates
    supportedLngs: ['en', 'zh-CN', 'zh-TW'],

    // Clean language codes - strip region codes
    cleanCode: true,

    interpolation: {
      escapeValue: false, // React already escapes values
    },

    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },

    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      // Convert region-specific codes using the mapping function
      convertDetectedLanguage: getLanguageCode,
    },

    react: {
      useSuspense: true,
    },
  })

export default i18n
