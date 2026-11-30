# Portfolio — Benjamin Huruma

Portfolio personnel de Benjamin Huruma, ingénieur logiciel à Goma, République démocratique du Congo, spécialisé dans le développement logiciel, le web, la blockchain, la cybersécurité et les technologies numériques.

## Technologies principales

- React 18
- TypeScript
- Vite
- React Router
- Supabase
- GitHub Pages
- Cloudflare Turnstile
- GitHub Actions
- SQL / PostgreSQL

## Objectifs du projet

Ce dépôt fournit :

- un portfolio public bilingue français/anglais ;
- une interface d’administration protégée ;
- la gestion des contenus du portfolio ;
- la gestion des réalisations et de leurs catégories ;
- la gestion de pages personnalisées ;
- la configuration de l’affichage des sections de la page d’accueil ;
- un formulaire de contact sécurisé ;
- une publication statique sur GitHub Pages ;
- une sauvegarde locale de certains brouillons ;
- une page publique disponible même si Supabase est temporairement indisponible.

## État des branches

### Branche `main`

La branche `main` conserve la version publiée du portfolio.

Les migrations Supabase ne doivent être appliquées qu’après validation complète de la branche `Portfolio_améliorations`.

### Branche `Portfolio_améliorations`

La branche `Portfolio_améliorations` contient les améliorations en cours :

- sélecteur français/anglais ;
- masquage des interfaces visibles de Google Translate ;
- catégories des réalisations ;
- filtrage des réalisations par catégorie ;
- gestion CMS des réalisations ;
- gestion des pages personnalisées ;
- gestion de brouillons de pages ;
- visibilité configurable des sections intégrées ;
- ordre configurable des sections intégrées ;
- préparation d’un workflow de validation TypeScript et Vite ;
- documentation des migrations Supabase ;
- durcissement des sauvegardes publiques.

Aucun commit effectué sur cette branche ne doit être fusionné automatiquement sur `main`.

## Améliorations réalisées

### Sélecteur de langue

Le sélecteur limite volontairement l’interface à deux langues :

- français ;
- anglais.

La langue française reste la langue principale et sert de source à la traduction. La langue enregistrée par l’administrateur peut être `fr` ou `en`.

Le choix du visiteur est enregistré dans le navigateur. Google Translate reste le moteur technique d’anglais, mais ses bandeaux, fenêtres flottantes et éléments graphiques sont masqués.

### Réalisations et catégories

Les réalisations peuvent être classées dans des catégories configurables.

La catégorie `blockchain` est conservée comme catégorie de repli afin que les réalisations existantes restent compatibles avec les anciennes versions du modèle de données.

Fonctions disponibles :

- création de catégories ;
- modification du libellé des catégories ;
- suppression des catégories autres que `blockchain` ;
- classement de chaque réalisation ;
- mise à jour automatique de la catégorie des éléments concernés ;
- filtrage public des réalisations ;
- retour à toutes les réalisations.

### Pages personnalisées

Le gestionnaire permet :

- d’ajouter une page ;
- de supprimer une page ;
- de définir un titre ;
- de définir un identifiant URL ;
- de publier ou dépublier une page ;
- d’ajouter des sections ;
- de supprimer des sections ;
- d’activer ou désactiver une section ;
- d’éditer le contenu de chaque section ;
- d’ouvrir la page publiée dans un nouvel onglet.

Les pages publiées sont accessibles sous :

```text
/pages/identifiant
```

Les brouillons ne doivent jamais être envoyés dans `site_settings`, car cette ligne peut être lisible publiquement. Ils doivent rester dans le stockage local de l’administrateur jusqu’à publication.

### Sections de la page d’accueil

Les six sections intégrées sont configurables :

1. Accueil ;
2. À propos ;
3. Compétences ;
4. Formation ;
5. Réalisations ;
6. Contact.

Pour chaque section :

- l’affichage peut être activé ou désactivé ;
- l’ordre peut être modifié avec les boutons haut/bas ;
- la configuration est enregistrée dans Supabase ;
- la navigation masque les liens vers les sections désactivées.

Les gestionnaires doivent vérifier que chaque section existe dans le modèle de données avant son utilisation.

### Administration

L’administration comprend plusieurs gestionnaires :

