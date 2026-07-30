# NOWN — PIPELINE

The visible ledger of every idea's state, per the librarian zero-loss law: ideas enter on
conception, nothing leaves, items only change state. Three states: **ACTIVE** (in flight),
**PARKED** (deliberate hold + revival condition), **PAST** (binned/superseded — visible
forever: date, reason, archive path, wikilinks). Governed by [[ARCHITECTURE]] §3.

## ACTIVE

- **Niko review + push of the launch build** (2026-07-20 →) — WP + article + site ALL reworked to
  the new karma-flow model, register clean, verify GREEN ([[CHANGELOG]] 2026-07-20.f). Launch = WP +
  article + site together as **v0.1**. Awaiting Niko: eyeball + push (remove the old GitHub edits,
  clean day-1 upload). Merge = deploy; only Niko pushes. Sims + figures frozen out of this build.
- **Remaining ~30 moderate/minor review findings** (2026-07-20 →) — the fatal + serious
  technical fixes are done; the rest are queued in [[REVIEW-2026-07-20]] as follow-up.
- **Parameter calibration** (2026-07-16 →) — decay constant, exposure-cap multiple,
  window spans, opening margin, ladder delays, degradation schedule. Article now derives
  first-profile defaults (§18, D_max latency budget); still open for tuning ([[ARCHITECTURE]] Q20).

## DONE (2026-07-21 — slop + drift fix)

- **[[GUARDRAILS]] written + wired into [[CLAUDE]]** — voice + protocol-fidelity + process, after Niko
  caught AI slop and agenda drift in the rewrite. Read the FSP voice masters properly this time.
- **Both papers reworked to the guardrails** — throat-clearing, a Cardinal Sin heading, platitudes,
  cross-page refs, and meta-instruction transcribed into prose all removed. Register CLEAN, verify GREEN.
- **Quorum simplified** to a plain majority-vote guessing game (the sealed-tally machinery cut, see PAST).
- **Timechain tether + Karma DOT + PGT** added to the article; PoW reframed as impractical, not wasteful.
- **Three use cases added** (karma-filter hiring / tutor-badge credential / trustless notary); "a
  dealing" defined; the bogus-dealing oracle problem logged as a known issue in both papers.
- **Footnotes** for new concepts: click-popups in HTML, real footnotes in the PDF.
- **[[ARCHITECTURE]] updated** to density-flow + majority-vote + timechain (it still said burn-conservation).

## DONE (2026-07-20 — karma-flow rework, the launch build)

- **Karma-flow mechanism** — the fundamental building block Niko asked for: interaction-in-a-context;
  three-way success oracle (attestation / quorum / karma-as-oracle); karma radiates from the
  counterparty's staked standing, bounded by stake times standing, oracle-confirmed; density over time.
  [[karma-flow]].
- **Whitepaper reworked to it** — density karma, keys-as-property, known-issues each linking a "Work
  on this problem" GitHub PR (render script now linkifies). MVP-complete, register clean, verify GREEN.
  md + HTML + PDF (4pp).
- **Article fully rewritten** — the deep construction on the new model (12 sections: the quorum in
  full, anti-ring, keys-as-property, ZK, worked uses); sims removed.
- **Site reworked** — trust-first; cut the Bitcoin analogy, the "no token" framing, the hedging;
  arbitration named as one use. Public build re-derived, clean.
- **Wiki reconciled** — [[karma]] to density+flow; arbitration notes recast as the quorum-oracle
  construction; superseded notes tombstoned to legacy/ (zero-loss).

## DONE (2026-07-20 — earlier build, burn-conservation model, SINCE SUPERSEDED)

- **Definitive whitepaper rewrite** — reputation-first, TRUE FINALITY (not the rejected
  bounty-review), technical fixes integrated, Chronicle restored, register clean, stays v0.1.
  md + HTML + PDF (10pp) synced.
- **Article update** — rousing "commoditizing trust" opening, Chronicle/Dover restored (§17.2),
  computable score + backdating rule + cluster cap + rail concreteness + latency budget, §9.6 =
  settle-once-from-batch. Rebuilt from repo build sources.
- **Sims rebuilt** — sim4 burn-conservation (math-verified), sim1/sim5 corrected, anchors remapped,
  sim2/sim6 verified. In site + article.
- **Figures** — Fig 1 redrawn to burn-conservation (.tikz + .svg); Fig 2 confirmed faithful.
- **Build hardening** — sim sources relocated from a stale temp path into repo build/;
  build-article.py reproducible + single-source.

## PARKED

- **Fabrication bounty / paid Sybil-hunting market** (parked 2026-07-20) — a candidate ACTIVE remedy
  for the open ring-reading problem ([[karma-flow]] §5): bond an accusation of coordinated fabrication
  to a quorum, the ring's best-paid witness is its own member. The MVP defends rings passively (bounded
  radiation + reader-side graph discounting), so it is not needed to launch. NOT rejected (unlike
  [[verdict-review]]); revive if the passive defense proves insufficient. Archived: legacy/fabrication-bounty.md.
- **Karma unit rename** (parked 2026-07-20) — candidates **renown** / **nown-the-unit**;
  revives if "karma" proves polarizing in the wild. [[ARCHITECTURE]] Q5.
