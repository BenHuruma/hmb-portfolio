import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useSettings } from '../hooks/useSettings'

export function PortfolioPageView() {
  const { slug } = useParams()
  const { settings, loading } = useSettings()
  if (loading) return <main className="portfolio-page"><p>Chargement…</p></main>
  const page = settings?.custom_pages?.find((item) => item.visible && item.slug === slug)

  useEffect(() => {
    if (page) document.title = `${page.title} — Benjamin Huruma`
    else if (!loading) document.title = 'Page introuvable — Benjamin Huruma'
    return () => { document.title = 'Benjamin Huruma — Développeur & Ingénieur Logiciel' }
  }, [loading, page])
  if (!page) return <main className="portfolio-page"><h1>Page introuvable</h1><Link to="/">Retour à l’accueil</Link></main>
  return <main className="portfolio-page"><Link to="/">← Retour au portfolio</Link><header><p>Portfolio · Benjamin Huruma</p><h1>{page.title}</h1></header>{page.sections.filter((section) => section.visible).map((section) => <section key={section.id}><h2>{section.title}</h2><div>{section.content.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></section>)}<style>{`.portfolio-page{max-width:900px;margin:auto;padding:110px 24px 80px;color:var(--color-text)}.portfolio-page>a{color:var(--color-accent)}.portfolio-page header{margin:32px 0}.portfolio-page h1{font-size:clamp(2rem,6vw,3.5rem)}.portfolio-page section{padding:24px 0;border-top:1px solid var(--color-border-soft)}.portfolio-page section h2{margin-bottom:14px}.portfolio-page section p{margin:0 0 14px;color:var(--color-text-secondary);line-height:1.8}`}</style></main>
}
