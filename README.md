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

## État du dépôt

La branche `main` contient la version publiée et validée du portfolio. Les améliorations de la branche `Portfolio_améliorations` ont été fusionnées après compilation, revue fonctionnelle et application des migrations Supabase.

Les branches temporaires ne doivent pas être conservées indéfiniment. Toute nouvelle évolution doit passer par une branche courte, une Pull Request vers `main`, puis une validation avant déploiement.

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

## Workflows GitHub Actions

Le dépôt utilise les workflows suivants :

- `Deploy portfolio to GitHub Pages` : déclenché sur `main`, installe les dépendances, construit le projet et déploie `dist` ;
- `CodeQL` : analyse le code lors des pushes, Pull Requests et selon la planification définie dans GitHub.

GitHub Pages ne crée ni n’applique aucune migration Supabase. Les migrations sont validées séparément, puis appliquées explicitement sur la base cible.

## Qualité et validations

Le projet utilise TypeScript en mode strict et compile avec Vite. Avant chaque livraison :

```bash
npm ci
npm run build
npm run preview
```

Les validations fonctionnelles couvrent :

- le rendu public avec et sans Supabase ;
- le choix français/anglais ;
- les réalisations, catégories et filtres ;
- les pages publiées et brouillons ;
- la visibilité et l’ordre des sections ;
- les routes administratives protégées ;
- le bouton sudo avant les écritures sensibles ;
- le CAPTCHA, le honeypot et le secours e-mail ;
- les permissions RLS et les colonnes publiques Supabase.


## Processus de contribution

1. créer une branche courte depuis `main` ;
2. développer et documenter la modification ;
3. exécuter `npm ci` puis `npm run build` ;
4. tester les flux concernés localement ;
5. ouvrir une Pull Request vers `main` ;
6. vérifier le diff et les workflows GitHub Actions ;
7. fusionner après validation.

Pour toute modification de base de données : sauvegarder Supabase, vérifier les migrations déjà appliquées, tester le SQL, puis appliquer une migration une seule fois. Ne jamais intégrer les secrets Supabase dans GitHub Pages ou dans des variables `VITE_*`.

## Licence

MIT — voir [`LICENSE`](LICENSE).
