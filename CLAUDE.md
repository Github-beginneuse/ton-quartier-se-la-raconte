# ton-quartier-se-la-raconte

Balades à pied commentées pour découvrir l'histoire de votre quartier : parcours courts, lieux, anecdotes et sources citées. D'abord à Lyon 3e et 7e.

**Spec**: `cahier-des-charges.md` - read this file for the full project context.

## Stack
- **Framework**: Next.js 15 (App Router) - T3 Stack
- **Langage**: TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui (composants dans `src/components/ui/`)
- **Fonts**: Geist Sans (via `next/font/google` dans `src/app/layout.tsx`)
- **API**: tRPC v11
- **ORM**: Drizzle
- **Déploiement**: Vercel
- **Email**: Brevo SDK v5 (`BrevoClient`) - e-mails transactionnels via `sendMail()` dans `src/server/mail.ts`
- **Dark mode**: next-themes (clair / sombre / système, défaut système) + Tailwind v4 `@custom-variant dark`
- **Cartes** : MapLibre GL JS + OpenFreeMap (fonds de carte). Composant : `src/components/site/map.tsx` (client) enveloppé par `map-loader.tsx` (SSR-safe).
- **Database**: Neon PostgreSQL (Frankfurt, projet `billowing-mode-49690046`)

## Project structure
```
src/
├── app/             ← App Router (pages, layouts)
├── server/
│   ├── api/         ← tRPC routers (root.ts + routers/*.ts)
│   └── db/          ← Drizzle schema + connection
├── components/ui/   ← shadcn/ui + LinkButton
├── styles/          ← globals.css (Tailwind + CSS vars + Geist wiring)
└── trpc/            ← tRPC client setup
```

## Key Commands
- `pnpm dev` - dev server (port 3000). **Ne pas lancer `pnpm db:studio`** - outil de debug avancé, pas nécessaire en usage normal.
- `pnpm lint` - ESLint
- `pnpm tsc --noEmit` - type-check sans émettre
- `pnpm db:push` - Push schema to Neon

## Conventions

<!-- hypervibe:project-rules -->
### Règles Hypervibe (projet)

Bloc tenu par le plugin Hypervibe : ces règles valent pour ce projet (Next.js, Neon, déploiement). Une règle que vous éditez devient la vôtre et n'est plus touchée.

