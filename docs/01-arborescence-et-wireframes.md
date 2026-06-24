# Arborescence & wireframes textuels — Educa Conseil

## 1. Arborescence du site

```
EDUCA CONSEIL
│
├── SITE PUBLIC
│   ├── Accueil
│   ├── Recherche universités  ──►  Résultats de recherche
│   ├── Fiche université  ──►  Fiche programme
│   ├── Blog
│   ├── À propos
│   ├── Contact
│   └── FAQ
│
├── AUTHENTIFICATION
│   ├── Connexion
│   └── Inscription
│
├── ESPACE ÉTUDIANT
│   ├── Tableau de bord
│   ├── Mes candidatures
│   ├── Mes admissions
│   ├── Documents
│   ├── Profil
│   ├── Paiements
│   ├── Messagerie
│   └── Notifications
│
├── ESPACE AGENT
│   ├── Tableau de bord
│   ├── Mes étudiants
│   ├── Commissions
│   ├── Rapports
│   └── Documents
│
├── ESPACE UNIVERSITÉ
│   ├── Tableau de bord
│   ├── Candidatures
│   ├── Validation dossiers
│   ├── Lettres d'admission
│   └── Statistiques
│
└── CRM ADMINISTRATION
    ├── Dashboard global
    ├── KPI
    ├── Reporting
    ├── Gestion leads
    ├── Pipeline commercial (Kanban)
    ├── WhatsApp Business
    ├── Marketing
    ├── Universités
    ├── Programmes
    └── Utilisateurs
```

## 2. Wireframes textuels

### Accueil
```
HEADER     Logo | Accueil  Universités  Blog  À propos  FAQ  Contact | [Connexion] [Créer un compte]
HERO       Badge « Plateforme d'orientation »
           Titre : « Trouvez, comparez et candidatez… »
           Sous-titre
           BARRE DE RECHERCHE  [Pays ▼] [Domaine ▼] [Niveau ▼] [Rechercher]
           STATS  12 000+ · 450+ · 28 · 94%
SECTION    Universités populaires        [Voir tout →]
           [Carte u1][Carte u2][Carte u3][Carte u4]
SIGNATURE  Ruban de parcours  Recherche → Pré-éval → Candidature → … → Départ
SECTION    Comment ça marche  [1 Cherchez][2 Candidatez][3 Partez]
CTA        Bandeau navy « Prêt à construire votre projet ? » [Démarrer]
FOOTER     4 colonnes de liens + mentions
```

### Recherche / Résultats
```
HEADER
BARRE      [Recherche texte .....................] [Rechercher]
LAYOUT 2 colonnes :
  ASIDE (filtres, sticky)        CONTENU
  - Pays (cases)                 - « N universités trouvées »  [Trier ▼]
  - Type                         - Chips de filtres actifs
  - Domaine                      - GRILLE de cartes université (3 col.)
  - Niveau                       - Pagination
  - Frais (slider)
FOOTER
```

### Fiche université
```
HERO navy : Logo | Drapeau · Type · ★Note | Nom | Ville · Rang | [♡ Favoris][Candidater]
LAYOUT 2 colonnes :
  CONTENU                              ASIDE (sticky)
  - Onglets (Présentation, Programmes…) - Carte « Informations clés »
  - Texte présentation                  - Carte « Prochaine échéance » [Candidater]
  - 3 cartes atouts
  - Liste des PROGRAMMES (cartes cliquables → fiche programme)
FOOTER
```

### Fiche programme
```
Fil d'Ariane : Université › Programme
LAYOUT 2 colonnes :
  CONTENU                              ASIDE (sticky)
  - Badges (niveau, domaine, langue)    - Prix /an
  - Titre + université                  - [Candidater] [♡ Favoris]
  - 4 cartes faits (rentrée, durée…)    - Garanties (3 lignes ✓)
  - Description
  - Conditions d'admission (liste ✓)
```

### Connexion / Inscription
```
SPLIT 50/50 :
  PANNEAU MARQUE (navy)        FORMULAIRE
  - Logo                       - Lien secondaire (créer / déjà inscrit)
  - Accroche + stats           - Titre
                               - Champs (e-mail, mot de passe[, nom, pays])
                               - [Se connecter / Créer mon compte]
                               - Séparateur « ou » + Google
```

### Espace étudiant — Tableau de bord
```
SIDEBAR (navy) | TOPBAR (recherche, cloche, avatar)
PAGEHEAD  « Bonjour Amira »  [Explorer][Nouvelle candidature]
STATS     Candidatures · Admission · Documents · Total réglé
PANNEAU   « Votre parcours » + RUBAN (étape courante : Soumis)
2 COLONNES  Candidatures récentes (tableau)   |   À faire (liste de tâches)
```

### Espace étudiant — autres écrans
```
Mes candidatures : chips de filtres + cartes (ruban par dossier)
Mes admissions   : carte admission confirmée (CTA lettre + acompte) + grille décisions
Documents        : zone dépôt drag&drop (OCR) + grille fichiers (statut)
Profil           : carte profil + complétude | onglets + formulaire
Paiements        : 3 stats + tableau historique ([Payer]/[Télécharger])
Messagerie       : liste conversations | fil de bulles + saisie
Notifications    : liste (lues/non lues) + [Tout marquer comme lu]
```

### Espace agent
```
Dashboard   : 4 stats + graphe performance + donut statuts
Étudiants   : filtres + tableau (étudiant/programme/destination/statut/commission)
Commissions : 4 stats + tableau (base/taux/commission/statut) + [Demander virement]
Rapports    : barres mensuelles + répartition par destination
Documents   : grille contrats & dossiers
```

### Espace université
```
Dashboard   : 4 stats + tableau « à traiter » + entonnoir de recrutement
Candidatures: filtres + tableau (réf/candidat/programme/statut) [Examiner]
Validation  : 2 colonnes — pièces du dossier (aperçu) | synthèse candidat + reco IA + POPUP lettre
Lettres     : tableau lettres émises [Télécharger PDF]
Statistiques: 4 stats + candidatures/programme + origine candidats (donut)
```

### CRM Admin
```
Dashboard global : 4 stats + entonnoir commercial + leads récents
KPI              : grille 8 KPI (variation M-1) + courbe conversion 12 mois
Reporting        : onglets + dossiers/destination + top universités
Gestion leads    : 4 stats + tableau leads (case/score/étape/agent) + filtres
Pipeline (Kanban): colonnes par étape, cartes lead (score, source, agent), drag & drop
WhatsApp         : 4 stats + scénarios automatisés (toggle) + aperçu de modèle
Marketing        : 4 stats + tableau campagnes (canal/budget/leads/CPL)
Universités      : filtres + tableau (pays/type/programmes/dossiers/statut)
Programmes       : filtres niveau + tableau (université/niveau/frais/places)
Utilisateurs     : tableau (e-mail/rôle/statut) + rôles & permissions (RBAC)
```
