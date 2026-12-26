import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { TRANSLATIONS } from '../i18n/translations'
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  VALID_LANGUAGE_CODES,
} from '../i18n/languages'

const LanguageContext = createContext(null)

export { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, SUPPORTED_LANGUAGES }

function readInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (saved && VALID_LANGUAGE_CODES.has(saved)) {
      return saved
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return DEFAULT_LANGUAGE
}

function resolvePath(obj, path) {
  if (!obj || !path) return undefined
  return path
    .split('.')
    .reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj)
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => readInitialLanguage())

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
      // Ignore storage write errors
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language
    }
  }, [language])

  const setLanguage = useCallback((nextCode) => {
    if (VALID_LANGUAGE_CODES.has(nextCode)) {
      setLanguageState(nextCode)
    } else if (import.meta.env?.DEV) {
      console.warn(`[i18n] Unsupported language code ignored: "${nextCode}"`)
    }
  }, [])

  const copy = TRANSLATIONS[language] || TRANSLATIONS[DEFAULT_LANGUAGE]

  const t = useCallback(
    (keyPath, fallback) => {
      const value = resolvePath(TRANSLATIONS[language], keyPath)
      if (value !== undefined) return value

      if (import.meta.env?.DEV) {
        console.warn(`[i18n] Missing translation for "${language}.${keyPath}", falling back to English.`)
      }

      const enValue = resolvePath(TRANSLATIONS.en, keyPath)
      if (enValue !== undefined) return enValue
      return fallback !== undefined ? fallback : keyPath
    },
    [language]
  )

  const translateApiMessage = useCallback(
    (message) => {
      if (!message || language === 'en') return message
      const dict = TRANSLATIONS[language]?.apiErrors
      if (dict && dict[message]) {
        return dict[message]
      }
      return message
    },
    [language]
  )

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, copy, t, translateApiMessage }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
