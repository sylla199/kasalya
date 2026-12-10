# Correspondance couleurs → tokens — KASALYA — Maquettes

Table générée en croisant le design system livré dans le bundle avec les couleurs réellement employées
dans les maquettes.

> **Aucun design system de référence n'a été indiqué pour ce handoff.**
> Les noms de tokens ci-dessous sont ceux **livrés dans le bundle**. Si votre
> équipe intègre avec une librairie partagée, ses noms priment : demandez-la et
> refaites la correspondance, plutôt que d'introduire un second vocabulaire.

**Design system livré dans le bundle :** `landing/kasalya-a11y.css` — 312 tokens définis.

---

## Pourquoi cette table

Les maquettes sont des prototypes : elles contiennent **10452 couleurs codées en
dur**, parce que l'outil de maquettage écrit les valeurs littérales. Ce n'est pas une
consigne d'implémentation.

En production, **chaque couleur doit passer par son token**. Sans cela, une évolution de la
charte impose de repasser sur l'intégralité du code.

**100% des couleurs employées correspondent exactement à un token existant.**

---

## Table de correspondance

Lire : « là où la maquette affiche cette couleur, écrire ce token ».

| Couleur dans les maquettes | À utiliser en production | Occurrences |
|---|---|---|
| `#024251` | `var(--dianne-900)` | 938 |
| `#ffffff` | `var(--white)` | 670 |
| `#edf4f6` | `var(--mist-200)` / `var(--status-order)` | 536 |
| `#007f9d` | `var(--jelly-500)` | 536 |
| `#eff9fb` | `var(--pattens-50)` / `var(--status-sent)` | 402 |
| `#ddf1f6` | `var(--pattens-100)` / `var(--status-draft)` | 402 |
| `#fbefd2` | `var(--status-invoiced)` / `var(--warning-100)` | 402 |
| `#fbe4e1` | `var(--danger-100)` / `var(--status-cancelled)` | 402 |
| `#c6e6ef` | `var(--pattens-200)` / `var(--status-confirmed)` | 268 |
| `#fafdfd` | `var(--mist-100)` | 268 |
| `#d9e6ea` | `var(--mist-300)` | 268 |
| `#00718d` | `var(--jelly-600)` | 268 |
| `#53ceea` | `var(--sky-500)` | 268 |
| `#ffefec` | `var(--tangerine-100)` | 268 |
| `#ffddd4` | `var(--status-partial)` / `var(--tangerine-200)` | 268 |
| `#ffa791` | `var(--tangerine-400)` | 268 |
| `#fd937b` | `var(--tangerine-500)` | 268 |
| `#e0603f` | `var(--tangerine-600)` | 268 |
| `#bfefdb` | `var(--cruise-200)` / `var(--status-paid)` | 268 |
| `#6a8b95` | `var(--ink-400)` | 268 |
| `#476872` | `var(--ink-600)` | 268 |
| `#345660` | `var(--ink-700)` | 268 |
| `#e6f8f0` | `var(--success-100)` | 268 |
| `#1b7a55` | `var(--success-700)` | 268 |
| `#8a5a00` | `var(--warning-700)` | 268 |
| `#c24235` | `var(--danger-600)` | 268 |
| `#b3382c` | `var(--danger)` / `var(--danger-700)` | 268 |
| `#bfd3d9` | `var(--mist-400)` | 134 |
| `#00627a` | `var(--jelly-700)` / `var(--text-link)` | 134 |
| `#012f3a` | `var(--dianne-950)` | 134 |
| `#78d8ef` | `var(--sky-400)` | 134 |
| `#1798b6` | `var(--sky-700)` | 134 |
| `#0b6f87` | `var(--sky-800)` | 134 |
| `#d3f3e5` | `var(--status-delivered)` | 134 |
| `#f6cdc8` | `var(--status-unpaid)` | 134 |

---

## Couleurs sans token équivalent

Ces valeurs apparaissent dans les maquettes mais ne correspondent à aucun token. Elles
demandent **une décision** : soit ajouter un token au design system, soit les rattacher au
token le plus proche.

À arbitrer avec l'équipe design — ne pas trancher seul en les codant en dur.

_Toutes les couleurs des maquettes correspondent à un token._

---

## Vérifier son travail

Avant de livrer, contrôler qu'aucune couleur littérale ne subsiste dans le code de production :

```bash
grep -rnE "#[0-9a-fA-F]{6}" src/ --include="*.tsx" --include="*.ts" \
                                 --include="*.vue" --include="*.css"
```

Les seules occurrences légitimes sont la **définition** des tokens eux-mêmes.
