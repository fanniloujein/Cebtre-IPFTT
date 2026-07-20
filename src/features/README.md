# features/

Architecture "feature-based" : un dossier par module métier de l'ERP
(students, teachers, modules, groups, schedule, rooms, attendance,
payments, enrollments, exams, grades, certificates, users,
roles-permissions, notifications, documents, settings, auth, dashboard).

Chaque module suit la même structure interne :

```
features/<module>/
  components/   UI spécifique au module (formulaires, cartes, listes...)
  hooks/        hooks métier du module (use-students, use-student-filters...)
  types/        types TypeScript du module (Student, StudentFormValues...)
  data/         données Mock du module (mock-students.ts) — étape suivante
  services/     couche d'accès aux données, aujourd'hui simulée avec un
                délai artificiel, demain remplacée par de vrais appels API
                sans changer la signature des fonctions
```

Cette isolation permet de brancher le backend module par module (étape 4 du
projet) sans toucher aux autres modules.
