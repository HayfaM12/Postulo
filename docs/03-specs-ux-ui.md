# Spécifications UX/UI par écran — Educa Conseil

Pour chaque écran : **structure · menus · boutons · formulaires · filtres · cartes · tableaux · popups.**
Le rendu pixel de chaque écran est dans `Educa_Conseil_Prototype.html`.

---

## SITE PUBLIC

### Accueil
- **Structure** : header sticky → hero navy/teal → universités populaires → ruban parcours → « comment ça marche » → bandeau CTA → footer.
- **Menus** : nav principale (Accueil, Universités, Blog, À propos, FAQ, Contact) ; actions Connexion / Créer un compte.
- **Boutons** : Rechercher (primaire), Voir tout (ghost), Démarrer gratuitement (primaire), cartes cliquables.
- **Formulaires** : barre de recherche à 3 sélecteurs (Pays, Domaine, Niveau).
- **Cartes** : université (bandeau dégradé + drapeau + rang, logo, note, nb programmes, frais) ; étape « comment ça marche ».
- **Tableaux / Popups** : aucun.

### Recherche / Résultats
- **Structure** : barre de recherche pleine largeur + layout 2 colonnes (filtres sticky | résultats).
- **Filtres** : Pays, Type, Domaine, Niveau (cases à cocher), Frais (slider) ; chips de filtres actifs ; lien Réinitialiser.
- **Boutons** : Rechercher, tri (select), pagination.
- **Cartes** : grille de cartes université (3 colonnes).
- **Tableaux / Popups** : aucun (vue carte).

### Fiche université
- **Structure** : hero navy (identité) + 2 colonnes (contenu | aside infos sticky).
- **Menus** : onglets internes (Présentation, Programmes, Admissions, Avis).
- **Boutons** : Candidater (primaire), Favoris (ghost ♡), programmes cliquables.
- **Cartes** : « Informations clés » (type, ville, langue, étudiants, rang, frais) ; cartes programme.
- **Popups** : partage / favoris (optionnel).

### Fiche programme
- **Structure** : fil d'Ariane + 2 colonnes (détails | aside prix sticky).
- **Boutons** : Candidater, Favoris.
- **Cartes** : 4 cartes faits (rentrée, durée, langue, places) ; bloc conditions (liste ✓).
- **Formulaires** : aucun (action = Candidater).

### Blog / À propos / Contact / FAQ
- **Blog** : grille d'articles (vignette dégradé, catégorie, titre, temps de lecture).
- **À propos** : hero mission + grille de valeurs + chiffres.
- **Contact** : 2 colonnes (coordonnées | **formulaire** e-mail/message + Envoyer).
- **FAQ** : accordéons (`<details>`) question/réponse.

---

## AUTHENTIFICATION

### Connexion / Inscription
- **Structure** : split 50/50 (panneau marque navy | formulaire).
- **Formulaires** : Connexion = e-mail + mot de passe ; Inscription = nom, e-mail, mot de passe, pays + case CGU.
- **Boutons** : Se connecter / Créer mon compte (primaire pleine largeur) ; Google (ghost) ; lien bascule.
- **Popups** : mot de passe oublié (optionnel).

---

## ESPACE ÉTUDIANT
*Gabarit commun : sidebar navy (groupes Mon parcours / Mon dossier / Communication) + topbar (recherche, cloche, avatar).*

### Tableau de bord
- **Structure** : pagehead + 4 stats + panneau ruban + 2 colonnes (candidatures récentes | à faire).
- **Cartes / Tableaux** : 4 cartes stat ; tableau candidatures (programme, université, statut) ; liste de tâches.
- **Boutons** : Explorer (ghost), Nouvelle candidature (primaire), Tout voir.

### Mes candidatures
- **Filtres** : chips Toutes / En cours / Acceptées / Refusées.
- **Cartes** : une carte par candidature avec ruban d'avancement + actions (voir, message).
- **Popups** : retrait de candidature (confirmation).

### Mes admissions
- **Structure** : carte « Admission confirmée » mise en avant (or) + grille des autres décisions.
- **Boutons** : Télécharger la lettre, Régler l'acompte, Accepter l'offre.

