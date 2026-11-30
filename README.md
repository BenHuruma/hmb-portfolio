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

Créer `.env` à partir de `.env.example` pour activer la connexion Supabase et l’administration. Sans ces variables, le site public utilise son contenu local de secours. Ne jamais ajouter de secret au dépôt.

```bash
npm run build
```

## Structure

- `src/components/` — interface publique et administration
- `src/hooks/` — authentification, thème et chargement des réglages
- `src/lib/` — modèles, contenu initial et accès aux réglages Supabase
- `supabase/migrations/` — évolutions versionnées du schéma et des données
- `supabase/functions/` — fonctions Edge
- `.github/workflows/` — publication GitHub Pages

## État de la branche d’amélioration

Les changements sont isolés sur [`Portfolio_améliorations`](https://github.com/BenHuruma/hmb-portfolio/tree/Portfolio_am%C3%A9liorations). `main` et la base Supabase de production ne sont pas modifiées par ces commits. La branche `main` continue de servir le site public.

### Réalisé

- Sélecteur français/anglais et masquage des bandeaux Google Translate.
- Masquage du message CAPTCHA redondant sur le formulaire; le lien e-mail de secours reste disponible.
- Ajout des catégories Blockchain, Solutions numériques et Environnement, avec filtrage public des réalisations.
- Première page d’administration protégée pour gérer les catégories et classer les réalisations, avec confirmation sudo.
- README nettoyé des procédures détaillées de configuration de fournisseurs de messagerie.

### À poursuivre

- Rendre les autres sections et pages configurables depuis le CMS.
- Vérifier l’intégralité des formulaires d’administration et améliorer leur affichage.
- Lancer et corriger le build avant de considérer la branche prête.

### Migrations Supabase — à appliquer ensemble à la fin

Aucune migration de cette branche n’a été exécutée dans Supabase. Ne les appliquez pas avant la fin des changements et du contrôle de compilation. À la fin, ouvrez le tableau de bord Supabase, sélectionnez le projet actuellement utilisé par le site, ouvrez **SQL Editor → New query**, puis pour chaque fichier ci-dessous, dans l’ordre : ouvrez le fichier dans GitHub, copiez tout son contenu, collez-le dans SQL Editor et cliquez **Run**. Vérifiez le projet sélectionné avant chaque exécution.

1. `supabase/migrations/20261130120000_restrict_default_languages_to_fr_en.sql` — remplace les langues par défaut non prises en charge par `fr` et impose `fr`/`en`.
2. `supabase/migrations/20261130130000_add_achievement_categories.sql` — ajoute les catégories et associe les réalisations existantes à Blockchain; les autres données sont conservées.

Exécuter ces migrations sur la base de production modifiera aussi les données lues par le site publié depuis `main`, car les deux branches utilisent la même base. Elles ne s’exécutent pas au push GitHub. Faire une sauvegarde Supabase avant de les lancer.

## Contact

Le formulaire public utilise une fonction Supabase. La configuration serveur et ses secrets restent dans les paramètres Supabase; aucune valeur secrète ne doit être commise dans le dépôt.

## Licence

MIT — voir [`LICENSE`](LICENSE).
