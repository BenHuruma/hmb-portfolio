import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useSettings } from '../hooks/useSettings'
import { updateSettings } from '../lib/settings'
import { verifySudoPassword } from '../lib/auth'
import { DEFAULT_PORTFOLIO_SECTIONS, PORTFOLIO_SECTION_LABELS } from '../lib/portfolioSections'
import type { PortfolioSectionSetting, SiteSettings } from '../lib/types'

export function AdminSectionLayout() {
  const { email } = useAuth()
  const { settings, loading, reload, isFallback } = useSettings()
  const [sections, setSections] = useState<PortfolioSectionSetting[] | null>(null)
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const current = sections ?? settings?.portfolio_sections ?? DEFAULT_PORTFOLIO_SECTIONS
  const reorder = (index: number, offset: -1 | 1) => {
    const ordered = [...current].sort((a, b) => a.order - b.order)
    const target = index + offset
    if (target < 0 || target >= ordered.length) return
    ;[ordered[index], ordered[target]] = [ordered[target], ordered[index]]
    setSections(ordered.map((item, order) => ({ ...item, order })))
  }
  const setVisible = (id: PortfolioSectionSetting['id'], visible: boolean) => setSections(current.map((item) => item.id === id ? { ...item, visible } : item))
  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!settings || !sections) return
    setBusy(true); setError(''); setMessage('')
    try {
      const verified = await verifySudoPassword(password)
      if (!verified.success) throw new Error(verified.error || 'Vérification administrateur impossible.')
      await updateSettings({ ...settings, portfolio_sections: sections })
      await reload(); setSections(null); setPassword(''); setMessage('Disposition enregistrée.')
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Échec de l’enregistrement.') }
    finally { setBusy(false) }
  }
  if (loading || !settings) return <main className="layout-admin"><p>Chargement…</p></main>
  return <main className="layout-admin"><header><div><p>Administration · {email}</p><h1>Sections de la page d’accueil</h1></div><Link to="/admin/dashboard">Retour au tableau de bord</Link></header>
    <p>Masquez/affichez et réordonnez les sections. Les pages personnalisées et leurs sections se gèrent dans « Pages et sections ».</p>
    {isFallback && <p role="alert" className="layout-admin__error">Supabase indisponible : enregistrement désactivé.</p>}
    {[...current].sort((a, b) => a.order - b.order).map((section, index, list) => <div className="layout-admin__row" key={section.id}>
      <label><input type="checkbox" checked={section.visible} onChange={(event) => setVisible(section.id, event.target.checked)} />{PORTFOLIO_SECTION_LABELS[section.id]}</label>
      <span>{section.id}</span>
      <button type="button" onClick={() => reorder(index, -1)} disabled={index === 0} aria-label={`Monter ${PORTFOLIO_SECTION_LABELS[section.id]}`}>↑</button>
      <button type="button" onClick={() => reorder(index, 1)} disabled={index === list.length - 1} aria-label={`Descendre ${PORTFOLIO_SECTION_LABELS[section.id]}`}>↓</button>
    </div>)}
    <form className="layout-admin__save" onSubmit={save}><label htmlFor="layout-sudo">Mot de passe administrateur (sudo)</label><input id="layout-sudo" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /><button disabled={busy || isFallback || !sections || !password}>{busy ? 'Enregistrement…' : 'Enregistrer la disposition'}</button>{message && <p role="status">{message}</p>}{error && <p role="alert" className="layout-admin__error">{error}</p>}</form>
    <style>{`.layout-admin{max-width:900px;margin:auto;padding:32px 20px 80px;color:var(--color-text)}.layout-admin header{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:24px}.layout-admin a{color:var(--color-accent)}.layout-admin__row{display:grid;grid-template-columns:1fr 140px 44px 44px;gap:10px;align-items:center;padding:12px;border:1px solid var(--color-border-soft);background:var(--color-bg-card)}.layout-admin__row label{display:flex;align-items:center;gap:12px}.layout-admin__row span{color:var(--color-text-muted);font-size:.8rem}.layout-admin button{padding:9px 12px;border-radius:var(--radius-sm);background:var(--color-accent);color:#fff}.layout-admin button:disabled{opacity:.5}.layout-admin__save{display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end;margin-top:24px;padding:20px;border:1px solid var(--color-border-soft);border-radius:var(--radius-lg);background:var(--color-bg-card)}.layout-admin__save input{padding:10px;border:1px solid var(--color-border);border-radius:var(--radius-sm);background:var(--color-bg);color:var(--color-text)}.layout-admin__save p{grid-column:1/-1}.layout-admin__error{color:var(--color-error)}@media(max-width:600px){.layout-admin header{align-items:flex-start;flex-direction:column}.layout-admin__row{grid-template-columns:1fr 36px 36px}.layout-admin__row span{display:none}.layout-admin__save{grid-template-columns:1fr}.layout-admin__save p{grid-column:auto}}`}</style>
  </main>
}
