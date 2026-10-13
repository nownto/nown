# Deploy v0.1 — the clean day-1 publish (Niko runs this on his word)

Standing rules: **merge = deploy; only Niko pushes/merges; never deploy without his explicit word.**
This file is the readiness checklist and the exact procedure. Nothing here has been run.

## State (2026-07-25)

- `public/` is the deployable site, verify GREEN. Snapshot of this exact payload:
  `archive/2026-07-25-v0.1-payload/` (rollback reference).
- Payload (13 files): `index.html`, `what-is-nown.html`, `nown-whitepaper.html`, `nown-article.html`,
  `nown-whitepaper.pdf` (10pp), `nown-article.pdf` (22pp), `nown-what-is.pdf` (3pp), `nown-og.png`,
  `favicon.ico`, `favicon-16.png`, `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`.
- All three surfaces carry a PDF control in their chrome, each linking its own artifact
  (2026-07-27: `nown-what-is.pdf` is new, typeset from `what-is-nown.html` itself via `win-to-md.py`).
- PDFs are metadata-free (no timestamp, tool, or locale leak — confirmed via `pdfinfo`: Title and
  Author are the only fields set). Engine is xelatex; an unchanged source rebuilds byte-identical.
- gh CLI is authed as `omnifinn`.

## "No edit history before today"

The live repo `github.com/nownto/nown` carries the old proto history. A clean day-1 v0.1 means the
published history starts today. Two ways, Niko's choice:

- **A. Fresh single commit, force-published** (keeps the repo, wipes its history):
  clone → `git checkout --orphan v0.1` → stage the repo payload → one commit → `git push --force origin main`.
- **B. New empty repo** (cleanest, if the old URL is not load-bearing): create, push one commit, point the
  Cloudflare Worker at it.

Either is **destructive and irreversible** (the old history is gone). Niko runs it, or explicitly tells
Claude to. Commit locally before the force-push so there is a rollback point.

## Repo payload (per MASTER-DESIGN §5)

Repo carries: `WHITEPAPER.md`, `ARTICLE.md`, build tooling (`compose-article.py`, `build-article.py`,
`render-whitepaper-html.py`, `inject-figures.py`, `win-to-md.py`, `build-pdf.sh`, `strip-hold.py`,
`verify.sh`, `nown.latex`),
`figures/`, `public/`, `README.md`, `LICENSE` (the Unlicense). Stays LOCAL: ARCHITECTURE.md, MASTER-DESIGN.md,
GUARDRAILS.md, VOICE_NOWN.md, CLAUDE.md, wiki/, CHANGELOG/TODO/PIPELINE, ATTACKS/RESEARCH/LINEAGE, archive/,
legacy/, `nown-site.html` (dev master; public is derived via strip-hold.py).

## Pre-publish gate (run once more before the push)

1. `./verify.sh` → GREEN. It now also gates ARTICLE.md, the figures (both twins, no orphans, no dashes
   inside a figure) and the banned words. Two em dashes and one orphan figure shipped past the old one.
2. `./build-pdf.sh all` → 10pp + 22pp + 3pp, `pdfinfo` clean (title and Anonymous only, nothing else).
   `./verify.sh` fails if any print is older than a source it prints.
3. Serve `public/` and eyeball on a phone: figures legible (the new `quorum-call` especially),
   "Dive deeper" opens, figure zoom works, links resolve, OG card + favicon load.
4. Confirm the version stamp reads v0.1 on every surface.

## The invitations point into the repo, not at an empty tracker

Every "Work on this problem" card in the article links to its own section of **`OPEN-PROBLEMS.md`** at the
repo root (`blob/main/OPEN-PROBLEMS.md#reading-the-tally` and so on, seventeen of them, one per card). That
file ships with the payload, so the links resolve on day one with nothing else done. Check before the push:

    grep -c 'Work on this problem' ARTICLE.md          # 17
    grep -c '^## ' OPEN-PROBLEMS.md                    # 17
    grep -c 'nownto/nown/issues' ARTICLE.md            # 0

Anchors resolve on GitHub's own slugging (`## Pulse time` → `#pulse-time`), so a renamed heading breaks a
card silently. Re-check the seventeen anchors against the seventeen headings whenever either moves.

If GitHub issues are opened later, cross-link them from each section of `OPEN-PROBLEMS.md`; the paper does
not need changing again. No surface says the cards point at an issue tracker.

## Repo payload additions since 2026-07-25

`OPEN-PROBLEMS.md` and `LICENSE` are new at the root and both belong in the published repo.

## LICENSE

`LICENSE` (the Unlicense) now exists at the repo root. It did not until 2026-07-26, so a publish before
that date would have shipped a public-domain project with no license file.
