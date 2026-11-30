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

Le travail en cours est isolé sur la branche [`Portfolio_améliorations`](https://github.com/BenHuruma/hmb-portfolio/tree/Portfolio_am%C3%A9liorations). La branche `main` et la base Supabase de production n’ont pas été modifiées par ce travail.

### Réalisé sur la branche

- Limitation du sélecteur aux deux langues maintenues : français (langue par défaut) et anglais.
- Ajout de règles CSS pour masquer l’interface Google Translate sans masquer le contenu traduit, et masquer l’avertissement CAPTCHA redondant.
- Préparation d’une migration pour ramener les langues par défaut existantes à `fr` lorsque nécessaire et limiter la valeur enregistrable à `fr`/`en`.

### À faire

- Améliorer et compléter l’interface du CMS.
- Permettre de gérer les sections et pages configurables.
- Organiser les réalisations par catégories (par exemple : Blockchain, Solutions numériques, Environnement).
- Ajouter les migrations Supabase compatibles, préserver les contenus existants et documenter leur ordre d’application.
- Vérifier le build, le formulaire, la traduction et le CMS avant fusion.

### Migrations Supabase

Les fichiers SQL du dossier `supabase/migrations/` sont des changements en attente tant qu’ils ne sont pas exécutés sur un projet Supabase. Ils ne s’appliquent pas automatiquement lors d’un push GitHub. **Ne pas appliquer les migrations de cette branche pendant le développement.** À la fin du travail, ce README indiquera précisément les migrations à exécuter, dans l’ordre, et fournira pour chacune la procédure dans le tableau de bord Supabase. Une migration exécutée sur le projet de production affecte aussi le site déployé depuis `main`, puisqu’il utilise cette même base.

Avant une migration de production, conserver une sauvegarde et vérifier que le projet Supabase sélectionné est bien le projet attendu. Les changements de schéma seront préparés pour préserver et convertir les données existantes, sans suppression intentionnelle de contenu.

## Licence

MIT — voir [`LICENSE`](LICENSE).
