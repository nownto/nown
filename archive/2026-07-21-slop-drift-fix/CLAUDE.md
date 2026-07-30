# NOWN — session constitution

This directory is the Nown protocol project AND its Obsidian vault brain.
The project is called **NOWN** (never UAP, Heliaia, or Resolv — those are historical names).

## Mandatory session start
1. **Read `ARCHITECTURE.md` FIRST, in full, before touching anything. It is LAW**
   (Niko, 2026-07-20, via the architect protocol). When any document conflicts with
   it, ARCHITECTURE.md wins; when a decision changes, update ARCHITECTURE.md in the
   same session. Load the `architect` skill's protocol for any re-run.
2. **Read `GUARDRAILS.md` before writing or building anything** (Niko, 2026-07-21, after
   catching AI slop + agenda drift). For ANY prose (even one line): load the
   `write-like-a-boss` skill and read its three Full-stack-publishing masters FIRST, every
   time, no exceptions. Dissect ideas; never transcribe instructions into prose.
3. Then `MASTER-DESIGN.md` in full — the operational map (register rules, site, ops,
   decisions, open calls), subordinate to the bible.
4. Then `TODO.md` ☀️ START HERE, `PIPELINE.md`, and the newest `CHANGELOG.md` entry.
5. Run `./verify.sh` — GREEN is the ground truth of the tree.
6. The global `librarian` skill governs this vault: zero-loss, PIPELINE ledger,
   wikilinks, compound-before-session-end.

## Non-negotiables (enforced by verify.sh, detailed in MASTER-DESIGN §2, §7)
- Whitepaper register: no em/en-dashes, no bitcoin/satoshi/crypto/jury/juror,
  a-priori arguments only, stewards/quorum vocabulary, the Unlicense everywhere.
- No token, no company, no appeal, quorum never custodies funds.
- Merge = deploy: prepare PRs on nownto/nown; only Niko merges. Commit before
  any ship. Never deploy without his explicit word.

## Vault librarian orders (FSP pattern, scaled to Nown)
- New knowledge gets a `wiki/` concept note (one node per concept) wikilinked to
  [[MASTER-DESIGN]] and its neighbors; a note that links to nothing is not done.
- Session end: update CHANGELOG.md + TODO.md ☀️ START HERE + MASTER-DESIGN's
  decision log; research results are filed into wiki/, never left in chat.
- Zero-loss: nothing is deleted. Superseded artifacts move to `legacy/`.

## Single source of truth — NON-NEGOTIABLE (Niko, 2026-07-17)
Every file must constantly reflect the CURRENT state of the project. When you change
anything, update EVERY file that touches it in the SAME session — never leave drift.
- Protocol change → WHITEPAPER.md (md) AND nown-whitepaper.html AND the PDF (rebuild via
  build-pdf.sh) AND KARMA.md/DEVPLAN.md if the mechanism moved AND MASTER-DESIGN.md §3
  section map AND a wiki/ note AND the decision log. The md, HTML, and PDF of the paper
  are three renderings of ONE text; they never disagree.
- Figures are generated from `figures/manifest.json` via `inject-figures.py` (TikZ→PDF,
  SVG→HTML) so paper and figures cannot drift; never hand-place a figure in only one.
- Site change → nown-site.html (dev master) AND derive public via `strip-hold.py`.
- Before ending any session: grep for the thing you changed across all files; if one
  copy is stale, you are not done. Contradiction between two files is a bug, always.
