# Design System — Educa Conseil

Style : **moderne · professionnel · international · éducation premium**.
Tous les tokens sont implémentés dans `tailwind.config.ts` et `app/globals.css`.

## 1. Palette

| Rôle | Nom | Hex | Usage |
|---|---|---|---|
| Marque | Navy (logo) | `#183058` | En-têtes, sidebar, texte fort, hero |
| Primaire | Teal | `#0E9F8E` | Actions, liens, états actifs, accents |
| Accent | Or | `#E2A33B` | Mises en avant premium |
| Marque | Rouge (logo) | `#E83030` | Accent de marque (bannière, badges) |
| Fond | Surface | `#F6F8FB` | Arrière-plan applicatif |
| Carte | Blanc | `#FFFFFF` | Surfaces, cartes, panneaux |
| Texte | Ink / Slate / Muted | `#15233A` / `#4A5A70` / `#7C8AA0` | Titres / corps / légendes |
| Bordure | Line | `#E4E9F0` | Séparateurs, contours |
| Succès | Green | `#2B9C6E` | Validé, payé, accepté |
| Info | Blue | `#3B82C4` | Soumis, en cours |
| Alerte | Warn | `#E0A042` | En attente, à compléter |
| Erreur | Danger | `#D4574E` | Manquant, refusé |

Chaque couleur d'état dispose d'une teinte claire `-50` pour les fonds de badges.

## 2. Typographie

- **Display — Plus Jakarta Sans** (700/800) : titres, chiffres-clés, boutons, navigation.
- **Body — Inter** (400/500/600) : paragraphes, tableaux, formulaires.

Échelle : `54 / 34 / 26 / 20 / 16 / 14 / 13 / 12 px`. Interlignage corps 1.5 ; titres 1.1–1.2 ; titres en `tracking-tight`.

## 3. Rayons, ombres, espacements

- Rayons : `8` (sm) · `12` (base) · `18` (lg / cartes) · `26px` (modales).
- Ombres : `sm` (cartes au repos) · `base` · `lg` (survol, popups, hero).
- Grille d'espacement multiple de 4 ; gouttière de grille 20px ; padding carte 20–22px.

## 4. Composants

| Composant | Variantes / états | Classe |
|---|---|---|
| Bouton | Primaire (teal), Navy, Or, Ghost, Soft, Small, Icône | `.btn .btn-primary …` |
| Badge / statut | teal, navy, gold, green, blue, warn, red, gray | `.badge` + `StatusBadge` |
| Carte | repos / survol (élévation), carte stat, panneau (header+body) | `.card` `.panel` |
| Champ | texte, select, textarea, champ à icône, focus ring teal | `.input` `.label` |
| Tableau | en-tête majuscule muted, lignes survolables, badges en cellule | `<Table>` |
| Avatar / logo | dégradé déterministe + initiales (aucune image externe) | `Avatar` `UniLogo` |
| Sidebar | item actif (fond teal 15% + liseré), groupes | `PortalShell` |
| Kanban | colonnes par étape, carte lead (score + source + agent) | page `pipeline` |
| Modale | header / body / footer, overlay flouté | prototype HTML |

## 5. Élément signature

Le **ruban de parcours** (« passeport étudiant ») : suite d'étapes numérotées
(`Prospect → Pré-évaluation → Documents → Dossier complet → Soumis → Admission → Départ`)
avec états *fait / en cours / à venir*. Réutilisé sur l'accueil, le dashboard étudiant et chaque
candidature. C'est le repère visuel central de la plateforme.

## 6. Iconographie

Jeu de traits réguliers (lucide-react dans Next.js ; SVG inline dans le prototype HTML),
épaisseur 2px, coins arrondis. Icônes métier : université (building), programme (book),
admission (award), paiement (card), WhatsApp, marketing (megaphone), parcours (graduation).
