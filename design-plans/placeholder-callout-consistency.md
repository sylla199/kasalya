# Consistent bordered-callout treatment for `[...À CONFIRMER AVEC KASALYA]` placeholders

Written against: `4acbd0a` (plus uncommitted working-tree changes from the current session; none touch the files below)

## Evidence chain

- Surface: `web/` (Espace propriétaire), 54 screens
- Problem: the design already has an established visual treatment for "pending confirmation with KASALYA" placeholder copy — a small left-bordered accent line that visually separates the placeholder from the surrounding confirmed copy. 47 of the 56 occurrences of a `[...À CONFIRMER AVEC KASALYA]` marker across the surface use it. 9 occurrences, across 7 screens, render the identical marker text as plain inline text, indistinguishable from confirmed copy:
  - `web/Annonce1Infos.dc.html` — `hint` attribute of the "Adresse exacte" Field
  - `web/Annonce4Prix.dc.html` — `hint` attribute of the "Prix par nuit le week-end" Field, and a plain `<p class="text-12">` commission note
  - `web/Dashboard.dc.html`, `web/DashboardAbonnementBientot.dc.html`, `web/DashboardAbonnementExpire.dc.html` — the "Taux d'occupation" chart card's caption `<p class="text-12">` (identical note duplicated across the 3 dashboard variants)
  - `web/LogementEdition.dc.html` — `hint` attribute of the "Prix par nuit le week-end" Field
  - `web/ProfilCreation.dc.html` — text content of a `KASALYA.Banner`
- Design evidence: the established treatment, found identically in 47 places (e.g. `web/Abonnement.dc.html`, `web/Calendrier.dc.html`, `web/CalendrierReserver.dc.html`, `web/Confidentialite.dc.html`):
  ```html
  <span style="display: block; margin-top: 6px; padding-left: 8px; border-left: 3px solid var(--border-default); font-size: 12px; line-height: 16px; font-weight: 600; color: var(--text-muted-strong)">[MARKER TEXT]</span>
  ```
  Used as a trailing child inside whatever element already carries the confirmed copy (a `<p>`, a `KASALYA.Banner` body, a modal `<p>`) — never as a standalone block, never restyled.
- Owner: no shared CSS class or component — the pattern is a fixed inline-style span repeated verbatim at every correct occurrence (confirmed via `docs/DESIGN-TOKENS.md`: hardcoded inline values in these prototype screens are the intentional prototyping-tool convention, not a defect — see `docs/HOW-TO-DEVELOP.md` §7-8).
- Scope and affected surfaces: `web/` only. Not `admin/`, `mobile/`, or `landing/` — each is a separate surface per `AGENTS.md` and this audit did not trace into them.
- Uncertainty: none for 6 of the 9 occurrences (they sit inside a `<p>` or `KASALYA.Banner` body, both of which already accept rich children — the span drops in unchanged). For the 3 occurrences carried in a `hint="…"` attribute of `KASALYA.Field` (Annonce1Infos, Annonce4Prix, LogementEdition), `hint` is rendered as a single plain-text child (`web/ds/kasalya/components/bundle.js:132`, `h('div', {...}, p.error || p.hint)`) — a `<span>` written inside that attribute string would print as literal text, not render as markup. The correction below adapts the structure to this runtime constraint; see `## Design decision`.

## Design decision

Give every `[...À CONFIRMER AVEC KASALYA]` marker in `web/` the same bordered-callout span, with no exception and no new visual variant. Where the marker already sits inside a node that accepts rich children (`<p>`, `KASALYA.Banner`), wrap it in place. Where it currently lives inside a `KASALYA.Field`'s `hint` attribute, move the whole hint message (not just the marker) out of the attribute and into an explicit child node that reproduces the exact classes `Field` itself applies to that slot (`ks-field__msg text-12`, from `bundle.js:132`) — so the rendered result is pixel-identical to the native hint, except the marker portion now renders as the established span instead of literal text. This is a structural adaptation of an existing contract, not a new primitive: `Field`'s `children` slot already supports arbitrary rich children (`bundle.js:128`), only its `hint` *attribute* is plain-text-only.

## Reuse

- Exact span markup (verbatim, do not alter): `<span style="display: block; margin-top: 6px; padding-left: 8px; border-left: 3px solid var(--border-default); font-size: 12px; line-height: 16px; font-weight: 600; color: var(--text-muted-strong)">[…]</span>`
- Exemplar for the `<p>`/Banner cases: `web/Confidentialite.dc.html` (`KASALYA.Banner` wrapping text + the span directly), `web/CalendrierReserver.dc.html` (a `<p class="text-12">` wrapping text + the span)
- Exemplar for the `Field`-hint cases: `Field`'s own hint-rendering classes, `ks-field__msg text-12` (`web/ds/kasalya/components/bundle.js:132`)

No new primitive is introduced.

## Changes

