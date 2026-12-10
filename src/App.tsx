import { lazy, Suspense, type ReactNode } from 'react'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Education } from './components/Education'
import { Work } from './components/Work'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { useTheme } from './hooks/useTheme'
import { useSettings } from './hooks/useSettings'
import { useAuth } from './hooks/useAuth'
import type { PortfolioSectionSetting, SiteSettings } from './lib/types'

const LoginPage = lazy(() => import('./components/LoginPage').then((module) => ({ default: module.LoginPage })))
const AdminDashboard = lazy(() => import('./components/AdminDashboard').then((module) => ({ default: module.AdminDashboard })))
const AdminAchievementManager = lazy(() => import('./components/AdminAchievementManager').then((module) => ({ default: module.AdminAchievementManager })))
const AdminPagesManager = lazy(() => import('./components/AdminPagesManager').then((module) => ({ default: module.AdminPagesManager })))
const AdminSectionLayout = lazy(() => import('./components/AdminSectionLayout').then((module) => ({ default: module.AdminSectionLayout })))
const PortfolioPageView = lazy(() => import('./components/PortfolioPageView').then((module) => ({ default: module.PortfolioPageView })))
function RouteLoading() { return <div className="site-loading"><i className="fa-solid fa-spinner fa-spin"></i></div> }

function PublicSite() {
  const { theme, toggleTheme } = useTheme()
  const { settings, loading, error } = useSettings()
  if (loading) return <div className="site-loading"><i className="fa-solid fa-spinner fa-spin"></i></div>
  if (error || !settings) return <div className="site-loading"><i className="fa-solid fa-triangle-exclamation"></i><p>Une erreur est survenue. Rechargez la page.</p></div>
  const sectionSettings = settings.portfolio_sections?.length ? settings.portfolio_sections : []
  const sectionComponents: Record<PortfolioSectionSetting['id'], (props: { settings: SiteSettings }) => JSX.Element> = { hero: Hero, about: About, skills: Skills, education: Education, work: Work, contact: Contact }
  const visibleNav = settings.site_copy.nav_links.filter((link) => sectionSettings.length === 0 || sectionSettings.some((section) => section.id === link.id && section.visible))
  return <><a className="skip-link" href="#main-content">Aller au contenu principal</a><Navbar theme={theme} toggleTheme={toggleTheme} copy={{ ...settings.site_copy, nav_links: visibleNav }} defaultLanguage={settings.default_language} /><main id="main-content">{[...sectionSettings].sort((a, b) => a.order - b.order).filter((section) => section.visible).map((section) => { const Component = sectionComponents[section.id]; return <Component key={section.id} settings={settings} /> })}</main><Footer settings={settings} /></>
}

function ProtectedAdmin({ children }: { children: ReactNode }) { const { isAdmin, loading } = useAuth(); if (loading) return <div className="site-loading"><i className="fa-solid fa-spinner fa-spin"></i></div>; return isAdmin ? <>{children}</> : <Navigate to="/admin" replace /> }
function AdminDashboardHome() { return <><AdminDashboard /><Link className="admin-category-shortcut" to="/admin/dashboard/achievements">Gérer les catégories des réalisations</Link><Link className="admin-pages-shortcut" to="/admin/dashboard/pages">Gérer les pages et sections</Link><Link className="admin-layout-shortcut" to="/admin/dashboard/layout">Organiser les sections d’accueil</Link><style>{`.admin-category-shortcut,.admin-pages-shortcut,.admin-layout-shortcut{position:fixed;right:24px;z-index:90;display:block;padding:12px 16px;border:1px solid var(--color-border-soft);border-radius:999px;background:var(--color-bg-card);color:var(--color-accent);box-shadow:var(--shadow-md);font-size:.85rem;font-weight:600}.admin-category-shortcut{bottom:148px}.admin-pages-shortcut{bottom:100px}.admin-layout-shortcut{bottom:52px}@media(max-width:600px){.admin-category-shortcut,.admin-pages-shortcut,.admin-layout-shortcut{right:12px;padding:10px 12px;font-size:.75rem}.admin-category-shortcut{bottom:124px}.admin-pages-shortcut{bottom:82px}.admin-layout-shortcut{bottom:40px}}`}</style></> }
export default function App() { return <Suspense fallback={<RouteLoading />}><Routes><Route path="/" element={<PublicSite />} /><Route path="/pages/:slug" element={<PortfolioPageView />} /><Route path="/admin" element={<LoginPage />} /><Route path="/admin/dashboard" element={<ProtectedAdmin><AdminDashboardHome /></ProtectedAdmin>} /><Route path="/admin/dashboard/achievements" element={<ProtectedAdmin><AdminAchievementManager /></ProtectedAdmin>} /><Route path="/admin/dashboard/pages" element={<ProtectedAdmin><AdminPagesManager /></ProtectedAdmin>} /><Route path="/admin/dashboard/layout" element={<ProtectedAdmin><AdminSectionLayout /></ProtectedAdmin>} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></Suspense> }
