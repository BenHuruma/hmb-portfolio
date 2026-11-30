import type { SiteSettings } from './types'
import { DEFAULT_SITE_COPY } from './siteCopy'
import { DEFAULT_ACHIEVEMENT_CATEGORIES } from './achievementCategories'
import { DEFAULT_PORTFOLIO_SECTIONS } from './portfolioSections'

/** Static content keeps the public portfolio available without Supabase. */
const BASE_SITE_SETTINGS: Omit<SiteSettings, 'default_language' | 'security_captcha_enabled' | 'security_honeypot_enabled' | 'turnstile_site_key'> = {
  site_copy: DEFAULT_SITE_COPY,
  hero_name: 'Benjamin Huruma',
  hero_subtitle: 'Ingénieur logiciel et Développeur Web, passionné par la blockchain, la cybersécurité et la création de solutions numériques durables.',
  hero_status: 'Disponible pour des opportunités',
  about_text: `Je suis Huruma Musagara Benjamin, développeur logiciel passionné par les nouvelles technologies et leurs multiples avantages dans la vie quotidienne d'où ma conviction que l’informatique peut améliorer la vie de la communauté.\n\nJe m’intéresse particulièrement au développement web, aux systèmes distribués et aux blockchains, à la cybersécurité et à l’informatique en général.\n\nMon objectif est de développer des applications fiables, cohérentes et utiles à la communauté.`,
  about_location: 'Goma, RDC', about_education: 'ISIG Goma — Génie logiciel', about_languages: 'Français, Swahili, Anglais', about_email: 'benjaminhuruma@gmail.com',
  skills_mastered: 'HTML5 & CSS3, JavaScript, Python, C#, PostgreSQL, Git & GitHub, Photoshop, Suite Office, Swahili / Français',
  skills_progress: 'React, Dev Backend, Blockchain, Linux',
  education_items: [
    { period: 'En cours', title: 'Licence en Génie Logiciel', place: 'ISIG Goma, RDC', description: "Parcours en génie logiciel à l'Institut Supérieur d'Informatique et Gestion de Goma/RDC" },
    { period: 'Obtenu', title: 'Diplôme d’État', place: 'République Démocratique du Congo', description: 'Diplôme d’État complétant le cycle secondaire, prélude à mes études supérieures en informatique.' },
    { period: 'Expérience', title: 'Opérateur de saisie & Formateur en Bureautique', place: 'Les Optiques World', description: 'Saisie de données et formation — développement de la rigueur, de l’attention au détail et du sens du service.' },
  ],
  achievements: [
    { year: '2026', title: 'Validateur B-Nodes sur Safrochain', description: 'Lancement de mon validateur B-Nodes sur la blockchain Safrochain, contribuant à la sécurité et à la décentralisation du réseau.', link_label: 'safrochain.com', link_url: 'https://safrochain.com/', category: 'blockchain' },
    { year: '2025', title: 'Réviseur communautaire — Cardano Catalyst', description: 'Participation au programme de révision communautaire de Catalyst dans l’écosystème Cardano.', link_label: 'cardano.org', link_url: 'https://cardano.org/', category: 'blockchain' },
    { year: '2025 →', title: 'Membre actif — Midnight Network', description: 'Implication dans l’écosystème Midnight, une blockchain axée sur la confidentialité.', link_label: 'midnight.network', link_url: 'https://midnight.network/', category: 'blockchain' },
    { year: '2025 →', title: 'Membre actif — Safrochain', description: 'Engagement continu dans l’écosystème Safrochain.', link_label: 'safrochain.com', link_url: 'https://safrochain.com/', category: 'blockchain' },
  ],
  achievement_categories: [...DEFAULT_ACHIEVEMENT_CATEGORIES], custom_pages: [], portfolio_sections: [...DEFAULT_PORTFOLIO_SECTIONS],
  contact_email: 'benjaminhuruma@gmail.com', contact_phone: '+243 981 082 394', contact_location: 'Goma, Nord-Kivu, RDC',
  hero_photo_url: '', about_photo_url: '', linkedin_url: 'https://www.linkedin.com/in/benjamin-huruma-6a893539b',
  github_url: 'https://github.com/BenHuruma', twitter_url: 'https://x.com/ben_huruma?s=21', whatsapp_url: 'https://wa.me/243981082394',
}
export const DEFAULT_SITE_SETTINGS: SiteSettings = { ...BASE_SITE_SETTINGS, default_language: 'fr', security_captcha_enabled: true, security_honeypot_enabled: true, turnstile_site_key: '' }