1. `web/Annonce1Infos.dc.html`
   - Change: on the "Adresse exacte" `KASALYA.Field`, remove `hint="Communiquée au voyageur après le paiement. [À CONFIRMER AVEC KASALYA]"`. Add, as a sibling child after the nested `KASALYA.Input`, inside the same `KASALYA.Field`: `<span class="ks-field__msg text-12">Communiquée au voyageur après le paiement.<span style="display: block; margin-top: 6px; padding-left: 8px; border-left: 3px solid var(--border-default); font-size: 12px; line-height: 16px; font-weight: 600; color: var(--text-muted-strong)">[À CONFIRMER AVEC KASALYA]</span></span>`
   - Preserve: field label, required marker, input behavior, grid position (still one `ks-formgrid` cell)
   - Verify: rendered hint text and position match the current screenshot pixel-for-pixel except for the now-visible accent line under the marker

2. `web/Annonce4Prix.dc.html`
   - Change A: on the "Prix par nuit le week-end" `KASALYA.Field`, same transform as above — remove `hint="Vendredi et samedi. [RÈGLE À CONFIRMER AVEC KASALYA]"`, add `<span class="ks-field__msg text-12">Vendredi et samedi.<span style="…">[RÈGLE À CONFIRMER AVEC KASALYA]</span></span>` as a sibling of the Input inside the same Field.
   - Change B: in the commission `<p class="text-12">` paragraph, wrap only `[COMMISSION : PROPOSITION, À CONFIRMER AVEC KASALYA]` in the established span, leaving the preceding commission-rule sentence untouched.
   - Preserve: the 2-column `ks-formgrid` row (`p1`/`p2`/`p3`) is unaffected since the marker now lives inside Field's own children, not as a new grid sibling.
   - Verify: both markers show the accent line; the price-field grid keeps its existing column layout.

3. `web/LogementEdition.dc.html`
   - Change: identical transform to Annonce4Prix Change A, on its own "Prix par nuit le week-end" `KASALYA.Field` (same `hint` string, confirmed identical).
   - Preserve: grid position, field behavior.
   - Verify: same as above.

4. `web/Dashboard.dc.html`, `web/DashboardAbonnementBientot.dc.html`, `web/DashboardAbonnementExpire.dc.html`
   - Change: in the "Taux d'occupation" card's `<p class="text-12">` caption, wrap only `[TAUX D'OCCUPATION : PROPOSITION, À CONFIRMER AVEC KASALYA]` in the established span (identical edit, 3 files, since the card markup is duplicated verbatim across the three dashboard states).
   - Preserve: the rest of the caption sentence, the card's layout, the just-completed KPI hero+2×2 restructure (unrelated section of the same screens).
   - Verify: the marker shows the accent line in all three dashboard variants (Actif, Bientôt expiré, Expiré).

5. `web/ProfilCreation.dc.html`
   - Change: in the `KASALYA.Banner` (`icon="shield-check" tone="accent"`), wrap only `[LISTE DES PIÈCES : PROPOSITION, À CONFIRMER AVEC KASALYA]` in the established span, exactly as `web/Confidentialite.dc.html` already does inside its own Banner.
   - Preserve: banner icon, tone, surrounding sentence.
   - Verify: marker shows the accent line, banner layout unchanged.

## Scope

- Inherit: the 7 screens listed above, in `web/` only.
- Verify: no other screen in `web/` currently has an unstyled `[...À CONFIRMER AVEC KASALYA]` marker after the change (re-run the audit's detection: every marker's nearest ancestor-or-preceding-sibling match for `border-left:\s*3px solid var\(--border-default\)` within 250 characters).
- Exclude: `admin/`, `mobile/`, `landing/` (separate surfaces, not audited here). The literal `[À CONFIRMER]` marker in `web/Confidentialite.dc.html` (different, shorter marker text, already correctly styled — not part of this finding). Any screen where the marker denotes something other than pending-confirmation copy.

## Validation

- Product: open each of the 7 screens in the viewer (`?raw=1` for the true rendered result) and confirm the marker is now visually set off from the confirmed sentence by the accent line, with no layout shift to the surrounding field, card, or banner.
- Interface: desktop width is sufficient (these are short inline text runs, not layout-sensitive); also check the 2-column `ks-formgrid` row on Annonce4Prix/LogementEdition still holds 2 (then 1) columns per existing responsive behavior.
- System: confirm no new CSS class or component was introduced; the only reused identifiers are the verbatim span and `Field`'s own `ks-field__msg text-12` classes.
- Repository: `grep -c "À CONFIRMER AVEC KASALYA" web/Annonce1Infos.dc.html web/Annonce4Prix.dc.html web/Dashboard.dc.html web/DashboardAbonnementBientot.dc.html web/DashboardAbonnementExpire.dc.html web/LogementEdition.dc.html web/ProfilCreation.dc.html` → counts unchanged (1,2,1,1,1,1,1 respectively; no marker text was deleted or duplicated), and the border-left signature search described above now matches all 9.

## Stop conditions

- Stop if a `KASALYA.Field`'s `hint` attribute turns out to be read by something other than `bundle.js`'s `Field` (e.g. a second renderer with a different contract) — re-check before applying Changes 1–3.
- Stop if any of the 3 dashboard screens' "Taux d'occupation" card markup has diverged between the three files by the time this is implemented (re-diff before applying Change 4, since the KPI section above it was recently restructured independently).

## Design documentation

- After acceptance and validation: none. This corrects an inconsistent application of an already-documented, already-dominant pattern; it does not introduce a new rule for `docs/DESIGN-TOKENS.md` or `docs/HANDOFF-SPEC-web.md` to record.
