export const LANGUAGE_STORAGE_KEY = 'farmpulse_language'
export const DEFAULT_LANGUAGE = 'te'

export const SUPPORTED_LANGUAGES = [
  { code: 'te', label: 'తెలుగు', short: 'TE', locale: 'te-IN' },
  { code: 'hi', label: 'हिन्दी', short: 'HI', locale: 'hi-IN' },
  { code: 'en', label: 'English', short: 'EN', locale: 'en-IN' },
  { code: 'ta', label: 'தமிழ்', short: 'TA', locale: 'ta-IN' },
  { code: 'kn', label: 'ಕನ್ನಡ', short: 'KN', locale: 'kn-IN' },
  { code: 'ml', label: 'മലയാളം', short: 'ML', locale: 'ml-IN' },
  { code: 'mr', label: 'मराठी', short: 'MR', locale: 'mr-IN' },
  { code: 'gu', label: 'ગુજરાતી', short: 'GU', locale: 'gu-IN' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ', short: 'PA', locale: 'pa-IN' },
  { code: 'bn', label: 'বাংলা', short: 'BN', locale: 'bn-IN' },
]

export const VALID_LANGUAGE_CODES = new Set(SUPPORTED_LANGUAGES.map((item) => item.code))
export const LOCALE_BY_LANGUAGE = Object.fromEntries(
  SUPPORTED_LANGUAGES.map((item) => [item.code, item.locale])
)
