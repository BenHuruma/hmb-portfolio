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

Les changements sont isolés sur cette branche. `main` et la base Supabase de production ne sont pas modifiées par les commits de développement; le site publié reste celui de `main`.

Réalisé : sélecteur français/anglais, masquage des bandeaux Google Translate et du message CAPTCHA redondant, catégories de réalisations avec filtrage public, gestion CMS des catégories et pages personnalisées avec sections éditables. README débarrassé des procédures détaillées de fournisseurs et secrets.

À terminer : compléter l’administration des sections de la page d’accueil, vérifier le code entier et corriger les résultats du build avant fusion.

## Migrations Supabase en attente — appliquer à la fin

Aucune migration de cette branche n’a été exécutée. Le push GitHub ne modifie pas Supabase. Une fois le code terminé et vérifié, ouvrez le tableau de bord Supabase du projet actuellement utilisé par le site, sélectionnez **SQL Editor → New query**, puis exécutez le contenu complet de chaque fichier dans cet ordre. Confirmez le nom du projet avant chaque clic sur **Run**.

1. `supabase/migrations/20261130120000_restrict_default_languages_to_fr_en.sql` — limite la langue par défaut à `fr` ou `en` et remet les valeurs non prises en charge à `fr`.
2. `supabase/migrations/20261130130000_add_achievement_categories.sql` — ajoute les catégories et classe les réalisations existantes sous Blockchain sans supprimer leurs autres données.
3. `supabase/migrations/20261130140000_add_custom_pages.sql` — ajoute la colonne JSON des pages personnalisées, initialisée vide.

Ces modifications s’appliqueront à la base partagée, donc également au site `main` qui la lit. Elles ne sont pas automatiques. Faire une sauvegarde avant exécution; appliquer toutes les migrations listées dans l’ordre une seule fois.

## Licence

MIT — voir [`LICENSE`](LICENSE).
