import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useSettings } from '../hooks/useSettings'
import { updateSettings } from '../lib/settings'
import { verifySudoPassword } from '../lib/auth'
import { DEFAULT_ACHIEVEMENT_CATEGORIES } from '../lib/achievementCategories'
import type { AchievementCategory, SiteSettings } from '../lib/types'

function categoryId(value: string): string {
  return value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function AdminAchievementManager() {
  const { email } = useAuth()
  const { settings, loading, reload, isFallback } = useSettings()
  const [categories, setCategories] = useState<AchievementCategory[] | null>(null)
  const [achievements, setAchievements] = useState<SiteSettings['achievements'] | null>(null)
  const [newCategory, setNewCategory] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const sourceCategories = settings?.achievement_categories?.length ? settings.achievement_categories : [...DEFAULT_ACHIEVEMENT_CATEGORIES]
  const currentCategories = categories ?? sourceCategories
  const currentAchievements = achievements ?? settings?.achievements ?? []
  const dirty = useMemo(() => categories !== null || achievements !== null, [categories, achievements])

  const setAchievementCategory = (index: number, category: string) => {
    setAchievements((current) => [...(current ?? currentAchievements)].map((item, itemIndex) => itemIndex === index ? { ...item, category } : item))
    setNotice('')
  }

  const addCategory = () => {
    const label = newCategory.trim()
    const id = categoryId(label)
    if (!label || !id) return
    if (currentCategories.some((category) => category.id === id)) {
      setError('Une catégorie avec cet identifiant existe déjà.')
      return
    }
    setCategories([...currentCategories, { id, label }])
    setNewCategory('')
    setError('')
    setNotice('')
  }

  const updateCategory = (index: number, label: string) => {
    const updated = [...currentCategories]
    updated[index] = { ...updated[index], label }
    setCategories(updated)
    setNotice('')
  }

  const removeCategory = (id: string) => {
    if (id === 'blockchain') {
      setError('La catégorie Blockchain est conservée pour protéger les réalisations existantes.')
      return
    }
    const fallback = currentCategories.find((category) => category.id === 'blockchain')?.id ?? currentCategories[0]?.id
    setCategories(currentCategories.filter((category) => category.id !== id))
    setAchievements(currentAchievements.map((item) => (item.category ?? 'blockchain') === id ? { ...item, category: fallback ?? 'blockchain' } : item))
    setError('')
    setNotice('')
  }

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!settings || !dirty) return
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const auth = await verifySudoPassword(password)
      if (!auth.success) throw new Error(auth.error || 'Vérification administrateur impossible.')
      const categoryList = currentCategories.map((category) => ({ ...category, label: category.label.trim() })).filter((category) => category.label)
      if (!categoryList.some((category) => category.id === 'blockchain')) throw new Error('La catégorie Blockchain est requise pour garder les anciennes réalisations compatibles.')
      const validIds = new Set(categoryList.map((category) => category.id))
      const updatedAchievements = currentAchievements.map((item) => {
        const category = item.category ?? 'blockchain'
        return { ...item, category: validIds.has(category) ? category : 'blockchain' }
      })
      await updateSettings({ ...settings, achievement_categories: categoryList, achievements: updatedAchievements })
      await reload()
      setCategories(null)
      setAchievements(null)
      setPassword('')
      setNotice('Catégories et réalisations enregistrées.')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Échec de l’enregistrement.')
    } finally {
      setBusy(false)
    }
  }

  if (loading || !settings) return <main className="manager"><p>Chargement…</p></main>

  return <main className="manager">
    <header className="manager__header">
      <div><p>Administration · {email}</p><h1>Catégories des réalisations</h1></div>
      <Link to="/admin/dashboard">Retour au tableau de bord</Link>
    </header>
    {isFallback && <p className="manager__error" role="alert">Les réglages Supabase ne sont pas disponibles ; les modifications sont désactivées.</p>}
    <p className="manager__hint">Créez des catégories, puis classez chaque réalisation. Les éléments actuels restent associés à Blockchain par défaut.</p>
    <section className="manager__panel" aria-labelledby="categories-title">
      <h2 id="categories-title">Catégories</h2>
      {currentCategories.map((category, index) => <div className="manager__row" key={category.id}>
        <label htmlFor={`category-${category.id}`}>{category.id === 'blockchain' ? 'Blockchain (conservée)' : category.id}</label>
        <input id={`category-${category.id}`} value={category.label} onChange={(event) => updateCategory(index, event.target.value)} disabled={category.id === 'blockchain'} />
        <button type="button" onClick={() => removeCategory(category.id)} disabled={category.id === 'blockchain'} aria-label={`Supprimer ${category.label}`}>Supprimer</button>
      </div>)}
      <div className="manager__new-category"><label htmlFor="new-category">Nouvelle catégorie</label><input id="new-category" value={newCategory} onChange={(event) => setNewCategory(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addCategory() } }} placeholder="Solutions numériques" /><button type="button" onClick={addCategory}>Ajouter</button></div>
    </section>
    <section className="manager__panel" aria-labelledby="projects-title">
      <h2 id="projects-title">Classement des réalisations</h2>
      {currentAchievements.map((item, index) => <div className="manager__row manager__project" key={`${item.title}-${index}`}>
        <div><strong>{item.title || 'Réalisation sans titre'}</strong><small>{item.year}</small></div>
        <select aria-label={`Catégorie de ${item.title || `la réalisation ${index + 1}`}`} value={currentCategories.some((category) => category.id === (item.category ?? 'blockchain')) ? (item.category ?? 'blockchain') : 'blockchain'} onChange={(event) => setAchievementCategory(index, event.target.value)}>
          {currentCategories.map((category) => <option key={category.id} value={category.id}>{category.label}</option>)}
        </select>
      </div>)}
      {!currentAchievements.length && <p>Aucune réalisation enregistrée.</p>}
    </section>
    <form className="manager__save" onSubmit={save}>
      <label htmlFor="manager-sudo">Mot de passe administrateur (confirmation sudo)</label>
      <input id="manager-sudo" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      <button type="submit" disabled={busy || isFallback || !dirty || !password}>{busy ? 'Enregistrement…' : 'Enregistrer les changements'}</button>
      {notice && <p role="status">{notice}</p>}{error && <p className="manager__error" role="alert">{error}</p>}
    </form>
    <style>{`
      .manager { max-width: 1000px; margin: auto; padding: 32px 20px 80px; color: var(--color-text); }
      .manager__header { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin-bottom: 24px; }
      .manager__header h1 { margin-top: 6px; }
      .manager__header a { color: var(--color-accent); }
      .manager__hint { color: var(--color-text-secondary); margin-bottom: 20px; }
      .manager__panel { padding: 24px; margin: 18px 0; border: 1px solid var(--color-border-soft); border-radius: var(--radius-lg); background: var(--color-bg-card); }
      .manager__panel h2 { margin-bottom: 16px; }
      .manager__row, .manager__new-category { display: grid; grid-template-columns: minmax(130px,1fr) minmax(160px,2fr) auto; gap: 12px; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--color-border-soft); }
      .manager__row input, .manager__row select, .manager__new-category input, .manager__save input { width: 100%; padding: 10px 12px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-bg); color: var(--color-text); }
      .manager__row button, .manager__new-category button, .manager__save button { padding: 10px 14px; border-radius: var(--radius-sm); background: var(--color-accent); color: #fff; }
      .manager__row button:disabled { opacity: .5; }
      .manager__project { grid-template-columns: minmax(0,1fr) minmax(180px,260px); }
      .manager__project small { display: block; color: var(--color-text-muted); margin-top: 4px; }
      .manager__save { display: grid; grid-template-columns: minmax(180px,1fr) minmax(160px,1fr) auto; gap: 12px; align-items: end; padding: 20px; border: 1px solid var(--color-border-soft); border-radius: var(--radius-lg); background: var(--color-bg-card); }
      .manager__save label { font-size: .85rem; }
      .manager__save p { grid-column: 1 / -1; margin: 0; }
      .manager__save button:disabled { opacity: .55; cursor: not-allowed; }
      .manager__error { color: var(--color-error); }
      @media(max-width:650px) { .manager__header { align-items:flex-start; flex-direction:column; }.manager__row,.manager__new-category,.manager__project,.manager__save { grid-template-columns:1fr; }.manager__save p { grid-column:auto; } }
    `}</style>
  </main>
}
