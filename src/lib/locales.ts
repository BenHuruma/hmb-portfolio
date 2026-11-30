export type Language = 'en' | 'fr'

export const SUPPORTED_LANGUAGES: Array<{ code: Language; nativeName: string; flag: string }> = [
  { code: 'fr', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'en', nativeName: 'English', flag: '🇬🇧' },
]

export function isSupportedLanguage(value: unknown): value is Language {
  return SUPPORTED_LANGUAGES.some((language) => language.code === value)
}
