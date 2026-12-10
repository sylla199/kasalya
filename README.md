# KASALYA — Maquettes

Revue des maquettes du projet KASALYA : site, application mobile et back-office.

Ce dépôt **est le site** : son contenu se déploie tel quel sur un serveur web, sans build ni installation.

**Code d'accès : `kasalya2026`**

> Ce fichier cite le code en clair — le `.htaccess` fourni refuse de servir les
> `*.md`, pour que la documentation interne ne soit pas lisible depuis le web.
> Sur un serveur qui ne lit pas les `.htaccess` (Nginx), poser la règle équivalente.

---

## Lancer en local

```bash
python3 -m http.server 8160
```

Puis ouvrir <http://127.0.0.1:8160/> → page de code → saisir le code → les maquettes.

## Ce que porte cette revue

| Surface | Emplacement | Écrans | Format d'affichage | Écran d'entrée |
|---|---|---|---|---|
| **Landing page** | `landing/` | 2 écrans | plein écran | `Main.dc.html` |
| **Espace propriétaire** | `web/` | 54 écrans | plein écran | `Dashboard.dc.html` |
| **Application mobile voyageur** | `mobile/` | 60 écrans | téléphone | `AccueilSansPosition.dc.html` |
| **Back-office administrateur** | `admin/` | 18 écrans | plein écran | `Dashboard.dc.html` |

Après le code, on arrive sur **`hub.html`**. Les maquettes s'ouvrent dans un **viewer**
qui porte, en haut de page :

- la **bascule de surface** (quand il y en a plusieurs) — passer du site au mobile sans ressaisir le code ;
- la **liste des écrans** de la surface courante, et les flèches ← → du clavier ;
- le **format d'affichage** : cadre téléphone, grand téléphone, tablette, ou plein écran.
  Les maquettes mobiles s'ouvrent dans un cadre à leurs dimensions réelles — une maquette de
  390 px étirée sur un écran de 1920 n'est pas lisible ;
- **Copier le lien** : l'adresse de l'écran affiché, à envoyer tel quel. Elle rouvre
  exactement cet écran, après le code.

Un écran ouvert directement est renvoyé vers le viewer : les liens déjà diffusés continuent de
fonctionner. Pour ouvrir un écran **nu**, sans la barre de revue, ajouter `?raw=1` à son URL.

## Déployer

Copier le contenu du dépôt dans la racine web du serveur. Ni base de données, ni dépendance, ni compilation.

---

## Organisation

| | |
|---|---|
| `index.html` | Page d'entrée : titre, description, code d'accès |
| `hub.html` | Choix de la surface (présent seulement s'il y en a plusieurs) |
| `viewer.html` | Cadre de consultation : bascule, liste des écrans, format d'affichage |
| `surfaces.js` | Inventaire des surfaces, écrit à l'assemblage — ne pas modifier à la main |
| `guard.js` | Renvoie vers la page de code, puis vers le viewer, un écran ouvert seul |
| `*.html` | Les écrans du projet |
| `brand/` | Logo du projet, repris du handoff (absent si le bundle n'en fournit pas) |
| `.htaccess` | Protection par identifiants (Apache) — à activer |
| `AGENTS.md`, `docs/` | Documentation d'intégration pour l'équipe de développement |

**Point d'entrée après le code :** `hub.html` — premier écran affiché : `landing/Main.dc.html`

---

## Changer le code d'accès

Le code n'apparaît pas en clair : seule son empreinte figure dans `index.html`.

1. Ouvrir la page d'entrée, puis dans la console du navigateur (F12) :
   ```js
   __hash('NOUVEAU-CODE')
   ```
2. Recopier la valeur dans `index.html` :
   ```js
   var CODE_HASH = '…';
   ```

Utiliser un code en caractères **ASCII** — les accents ne sont pas gérés de façon fiable.

---

## Protéger réellement l'accès

⚠️ **Le code d'accès ne protège rien au sens de la sécurité.** Il s'exécute dans le navigateur : le source est lisible, JavaScript peut être désactivé, et les fichiers restent téléchargeables par leur URL. C'est un filtre de confort, pas un verrou.

Pour des maquettes client sur un serveur exposé, activer l'**authentification serveur**.

**Apache** — créer le fichier d'identifiants (aucune base de données requise) :

```bash
htpasswd -c /var/www/.htpasswd-kasalya-maquettes utilisateur
```

Puis corriger `AuthUserFile` dans `.htaccess` et vérifier que `AllowOverride All` est actif.

> Sans `AllowOverride All`, le `.htaccess` est **silencieusement ignoré** et le site reste totalement ouvert. C'est le piège classique.

**Nginx** — les `.htaccess` ne sont pas lus ; ajouter dans le bloc `server` :

```nginx
auth_basic           "Acces restreint";
auth_basic_user_file /etc/nginx/.htpasswd-kasalya-maquettes;

location ~ \.md$ { deny all; }     # la doc interne cite le code d'accès
```

**Vérifier après mise en ligne** — une protection non testée n'est pas une protection :

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://votre-domaine/            # 401 attendu
curl -s -o /dev/null -w "%{http_code}\n" https://votre-domaine/landing/Main.dc.html  # 401 attendu
curl -s -o /dev/null -w "%{http_code}\n" https://votre-domaine/README.md     # 401 ou 403 attendu
```

---

Document confidentiel — diffusion restreinte.
