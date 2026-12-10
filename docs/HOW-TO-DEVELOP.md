# Guide d'intégration — KASALYA — Maquettes

Document interne à l'équipe de développement. Il explique comment passer des maquettes de ce
dépôt à une implémentation fidèle dans la stack cible.

---

## 1. Ce qu'est ce dépôt

Un **livrable design**, pas une application.

Ce livrable porte **4 surfaces distinctes**. Chacune est un produit à part :

| Surface | Emplacement | Écrans | Composants | Format | Écran d'entrée | Design system |
|---|---|---|---|---|---|---|
| **Landing page** | `landing/` | 2 | 0 | plein écran | `Main.dc.html` | `landing/kasalya-a11y.css` |
| **Espace propriétaire** | `web/` | 54 | 0 | plein écran | `Dashboard.dc.html` | `web/kasalya-a11y.css` |
| **Application mobile voyageur** | `mobile/` | 60 | 0 | cadre téléphone | `Splash.dc.html` | `mobile/kasalya-a11y.css` |
| **Back-office administrateur** | `admin/` | 18 | 0 | plein écran | `Dashboard.dc.html` | `admin/kasalya-a11y.css` |

> **Ne jamais mélanger deux surfaces.** Un écran de backoffice n'appartient pas
> au parcours du site public, et une maquette mobile n'est pas la version
> responsive d'un écran web : c'est un livrable séparé, avec sa propre
> navigation et parfois ses propres composants. Vérifier de quelle surface
> relève un écran **avant** de l'implémenter.

Il contient :

- **134 écrans** en HTML/CSS/JS — des **prototypes**, pas du code de production
- un **design system** (312 tokens) : `landing/kasalya-a11y.css`
- **0 composants partagés**, chargés par les écrans via `<dc-import>`
- les visuels : `assets/`, `media/`, `uploads/`

L'objectif est de **recréer le rendu visuel** dans la technologie cible (React, Vue, Angular,
natif…). On ne transpose pas le HTML des prototypes tel quel.

---

## 2. Ce qu'il faut ignorer — important

Ces fichiers constituent la **couche de revue** : ils servent à montrer les maquettes au
client sur un serveur protégé. Ils ne font **pas partie du produit** :

- `index.html`
- `hub.html`
- `viewer.html`
- `surfaces.js`
- `guard.js`
- `.htaccess`
- `brand/`
- `README.md`

> ⚠️ La page de verrouillage (`index.html`) et son champ de code sont un dispositif de
> présentation. **N'en déduire aucun écran de connexion produit.** Le vrai parcours
> d'authentification, s'il existe, est un écran de maquette à part entière.
>
> `hub.html` et `viewer.html` relèvent du même dispositif : le hub laisse le client choisir
> une surface, le viewer affiche un écran dans un cadre (téléphone ou plein écran) avec la
> liste des écrans. Ni l'un ni l'autre n'est un composant du produit.

---

## 3. Par où commencer

**Écran d'entrée :** `landing/Main.dc.html`

1. Ouvrir cet écran et le lire **en entier**, sans le survoler. Pour le voir sans la barre
   de revue, ajouter `?raw=1` à son URL — le garde laisse alors passer.
2. Suivre ses imports : chaque `<dc-import name="X">` renvoie au composant `X.dc.html`.
3. Lire les tokens avant d'écrire la première ligne — ceux du bundle (`landing/kasalya-a11y.css`)
   pour les *valeurs*, ceux de le design system livré dans le bundle pour les *noms*.

---

## 4. Comment lire un prototype

Chaque écran est un fichier HTML autonome :

- `<x-dc>` enveloppe le contenu ; `<helmet>` regroupe les dépendances (CSS, scripts).
- `<dc-import name="X">` insère un composant partagé — l'équivalent d'un composant réutilisable.
- Les styles sont **inline**, souvent répétés. C'est une contrainte de l'outil de maquettage,
  **pas une indication d'architecture** : en production, ils deviennent des classes ou des
  composants stylés.
- `style-hover="…"` est un attribut propre au moteur de prototypage : le traduire en `:hover`.
- Les fenêtres de confirmation (ex. accepter/refuser une demande dans `ReservationDetailDemande.dc.html`)
  sont des `<div role="dialog" aria-modal="true">` codées à la main — une contrainte du prototype,
  pas un modèle à reproduire. En production, utiliser l'élément natif `<dialog>` (`showModal()`) :
  le navigateur fournit gratuitement l'inertie de la page, le piège de focus, le retour du focus,
  la fermeture par `Esc` et le geste retour mobile — sans `role="dialog"` ni `aria-modal` ajoutés à la main.

