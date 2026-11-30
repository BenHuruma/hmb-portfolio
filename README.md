# Portfolio — Benjamin Huruma

Portfolio personnel de Benjamin Huruma, ingénieur logiciel à Goma (RDC), présentant son profil, ses compétences, sa formation, ses réalisations et ses coordonnées.

## Technologies

React 18 · TypeScript · Vite · React Router · Supabase · GitHub Pages

## Développement local

```bash
npm ci
npm run dev
```

Créer `.env` à partir de `.env.example` pour activer Supabase et l’administration. Sans ces variables, le site public utilise son contenu local. Ne jamais ajouter de secret au dépôt.

```bash
npm run build
```

## Structure

- `src/components/` — site public et interface d’administration
- `src/hooks/` — authentification, thème et réglages
- `src/lib/` — types, valeurs initiales et intégration Supabase
- `supabase/migrations/` — changements SQL versionnés
- `supabase/functions/` — fonctions Edge
- `.github/workflows/` — publication GitHub Pages

## État de `Portfolio_améliorations`

Développement isolé sur cette branche. `main` et la base Supabase de production ne sont pas modifiées par ces commits; le site publié reste celui de `main`.

Réalisé : sélecteur français/anglais, masquage des bandeaux Google Translate et du message CAPTCHA redondant, catégories de réalisations avec filtrage public, gestion CMS des catégories et pages personnalisées, visibilité et réorganisation des sections intégrées.

À terminer : corriger les résultats du build, puis vérifier CMS, routes, traduction et contact avant fusion.

## Migrations Supabase en attente — appliquer à la fin

Aucune migration de cette branche n’a été exécutée. Le push GitHub ne modifie pas Supabase. Après validation du code, ouvrez le tableau de bord Supabase du projet actuellement utilisé par le site → **SQL Editor → New query**. Pour chaque fichier, dans l’ordre, copiez le fichier SQL entier dans l’éditeur, vérifiez le projet sélectionné et cliquez **Run**.

1. `supabase/migrations/20261130120000_restrict_default_languages_to_fr_en.sql` — limite la langue à `fr`/`en` et remet les valeurs non prises en charge à `fr`.
2. `supabase/migrations/20261130130000_add_achievement_categories.sql` — ajoute les catégories et classe les réalisations existantes sous Blockchain.
3. `supabase/migrations/20261130140000_add_custom_pages.sql` — ajoute le champ des pages personnalisées.
4. `supabase/migrations/20261130150000_add_portfolio_section_layout.sql` — ajoute la configuration de visibilité et d’ordre des sections intégrées.

Les migrations affectent la base partagée, donc également la version publiée depuis `main`. Elles ne s’appliquent pas au push GitHub. Faire une sauvegarde Supabase avant exécution et lancer chaque fichier une seule fois.

## Licence

MIT — voir [`LICENSE`](LICENSE).
