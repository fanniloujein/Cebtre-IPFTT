# Training Center ERP — Frontend (Étape 1 : Architecture)

Plateforme de gestion interne pour centre de formation. Ce dépôt contient
**uniquement le Frontend**, avec données simulées (Mock Data). Aucune API
n'est connectée à ce stade.

## Stack technique

| Domaine        | Choix                                              |
|-----------------|-----------------------------------------------------|
| Framework       | Next.js 16 (App Router) + React 19 + TypeScript strict |
| Style           | Tailwind CSS v4 + design tokens CSS (voir `globals.css`) |
| Composants UI   | shadcn/ui (style "new-york"), conventions posées dans `components.json` |
| Formulaires     | React Hook Form + Zod                              |
| Tableaux        | TanStack Table                                     |
| Data fetching   | TanStack Query (prêt pour l'étape 4, branché sur des services mock pour l'instant) |
| État global     | Zustand                                             |
| Animations      | Framer Motion                                       |
| Graphiques      | Recharts                                            |
| Icônes          | Lucide                                              |

## Pourquoi cette architecture

Le projet doit terminer avec ~18 modules métier (étudiants, professeurs,
paiements, examens...) partagés entre 6 rôles. Deux risques à anticiper dès
l'architecture :

1. **Couplage** : si chaque module écrit ses composants et ses données
   n'importe où, le projet devient ingérable dès le 5e module.
2. **Migration API** : à l'étape 4, chaque Mock Data sera remplacé par un
   vrai appel API **un module à la fois**, sans réécrire les pages.

La réponse est une **architecture feature-based** : chaque module métier est
un dossier autonome sous `src/features/`, avec la même structure interne
(`components/`, `hooks/`, `types/`, `data/`, `services/`). Le dossier
`services/` est le seul point de contact avec les données — aujourd'hui il
retourne du Mock Data avec un délai simulé, demain il fera un `fetch`. Les
pages dans `src/app/` restent minces et ne font qu'assembler des morceaux de
`features/`.

## Structure des dossiers

```
src/
  app/                        Routing Next.js (App Router)
    (auth)/login/
    (dashboard)/               Layout protégé commun (Sidebar + Navbar)
      dashboard/  students/  teachers/  modules/  groups/
      schedule/   rooms/     attendance/ payments/ enrollments/
      exams/      grades/    certificates/
      users/      roles/     notifications/ documents/ settings/

  components/                 Composants transverses, agnostiques du métier
    ui/                        Primitives shadcn/ui (Button, Card, Table...)
    layouts/                   Sidebar, Navbar, Breadcrumb, AppShell
    shared/                    DataTable, SearchBar, FilterBar, EmptyState...

  features/                   Un dossier par module métier (voir plus haut)
    <module>/
      components/  hooks/  types/  data/  services/

  hooks/                       Hooks globaux (use-mobile, use-debounce...)
  services/                    Utilitaires d'accès aux données globaux
  types/                       Types globaux (Person, AuthUser, ApiResponse)
  utils/                       Fonctions pures (formatCurrency, formatDate...)
  constants/                   routes.ts, roles.ts (rôles + permissions)
  data/                        Mock data globales et transverses
  lib/                         utils.ts (cn), config des librairies externes
  store/                       Zustand : auth-store, ui-store
  config/                      site-config.ts, nav-config.ts (menu par rôle)
  providers/                   ThemeProvider, QueryProvider, ToastProvider
```

Chaque dossier contient un `README.md` expliquant précisément son rôle.

## Modèle des rôles

Défini dans `src/constants/roles.ts` : Administrateur, Directeur,
Secrétaire, Comptable, Professeur, Étudiant — avec une matrice de
permissions par module (`PermissionMatrix`), prête à être peuplée à l'étape
"Rôles & Permissions".

## Design system (point de départ)

Palette **"Ink & Parchment"** posée dans `src/app/globals.css` (variables
CSS, clair + sombre) :
- Bleu encre `#2A3EB1` — actions principales, marque.
- Ambre "sceau académique" `#C8922F` — réservé aux signaux de réussite
  (notes, certificats, statuts positifs), en écho au monde académique du
  centre de formation.