### Documents
- **Formulaires** : zone de dépôt drag & drop (OCR).
- **Cartes / Tableaux** : grille de fichiers (type, statut Validé/En vérification/Manquant, date).
- **Popups** : aperçu de document, remplacer un fichier.

### Profil
- **Structure** : carte profil + jauge de complétude | onglets (Informations, Parcours, Préférences).
- **Formulaires** : champs éditables ; Enregistrer / Annuler.

### Paiements
- **Cartes / Tableaux** : 3 stats + tableau historique (date, objet, montant, statut, facture).
- **Boutons** : Payer, Télécharger la facture.
- **Popups** : choix du moyen de paiement.

### Messagerie
- **Structure** : 2 colonnes (liste conversations | fil de bulles + saisie + pièce jointe).

### Notifications
- **Structure** : liste chronologique (icône type, lu/non-lu) + bouton Tout marquer comme lu ; filtres par type.

---

## ESPACE AGENT
*Sidebar : Activité (Dashboard, Étudiants, Commissions) / Suivi (Rapports, Documents).*

### Tableau de bord
- 4 stats (étudiants, dossiers, admissions, commissions) + graphe performance + donut statuts ; bouton Ajouter un étudiant.

### Gestion étudiants
- **Filtres** + recherche ; **Tableau** étudiant / programme / destination / statut / commission ; action Voir le dossier.

### Commissions
- 3 stats (disponible, en attente, total) + **Tableau** (étudiant, base, taux, commission, statut) + bouton **Demander un virement** (popup RIB).

### Rapports
- Barres mensuelles + barres de répartition par destination ; export.

### Documents
- Grille de contrats et dossiers partagés (statut, télécharger).

---

## ESPACE UNIVERSITÉ
*Sidebar : Recrutement (Dashboard, Candidatures, Validation, Lettres) / Analyse (Statistiques).*

### Tableau de bord
- 4 stats (reçues, à examiner, admissions, inscrits) + tableau « à traiter » + entonnoir de recrutement.

### Gestion candidatures
- **Filtres** par statut + recherche ; **Tableau** réf / candidat / programme / date / statut ; action **Examiner**.

### Validation dossiers
- **Structure** : 2 colonnes — liste des pièces (aperçu, ✓/✗) | synthèse candidat + recommandation IA.
- **Boutons** : Accepter, Demander un complément, Refuser.
- **Popups** : **émission de la lettre d'admission** (conditions, date limite, signature) ; motif de refus.

### Lettres d'admission
- **Tableau** lettres émises (réf, candidat, programme, statut) + Télécharger PDF / Renvoyer.

### Statistiques
- 4 stats + candidatures par programme (barres) + origine des candidats (donut).

---

## CRM ADMINISTRATION
*Sidebar : Pilotage (Dashboard, KPI, Reporting) / Commercial (Leads, Pipeline, WhatsApp, Marketing) / Catalogue (Universités, Programmes, Utilisateurs).*

### Dashboard global
- 4 stats (leads, dossiers, admissions, revenus) + acquisition (barres) + sources (donut) + entonnoir commercial + leads récents ; export rapport.

### KPI
- Grille de 8 KPI (CPL, CPA, conversion, admission, délai, revenu/dossier, désistement, NPS) avec variation M-1 + courbe de conversion 12 mois.

### Reporting
- **Menus** : onglets Commercial / Universités / Agents / Financier / Marketing.
- **Tableaux** : dossiers par destination (barres) + top universités (tableau) ; export PDF/Excel.

### Gestion leads
- 4 stats + **Filtres** (chips Tous/Nouveaux/Qualifiés/Chauds) + recherche ; **Tableau** (case, lead, source, intérêt, score, étape, agent, menu) ; sélection multiple ; boutons Importer / Nouveau lead.
- **Popups** : fiche lead, assignation à un agent.

### Pipeline commercial (Kanban)
- **Structure** : colonnes par étape (Nouveau → Admission), **cartes lead** (avatar, score coloré, programme, source, agent) ; drag & drop ; bouton Ajouter par colonne ; Configurer (popup étapes).

