import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useSettings } from '../hooks/useSettings'
import { updateSettings } from '../lib/settings'
import { verifySudoPassword } from '../lib/auth'
import type { PortfolioPage, PortfolioPageSection, SiteSettings } from '../lib/types'

const slugify = (text: string) => text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const newPage = (): PortfolioPage => ({ id: crypto.randomUUID(), slug: '', title: '', visible: true, sections: [{ id: crypto.randomUUID(), title: '', content: '', visible: true }] })

export function AdminPagesManager() {
  const { email } = useAuth()
  const { settings, loading, reload, isFallback } = useSettings()
  const [pages, setPages] = useState<PortfolioPage[] | null>(null)
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const values = pages ?? settings?.custom_pages ?? []

  const editPage = (index: number, patch: Partial<PortfolioPage>) => setPages(values.map((page, i) => i === index ? { ...page, ...patch } : page))
  const editSection = (pageIndex: number, sectionIndex: number, patch: Partial<PortfolioPageSection>) => setPages(values.map((page, i) => i !== pageIndex ? page : { ...page, sections: page.sections.map((section, j) => j === sectionIndex ? { ...section, ...patch } : section) }))
  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!settings || !pages) return
    setBusy(true); setError(''); setNotice('')
    try {
      const auth = await verifySudoPassword(password)
      if (!auth.success) throw new Error(auth.error || 'Vérification administrateur impossible.')
      const normalized = pages.map((page) => ({ ...page, slug: slugify(page.slug || page.title), title: page.title.trim(), sections: page.sections.map((section) => ({ ...section, title: section.title.trim() })) }))
      const slugs = normalized.filter((page) => page.visible).map((page) => page.slug)
      if (normalized.some((page) => !page.title || !page.slug)) throw new Error('Chaque page doit avoir un titre et un identifiant URL valide.')
      if (new Set(slugs).size !== slugs.length) throw new Error('Chaque page publiée doit avoir une adresse unique.')
      await updateSettings({ ...settings, custom_pages: normalized })
      await reload(); setPages(null); setPassword(''); setNotice('Pages enregistrées.')
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Échec de l’enregistrement.') }
    finally { setBusy(false) }
  }

  if (loading || !settings) return <main className="pages-admin"><p>Chargement…</p></main>
  return <main className="pages-admin">
    <header><div><p>Administration · {email}</p><h1>Pages et sections</h1></div><Link to="/admin/dashboard">Retour au tableau de bord</Link></header>
    {isFallback && <p role="alert" className="pages-admin__error">Supabase indisponible : enregistrement désactivé.</p>}
    <p className="pages-admin__hint">Les pages et sections désactivées restent en brouillon. Une page publiée est accessible à `/pages/identifiant`.</p>
    {values.map((page, pageIndex) => <article className="pages-admin__card" key={page.id}>
      <div className="pages-admin__card-heading"><h2>{page.title || `Page ${pageIndex + 1}`}</h2><button type="button" className="danger" onClick={() => setPages(values.filter((_, i) => i !== pageIndex))}>Supprimer la page</button></div>
      <div className="pages-admin__grid"><label>Titre<input value={page.title} onChange={(event) => editPage(pageIndex, { title: event.target.value, slug: page.slug || slugify(event.target.value) })} /></label><label>Identifiant URL<input value={page.slug} onChange={(event) => editPage(pageIndex, { slug: slugify(event.target.value) })} placeholder="mon-projet" /></label></div>
      <label className="pages-admin__toggle"><input type="checkbox" checked={page.visible} onChange={(event) => editPage(pageIndex, { visible: event.target.checked })} /> Publier cette page</label>
      {page.sections.map((section, sectionIndex) => <section className="pages-admin__section" key={section.id}>
        <div className="pages-admin__card-heading"><h3>Section {sectionIndex + 1}</h3><button type="button" className="danger" onClick={() => editPage(pageIndex, { sections: page.sections.filter((_, i) => i !== sectionIndex) })}>Supprimer</button></div>
        <label>Titre de section<input value={section.title} onChange={(event) => editSection(pageIndex, sectionIndex, { title: event.target.value })} /></label>
        <label>Contenu<textarea rows={5} value={section.content} onChange={(event) => editSection(pageIndex, sectionIndex, { content: event.target.value })} /></label>
        <label className="pages-admin__toggle"><input type="checkbox" checked={section.visible} onChange={(event) => editSection(pageIndex, sectionIndex, { visible: event.target.checked })} /> Afficher cette section</label>
      </section>)}
      <button type="button" onClick={() => editPage(pageIndex, { sections: [...page.sections, { id: crypto.randomUUID(), title: '', content: '', visible: true }] })}>Ajouter une section</button>
      {page.visible && <a className="pages-admin__preview" href={`${import.meta.env.BASE_URL}pages/${page.slug}`} target="_blank" rel="noreferrer">Ouvrir la page</a>}
    </article>)}
    <button type="button" className="pages-admin__add" onClick={() => setPages([...values, newPage()])}>Ajouter une page</button>
    <form className="pages-admin__save" onSubmit={save}><label htmlFor="pages-sudo">Mot de passe administrateur (sudo)</label><input id="pages-sudo" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /><button disabled={busy || isFallback || !pages || !password}>{busy ? 'Enregistrement…' : 'Enregistrer les pages'}</button>{notice && <p role="status">{notice}</p>}{error && <p role="alert" className="pages-admin__error">{error}</p>}</form>
    <style>{`
      .pages-admin{max-width:1000px;margin:auto;padding:32px 20px 80px;color:var(--color-text)}.pages-admin header,.pages-admin__card-heading{display:flex;justify-content:space-between;align-items:center;gap:16px}.pages-admin header{margin-bottom:24px}.pages-admin a{color:var(--color-accent)}.pages-admin__hint{color:var(--color-text-secondary)}.pages-admin__card,.pages-admin__save{padding:22px;margin:18px 0;border:1px solid var(--color-border-soft);border-radius:var(--radius-lg);background:var(--color-bg-card)}.pages-admin__grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.pages-admin label{display:flex;flex-direction:column;gap:7px;margin:12px 0;font-size:.85rem;color:var(--color-text-secondary)}.pages-admin input:not([type=checkbox]),.pages-admin textarea{width:100%;padding:10px 12px;border:1px solid var(--color-border);border-radius:var(--radius-sm);background:var(--color-bg);color:var(--color-text);font:inherit}.pages-admin__toggle{flex-direction:row!important;align-items:center}.pages-admin__section{margin:18px 0;padding:16px;border:1px solid var(--color-border-soft);border-radius:var(--radius-md)}.pages-admin button{padding:10px 14px;border-radius:var(--radius-sm);background:var(--color-accent);color:#fff;cursor:pointer}.pages-admin button.danger{background:transparent;color:var(--color-error);border:1px solid var(--color-border)}.pages-admin__preview{margin-left:14px}.pages-admin__save{display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end}.pages-admin__save p{grid-column:1/-1}.pages-admin__error{color:var(--color-error)}@media(max-width:650px){.pages-admin header,.pages-admin__card-heading{align-items:flex-start;flex-direction:column}.pages-admin__grid,.pages-admin__save{grid-template-columns:1fr}.pages-admin__save p{grid-column:auto}}
    `}</style>
  </main>
}