- Neutres ardoise froids pour le reste — proche de Linear/Notion.

Ces tokens seront affinés visuellement lors de la construction réelle du
Dashboard et de la Sidebar (prochaine étape), mais la structure est posée
pour que shadcn/ui s'y branche directement.

## Ce qui est fait

- **UI primitives** (`components/ui/`) : Button, Card, Badge, Avatar,
  DropdownMenu, Sheet, Separator, Tooltip, Input, Skeleton — écrites à la
  main dans le style shadcn/ui "new-york" (le CLI officiel n'est pas
  joignable depuis ce sandbox, donc pas de composants générés automatiquement,
  mais la convention `components.json` reste compatible si tu lances le CLI
  toi-même plus tard).
- **Layout** (`components/layouts/`) : `AppShell`, `Sidebar` (collapsible,
  menu filtré par rôle), `Navbar` (recherche, sélecteur de rôle de test,
  bascule clair/sombre, notifications, menu utilisateur), `Breadcrumb`.
  Sidebar mobile en `Sheet` (< 1024px).
- **Stores Zustand** (`store/index.ts`) : `useUiStore` (sidebar, sheet
  mobile) et `useAuthStore` (utilisateur simulé + rôle actif, changeable
  depuis la Navbar pour prévisualiser chaque rôle).
- **Dashboard** (`features/dashboard/`) : 4 cartes de statistiques, graphique
  Revenus/Dépenses et graphique Présences (Recharts), cours du jour,
  notifications récentes — données Mock + TanStack Query + squelettes de
  chargement.
- **Module Étudiants** (`features/students/`) complet :
  - Liste : `DataTable` générique (tri, pagination) + recherche + filtres
    (niveau, groupe, statut).
  - Ajout / modification : formulaire dans une `Dialog`, React Hook Form +
    validation Zod, tous les champs du brief (identité, contact, CIN,
    niveau, spécialité, groupe, statut).
  - Suppression avec confirmation (`ConfirmDialog`).
  - Fiche détaillée (`/students/[id]`) : profil, onglets Informations /
    Documents / Historique.
  - Service mock en mémoire (`students-service.ts`) avec CRUD + délai
    simulé, 28 étudiants de démonstration.
  - Nouvelles primitives UI réutilisables : Dialog, Select, Tabs, Label,
    Textarea, `DataTable` partagée, `StatusBadge` partagé, `ConfirmDialog`
    partagé, `PageHeader` partagé — donc les prochains modules
    (Professeurs, Paiements...) iront plus vite.
- Build de production vérifié sans erreur, y compris la route dynamique
  `/students/[id]`.

- **Module Professeurs** (`features/teachers/`) : liste, formulaire,
  fiche détaillée (Infos / Modules & disponibilités / Documents).
- **Module Modules** (`features/modules/`) : liste + formulaire
  (nom, description, volume horaire, professeur, classe).
- **Module Groupes** (`features/groups/`) : liste + formulaire, avec
  barre de remplissage effectif/capacité.
- **Module Salles** (`features/rooms/`) : liste + formulaire, statut
  disponible / occupée / maintenance, équipements.
- **Module Emploi du temps** (`features/schedule/`) : vue calendrier
  hebdomadaire (5 jours × 4 créneaux), glisser-déposer natif (HTML5) pour
  déplacer une séance, détection visuelle des conflits (salle/professeur
  déjà occupé sur un créneau).
- **Module Présences** (`features/attendance/`) : sélection groupe + date,
  pointage par étudiant (Présent / Retard / Absent / Justifié), compteurs
  en temps réel.
- **Module Paiements** (`features/payments/`) : plans de paiement par
  étudiant (montant total, réduction, échéance), paiements partiels avec
  génération automatique de numéro de reçu, historique complet des
  transactions, statut calculé automatiquement (Payé / Partiel / En retard
  / En attente) à partir des paiements enregistrés — pas un champ figé.