### WhatsApp Business
- 4 stats (messages, lecture, réponse, scénarios) + liste de **scénarios** automatisés (toggle actif/pause) + aperçu de modèle (bulle) ; Nouveau scénario, Connecter un numéro.

### Marketing
- 4 stats (campagnes, impressions, leads, CPL) + **Tableau** campagnes (canal, budget, leads, CPL, statut) ; Nouvelle campagne.

### Universités
- **Filtres** (Toutes/Partenaires/En attente) + recherche ; **Tableau** (logo+nom, pays, type, programmes, dossiers, statut, éditer) ; Ajouter / Importer.

### Programmes
- **Filtres** par niveau + recherche ; **Tableau** (programme, université, niveau, domaine, frais, places, éditer) ; Ajouter.

### Utilisateurs
- **Tableau** (utilisateur, e-mail, rôle, statut, menu) ; rôles **RBAC** (Admin, Conseiller, Agent, Marketing, Université) ; Inviter (popup) ; Rôles & permissions.

---

## CRM — Fiche étudiant 360° (`/admin/leads/[id]`)

Écran central du CRM dédié au suivi de l'étudiant, ouvert depuis la liste des leads ou une carte du pipeline.

- **Structure** : en-tête identité + 4 mini-stats + ruban de progression pipeline + 2 colonnes (candidatures & historique | panneaux latéraux).
- **En-tête** : avatar, nom, identifiant lead, programme visé, badges (source, étape, score) ; actions **WhatsApp / E-mail / Appeler / Modifier l'étape**.
- **Mini-stats** : score de conversion, étape actuelle, nombre de candidatures, documents validés.
- **Pipeline** : ruban Nouveau → Contacté → Qualifié → Intéressé → Dossier ouvert → Admission (étape courante mise en évidence).
- **Candidatures liées** : tableau programme / université / statut + bouton Ajouter.
- **Activité & historique** : timeline chronologique typée (WhatsApp, e-mail, dépôt de document, changement d'étape, création) + Ajouter une note.
- **Panneaux latéraux** : Coordonnées (e-mail, téléphone, ville, pays cible, niveau, budget) ; Conseiller assigné + Réassigner ; Prochaines actions (tâches) ; Segments (tags).
- **Navigation** : lignes de la liste leads et cartes du pipeline cliquables → fiche ; bouton Retour aux leads.

> Codée intégralement dans le projet Next.js (`app/admin/leads/[id]/page.tsx`) et dans le prototype HTML.

---

## CRM — Étudiants inscrits & Fiche 360° scolarité (`/admin/etudiants`, `/admin/etudiants/[id]`)

Deuxième volet du CRM : le **suivi des étudiants déjà inscrits** (cycle scolarité), distinct du CRM d'acquisition (leads/prospects).

**Liste `/admin/etudiants`** : 4 stats (actifs, présence moyenne, soldes dus, inscriptions) + filtres (Tous / Actifs / Soldes dus / Suspendus) + tableau (étudiant, programme, année, présence %, solde, statut). Lignes cliquables → fiche.

**Fiche 360° `/admin/etudiants/[id]`** (niveau de finition du modèle EduCRM, charte Educa Conseil) :
- **En-tête** : avatar, nom, badge Étudiante, identifiant, e-mail/téléphone/adresse, statut + état civil (née le, nationalité, programme, niveau, campus, entrée) ; actions Plus d'actions / Modifier.
- **4 cartes de statut** à jauge : Dossier, Inscription, Finances, Assiduité.
- **Onglets** : Vue d'ensemble · Parcours & Inscriptions · Finances · Assiduité · Documents · Communications · Historique.
- **Vue d'ensemble** : Informations personnelles · Parcours par année · Finances · Assiduité (donut) · Communications · Documents · Activité récente.

> Codée intégralement (`app/admin/etudiants/[id]/page.tsx` + `components/portal/FicheEnrolled.tsx`, onglets `useState`) et dans le prototype HTML.
