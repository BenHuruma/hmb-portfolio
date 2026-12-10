import { isSupabaseConfigured, supabase } from './supabase'
import { DEFAULT_SITE_SETTINGS } from './defaultSettings'
import { DEFAULT_ACHIEVEMENT_CATEGORIES } from './achievementCategories'
import { DEFAULT_PORTFOLIO_SECTIONS } from './portfolioSections'
import type { SiteSettings } from './types'
import { withTimeout } from './withTimeout'
import { mergeSiteCopy } from './siteCopy'
import { isSupportedLanguage } from './locales'

const SETTINGS_REQUEST_TIMEOUT_MS = 12_000
const LAST_KNOWN_SETTINGS_KEY = 'hmb-portfolio-last-known-settings-v1'
export interface SettingsLoadResult { settings: SiteSettings; isFallback: boolean; error?: string }

function mapRow(data: Record<string, unknown>): SiteSettings {
  const categories = Array.isArray(data.achievement_categories) && data.achievement_categories.length ? data.achievement_categories as SiteSettings['achievement_categories'] : [...DEFAULT_ACHIEVEMENT_CATEGORIES]
  const rawAchievements = Array.isArray(data.achievements) ? data.achievements as SiteSettings['achievements'] : []
  const achievements = rawAchievements.map((item) => ({ ...item, category: item.category && categories.some((category) => category.id === item.category) ? item.category : 'blockchain' }))
  const rawSections = Array.isArray(data.portfolio_sections) ? data.portfolio_sections as SiteSettings['portfolio_sections'] : []
  const sections = rawSections.length ? rawSections : [...DEFAULT_PORTFOLIO_SECTIONS]
  return {
    ...DEFAULT_SITE_SETTINGS, ...data, site_copy: mergeSiteCopy(data.site_copy),
    default_language: isSupportedLanguage(data.default_language) ? data.default_language : 'fr',
    security_captcha_enabled: data.security_captcha_enabled !== false, security_honeypot_enabled: data.security_honeypot_enabled !== false,
    turnstile_site_key: typeof data.turnstile_site_key === 'string' ? data.turnstile_site_key : '', achievements,
    achievement_categories: categories, custom_pages: Array.isArray(data.custom_pages) ? data.custom_pages as SiteSettings['custom_pages'] : [],
    portfolio_sections: sections,
  } as SiteSettings
}

export function readLastKnownSettings(): SiteSettings | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(LAST_KNOWN_SETTINGS_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as Record<string, unknown>
    const requiredStrings = ['hero_name', 'hero_subtitle', 'hero_status', 'about_text', 'about_location', 'about_education', 'about_languages', 'about_email', 'skills_mastered', 'skills_progress', 'contact_email', 'contact_phone', 'contact_location', 'hero_photo_url', 'about_photo_url', 'linkedin_url', 'github_url', 'twitter_url', 'whatsapp_url']
    if (!requiredStrings.every((key) => typeof data[key] === 'string') || !Array.isArray(data.education_items) || !Array.isArray(data.achievements) || !data.site_copy || typeof data.site_copy !== 'object' || Array.isArray(data.site_copy)) return null
    return mapRow(data)
  } catch { return null }
}

export function writeLastKnownSettings(settings: SiteSettings): void {
  if (typeof window === 'undefined') return
  try { window.localStorage.setItem(LAST_KNOWN_SETTINGS_KEY, JSON.stringify(settings)) }
  catch (error) { console.warn('Unable to cache the latest Supabase portfolio settings.', error) }
}

export async function loadSettings(): Promise<SettingsLoadResult> {
  if (!isSupabaseConfigured) return { settings: readLastKnownSettings() ?? DEFAULT_SITE_SETTINGS, isFallback: true, error: 'Supabase n’est pas configuré.' }
  try {
    const { data, error } = await withTimeout(
      supabase.from('site_settings').select('id, site_copy, default_language, security_captcha_enabled, security_honeypot_enabled, turnstile_site_key, hero_name, hero_subtitle, hero_status, about_text, about_location, about_education, about_languages, about_email, skills_mastered, skills_progress, education_items, achievements, achievement_categories, custom_pages, portfolio_sections, contact_email, contact_phone, contact_location, hero_photo_url, about_photo_url, linkedin_url, github_url, twitter_url, whatsapp_url, updated_at').eq('id', 1).maybeSingle(),
      SETTINGS_REQUEST_TIMEOUT_MS, 'Le chargement des réglages a expiré.',
    )
    if (error) throw error
    if (!data) throw new Error('No settings found')
    const settings = mapRow(data); writeLastKnownSettings(settings)
    return { settings, isFallback: false }
  } catch (error) {
    console.warn('Supabase settings unavailable; using built-in portfolio content.', error)
    return { settings: readLastKnownSettings() ?? DEFAULT_SITE_SETTINGS, isFallback: true, error: error instanceof Error ? error.message : 'Lecture Supabase indisponible.' }
  }
}

export async function getSettings(): Promise<SiteSettings> { return (await loadSettings()).settings }
export async function updateSettings(settings: SiteSettings): Promise<void> {
  if (!isSupabaseConfigured) throw new Error('Supabase is not configured. Admin editing is unavailable.')
  const { data, error } = await supabase.from('site_settings').update({
    site_copy: settings.site_copy, default_language: settings.default_language,
    security_captcha_enabled: settings.security_captcha_enabled, security_honeypot_enabled: settings.security_honeypot_enabled,
    turnstile_site_key: settings.turnstile_site_key, hero_name: settings.hero_name, hero_subtitle: settings.hero_subtitle,
    hero_status: settings.hero_status, about_text: settings.about_text, about_location: settings.about_location, about_education: settings.about_education,
    about_languages: settings.about_languages, about_email: settings.about_email, skills_mastered: settings.skills_mastered, skills_progress: settings.skills_progress,
    education_items: settings.education_items, achievements: settings.achievements, achievement_categories: settings.achievement_categories,
    custom_pages: settings.custom_pages, portfolio_sections: settings.portfolio_sections,
    contact_email: settings.contact_email, contact_phone: settings.contact_phone, contact_location: settings.contact_location,
    hero_photo_url: settings.hero_photo_url, about_photo_url: settings.about_photo_url, linkedin_url: settings.linkedin_url,
    github_url: settings.github_url, twitter_url: settings.twitter_url, whatsapp_url: settings.whatsapp_url, updated_at: new Date().toISOString(),
  }).eq('id', 1).select('id').maybeSingle()
  if (error) throw error
  if (!data) throw new Error('Not authorized to update site settings')
  writeLastKnownSettings(settings)
}
