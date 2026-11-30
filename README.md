# Portfolio — Benjamin Huruma

Portfolio personnel de Benjamin Huruma, ingénieur logiciel à Goma (RDC). Le site présente son profil, ses compétences, sa formation, ses réalisations et ses coordonnées.

## Technologies

- React 18, TypeScript et Vite
- React Router
- Supabase Auth, PostgreSQL, RLS, Storage et Edge Functions
- GitHub Pages pour le site statique

## Développement local

```bash
npm ci
npm run dev
```

Créer `.env` à partir de `.env.example` pour activer la connexion Supabase et l’administration. Sans ces variables, le site public utilise son contenu local de secours. Ne jamais ajouter de clé secrète ou de mot de passe au dépôt.

```bash
npm run build
```

## Structure

- `src/components/` — interface publique et tableau de bord d’administration
- `src/hooks/` — authentification, thème et chargement des réglages
- `src/lib/` — modèles, contenu initial et accès aux réglages Supabase
- `supabase/migrations/` — évolutions versionnées du schéma et des données
- `supabase/functions/` — fonctions Edge, dont le formulaire de contact
- `.github/workflows/` — publication GitHub Pages

## Contact

Le formulaire public appelle la fonction Supabase `contact-message`. Sa configuration serveur et ses secrets se règlent dans Supabase, jamais dans le frontend ou dans ce README. Les variables locales nécessaires au frontend sont documentées dans `.env.example`.

## État des améliorations

Le travail en cours est isolé sur la branche [`Portfolio_améliorations`](https://github.com/BenHuruma/hmb-portfolio/tree/Portfolio_am%C3%A9liorations). `main` et la base Supabase de production ne sont pas modifiées par ces commits. Le site GitHub Pages actuel reste publié depuis `main`.

### Terminé

- Sélecteur restreint au français (par défaut) et à l’anglais.
- Styles ajoutés pour masquer les bandeaux Google Translate et le message CAPTCHA redondant tout en maintenant le widget de traduction.
- Modèle de catégories de réalisations, filtres publics et migration rétrocompatible préparés.
- README nettoyé des procédures détaillées d’exploitation des fournisseurs de messagerie.

### En cours

- Administration de catégories, sections et pages.
- Vérification générale du build et des chemins de données.

### Migrations en attente (ne pas encore appliquer)

Les migrations ne sont pas exécutées automatiquement par GitHub et restent sans effet sur la base tant qu’elles ne sont pas lancées dans Supabase. À la fin des travaux, appliquer les fichiers ci-dessous **dans cet ordre** depuis Supabase → SQL Editor → New query, en sélectionnant soigneusement le projet de production, puis en copiant le contenu entier du fichier et en cliquant Run :

1. `supabase/migrations/20261130120000_restrict_default_languages_to_fr_en.sql` — limite la langue par défaut à `fr` ou `en` et remet les valeurs existantes non prises en charge à `fr`.
2. `supabase/migrations/20261130130000_add_achievement_categories.sql` — ajoute les catégories, classe les réalisations actuelles en Blockchain et conserve leurs autres champs.

Les changements de production affecteront également la version publiée depuis `main`, car elle utilise la même base. Les migrations ci-dessus ne suppriment aucun contenu. Faire une sauvegarde Supabase avant exécution. Ne pas appliquer ces migrations avant la fin des travaux et la vérification finale.

## Licence

MIT — voir [`LICENSE`](LICENSE).
