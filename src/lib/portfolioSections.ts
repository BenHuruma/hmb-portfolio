import type { PortfolioSectionSetting } from './types'

export const DEFAULT_PORTFOLIO_SECTIONS: PortfolioSectionSetting[] = [
  { id: 'hero', visible: true, order: 0 },
  { id: 'about', visible: true, order: 1 },
  { id: 'skills', visible: true, order: 2 },
  { id: 'education', visible: true, order: 3 },
  { id: 'work', visible: true, order: 4 },
  { id: 'contact', visible: true, order: 5 },
]

export const PORTFOLIO_SECTION_LABELS: Record<PortfolioSectionSetting['id'], string> = {
  hero: 'Accueil', about: 'À propos', skills: 'Compétences', education: 'Formation', work: 'Réalisations', contact: 'Contact',
}