- tableau de bord principal ;
- gestion des réalisations ;
- gestion des catégories ;
- gestion des pages ;
- gestion des sections de la page d’accueil ;
- gestion des photos ;
- gestion des textes du site ;
- gestion du CAPTCHA ;
- gestion des honeypots ;
- gestion des réseaux sociaux.

Toute modification sensible utilise la vérification de mot de passe administrateur sudo avant l’écriture Supabase.

## Exigences de sécurité

### Administrateur unique

Seul l’utilisateur enregistré dans la table `portfolio_admin` est autorisé à modifier les réglages du portfolio.

Les règles RLS existantes doivent rester activées.

La fonction `is_portfolio_admin()` :

- utilise `SECURITY DEFINER` ;
- impose un `search_path` vide ;
- n’expose pas l’UUID de l’administrateur ;
- reste réservée aux utilisateurs authentifiés ;
- vérifie une ligne unique dont l’identifiant est égal à `1`.

Ne créez jamais de privilège de modification pour `anon`.

### Vérification sudo

Les écritures administratives ne doivent pas dépendre uniquement de l’état React ou du navigateur.

Chaque opération doit :

1. vérifier l’utilisateur connecté ;
2. vérifier que cet utilisateur est l’administrateur autorisé ;
3. demander le mot de passe sudo ;
4. vérifier ce mot de passe côté serveur ou par la fonction de sécurité prévue ;
5. appliquer l’écriture grâce aux politiques RLS ;
6. gérer les erreurs sans divulguer de secret.

Le mot de passe sudo ne doit jamais être ajouté au dépôt ou à une variable `VITE_*`.

### Confidentialité des données

Le tableau `site_settings` est utilisé par le site public.

Il ne doit donc contenir que du contenu destiné au public :

- textes ;
- titres ;
- URL publiques ;
- réglages publics ;
- catégories ;
- réalisations publiées ;
- pages publiées ;
- configuration publique des sections.

Il ne doit jamais contenir :

- mot de passe ;
- secret Supabase ;
- secret Turnstile ;
- clé Resend ;
- sel de limitation ;
- données privées ;
- brouillons ;
- contenu réservé ;
- jetons d’accès.

Les variables réservées au navigateur peuvent contenir des clés publiques uniquement.

### CAPTCHA Turnstile

Le formulaire de contact peut exiger Cloudflare Turnstile.

Principes :

- la clé publique `turnstile_site_key` est visible par conception ;
- la clé secrète Turnstile doit rester dans Supabase Edge Functions ;
- le navigateur doit envoyer un jeton ;
- l’Edge Function doit vérifier ce jeton auprès de Cloudflare ;
- une clé absente doit bloquer l’envoi direct ;
- une erreur CAPTCHA doit afficher un lien e-mail de secours ;
- le jeton doit être invalidé après un envoi réussi ou expiré.

Ne placez jamais la clé secrète dans `VITE_*`, dans un fichier React ou dans Git.

### Honeypot

Le champ invisible `website` doit rester masqué aux visiteurs humains.

Il peut être utilisé comme deuxième contrôle contre certains robots.

Les bots, les systèmes d’automatisation et les clients automatisés doivent également être soumis aux limites côté Edge Function.

### Limitation des envois

Le formulaire de contact doit être limité côté serveur.

Les mesures doivent inclure :

- vérification du type de requête ;
- validation des champs ;
- longueur maximale des valeurs ;
- validation de l’adresse e-mail ;
- contrôle du honeypot ;
- contrôle Turnstile ;
- limitation selon l’adresse IP ou un identifiant dérivé ;
- limitation selon le sel serveur ;
- journalisation minimale ;
- messages d’erreur sans données sensibles ;
- mécanisme de secours par e-mail.

### Formulaire de contact

Les données saisies doivent être validées côté navigateur puis côté serveur.

Longueur recommandée :

- nom : limité ;
- e-mail : validé ;
- message : limité ;
- honeypot : non rempli par un humain ;
- CAPTCHA : obligatoire si activé.

Le lien `mailto:` constitue un secours accessible.

Si Supabase est indisponible :

- le formulaire doit expliquer l’indisponibilité ;
- aucune donnée sensible ne doit être journalisée inutilement ;
- le lien e-mail doit rester utilisable ;
- les tentatives répétées ne doivent pas exposer les secrets du serveur.

### Stockage des photos