<!-- rule:security-before-prod sha:db608335b91d -->
- Sécurité : avant un déploiement en production, lancer `/security` (secrets, routes, en-têtes, RGPD et audit des dépendances). L'audit seul : `pnpm audit --prod` sur un projet pnpm, `npm audit --omit=dev` sur un projet npm ; corriger les vulnérabilités critiques et hautes avec `pnpm update <pkg>@<version-sûre>`.
<!-- rule:cursor-pointer-hover sha:32554b4a72d7 -->
- UX : tous les liens et éléments cliquables doivent avoir `cursor-pointer` au hover.
<!-- rule:image-placeholders-picsum sha:690bab603ce9 -->
- Placeholders d'images : jamais de chemin local inventé (`/images/hero.jpg` sans le fichier = 404). Défaut = Lorem Picsum avec seed : `https://picsum.photos/seed/<keyword>/<w>/<h>` (URL déterministe, même image entre rebuilds). Toujours wrapper dans `<Image>` de `next/image` avec un `alt` descriptif.
<!-- rule:responsive-mobile-first sha:99f435a449b9 -->
- Responsive : tous les composants et pages doivent être responsive, mobile-first. Toujours vérifier que le layout fonctionne sur mobile (< 640px) et desktop.
<!-- rule:typescript-no-any sha:8cbb9575f155 -->
- TypeScript : ne jamais utiliser `any`. Typer correctement toutes les fonctions, variables et props.
<!-- rule:no-em-dash-in-ui sha:4cc36a9b3b1b -->
- Typographie : ne jamais utiliser le tiret cadratin (le long tiret, dit « em dash ») dans les textes affichés à l'utilisateur. Utiliser un tiret normal (-) ou reformuler la phrase.
<!-- rule:jsx-apostrophe sha:ad702eaed218 -->
- JSX / apostrophes : dans le texte libre JSX (`<p>l'IA</p>`), ne jamais utiliser l'apostrophe ASCII `'` - elle casse `next build` via la règle ESLint `react/no-unescaped-entities` (erreur bloquante), et `pnpm tsc --noEmit` ne la détecte pas. Toujours l'apostrophe typographique `’` (U+2019), un vrai caractère UTF-8 accepté par la règle ET conforme à l'interdiction des entités HTML (donc jamais `&rsquo;` / `&apos;` non plus). Vérifier tout edit `.tsx` avec `pnpm lint` en plus de `pnpm tsc --noEmit`.
<!-- rule:urls-slugs-kebab-case sha:5551ba4a062d -->
- URLs/slugs (SEO) : toutes les routes en kebab-case ASCII (`/mon-article`, jamais `/monArticle` ni `/mon_article` ni `/MonArticle`). Courtes (3-5 mots max) et descriptives avec le mot-clé principal. Pas d'IDs numériques dans l'URL (`/blog/mon-titre` plutôt que `/blog/123`). Pour les routes dynamiques Next.js, préférer `[slug]` à `[id]`. Éviter les mots vides.
<!-- rule:db-egress-reads sha:2fc1acadc502 -->
- Lectures en base : l'egress (trafic sortant) est le quota qui saute en premier sur le plan gratuit Neon : 5 Go par mois et par projet, après quoi la base du projet est suspendue jusqu'au mois suivant. Il ne dépend pas de la taille de la base mais du nombre de lectures multiplié par ce que chacune renvoie : une base de 40 Mo lue 100 fois envoie 4 Go, donc même une base minuscule peut crever son quota. Dans tout code qui lit en base : (1) ne sélectionner que les colonnes réellement affichées (jamais de `.select()` nu, jamais de `findMany()` sans `columns`) et toujours borner une liste par un `limit` - une colonne large non affichée (texte long, JSON, logs) reste hors de la requête ; (2) préférer un événement ou un rafraîchissement déclenché par l'utilisateur au polling, et si le polling est inévitable, l'arrêter dès qu'il n'y a plus rien en cours (`refetchInterval` en fonction qui renvoie `false`) et ne jamais descendre sous 30 s au repos ; (3) sur une page ou une route adossée à la base, `revalidate` >= 600 et jamais de `force-dynamic` - la base se suspend après 5 min sans requête, tout ce qui la sollicite plus souvent la garde éveillée 24/7 et brûle les 100 h de calcul mensuelles ; la fraîcheur immédiate se fait par `revalidatePath()`/`revalidateTag()` dans la mutation qui publie, pas en raccourcissant l'intervalle ; (4) ne jamais stocker ni servir de binaire (images, PDF, gros JSON) depuis la base, ça va sur le stockage objet. Avant de proposer une fonctionnalité temps réel (collaboration, live update, présence), le signaler explicitement avec un ordre de grandeur du volume sortant.
<!-- rule:neon-rest-vault sha:63e544e59714 -->
- Neon : provisioning + gestion via l'API REST `https://console.neon.tech/api/v2/...` avec la clé `NEON.api_key` rangée dans le coffre-fort (Bitwarden). Exécution de SQL via le helper `scripts/neon/run-sql.mjs` du plugin (SQL-over-HTTP, pas besoin de psql) : `node run-sql.mjs "SELECT ..."` lit `DATABASE_URL` du `.env` du projet ; ne jamais passer la chaîne de connexion en argument, elle resterait dans la liste des processus et l'historique du shell. Le SQL destructeur (DROP, TRUNCATE, DELETE/UPDATE sans WHERE) est refusé sans le drapeau `--destructif`.
<!-- /hypervibe:project-rules -->
- **Couleurs** : utiliser les tokens sémantiques (`bg-background`, `text-foreground`, `border-border`, `bg-card`...) plutôt que des couleurs en dur. Le bloc `.dark` de `globals.css` les surcharge en mode sombre. Tester tout nouveau composant en clair ET en sombre.
- **`suppressHydrationWarning`** sur `<html>` est voulu (requis par next-themes). Ne pas le retirer.
- Communication: the user of this app is NON-TECHNICAL. In all your summaries (what was done, what remains, problems encountered, manual steps), explain in clear and understandable language, **with the corresponding technical term in parentheses when possible** - the user learns the vocabulary along the way. Keep the bare jargon only in the code and the code comments.
- **Écriture des balades** : suivre `docs/charte-ecriture.md` (écrire pour l’oreille, une ou deux dates par histoire, accroche / récit / sens / transition, calage sur la marche).
- **Contenu des balades** : uniquement des faits sourcés (table `source`), rédigés en brouillon (`status = draft`) et publiés seulement sur demande de l’éditrice. Une balade = un dossier `scripts/walks/<slug>/` (walk.mjs + route.json), saisi avec `node scripts/walks/seed-walk.mjs <slug>`. Repérage : `scripts/walks/pois-along-route.mjs` et `scripts/walks/streets-along-route.mjs`. Mise en espace (ordre du texte = ordre du trajet) : repères `{@lieu}` en tête de paragraphe + `anchors` dans walk.mjs, coordonnées via `scripts/walks/anchors-along-route.mjs <slug>`, contrôle via `node scripts/walks/mise-en-espace.mjs <slug>` (rapport `mise-en-espace.md`). Virages (gauche, droite) : colonne et liste dans `reperes.txt`. Document de relecture : `node scripts/walks/relecture.mjs <slug>`. Avant d’écrire : contrôle du tracé `node scripts/walks/controle-trace.mjs <slug>` (demi-tours, impasses, rails, voies privées, escaliers, grandes rues traversées, rues suivies avec le nombre de mots pour les couvrir ; rapport `controle-trace.md`), puis fiche de recherche `fiche-recherche.md` validée par l’autrice. Avant l’audio : `node scripts/walks/pret-pour-audio.mjs <slug>` (liste de contrôle de la charte, rapport `pret-pour-audio.md`). Aller simple : `anecdotes: ""` (et `tour` vide s’il n’y a pas d’arrêt) ; la partie n’est ni affichée, ni exportée, ni fabriquée. Les repères sont retirés par `scripts/walks/anchors.mjs` (base, audio, page).
- Email: always pipe user data through `escapeForBrevo()` (from `~/server/mail`) before inserting into `htmlContent`. NEVER let a raw `{{` into `htmlContent` or `textContent`.
- **Data** : Optimistic UI - l'interface se met à jour tout de suite, la base se synchronise en arrière-plan. Ne jamais bloquer l'interface en attendant la réponse du serveur.
- **Design** : toujours lire `src/styles/globals.css` avant de créer un composant - les CSS variables de palette, fonts et espacements y sont définies. Ne jamais utiliser de couleurs Tailwind par défaut. Police par défaut : Geist Sans.
- **UI** : toujours utiliser les composants shadcn/ui de `~/components/ui/` avant de créer des composants custom. Installer de nouveaux composants avec `npx shadcn@latest add <name>` (toujours `npx`, jamais `pnpm dlx` - ce dernier échoue avec ERR_PNPM_NO_IMPORTER_MANIFEST_FOUND).
- **Boutons-liens** : utiliser `<LinkButton href="..." variant="...">` depuis `~/components/ui/link-button`. JAMAIS `<Button asChild><Link>...</Link></Button>` - shadcn v4 n'expose pas `asChild` et ça casse le build.
- **Police Geist** : Geist (via `next/font/google`) est wirée dans `<html className={geist.variable}>` (`src/app/layout.tsx`) + rule `--font-sans` dans `globals.css`. Ne JAMAIS retirer ces éléments en modifiant `layout.tsx` ou `globals.css` - sans ça, l'app tombe sur Times New Roman. Pour changer la police, remplacer Geist explicitement par une autre Google Font via `next/font` en préservant la structure (import → instance → variable sur html → rule CSS).
- **Images** : toujours utiliser le composant `<Image>` de `next/image` au lieu de `<img>`. Toujours inclure un attribut `alt` descriptif.
- **Feedback** : utiliser les composants `toast` / `sonner` de shadcn/ui pour les messages de succès, erreur, et information. Ne jamais utiliser `alert()` ou `window.confirm()`.
- **Formulaires** : toute route tRPC publique qui accepte des données utilisateur (formulaire de contact, inscription, etc.) doit utiliser `rateLimitedProcedure` au lieu de `publicProcedure`.
- **API** : toute communication client-serveur passe par tRPC (routeurs dans `src/server/api/routers/`, enregistrés dans `root.ts`). Ne jamais créer de route API Next.js (`src/app/api/`) sauf pour les webhooks de services externes (Stripe, OAuth callbacks).
- **Server vs client tRPC** : server components → `import { api } from "~/trpc/server"` puis `await api.router.procedure()`. Client components → `import { api } from "~/trpc/react"` puis hooks `api.router.procedure.useQuery()`.

