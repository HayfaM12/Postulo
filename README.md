# Educa Conseil — Plateforme EdTech (prototype front-end)

Portail universitaire international (type Studyportals / ApplyBoard) adapté à Educa Conseil :
recherche d'universités, candidature en ligne et accompagnement, avec 4 espaces métier
(étudiant, agent, université, CRM admin).

**Stack :** Next.js 14 (App Router) · TypeScript · Tailwind CSS · lucide-react.

---

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
```

> Les polices (Plus Jakarta Sans + Inter) sont chargées via `<link>` Google Fonts dans `app/layout.tsx`.

---

## Importer dans un outil

- **Cursor / VS Code** : ouvrir le dossier, `npm install`, `npm run dev`. Tout est typé et commenté.
- **Bolt.new / Lovable** : glisser le dossier (ou le `.zip`) dans le projet, ou recréer l'arbre `app/` + `components/`. Les tokens de design sont dans `tailwind.config.ts`.
- **Figma** : utiliser le **prototype HTML interactif** (`Educa_Conseil_Prototype.html`) comme référence visuelle (import via plugin « HTML to Figma » ou capture des écrans). Le design system est documenté dans `docs/02-design-system.md`.

---

## Arborescence du code

```
app/
  page.tsx                     Accueil
  recherche/                   Recherche + résultats
  universite/[id]/             Fiche université (SSG)
  programme/[id]/              Fiche programme (SSG)
  blog/  a-propos/  contact/  faq/
  connexion/  inscription/     Authentification
  etudiant/                    Espace étudiant (8 écrans)
  agent/                       Espace agent (5 écrans)
  espace-universite/           Espace université (5 écrans)
  admin/                       CRM admin (10 écrans)
components/
  ui/         Badge, Stat, Avatar, Table  (primitives)
  marketing/  Header, Footer, UniCard     (site public)
  portal/     Shell (sidebar+topbar), configs de navigation
lib/
  data.ts     Données simulées (à remplacer par l'API)
  utils.ts    Helpers (dégradés, statuts, formats)
docs/
  01-arborescence-et-wireframes.md
  02-design-system.md
  03-specs-ux-ui.md
```

## Carte des routes (40 écrans)

| Espace | Routes |
|---|---|
| Public | `/` · `/recherche` · `/universite/[id]` · `/programme/[id]` · `/blog` · `/a-propos` · `/contact` · `/faq` |
| Auth | `/connexion` · `/inscription` |
| Étudiant | `/etudiant/dashboard` · `/candidatures` · `/admissions` · `/documents` · `/profil` · `/paiements` · `/messagerie` · `/notifications` |
| Agent | `/agent/dashboard` · `/etudiants` · `/commissions` · `/rapports` · `/documents` |
| Université | `/espace-universite/dashboard` · `/candidatures` · `/validation` · `/lettres` · `/statistiques` |
| CRM Admin | `/admin/dashboard` · `/kpi` · `/reporting` · `/etudiants` · `/etudiants/[id]` (fiche étudiant inscrit 360°) · `/leads` · `/leads/[id]` (fiche prospect 360°) · `/pipeline` · `/whatsapp` · `/marketing` · `/universites` · `/programmes` · `/utilisateurs` |

## Note d'implémentation

Les écrans à forte densité (dashboards étudiant et admin, pipeline Kanban, accueil, recherche,
fiches) sont **codés en entier**. Les autres écrans de portail sont câblés sur le bon shell de
navigation avec leur spécification ; **la maquette interactive complète de chaque écran** se trouve
dans `Educa_Conseil_Prototype.html` (vanilla JS, sans dépendance) — c'est la référence pixel à
reproduire avec les composants déjà fournis dans `/components`.

## Logo & photos

- **Logo** : `components/ui/Logo.tsx` (toque + pompon or, SVG). Pour votre logo officiel, remplacez ce composant.
- **Photos** : `lib/photos.ts` mappe chaque nom à une image (data URI de portraits illustrés par défaut). Pour de vraies photos, remplacez la valeur par une URL d'image (`https://…`) ou un import local. Le composant `Avatar` affiche la photo si présente, sinon un avatar à initiales.
