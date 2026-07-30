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
   `write-like-a-boss` skill, read its three Full-stack-publishing masters, then read
   **`VOICE_NOWN.md`** (this vault's voice file, which the masters route to) FIRST, every
   time, no exceptions. Dissect ideas; never transcribe instructions into prose. Where
   `ARCHITECTURE.md` §0 already says a thing, its wording IS the text: copy it, never adlib.
3. Then `MASTER-DESIGN.md` in full — the operational map (register rules, site, ops,
   decisions, open calls), subordinate to the bible.
4. Then `TODO.md` ☀️ START HERE, `PIPELINE.md`, and the newest `CHANGELOG.md` entry.
5. Run `./verify.sh` — GREEN is the ground truth of the tree.
6. The global `librarian` skill governs this vault: zero-loss, PIPELINE ledger,
   wikilinks, compound-before-session-end.

## Non-negotiables (detailed in MASTER-DESIGN §2, §7)
- Whitepaper register: no em/en-dashes, a-priori arguments only, stewards/quorum
  vocabulary, the Unlicense everywhere. **`verify.sh` machine-checks a subset:**
  em-dashes, en-dashes, bitcoin/satoshi/crypto, the loaded words
  honest/honestly/dishonest/virtuous/malicious, the Unlicense line, no stale CC0.
  **jury/juror and true/false are register rules the reader enforces, not checks.**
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
- Protocol change → ARCHITECTURE.md §0 + its decision log AND WHITEPAPER.md (md) AND
  ARTICLE.md AND nown-whitepaper.html / nown-article.html AND both PDFs (rebuild via
  build-pdf.sh) AND DEVPLAN.md if the mechanism moved AND MASTER-DESIGN.md §3 section map
  AND a wiki/ note AND the decision log. The md, HTML, and PDF of a paper are three
  renderings of ONE text; they never disagree. (KARMA.md is superseded and lives in
  `legacy/`; never write to it.)
- The article mirrors the whitepaper section for section, but `compose-article.py` injects
  the **Abstract alone** and checks only that the section TITLES match. Every section intro
  is hand-written and drifts silently, so read both surfaces side by side, by hand,
  whenever either one moves.
- A figure is declared ONCE, by a `FIGURE <id> :: <caption>` marker in the prose. There is
  no manifest. `inject-figures.py` resolves `figures/<id>.svg` for the page and
  `figures/<id>.tikz` for the print, and a marker missing either twin fails the build;
  never hand-place a figure in only one surface.
- Site change → nown-site.html (dev master) AND derive public via `strip-hold.py`.
- Before ending any session: grep for the thing you changed across all files; if one
  copy is stale, you are not done. Contradiction between two files is a bug, always.
