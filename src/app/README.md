# app/

Routing Next.js (App Router). Chaque dossier = une route.

- `(auth)/` — groupe de routes non authentifiées (login).
- `(dashboard)/` — groupe de routes protégées, partage un `layout.tsx` commun
  (Sidebar + Navbar + Breadcrumb). Un dossier par module métier
  (students, teachers, modules, groups, schedule, rooms, attendance,
  payments, enrollments, exams, grades, certificates, users, roles,
  notifications, documents, settings).

Les fichiers `page.tsx` ici restent fins : ils orchestrent les composants
définis dans `src/features/<module>/components`. Aucune logique métier ou
donnée mock ne vit directement dans `app/`.
