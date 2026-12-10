# Portfolio — Benjamin Huruma

> Portfolio professionnel présentant mes compétences, mes réalisations et mon parcours en ingénierie logicielle.

[![Deploy portfolio](https://github.com/BenHuruma/hmb-portfolio/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/BenHuruma/hmb-portfolio/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Live:** https://benhuruma.github.io/hmb-portfolio/

**Alternate:** https://hmb.com/

## Aperçu

Portfolio bilingue conçu pour présenter un profil technique avec une interface rapide, accessible et administrable.

### Fonctionnalités

- Design responsive clair et moderne
- Français / anglais
- Réalisations filtrables par catégorie
- Gestion des contenus depuis Supabase
- Pages personnalisées et sections configurables
- Administration protégée par RLS et vérification sudo
- Contact sécurisé avec honeypot, Turnstile et limitation serveur
- Déploiement automatique sur GitHub Pages
- Contenu de secours disponible sans Supabase

## Stack

- React 18
- TypeScript
- Vite
- React Router
- Supabase
- Cloudflare Turnstile
- GitHub Actions
- GitHub Pages

## Développement local

```bash
npm ci
npm run dev
```

Application disponible sur `http://localhost:5173`.

```bash
npm run build
npm run preview
```

## Configuration

Créez un fichier `.env` à partir de `.env.example` avec les valeurs publiques Supabase.

```env
VITE_SUPABASE_URL=https://VOTRE_PROJET.supabase.co
VITE_SUPABASE_ANON_KEY=VOTRE_CLE_PUBLIQUE
```

Les secrets Turnstile, Resend, limitation et sauvegarde serveur restent dans les secrets Edge Functions Supabase. Ils ne doivent jamais être placés dans une variable `VITE_*`.

## Architecture

```text
src/
├── components/       Interface publique et administration
├── hooks/            Authentification, paramètres et thème
└── lib/              Types, données, Supabase et normalisation

supabase/
├── functions/        Edge Functions sécurisées
└── migrations/       Schéma et migrations PostgreSQL
```

## Sécurité

- Administrateur unique vérifié côté Supabase
- RLS activée sur les données publiques et privées
- Vérification sudo avant les modifications sensibles
- Clés publiques uniquement dans le frontend
- Secrets serveur uniquement dans les Edge Functions
- Brouillons conservés hors de `site_settings`

## Déploiement

Chaque push sur `main` déclenche le workflow GitHub Actions pour construire et publier le site sur GitHub Pages.

Les migrations Supabase sont appliquées séparément avec Supabase CLI ou SQL Editor, une seule fois et dans l’ordre historique.

## Licence

Distribué sous licence MIT. Consultez [LICENSE](LICENSE).