## Deploy
`git push` déclenche le déploiement automatique sur Vercel. Ne jamais utiliser `vercel --prod` directement.

## Pousser des variables d'environnement
Pour tout ajout/modification d'env var (local `.env` + Vercel), invoquer la skill interne `_push-env-vars`. Elle gère le `.env` local ET Vercel (production / preview / development) en une seule opération, de façon idempotente, et évite le piège `echo` (qui ajoute un `\n` invisible).
Ne JAMAIS invoquer `vercel env add` directement.
Vérifier en fin de chaîne : `vercel env pull .env.check --environment=production --yes` puis inspecter, puis `rm .env.check`.

## Variables d'environnement
- `DATABASE_URL` - Neon PostgreSQL connection string (secret, jamais affiché).
- `BREVO_API_KEY` - clé API Brevo (secret)
- `BREVO_SENDER_EMAIL` - expéditeur (ballandj@lavache.com, vérifié chez Brevo)
- `BREVO_SENDER_NAME` - nom d'expéditeur
- `CONTACT_RECIPIENT_EMAIL` - destinataire des notifications de demandes (facultatif, sinon BREVO_SENDER_EMAIL)
- `NEXT_PUBLIC_APP_URL` - URL publique du site (https://ton-quartier-se-la-raconte.vercel.app en prod/preview, http://localhost:3000 en dev).

## Backups
Sauvegardes automatiques de la base Neon via l'horloge partagée Cloudflare (`hypervibe-jobs`).
- **Calendrier** : le 1er et le 15 du mois à 3 h UTC (~toutes les 2 semaines), cadence partagée par tous les projets sauvegardés
- **Rétention** : 2 copies récentes + jusqu'à 3 copies d'archive (une tous les ~3 mois, gardées 9 mois max)
- **Branches Neon** : 5 max par projet
- **Registre des tâches** : `~/.hypervibe-jobs/jobs.js` (versionné ; tâche `neon-backups`)
- **Journaux** : `cd ~/.hypervibe-jobs && npx wrangler tail`

## Cartes - MapLibre + OpenFreeMap
La carte est rendue par <MapLoader /> (import dynamique, ssr: false) : le composant touche `window`, il ne peut pas être rendu côté serveur.

**Fonds de carte** : OpenFreeMap (gratuit, sans clé, sans cookie, serveurs UE, financé par dons, pas de SLA). Le navigateur du visiteur charge les tuiles chez OpenFreeMap, qui reçoit donc son adresse IP (déclaré dans la politique de confidentialité). En cas de panne, changer la constante `TILE_STYLE_URL` en haut de `src/components/site/map.tsx` (solutions de repli documentées en commentaire).

**Tracé des balades** : chaque balade porte son propre tracé, dessiné une fois à la création (liste de positions stockée en base), affiché en couche GeoJSON ligne. Pas de calcul d'itinéraire à la volée, pas de position du visiteur.

**SEO + accessibilité** : toute page avec une carte a un `<noscript>` listant les lieux + lien `google.com/maps/search/?api=1&query=lat,lng`.

**Worker MapLibre (v6)** : `public/maplibre/` est recopié depuis node_modules par `scripts/copy-maplibre-worker.mjs` (hooks predev, prebuild, prepreview) et ignoré par git. Toute nouvelle carte commence par `import "~/components/site/maplibre-worker";`. Ne jamais redescendre maplibre-gl sous 6.4.1 (faille XSS) ni react-map-gl sous 8.1.2.

## Email - Brevo quirk

Brevo runs implicit Mustache-style templating on `htmlContent` and `textContent` at send time. Any `{{` in the body raises an async parse failure - the SDK call already returned 201, so the `try/catch` sees nothing and the email is silently dropped.

**Rules:**
- Always pipe user-provided or error-derived strings through `escapeForBrevo()` before inserting into `htmlContent`.
- For `textContent`, at minimum neutralize `{{` with `.replace(/{{/g, "{ {")`.
- Treat `await sendMail(...)` as "best effort, not confirmed sent".

## Données personnelles - demandes de balade

Page `/recevoir-une-balade` → table `walk_request` (e-mail, point de départ = rue ou carrefour, jamais l'adresse complète, lieu souhaité facultatif, date du consentement). Router `walkRequest.create` (rate limit + champ piège). **E-mails automatiques désactivés** (`WALK_REQUEST_EMAILS` absent) : l'expéditeur `@lavache.com` est un domaine partagé de Mailo qui n'autorise pas Brevo (SPF/DMARC), les envois sont rejetés. Les réactiver seulement après avoir authentifié un domaine propre au projet chez Brevo (`/add-domain`), changé `BREVO_SENDER_EMAIL`, mis `WALK_REQUEST_EMAILS=on`, et remis Brevo dans la politique de confidentialité (`update-privacy-policy.mjs --add brevo`).
- **Consulter les demandes** : `node scripts/demandes.mjs [jours]` (lecture seule). L'éditrice écrit elle-même aux personnes depuis sa messagerie.
- **Conservation** : jusqu'à la fin du test, et au plus 12 mois après la demande. Purge manuelle : `DELETE` via `scripts/neon/run-sql.mjs` (drapeau `--destructif`), sur demande de l'éditrice ou à l'échéance.
- **Droits** : demande de suppression par e-mail à l'éditrice → supprimer la ligne correspondante.
- Ne jamais afficher ces données dans le site public ; pas d'interface d'administration pour l'instant (lecture à la demande de l'éditrice).