- **Module Inscriptions** (`features/enrollments/`) : liste + formulaire,
  statut Confirmée / En attente / Annulée.
- **Module Examens & Notes** (`features/exams/`) : liste des examens,
  fiche par examen avec saisie des notes en ligne, moyenne de classe et
  classement calculés automatiquement.
- **Module Certificats** (`features/certificates/`) : liste, génération
  (Attestation de scolarité / de réussite / Certificat de fin de
  formation), téléchargement PDF (simulé pour l'instant — vraie génération
  à l'étape Backend).
- Build de production vérifié sans erreur sur les 16 routes.

## Étape 2 — Base de données PostgreSQL (Prisma) ✅

Le schéma complet est dans **`prisma/schema.prisma`** : il reflète 1:1
toutes les entités déjà modélisées côté Frontend (User, Student, Teacher,
Group, CourseModule, Room, ScheduleSession, AttendanceRecord, Payment +
PaymentInstallment, Enrollment, Exam + ExamGrade, Certificate, Document,
Notification, CenterSettings), avec toutes leurs relations et enums.

**Pour créer la base et y appliquer le schéma, suis le guide pas-à-pas :**
📄 [`docs/pgadmin-setup.md`](./docs/pgadmin-setup.md) — création de la base
dans pgAdmin 4, configuration de `.env`, `npm run db:push`, seed de
démonstration (`npm run db:seed`), vérification avec Prisma Studio.

Résumé rapide (une fois PostgreSQL + pgAdmin installés et la base
`training_center_erp` créée) :
```powershell
copy .env.example .env
# éditer .env avec ton mot de passe PostgreSQL
npm install
npm run db:push
npm run db:seed
```

`src/lib/prisma.ts` contient déjà le client Prisma singleton, prêt pour
l'étape 3 (Backend / routes API).

> Note : `npm install` déclenche automatiquement `prisma generate`
> (script `postinstall`), qui télécharge le moteur Prisma — ça nécessite
> une connexion internet normale (pas de configuration particulière chez
> toi, juste un aléa de mon environnement de développement en bac à sable
> qui bloque ce téléchargement).

## Étape 1 — Frontend : ✅ TERMINÉ (tous les modules du brief)

- **Notifications** (`features/notifications/`) : liste complète, filtre par
  type et par lues/non lues, marquer comme lu (clic ou "tout marquer comme
  lu"), suppression.
- **Documents** (`features/documents/`) : bibliothèque centrale de tous les
  documents (étudiants + professeurs), filtre par type et propriétaire,
  ajout de métadonnées (l'upload réel de fichier arrivera à l'étape
  Backend), téléchargement (simulé).
- **Rôles & permissions** (`features/roles-permissions/`) : matrice
  Module × Rôle cliquable, dérivée automatiquement du menu (`nav-config.ts`)
  pour rester cohérente avec ce que chaque rôle voit déjà. L'Administrateur
  est verrouillé (accès total non modifiable).
- **Restriction de rôle appliquée** : le rôle **Étudiant** voit l'Emploi du
  temps en **lecture seule** (pas de glisser-déposer, pas d'ajout/suppression
  de séance) — bascule le sélecteur de rôle dans la Navbar sur "Étudiant"
  pour vérifier.
- Build de production vérifié sans erreur sur les **20 routes**.

## Authentification & espaces par rôle ✅

- **Page de connexion** (`/login`) : formulaire email + mot de passe, plus
  6 comptes de démonstration cliquables (un par rôle) — voir
  `src/data/demo-accounts.ts`. Mot de passe unique pour tous : `demo1234`.
  Double-clic sur une carte de démo = connexion directe.
- **`useAuthStore`** (`src/store/index.ts`) a été revu : `currentUser` est
  maintenant la seule source de vérité (identité + rôle liés), avec
  `login()` / `logout()`. Persisté (survit au rafraîchissement de page).
- **`RouteGuard`** (`components/layouts/route-guard.tsx`) protège tout le
  groupe `(dashboard)` : redirige vers `/login` si non connecté, et vers
  `/dashboard` (+ toast) si le rôle connecté n'a pas accès à la page
  demandée (cohérent avec le menu de `nav-config.ts`).
- **Chaque rôle a son espace** : la Sidebar, déjà filtrée par rôle, est
  maintenant la source réelle des pages accessibles (pas juste visuelle —
  navigation directe par URL bloquée aussi).
- **Emploi du temps** : les **Professeurs** ne voient et ne peuvent
  consulter que **leurs propres séances** (filtrées sur leur nom), en
  lecture seule. Les **Étudiants** voient tout l'emploi du temps du centre,
  en lecture seule. Les autres rôles gardent l'édition complète.
- Le sélecteur "Démo" dans la Navbar remplace des comptes de test complets
  (pas juste un rôle) pour rester cohérent avec ce nouveau système.
- Build de production vérifié sans erreur sur les **21 routes**.

## Identité visuelle — IPFTT ✅

- Nom du centre changé en **IPFTT** partout (`config/site-config.ts`, page
  de connexion, `<title>`, seed Prisma) — domaine email des comptes de
  démo passé à `@ipftt.tn`.
- Palette recentrée sur **bleu, jaune, blanc** : bleu `#1D4ED8` (actions,
  marque, liens), jaune `#EAB308` (accent, mise en avant, statut
  "attention"), fond blanc. Tokens dans `src/app/globals.css` (clair +
  sombre), répercutés sur les graphiques du Dashboard.

## Étape 1 : ✅ TERMINÉE — tous les modules du brief + Paramètres

- **Module Paramètres** (`features/settings/`) : infos du centre (nom,
  adresse, téléphone, email), logo (upload mock avec aperçu via
  FileReader), année scolaire active, et **sélecteurs de couleur avec
  aperçu live** — changer la couleur principale/accent met à jour
  l'interface immédiatement (avant même d'enregistrer).

## Cloisonnement des données par rôle (au-delà du menu) ✅

Jusqu'ici, un rôle non autorisé pour une page était bloqué (RouteGuard),
mais un Professeur voyait quand même **tous** les étudiants du centre sur
la page Étudiants. Ce n'était pas correct pour un usage pro. Ajout d'un
vrai cloisonnement des données, pas juste de la navigation :

- **`src/utils/teacher-scope.ts`** : déduit les groupes et modules qu'un
  professeur enseigne réellement, à partir de `features/modules` (source
  unique de vérité — pas de duplication de règles).
- **Étudiants** : un Professeur ne voit que les étudiants de ses groupes,
  en **lecture seule** (pas d'ajout/modification/suppression — juste
  "Voir la fiche"). Un bandeau l'indique clairement.
- **Présences** : le sélecteur de groupe d'un Professeur ne propose que
  ses propres groupes.
- **Examens** : un Professeur ne voit que les examens de ses modules.
- Les autres rôles (Admin, Directeur, Secrétaire, Comptable) gardent la
  vue complète, comme avant.

Ce même principe (`teacher-scope.ts` comme modèle) peut être étendu à
d'autres modules (Paiements, Certificats...) ou à un cloisonnement
similaire pour le rôle Étudiant (ne voir que ses propres notes/paiements)
si tu veux que j'aille plus loin.

- Build de production vérifié sans erreur sur les **22 routes**.

## Pas encore fait

- Cloisonnement des données pour le rôle Étudiant (actuellement il ne
  voit que l'emploi du temps général en lecture seule ; pas encore
  restreint sur Examens/Paiements/Certificats à ses propres données).
- Étape 3 (vrai Backend + JWT) et étape 4 (connexion Frontend ↔ Backend).

## Prochaine étape (après validation)

Étendre le cloisonnement au rôle Étudiant (ses propres notes, paiements,
certificats), puis démarrer l'étape 3 (Backend).

## Lancer le projet

```bash
npm install
npm run dev
```
