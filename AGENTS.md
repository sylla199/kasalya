# Instructions pour les agents IA et les développeurs

**Avant toute chose : lire [`docs/HOW-TO-DEVELOP.md`](docs/HOW-TO-DEVELOP.md).**

Ce dépôt n'est **pas une application**. C'est un **livrable design** : des maquettes
haute-fidélité du projet « KASALYA — Maquettes », accompagnées de leur design system, destinées à être
**réimplémentées** dans la stack cible.

## Ce qui ne fait PAS partie du design — à ignorer

Ces fichiers servent uniquement à présenter les maquettes au client sur un serveur de revue.
**Ne jamais les implémenter, ni s'en inspirer, ni les considérer comme un écran du produit :**

- `index.html`
- `hub.html`
- `viewer.html`
- `surfaces.js`
- `guard.js`
- `.htaccess`
- `brand/`
- `README.md`

La page de verrouillage et son champ de code sont un **dispositif de revue**, pas une
fonctionnalité du produit. Aucun écran d'authentification du produit ne doit en être déduit.

Même chose pour `hub.html` et `viewer.html` : le choix de surface et le cadre téléphone
servent à **présenter** les maquettes au client. Ce ne sont ni un sélecteur de produit, ni un
composant de l'application.

## Ce qui EST le design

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

- Les écrans `*.html` — **134** au total, répartis entre les surfaces ci-dessus
- La **spécification du handoff** : `docs/HANDOFF-SPEC.md` (si le bundle en fournissait une) —
  copie, états, structure attendue, écrite par le design
- Le **design system** : `landing/kasalya-a11y.css`
- Les visuels : `assets/`, `media/`, `uploads/`

**Premier écran à lire :** `landing/Main.dc.html`

> Un écran ouvert directement est renvoyé vers le viewer de revue, qui l'habille d'une barre
> de navigation. Pour le lire **nu**, tel qu'il sera implémenté, ajouter `?raw=1` à son URL.

## Trois règles non négociables

1. **Reproduire le rendu visuel, pas la structure interne.** Les maquettes sont des
   prototypes ; leur HTML n'est pas un modèle d'architecture.
2. **Utiliser les tokens, jamais les couleurs en dur.** Les maquettes contiennent
   10452 couleurs codées en dur — la correspondance vers les tokens est dans
   [`docs/DESIGN-TOKENS.md`](docs/DESIGN-TOKENS.md).
   **Les noms font autorité, pas les valeurs :** écrire les tokens de le design system livré dans le bundle,
   sans jamais inventer un nom absent de cette librairie.
3. **En cas d'ambiguïté, demander avant d'implémenter.** Clarifier coûte moins cher que
   reconstruire.

Le détail complet — comment lire un prototype, inventaire des composants, états attendus —
est dans [`docs/HOW-TO-DEVELOP.md`](docs/HOW-TO-DEVELOP.md).
