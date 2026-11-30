import type { SiteSettings } from './types'
import { DEFAULT_SITE_SETTINGS } from './defaultSettings'
import { DEFAULT_ACHIEVEMENT_CATEGORIES } from './achievementCategories'
import { isSupportedLanguage } from './locales'

export function normalizeSiteSettings(value: SiteSettings): SiteSettings {
  const categories = Array.isArray(value.achievement_categories) && value.achievement_categories.length
    ? value.achievement_categories
    : [...DEFAULT_ACHIEVEMENT_CATEGORIES]
  return {
    ...DEFAULT_SITE_SETTINGS,
    ...value,
    achievement_categories: categories,
    achievements: (Array.isArray(value.achievements) ? value.achievements : []).map((item) => ({
      ...item,
      category: typeof item.category === 'string' && categories.some((category) => category.id === item.category)
        ? item.category
        : 'blockchain',
    })),
  }
}

export function mapSiteSettings(data: Record<string, unknown>): SiteSettings {
  const achievements = Array.isArray(data.achievements) ? data.achievements as SiteSettings['achievements'] : []
  const categories = Array.isArray(data.achievement_categories)
    ? data.achievement_categories as SiteSettings['achievement_categories']
    : [...DEFAULT_ACHIEVEMENT_CATEGORIES]
  const language = isSupportedLanguage(data.default_language) ? data.default_language : 'fr'
  return normalizeSiteSettings({
    ...DEFAULT_SITE_SETTINGS,
    ...data,
    default_language: language,
    achievements,
    achievement_categories: categories,
    site_copy: data.site_copy as SiteSettings['site_copy'] ?? DEFAULT_SITE_SETTINGS.site_copy,
  } as SiteSettings)
}