---

## 5. Les écrans

Les écrans d'une surface se lient entre eux par leur **nom de fichier** : ils ne sont
navigables qu'au sein de leur surface. Un lien d'un écran mobile vers un écran du site n'existe
pas dans le livrable — c'est un choix de design, pas un oubli.

**Landing page** — 2 écrans

- `landing/Main.dc.html`
- `landing/Mobile.dc.html`

**Espace propriétaire** — 54 écrans

- `web/Abonnement.dc.html`
- `web/AbonnementBientot.dc.html`
- `web/AbonnementDebut.dc.html`
- `web/AbonnementDesactive.dc.html`
- `web/AbonnementExpire.dc.html`
- `web/AbonnementOffres.dc.html`
- `web/AbonnementPaiement.dc.html`
- `web/Annonce1Infos.dc.html`
- `web/Annonce2Photos.dc.html`
- `web/Annonce3Equipements.dc.html`
- `web/Annonce4Prix.dc.html`
- `web/Annonce5Recap.dc.html`
- `web/Calendrier.dc.html`
- `web/CalendrierReserver.dc.html`
- `web/Confidentialite.dc.html`
- `web/Connexion.dc.html`
- `web/Dashboard.dc.html`
- `web/DashboardAbonnementBientot.dc.html`
- `web/DashboardAbonnementExpire.dc.html`
- `web/DashboardMobile.dc.html`
- `web/Inscription.dc.html`
- `web/LogementAttente.dc.html`
- `web/LogementDetail.dc.html`
- `web/LogementEdition.dc.html`
- `web/LogementModif.dc.html`
- `web/LogementRefusee.dc.html`
- `web/LogementSuspendue.dc.html`
- `web/Logements.dc.html`
- `web/LogementsSansAbonnement.dc.html`
- `web/LogementsVide.dc.html`
- `web/MotDePasseOublie.dc.html`
- `web/Notifications.dc.html`
- `web/NotificationsAbonnementBientot.dc.html`
- `web/NotificationsAbonnementExpire.dc.html`
- `web/NotificationsMobile.dc.html`
- `web/Paiements.dc.html`
- `web/PaiementsMobile.dc.html`
- `web/Profil.dc.html`
- `web/ProfilCreation.dc.html`
- `web/ReservationDetail.dc.html`
- `web/ReservationDetail009.dc.html`
- `web/ReservationDetail012.dc.html`
- `web/ReservationDetail014.dc.html`
- `web/ReservationDetail016.dc.html`
- `web/ReservationDetail017.dc.html`
- `web/ReservationDetail020.dc.html`
- `web/ReservationDetailDemande.dc.html`
- `web/Reservations.dc.html`
- `web/ReservationsMobile.dc.html`
- `web/SupprimerCompte.dc.html`
- `web/SupprimerCompteBloque.dc.html`
- `web/Verification.dc.html`
- `web/VerificationEnCours.dc.html`
- `web/VerificationVide.dc.html`

**Application mobile voyageur** — 60 écrans