- **Interactive sims on the public site** (parked 2026-07-17) — sims v2 live in dev
  master `nown-site.html` under HOLD markers; revive on Niko's release call after the
  rebuild. [[sims-v2]]
- **Public version history** (parked 2026-07-20) — GitHub editing history goes public
  only when Niko declares release; until then the paper stays v0.1. [[ARCHITECTURE]] Q14.
- **.onion mirror** (parked 2026-07-15) — ANONYMOUS-PUBLISHING.md is the runbook; revives
  if the posture ever needs it.
- **More article figures** (parked 2026-07-18) — article proposes ~19, 6 built; revive on
  Niko's want. [[wp-figures]]

## PAST

- **Sealed-tally / peer-prediction quorum machinery** (superseded 2026-07-21) — the homomorphic sealed
  tally, joint per-case key, silent re-vote, surprisingly-popular scoring, and correlated-error slashing
  were assistant overcomplication, not Niko's design. The quorum is a plain majority-vote guessing game:
  a drawn panel, each answers in private, the majority is the answer, votes secret and unprovable so
  there is nothing to buy, a deadline default. Wiki notes kept as record. [[quorum]] [[sealed-tally]]
  [[correlated-error-slashing]] [[GUARDRAILS]]
- **Burn-conservation karma model** (superseded 2026-07-20) — mint-only-by-irreversible-burn plus one
  conservation identity was NOT Niko's design; it was prior over-engineering. Replaced by density-of-
  conduct + karma-flow radiation ([[karma-flow]], [[karma]], [[SPEC]]). Karma is never minted; it flows
  from a real dealing. Old paper snapshots archived in legacy/. [[karma]]
- **Tenure ceiling / price of time** (superseded 2026-07-20) — the seniority cap belonged to the burn
  model; in the density model age counts for nothing and sustained density is the signal (quick to
  climb, hard to hold). Archived: legacy/tenure-ceiling.md. [[karma]] [[karma-flow]]
- **Bounty-funded verdict-review mechanism** (rejected 2026-07-20) — the assistant's
  over-reach: built a retrospective review/overturn to answer the review's "zero-price court"
  finding, which BOTH contradicted [[ARCHITECTURE]] Q7 (true finality, no second look) AND
  misread the Schelling game as a flaw. Niko rejected it: theory is his; the court IS a
  Schelling convergence on the evidence, by design. Replaced by settle-once-from-the-batch
  correlated-error slashing (no overturn). Documented: [[verdict-review]] (rejected-record note).
- **Retrospective review / overturn layer** (cut 2026-07-20) — Niko Q7: true finality
  everywhere; correlated-error slashing must work without a second look. Was: original WP §7
  "verdict stays open to review", nameless-settlement overturn machinery. Archived in:
  legacy/WHITEPAPER-full-v0.4.md §9. [[nameless-settlement]] [[correlated-error-slashing]]
- **Endorsement/vouching layer** (cut 2026-07-17) — "vouching for someone you didn't deal
  with defeats the whole purpose." Designed exhaustively (14-mechanism menu + ZK staked
  variants), then cut on principle; research preserved. Archived: legacy/KARMA-v0.4-vouching.md.
  [[no-endorsement]] [[karma]]
- **SP (surprisingly-popular) scoring layer in the verdict** (cut 2026-07-16) —
  statistically void at n=5–25 (SE ±0.21 at n=5, flips 80/20 majorities 40–48%); forecast
  ballot survives only in wide-panel outcomeless questions. Archived:
  legacy/WHITEPAPER-full-v0.4.md §9/§15. [[sealed-tally]]
- **Stall-the-verdict sim** (cut 2026-07-17) — its worry is answered by the milestone
  long-stop ladder; replaced by the static four-exits figure. Archived:
  legacy/nown-site-sims-v1.html. [[long-stop-ladder]] [[sims-v2]]
- **Chronicle adoption section of the paper** (cut 2026-07-17, **restoration ordered
  2026-07-20**) — dropped in the bitcoin-length compression WITHOUT landing in the
  article (zero-loss violation, caught by Niko 2026-07-19). Restoring: full treatment →
  ARTICLE.md, Chronicle reference → whitepaper. Archived: legacy/WHITEPAPER-full-v0.4.md
  §14 + ref 15. [[ARCHITECTURE]] Q12.
- **Vouch-inflow karma model (KARMA.md)** (superseded 2026-07-17) — replaced by
  burn-conservation. Archived: legacy/KARMA-v0.4-vouching.md. [[karma]]
- **Sims v1** (superseded 2026-07-17) — rebuilt as sims v2 on the
  hypothesis-experiment-result frame. Archived: legacy/nown-site-sims-v1.html. [[sims-v2]]
- **Whitepaper v0.4 long form** (superseded 2026-07-17) — compressed to bitcoin length;
  full text preserved. Archived: legacy/WHITEPAPER-full-v0.4.md + legacy/nown-whitepaper-full-v0.4.html.
- **Names Heliaia / Resolv / UAP** (superseded 2026-07-15) — project is Nown. Archived:
  LINEAGE.md, legacy/resolv-1em-pages-dev/. [[NAMING]]