Les fichiers téléversés doivent respecter les restrictions existantes :

- formats autorisés : JPEG, PNG, WebP, GIF, AVIF ;
- taille maximale : 10 Mo ;
- validation côté navigateur ;
- validation supplémentaire côté stockage ;
- restrictions MIME ;
- téléversement réservé à l’administrateur ;
- aucune exécution de fichier ;
- extension et type vérifiés ;
- URL publique utilisée uniquement si le modèle de stockage l’autorise ;
- noms de fichiers normalisés.

### Routes publiques

Les routes doivent être limitées aux éléments publiés.

Une page personnalisée doit être affichée uniquement si :

- `item.visible === true` ;
- son slug correspond exactement à la route ;
- son titre et son slug ont été validés ;
- elle ne contient pas de référence dangereuse.

Les sections doivent être affichées uniquement si `section.visible === true`.

Les routes internes sensibles doivent rester protégées par `isAdmin`.

### Sécurité du rendu

Le contenu CMS doit être rendu comme texte.

Il ne doit pas être interprété comme HTML brut.

Évitez :

- `dangerouslySetInnerHTML` ;
- injection directe de HTML ;
- URL JavaScript ;
- liens externes sans `noopener` ;
- liens externes sans `noreferrer` ;
- attributs dynamiques non validés ;
- iframe administrable ;
- scripts générés depuis le CMS ;
- contenu arbitraire provenant du stockage local.

## Modèle de données

### Réalisations

```typescript
interface Achievement {
  year: string
  title: string
  description: string
  link_label: string
  link_url: string
  category?: string
}
```

### Catégorie de réalisation

```typescript
interface AchievementCategory {
  id: string
  label: string
}
```

### Page personnalisée

```typescript
interface PortfolioPage {
  id: string
  slug: string
  title: string
  visible: boolean
  sections: PortfolioPageSection[]
}
```

### Section de page personnalisée

```typescript
interface PortfolioPageSection {
  id: string
  title: string
  content: string
  visible: boolean
}
```

### Section intégrée

```typescript
interface PortfolioSectionSetting {
  id: 'hero' | 'about' | 'skills' | 'education' | 'work' | 'contact'
  visible: boolean
  order: number
}
```

## Migrations Supabase

Les migrations ne sont pas automatiques. GitHub Pages ne les applique pas.

Aucune migration ne doit être exécutée sur la base de production avant :

- la sauvegarde complète ;
- le test du build ;
- la vérification du tableau d’administration ;
- la vérification des politiques RLS ;
- la vérification des pages publiées ;
- la vérification des brouillons locaux ;
- la vérification du formulaire ;
- la confirmation du projet Supabase cible ;
- la confirmation que chaque migration sera exécutée une seule fois.

### Ordre recommandé

Exécutez les migrations dans cet ordre avec le SQL Editor Supabase :

1. `20261130120000_restrict_default_languages_to_fr_en.sql`
2. `20261130130000_add_achievement_categories.sql`
3. `20261130140000_add_custom_pages.sql`
4. `20261130150000_add_portfolio_section_layout.sql`

### 1. Restriction des langues

`20261130120000_restrict_default_languages_to_fr_en.sql`

Cette migration :

- remet les valeurs non prises en charge à `fr` ;
- supprime l’ancien contrôle de langue ;
- redéfinit la valeur par défaut à `fr` ;
- ajoute une contrainte acceptant uniquement `fr` et `en`.

### 2. Catégories des réalisations

`20261130130000_add_achievement_categories.sql`

Cette migration :

- ajoute la colonne JSON `achievement_categories` ;
- initialise les catégories Blockchain, Solutions numériques et Environnement ;
- complète les réalisations sans catégorie avec `blockchain` ;
- préserve les données JSON existantes ;
- conserve l’ordre des réalisations.

### 3. Pages personnalisées

`20261130140000_add_custom_pages.sql`

Cette migration :

- ajoute la colonne JSON `custom_pages` ;
- initialise sa valeur à une liste vide ;
- rend cette colonne disponible au CMS ;
- rend nécessaire une validation côté application avant publication.

### 4. Sections de la page d’accueil

`20261130150000_add_portfolio_section_layout.sql`

Cette migration :

