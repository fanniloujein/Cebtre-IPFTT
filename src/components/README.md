# components/

Composants **génériques et transverses**, réutilisables par n'importe quel
module métier.

- `ui/` — primitives shadcn/ui (Button, Input, Card, Dialog, Table, Badge,
  Dropdown, Sheet, Tabs, Toast...). Génériques, sans logique métier.
- `layouts/` — Sidebar, Navbar, Breadcrumb, PageHeader, AppShell : la
  charpente visuelle commune à tout le dashboard.
- `shared/` — composants composés mais toujours agnostiques du métier :
  DataTable (wrapper TanStack Table), SearchBar, FilterBar, EmptyState,
  StatusBadge, ConfirmDialog, FileUploadZone, PaginationControls...

Règle : si un composant connaît un concept métier (« étudiant », « paiement »,
« examen »...), il n'a pas sa place ici — il va dans `features/`.