- `mobile/AccueilSansPosition.dc.html`
- `mobile/Annulation.dc.html`
- `mobile/AnnulationConfirmee.dc.html`
- `mobile/Attente.dc.html`
- `mobile/AttenteDelai.dc.html`
- `mobile/Code.dc.html`
- `mobile/CodeCompte.dc.html`
- `mobile/CodeErreur.dc.html`
- `mobile/Confidentialite.dc.html`
- `mobile/Confirmation.dc.html`
- `mobile/Connexion.dc.html`
- `mobile/ConnexionCompte.dc.html`
- `mobile/ConnexionErreur.dc.html`
- `mobile/Dates.dc.html`
- `mobile/DatesConnecte.dc.html`
- `mobile/Demande.dc.html`
- `mobile/DemandeEnvoyee.dc.html`
- `mobile/DemandeExpiree.dc.html`
- `mobile/DemandeRefusee.dc.html`
- `mobile/Destination.dc.html`
- `mobile/DestinationConnecte.dc.html`
- `mobile/Echec.dc.html`
- `mobile/ErreurReseau.dc.html`
- `mobile/FavoriConnexion.dc.html`
- `mobile/Favoris.dc.html`
- `mobile/FavorisVide.dc.html`
- `mobile/FavorisVisiteur.dc.html`
- `mobile/Fiche.dc.html`
- `mobile/FicheConnecte.dc.html`
- `mobile/Filtres.dc.html`
- `mobile/FiltresConnecte.dc.html`
- `mobile/Localisation.dc.html`
- `mobile/Main.dc.html`
- `mobile/MainConnecte.dc.html`
- `mobile/ModifierProfil.dc.html`
- `mobile/MotDePasseOublie.dc.html`
- `mobile/MotDePasseOublieCompte.dc.html`
- `mobile/Notifications.dc.html`
- `mobile/Onboarding1.dc.html`
- `mobile/Onboarding2.dc.html`
- `mobile/Onboarding3.dc.html`
- `mobile/Paiement.dc.html`
- `mobile/Profil.dc.html`
- `mobile/ProfilVisiteur.dc.html`
- `mobile/Reservation.dc.html`
- `mobile/Resultats.dc.html`
- `mobile/ResultatsChargement.dc.html`
- `mobile/ResultatsChargementConnecte.dc.html`
- `mobile/ResultatsClim.dc.html`
- `mobile/ResultatsClimConnecte.dc.html`
- `mobile/ResultatsConnecte.dc.html`
- `mobile/ResultatsPrix.dc.html`
- `mobile/ResultatsPrixConnecte.dc.html`
- `mobile/ResultatsVide.dc.html`
- `mobile/ResultatsVideConnecte.dc.html`
- `mobile/Sejours.dc.html`
- `mobile/SejoursVide.dc.html`
- `mobile/SejoursVisiteur.dc.html`
- `mobile/Splash.dc.html`
- `mobile/SupprimerCompte.dc.html`

**Back-office administrateur** — 18 écrans

- `admin/Abonnements.dc.html`
- `admin/AnnonceSuspension.dc.html`
- `admin/AnnonceValidation.dc.html`
- `admin/Annonces.dc.html`
- `admin/Connexion.dc.html`
- `admin/Dashboard.dc.html`
- `admin/Equipe.dc.html`
- `admin/MotDePasseOublie.dc.html`
- `admin/Paiements.dc.html`
- `admin/ProprietaireAjout.dc.html`
- `admin/ProprietaireDetail.dc.html`
- `admin/Proprietaires.dc.html`
- `admin/Remboursement.dc.html`
- `admin/Reservations.dc.html`
- `admin/Roles.dc.html`
- `admin/UtilisateurDetail.dc.html`
- `admin/Utilisateurs.dc.html`
- `admin/Versements.dc.html`

## 6. Les composants partagés

Chargés à l'intérieur des écrans — ce sont les premiers candidats à la factorisation :

_aucun_

---

## 7. Couleurs : la règle la plus importante

Les maquettes contiennent **10452 couleurs codées en dur**, dont **100%
correspondent exactement à un token existant**.

> **Aucun design system de référence n'a été indiqué pour ce handoff.**
> Les noms de tokens ci-dessous sont ceux **livrés dans le bundle**. Si votre
> équipe intègre avec une librairie partagée, ses noms priment : demandez-la et
> refaites la correspondance, plutôt que d'introduire un second vocabulaire.

**Ne jamais recopier une couleur en dur.** Un `#005CAA` recopié tel quel installe de la dette
dès le premier écran : le jour où la marque évolue, il faut repasser sur tout le code.

➡️ La table de correspondance complète est dans [`DESIGN-TOKENS.md`](DESIGN-TOKENS.md).

Même principe pour les espacements, rayons et ombres : le design system fait autorité.

---

## 8. Ce qu'il faut vérifier avant de livrer un écran

- [ ] Le rendu correspond à la maquette (dimensions, couleurs, typographie, espacements)
- [ ] Aucune valeur en dur là où un token existe
- [ ] Tous les **états** sont traités : `hover`, `focus`, `active`, `disabled`, `loading`,
      `erreur`, **vide**
- [ ] Le comportement **responsive** suit la feuille de styles responsive du design system
- [ ] Les composants partagés sont factorisés, pas dupliqués écran par écran
- [ ] Navigation au clavier et contrastes vérifiés

---

## 9. En cas de doute

Les prototypes ne documentent pas tout : certains états, cas limites et comportements
d'erreur n'y figurent pas. **Poser la question à l'équipe design avant d'implémenter** plutôt
que d'inventer — un écran reconstruit coûte bien plus cher qu'une clarification.