- ajoute la colonne JSON `portfolio_sections` ;
- initialise les six sections intégrées ;
- rend toutes les sections visibles ;
- initialise les positions dans l’ordre actuel ;
- permet l’édition ultérieure de la visibilité et de l’ordre.

## Développement local

Installer les dépendances :

```bash
npm ci
```

Démarrer le serveur :

```bash
npm run dev
```

Construire le projet :

```bash
npm run build
```

Prévisualiser le build :

```bash
npm run preview
```

## Variables d’environnement

Créer `.env` à partir de `.env.example`.

N’ajoutez jamais de secret dans une variable commençant par `VITE_*`, car ces variables sont intégrées dans le bundle public.

Secrets réservés au serveur :

- `TURNSTILE_SECRET_KEY`
- `CONTACT_RATE_LIMIT_SALT`
- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`

Ces secrets doivent être enregistrés dans les paramètres Edge Functions ou Secrets Supabase.

## Workflow de validation

Le workflow GitHub Actions doit être placé uniquement sur la branche d’amélioration.

Il doit :

- être déclenché lors d’un push sur `Portfolio_améliorations` ;
- être déclenché lors d’une pull request vers `main` ;
- utiliser Node.js 22 ;
- exécuter `npm ci` ;
- exécuter `npm run build` ;
- échouer si TypeScript ou Vite trouve une erreur ;
- ne jamais déployer automatiquement ;
- ne jamais appliquer une migration ;
- utiliser uniquement `contents: read` lorsque aucun déploiement n’est nécessaire.

Chemin prévu :

```text
.github/workflows/validate-portfolio-improvements.yml
```

## Problèmes connus à corriger avant fusion

### Build strict

Le projet active les options TypeScript strictes :

- `strict`
- `noUnusedLocals`
- `noUnusedParameters`
- `noFallthroughCasesInSwitch`

Les imports inutilisés doivent être supprimés.

Les types utilisés dans `src/App.tsx` doivent être vérifiés avec les composants réellement exposés.

### Types incomplets

`src/lib/types.ts` doit contenir toutes les propriétés utilisées par `src/lib/settings.ts`, `src/lib/defaultSettings.ts` et les gestionnaires.

Avant la fusion, vérifiez notamment :

- `portfolio_sections` ;
- `custom_pages` ;
- `achievement_categories` ;
- toutes les nouvelles propriétés du texte de site ;
- toutes les propriétés optionnelles ou héritées.

### Normalisation des réglages

La fonction `mapRow()` doit normaliser toutes les données reçues de Supabase :

- catégories ;
- réalisations ;
- pages ;
- sections ;
- langue ;
- sécurité ;
- textes ;
- valeurs absentes ;
- valeurs mal typées ;
- tableaux invalides.

Elle ne doit pas permettre à une donnée externe d’écraser silencieusement les valeurs sécurisées de repli.

### Brouillons

La gestion des pages doit séparer strictement :

- brouillons locaux ;
- pages publiées ;

Seules les pages publiées peuvent être envoyées dans `site_settings`.

Les brouillons doivent être :

- limités à l’utilisateur administrateur ;
- protégés par une clé basée sur l’adresse e-mail ;
- vérifiés avant restauration ;
- supprimés après publication ;
- supprimés ou conservés selon le choix explicite de l’administrateur ;
- insensibles au contenu public.

### README obsolète

Avant fusion, le README doit être mis à jour pour :

- inclure la migration 20261130150000 ;
- expliquer que le workflow est une validation uniquement ;
- expliquer que les migrations affectent la base partagée ;
- retirer les mentions obsolètes indiquant que la gestion des sections reste à terminer ;
- documenter les contrôles de brouillons ;
- documenter les résultats du build ;
- documenter les tests effectués.

### Tests à exécuter

Avant toute fusion :

```bash
npm ci
npm run build
npm run preview
```

Vérifications fonctionnelles :

- le site public charge sans Supabase ;
- le site public charge avec Supabase ;
- la langue française est la langue par défaut ;
- le passage à l’anglais fonctionne ;
- les bandeaux Google Translate sont masqués ;
- le menu du langage reste accessible ;
- les réalisations utilisent leur catégorie ;
- toutes les catégories sont affichées ;
- aucune réalisation n’est perdue ;
- les pages visibles sont accessibles ;
- les pages invisibles ne sont pas rendues ;
- les sections invisibles ne sont pas rendues ;
- l’ordre des sections est respecté ;
- les liens de navigation correspondent aux sections ;
- les brouillons ne sont pas publiés ;
- les brouillons résistent à un rechargement ;
- l’administrateur peut publier un brouillon ;
- l’administrateur peut supprimer un brouillon ;
- la sauvegarde sudo est requise ;
- une mauvaise autorisation est rejetée ;
- CAPTCHA bloque une soumission invalide ;
- honeypot n’autorise pas un message automatisé ;
- le lien e-mail de secours fonctionne ;
- les images publiques sont accessibles ;
- les fichiers interdits sont rejetés ;
- les routes protégées restent interdites ;
- aucune erreur sensible n’est affichée ;
- aucune variable secrète n’est exposée.

### Tests SQL

Avant toute migration en production :

- sauvegarder la base ;
- vérifier que `id = 1` existe ;
- vérifier que `achievement_categories` est valide ;
- vérifier que toutes les réalisations possèdent une catégorie ;
- vérifier que `custom_pages` est une liste JSON ;
- vérifier que `portfolio_sections` contient les six sections ;
- vérifier qu’aucune colonne n’est dupliquée ;
- vérifier les contraintes `CHECK` ;
- vérifier les politiques RLS ;
- vérifier `portfolio_admin` ;
- vérifier qu’aucun utilisateur supplémentaire n’est administrateur ;
- vérifier les permissions `anon` et `authenticated` ;
- exécuter chaque migration une seule fois.

### Tests de sécurité

- vérifier que `anon` ne peut pas modifier `site_settings` ;
- vérifier que `authenticated` ordinaire ne peut pas modifier ;
- vérifier que seul l’administrateur peut modifier ;
- vérifier que l’administrateur peut seulement modifier les colonnes autorisées ;
- vérifier que les secrets ne sont pas présents dans le dépôt ;
- vérifier que les variables publiques sont les seules variables `VITE_*` ;
- vérifier que le stockage privé reste privé ;
- vérifier que les URL publiques ne contiennent aucun secret ;
- vérifier que les Edge Functions vérifient Turnstile ;
- vérifier la limitation des requêtes ;
- vérifier les journaux sans données privées ;
- vérifier que les erreurs retournées au navigateur sont génériques ;
- vérifier que les brouillons restent hors de Supabase ;
- vérifier que les pages privées ne sont pas accessibles par route ;
- vérifier que les liens externes utilisent les attributs sécurisés ;
- vérifier que le rendu ne permet aucune injection HTML.

## Processus de fusion recommandé

1. créer la branche `Portfolio_améliorations` ;
2. effectuer les modifications uniquement sur cette branche ;
3. exécuter `npm ci` ;
4. corriger les erreurs TypeScript ;
5. exécuter `npm run build` ;
6. vérifier les sorties dans `dist` ;
7. exécuter les tests fonctionnels ;
8. vérifier les migrations ;
9. vérifier les politiques de sécurité ;
10. documenter les résultats ;
11. ouvrir une pull request vers `main` ;
12. demander une revue du diff ;
13. sauvegarder Supabase ;
14. appliquer les migrations une fois ;
15. vérifier `main` ;
16. fusionner uniquement après validation.

## Sauvegarde avant migration

Avant chaque migration :

- exportez les données de `site_settings` ;
- exportez les politiques RLS ;
- exportez les migrations déjà appliquées ;
- exportez les secrets des Edge Functions ;
- vérifiez les utilisateurs autorisés ;
- sauvegardez les données des réalisations ;
- sauvegardez les catégories ;
- sauvegardez les pages ;
- sauvegardez les sections ;
- vérifiez que la sauvegarde peut être restaurée ;
- notez la date, le projet Supabase et l’administrateur ayant effectué l’opération.

## Restauration

Si une migration échoue :

- n’appliquez pas une autre migration ;
- déterminez quelle migration a été partiellement appliquée ;
- restaurez la sauvegarde ;
- corrifiez le SQL ;
- recommencez depuis le point précédent ;
- n’appliquez une migration qu’une seule fois ;
- vérifiez `main` avant toute nouvelle modification ;
- conservez les journaux d’exécution ;
- ne diffusez jamais les secrets des journaux.

## Licence

MIT — voir [`LICENSE`](LICENSE).
