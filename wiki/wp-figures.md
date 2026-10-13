# Whitepaper figures

> **Reconciled 2026-07-26 to the current protocol.** This note is a HISTORICAL SNAPSHOT of the v0.4-era
> figure set, kept whole under the zero-loss law. Figures were FROZEN 2026-07-20 pending protocol
> finalization (see [[SPEC]]). The table below is RETIRED as design: Fig 1 rests on burn-minted karma
> (there is no burn, and a correct ruling adds from the counterparty's band, [[karma-flow]]), Fig 2 on
> three verdict outcomes (a dealing has exactly two, [[dealing]]), Fig 3 on a steward being "drawn" (the
> panel is **called**, [[sortition]]), and Fig 4 on the sealed tally (ballots are committed then revealed,
> [[quorum]]). The live figure set is generated from `figures/manifest.json`.
>
> *(Superseded 2026-10-13: no band sizes anything (2026-07-29); a dealing has exactly three polar rulings,
> up for both or up for one and down for the other ([[ARCHITECTURE]] §0); and there is no manifest. Each
> live figure is declared once by a `FIGURE <id> :: <caption>` marker in the prose, with `figures/<id>.svg`
> for the page and `figures/<id>.tikz` for the print. The live set below is current; the table after it
> is history.)*

**The live set** is declared by the `FIGURE` markers in [[WHITEPAPER]], in print order:
`karma-flow-plain` · `quorum-flow` · `quorum-draw` · `karma-flow-money` · `quorum-scaling` · `seals` ·
`karma-dot` · `one-record`. Their captions live in those markers alone.

The [[ARTICLE]] uses the same figures apart from `quorum-flow`, and adds `quorum-call`.

---

Six figures for the compressed (bitcoin-length) whitepaper, in the bitcoin whitepaper's visual language: boxes and arrows, three inks only (primary #1b1a16, muted #726c60, bronze accent #825f27 used once per figure), mono labels, austere. Rebuilt 2026-07-18 to a strict **legibility spec** after Niko's complaint that figures were messy and text too small to read in print: body text >= 13px, annotations >= 12px, generous spacing, <= ~9 labels each.

**Single source:** `figures/manifest.json` lists `{id, number, anchor, caption}`. Each figure ships as BOTH `figures/<id>.svg` (→ HTML via `inject-figures.py`) and `figures/<id>.tikz` (→ PDF, native TikZ at legible size, colors ink/muted/bronze defined in nown.latex). `inject-figures.py` places both at the same verbatim anchor sentence, so paper and figures never drift.

| # | id | §  | shows |
|---|---|----|-------|
| 1 | karma-conservation | 2 | a ring circulates standing but mints none; karma is minted only by a burn, so a ring mints only what it burned ([[karma]]) |
| 2 | escrow-presigned-outcomes | 4 | 2-of-2 escrow, three pre-signed outcomes, quorum holds no key, one signature |
| 3 | commit-first-timeline | 7 | seal exhibits, file fixed before any steward drawn |
| 4 | sealed-tally | 7 | counts open, no ballot ever; joint key never whole ([[sealed-tally]]) |
| 5 | exposure-cap | 10 | sum of open exposure <= the locked bond ([[exposure-cap]]) |
| 6 | where-it-runs | 12 | settlement rail + record + public clock; one signature crosses |

Verified: all 6 XML-valid, no sub-12px SVG text, register-clean; TikZ compiles; PDF = 9 pages (bitcoin length) with figures rendering legibly (checked via pdftoppm render). The v0.4 draft's 9 figures are superseded (escrow-exits/four-exits/seal-unveil/sybil-decay cut or merged); old set preserved in git/legacy.

The long-form companion article gets the full figure set plus interactive simulations.

Links: [[MASTER-DESIGN]] · [[WHITEPAPER]] · [[ARTICLE]] · [[karma-flow]] · [[SPEC]] · [[karma]] · [[sealed-tally]] · [[exposure-cap]] · `inject-figures.py`
