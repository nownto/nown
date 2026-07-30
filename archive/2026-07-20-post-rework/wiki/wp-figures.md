# Whitepaper figures

> Figures and simulations FROZEN 2026-07-20 pending protocol finalization (see [[SPEC]]). The set below predates the density-flow rework; Fig 1 (karma-conservation) in particular no longer matches the model ([[karma-flow]]).

Six figures for the compressed (bitcoin-length) whitepaper, in the bitcoin whitepaper's visual language: boxes and arrows, three inks only (primary #1b1a16, muted #726c60, bronze accent #825f27 used once per figure), mono labels, austere. Rebuilt 2026-07-18 to a strict **legibility spec** after Niko's complaint that figures were messy and text too small to read in print: body text >= 13px, annotations >= 12px, generous spacing, <= ~9 labels each.

**Single source:** `figures/manifest.json` lists `{id, number, anchor, caption}`. Each figure ships as BOTH `figures/<id>.svg` (→ HTML via [[inject-figures]]) and `figures/<id>.tikz` (→ PDF, native TikZ at legible size, colors ink/muted/bronze defined in nown.latex). `inject-figures.py` places both at the same verbatim anchor sentence, so paper and figures never drift.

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

Links: [[MASTER-DESIGN]] · [[karma-flow]] · [[SPEC]] · [[karma]] · [[sealed-tally]] · [[exposure-cap]] · [[inject-figures]]
