import { useEffect, useRef, useState } from 'react'
import { SUPPORTED_LANGUAGES, type Language } from '../lib/locales'

interface LanguageSelectorProps {
  defaultLanguage: Language
  label: string
}

type TranslateElementOptions = {
  pageLanguage: string
  includedLanguages: string
  autoDisplay: boolean
}

declare global {
  interface Window {
    googleTranslateElementInit?: () => void
    google?: {
      translate?: {
        TranslateElement: new (options: TranslateElementOptions, elementId: string) => unknown
      }
    }
  }
}

const SCRIPT_ID = 'google-website-translator-script'
const LANGUAGE_STORAGE_KEY = 'hmb-portfolio-language'
let widgetPromise: Promise<HTMLSelectElement> | null = null

function readSavedLanguage(defaultLanguage: Language): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    // Use the configured default when browser storage is disabled.
  }
  return defaultLanguage === 'en' ? 'en' : 'fr'
}

function getTranslateSelect(): HTMLSelectElement | null {
  return document.querySelector<HTMLSelectElement>('#google_translate_element select.goog-te-combo')
}

function loadGoogleTranslator(): Promise<HTMLSelectElement> {
  if (widgetPromise) return widgetPromise

  const promise = new Promise<HTMLSelectElement>((resolve, reject) => {
    let completed = false
    const finish = (select: HTMLSelectElement | null) => {
      if (completed) return
      completed = true
      window.clearInterval(poll)
      if (select) resolve(select)
      else reject(new Error('Google Translate could not be initialized.'))
    }
    const poll = window.setInterval(() => {
      const select = getTranslateSelect()
      if (select) finish(select)
    }, 100)
    const timeout = window.setTimeout(() => finish(null), 10_000)

    const initialize = () => {
      const TranslateElement = window.google?.translate?.TranslateElement
      if (!TranslateElement) return
      try {
        if (!getTranslateSelect()) {
          new TranslateElement({ pageLanguage: 'fr', includedLanguages: 'en', autoDisplay: false }, 'google_translate_element')
        }
      } catch {
        finish(null)
      }
    }

    window.googleTranslateElementInit = initialize
    if (window.google?.translate?.TranslateElement) {
      initialize()
    } else if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement('script')
      script.id = SCRIPT_ID
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
      script.async = true
      script.onerror = () => finish(null)
      document.head.appendChild(script)
    }

    // Clear the timeout after the poll is stopped by either successful initialization or timeout.
    const cleanupTimeout = window.setInterval(() => {
      if (completed) {
        window.clearTimeout(timeout)
        window.clearInterval(cleanupTimeout)
      }
    }, 100)
  })

  const handledPromise = promise.catch((error) => {
    widgetPromise = null
    throw error
  })
  widgetPromise = handledPromise
  return handledPromise
}

function saveLanguage(language: Language): void {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  } catch {
    // The preference still applies for this visit.
  }
  if (language === 'en') {
    document.cookie = `googtrans=/fr/en;path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`
  } else {
    document.cookie = 'googtrans=;path=/;max-age=0;SameSite=Lax'
  }
}

export function LanguageSelector({ defaultLanguage, label }: LanguageSelectorProps) {
  const [language, setLanguage] = useState<Language>(() => typeof document === 'undefined' ? defaultLanguage : readSavedLanguage(defaultLanguage))
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])
  const selected = SUPPORTED_LANGUAGES.find((item) => item.code === language) ?? SUPPORTED_LANGUAGES[0]

  useEffect(() => {
    document.documentElement.lang = language
    if (language !== 'en') return

    let active = true
    setLoading(true)
    loadGoogleTranslator().then((select) => {
      if (!active) return
      select.value = 'en'
      select.dispatchEvent(new Event('change', { bubbles: true }))
      setUnavailable(false)
    }).catch(() => {
      if (active) setUnavailable(true)
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [language])

  useEffect(() => {
    setLanguage(readSavedLanguage(defaultLanguage))
  }, [defaultLanguage])

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [])

  useEffect(() => {
    if (open) optionRefs.current[language === 'fr' ? 0 : 1]?.focus()
  }, [open, language])

  const chooseLanguage = (target: Language) => {
    if (target === language) {
      setOpen(false)
      return
    }
    saveLanguage(target)
    window.location.reload()
  }

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
      return
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const currentIndex = optionRefs.current.indexOf(document.activeElement as HTMLButtonElement)
      const nextIndex = currentIndex === 0 ? 1 : 0
      optionRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div className="language-selector" ref={rootRef}>
      <button ref={triggerRef} type="button" className="language-selector__trigger" aria-label={label} aria-expanded={open} aria-haspopup="menu" aria-controls="portfolio-language-menu" title={unavailable ? 'La traduction anglaise est indisponible.' : label} onClick={() => setOpen((value) => !value)}>
        <i className={`fa-solid ${loading ? 'fa-spinner fa-spin' : 'fa-globe'}`} aria-hidden="true"></i>
        <span aria-hidden="true">{selected.flag}</span><span className="language-selector__code">{selected.code.toUpperCase()}</span>
        <i className={`fa-solid ${open ? 'fa-chevron-up' : 'fa-chevron-down'} language-selector__chevron`} aria-hidden="true"></i>
      </button>
      {open && <div id="portfolio-language-menu" className="language-selector__menu" role="menu" aria-label={label} onKeyDown={handleMenuKeyDown}>
        {SUPPORTED_LANGUAGES.map((item, index) => <button ref={(element) => { optionRefs.current[index] = element }} key={item.code} type="button" role="menuitemradio" aria-checked={item.code === language} tabIndex={item.code === language ? 0 : -1} className={`language-selector__option${item.code === language ? ' language-selector__option--active' : ''}`} onClick={() => chooseLanguage(item.code)}>
          <span className="language-selector__flag" aria-hidden="true">{item.flag}</span><span>{item.nativeName}</span>
          {item.code === language && <i className="fa-solid fa-check" aria-hidden="true"></i>}
        </button>)}
      </div>}
      <div id="google_translate_element" aria-hidden="true" />
      <style>{`
        .language-selector { position: relative; }
        .language-selector__trigger { display: inline-flex; align-items: center; justify-content: center; gap: 7px; height: 40px; min-width: 74px; padding: 0 10px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-bg-card); color: var(--color-text-secondary); cursor: pointer; }
        .language-selector__trigger:hover, .language-selector__trigger[aria-expanded='true'] { color: var(--color-text); border-color: var(--color-accent); background: var(--color-accent-soft); }
        .language-selector__code { letter-spacing: 0.04em; }
        .language-selector__chevron { font-size: 0.6rem; color: var(--color-text-muted); }
        .language-selector__menu { position: absolute; z-index: 1200; top: calc(100% + 10px); right: 0; width: 190px; padding: 6px; background: var(--color-bg-card); border: 1px solid var(--color-border-soft); border-radius: var(--radius-md); box-shadow: var(--shadow-lg); }
        .language-selector__option { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px 12px; border-radius: var(--radius-sm); color: var(--color-text-secondary); font-size: 0.875rem; text-align: left; cursor: pointer; }
        .language-selector__option:hover { background: var(--color-surface); color: var(--color-text); }
        .language-selector__option--active { color: var(--color-accent); background: var(--color-accent-soft); font-weight: 600; }
        .language-selector__flag { font-size: 1rem; }
        .language-selector__option .fa-check { margin-left: auto; font-size: 0.75rem; }
      `}</style>
    </div>
  )
}
