# Créer la base de données — Guide pgAdmin 4

Ce guide explique comment créer la base PostgreSQL utilisée par ce projet
avec **pgAdmin 4**, puis y appliquer le schéma Prisma (`prisma/schema.prisma`).

## 0. Pourquoi Prisma 6 (et pas 7) ?

Prisma vient de sortir la version 7, qui change en profondeur la façon de
configurer la connexion (retrait du `url` dans `schema.prisma`, nouveau
fichier `prisma.config.ts`, adapters obligatoires). C'est encore récent et
source de complications pour un premier projet. Ce projet est donc épinglé
sur **Prisma 6** (`^6.19.3`), stable, qui garde la méthode simple ci-dessous
— tu n'as rien de particulier à faire, juste suivre les étapes normalement.

## 1. Prérequis

- PostgreSQL installé sur ta machine (pgAdmin 4 est généralement installé
  avec le pack officiel PostgreSQL : https://www.postgresql.org/download/).
- Retenir le mot de passe du **superutilisateur `postgres`** défini à
  l'installation — pgAdmin te le demandera à la première connexion.

## 2. Se connecter au serveur dans pgAdmin 4

1. Ouvre **pgAdmin 4**.
2. Dans le panneau de gauche (*Browser*), déplie **Servers**.
3. S'il n'y a pas déjà un serveur, clique droit sur **Servers → Register → Server...**
   - Onglet **General** → Name : `Local` (ou ce que tu veux).
   - Onglet **Connection** → Host : `localhost`, Port : `5432`,
     Username : `postgres`, Password : *(ton mot de passe)*.
   - Coche *Save password* si tu veux éviter de le retaper.
   - Clique **Save**.
4. Le serveur apparaît et se connecte automatiquement.

## 3. Créer la base de données

1. Déplie ton serveur → clique droit sur **Databases → Create → Database...**
2. Onglet **General** :
   - **Database** : `training_center_erp`
   - **Owner** : `postgres`
3. Clique **Save**.

La base `training_center_erp` apparaît maintenant sous **Databases**.
Elle est vide — c'est normal, Prisma va créer toutes les tables.

## 4. Configurer la connexion côté projet

1. Dans le dossier du projet, copie `.env.example` en `.env` :
   ```powershell
   copy .env.example .env
   ```
2. Ouvre `.env` et vérifie/ajuste la ligne `DATABASE_URL` avec **ton**
   mot de passe PostgreSQL :
   ```
   DATABASE_URL="postgresql://postgres:TON_MOT_DE_PASSE@localhost:5432/training_center_erp?schema=public"
   ```

## 5. Appliquer le schéma Prisma à la base

Dans le terminal, à la racine du projet :

```powershell
npm install
npm run db:push
```

`db:push` lit `prisma/schema.prisma` et crée **toutes les tables**
(students, teachers, groups, modules, rooms, schedule_sessions,
attendance_records, payments, exams, certificates, etc.) directement dans
`training_center_erp`. Retourne dans pgAdmin, clique droit sur la base →
**Refresh**, puis déplie **Schemas → public → Tables** : toutes les tables
doivent apparaître.

> `db:push` est idéal en développement (rapide, pas d'historique de
> migration). Plus tard, pour un vrai suivi de version du schéma, on
> utilisera plutôt `npm run db:migrate` (crée des fichiers de migration
> SQL versionnés dans `prisma/migrations/`).

## 6. (Optionnel) Peupler la base avec des données de démonstration

```powershell
npm run db:seed
```

Ça insère un petit jeu de données cohérent (un centre, une salle, un
groupe, un professeur, un module, un étudiant, une séance, un paiement) —
pratique pour vérifier que tout fonctionne sans tout ressaisir à la main.

## 7. Vérifier les données

Deux façons :

- **Dans pgAdmin** : clique droit sur une table (ex. `students`) →
  **View/Edit Data → All Rows**.
- **Avec Prisma Studio** (interface visuelle plus simple) :
  ```powershell
  npm run db:studio
  ```
  Ça ouvre `http://localhost:5555` avec une interface pour parcourir et
  éditer toutes les tables.

## Dépannage rapide

| Problème | Cause probable |
|---|---|
| `password authentication failed` | Mauvais mot de passe dans `DATABASE_URL` |
| `database "training_center_erp" does not exist` | La base n'a pas été créée à l'étape 3, ou mauvais nom dans `DATABASE_URL` |
| `Can't reach database server` | Le service PostgreSQL n'est pas démarré (vérifier dans *Services* Windows, ou relancer pgAdmin) |
| Port occupé / différent de 5432 | Vérifie le port réel dans pgAdmin (clique droit sur le serveur → Properties → Connection) et ajuste `DATABASE_URL` |

## Où est le schéma ?

Tout le schéma (tables, relations, enums) est dans **`prisma/schema.prisma`**
— c'est la seule source de vérité. Il reflète exactement les entités déjà
utilisées côté Frontend (Student, Teacher, Group, CourseModule, Room,
ScheduleSession, AttendanceRecord, Payment, Enrollment, Exam, Certificate,
Document, Notification, User, CenterSettings).

La prochaine étape (Backend) branchera de vraies routes API sur ces tables
via `src/lib/prisma.ts`, en remplaçant progressivement chaque service Mock
(`features/*/services/*.ts`) — un module à la fois, comme convenu.
