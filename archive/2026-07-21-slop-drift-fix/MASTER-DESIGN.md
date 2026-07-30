# NOWN — MASTER DESIGN
**The operational map for the protocol architecture, the whitepaper, the site, and every standing decision.**
Subordinate to [[ARCHITECTURE]] (the bible, written 2026-07-20 via the architect protocol) — read the bible FIRST, then this file. On conflict the bible wins. Updated with every substantive change; the change log is at the bottom.

**Reputation-first (bible §1, 2026-07-20):** Nown is portable reputation for sovereign individuals — the quintessential bond between strangers, reinvented. Karma is the product; dispute resolution is one example use, never the definition. Judged by merits not certificates, by peers not gatekeepers. The protocol commoditizes trust: every action carries a visible, unavoidable consequence, monetary or reputational, while full anonymity stays possible under separate karma keys. It does not promise truth, only consequence reached from evidence without prejudice or costless corruption; perfect is the enemy of functional.

---

## 1. Identity

- **Name:** Nown. Pun on "known": you are *nown* by your record, not your name. Wordmark **NOWN** (JetBrains Mono ExtraBold, mirrored-reflection motif), prose **Nown**. Never Heliaia, never Resolv, never UAP (all historical).
- **One line:** a peer-to-peer protocol for portable trust and merit-based arbitration.
- **Triad (site only, deliberate single Bitcoin mention):** "The internet solved information. Bitcoin solved money. Nown solves judgment."
- **Pillars:** [[karma]] · [[quorum]] · [[sovereignty]].
- **Live:** https://nown.to (+ www) ← Git-connected Cloudflare Worker `nown-site` (Konsensus Network account) ← merge to `main` on github.com/nownto/nown. `omnifinn` pushes; Niko merges; **merge = deploy**. **🚀 LAUNCHED 2026-07-18 at whitepaper v0.1** (PR #2 merged): public = whitepaper (v0.1, 6 figures) + lander + GitHub link only; academic thesis + sims stay local. Rollback: `wrangler rollback` on nown-site.
- **License (locked 2026-07-16):** the **Unlicense**, everything, all through. No CC0 anywhere.
- **Posture:** pseudonymity, not anonymity (paper byline "Anonymous" is authorship convention). ANONYMOUS-PUBLISHING.md is the runbook for a future .onion mirror only.

## 2. Register (whitepaper + all public text)

- Bitcoin-whitepaper formal: short declarative sentences, a-priori arguments only, never an empirical claim, honest limits stated plainly.
- **Banned in the paper:** em-dashes, en-dashes, the words bitcoin/satoshi/crypto/jury/juror, protocol brand names (describe primitives functionally: "a delay function", "a verifiable function", "a public clock no participant controls").
- Quorum members are **stewards**. The quorum **attests, never holds**. **No appeal** — finality is the value proposition.
- Site may be one register warmer but never salesy; site mentions Bitcoin exactly once (the triad).
- Stylometry hygiene: no catchphrases (no "skin in the game"), no personal tics; PDF builds date-free and toolchain-free.
- **No rhetorical absolutes (Niko, 2026-07-16):** "always/never/every/no one" only when stating an actual mechanical property ("the quorum never holds the funds" is fine; "people always propose" is not). Prefer "commonly raised concerns". Copy everywhere: much simpler, more concise, to the point.
- `verify.sh` mechanically enforces: 0 dashes, 0 banned words, Unlicense present, self-contained site.

## 3. Protocol architecture — the two documents (2026-07-18)

**Two documents, one source of truth each** (reworked to the new model 2026-07-20; see decision log):
- **WHITEPAPER.md** = canonical SHORT paper (v0.1, ~1,750 words, 11 sections, MVP-complete).
  Renders to `nown-whitepaper.html` (render-whitepaper-html.py, now linkifies md links + bare URLs)
  + `nown-whitepaper.pdf` (4pp, build-pdf.sh). THE normative source. Figures FROZEN (build-pdf
  injection off) pending protocol finalization. Sections: Abstract · 1 the problem · 2 the key and
  the record · 3 karma (density) · 4 how karma moves (the flow) · 5 the success oracle · 6 your key
  is your property · 7 proving without showing (ZK) · 8 reading + more than one Nown · 9 arbitration,
  one use · 10 known issues (each links a "Work on this problem" GitHub PR) · 11 what it is for.
- **ARTICLE.md** = long-form companion (v0.1, ~4,800 words, 15 sections). Renders to
  `nown-article.html` (build-article.py; footnotes render as click-popups). The deep construction on a
  clear story arc (WOW deductive spine + WLD plain accessibility): the keeper problem, the key, karma
  density + **Karma DOT** (delta over time, measured against blocktime), the flow, what a dealing is,
  the oracle, the QUORUM as a plain majority-vote guessing game (secret unprovable ballots, deadline
  default, no sealed-tally/peer-prediction machinery), the record + the **timechain tether** + **PGT**
  (pretty good trust, honest PGP analogy, sourced), keys-as-property, proving-without-showing, more
  than one Nown, worked uses (dispute / karma-filter hiring / tutor-badge credential / trustless
  notary), the cost of faking, known issues. Simulations + figures FROZEN out.

Locked protocol calls: **density karma + karma-flow radiation** ([[karma-flow]]: karma flows from a
real dealing, radiating from the counterparty's staked standing, bounded by stake times standing,
oracle-confirmed; never minted; density over a trailing window measured against **blocktime** as
**Karma DOT**, age counts for nothing, quick to climb and hard to hold), **keys are property** (public =
identity, private = ownership, sellable), **success oracle** = attestation / [[quorum]] / karma-as-oracle
/ a borrowed outside oracle, **the [[quorum]] is a plain majority-vote guessing game** (secret unprovable
ballots, deadline default, no sealed-tally/peer-prediction machinery), **no FREE-endorsement layer**
([[no-endorsement]]: staking your name on someone you actually dealt with, e.g. a tutor's badge, is the
flow, not a free vouch), **arbitration is one use**. Tamper-proof record via the **timechain tether**;
PoW is impractical not wasteful; **PGT** (pretty good trust, PGP analogy) is the standalone direction.
The old burn-conservation / [[tenure-ceiling|tenure]] and the sealed-tally quorum machinery are
SUPERSEDED (tombstoned to legacy/, zero-loss). Old v0.4 paper preserved in legacy/.

The pre-compression v0.4 index (SUPERSEDED, kept for reference only; 17 sections, ~9,525 words):

1. **The problem** — trust before a trade, judgment after; every third party is a point of capture.
2. **Karma** — portable reputation computed from a public signed log; five-factor magnitude (risk-scaled, per-source diminishing, tenure ceiling, diversity, trust-flow weighting); **canonical computation**: fixed weights per protocol version, bonded summary publishers, fraud proofs from the log.
3. **The costly signal** — karma moves only on paid-for acts; vouching stakes the voucher (quadratic budget, fraud chargeback).
4. **The price of time** — tenure ceiling no money lifts; capital buys a fast start, never a commanding position.
5. **Escrow** — 2-of-2, all outcomes pre-signed; cooperative close stays open to the last moment; dispute opening consumes the escrow inside a fixed margin before timeout; **late settlement after panel draw pays the pre-posted fee** (parties buy back their dispute, never the stewards' time).
6. **The quorum** — odd panel of anonymous stewards above karma threshold, graph-distance from parties, cluster-capped; **young-network degradation is disclosed on a pre-published schedule** (distance relaxes, escrow bound tightens).
7. **The case file** (NEW v0.4) — seal-first/unveil-second evidence: blinded fingerprints bound to case+side, all-or-nothing reveal, one public immutable record, size caps, silence defaults; draw opens only after the file closes; per-steward private exhibit ordering.
8. **Sortition** — per-account endogenous entropy seeds; **commit-first ordering** (eligibility frozen at opening record; entropy window opens at file close; public-clock mark joins the input; delay function outruns the window); **transport anonymity** (nothing addressed, everyone fetches everything, uniform cover traffic); **no redraws** — one seed-fixed order, no-show shifts one seat to the pre-set successor; opening margin; cluster caps.
9. **The verdict** — sealed ternary ballot (guilty / not guilty / unresolvable); majority pay; batch scoring above coincidence baseline (SP layer CUT 2026-07-16 — statistically void at n=5-25; forecast ballot lives ONLY in §15); correlated-error slashing with honest-dissenter corollary; **panel-self-tally**: joint per-case key born split (no whole key ever exists), homomorphic sealed counts, ZK validity + fragment proofs, silent re-vote as uniform traffic, stated bounds (majority could open a ballot = the same coalition that writes the verdict; unanimity reveals by subtraction); grave-case question round (budgeted, no moderator); retrospective review; **nameless settlement (2026-07-17)**: scoring opens nothing further — score is a function of (hidden vote, open totals); pay claimed from a fresh key via one-of-many ballot proof + spend-once ticket, payee key bound in-proof, claims uniform over the whole settlement window; bonds return only against a clean-score proof (slash-by-silence, lapses unattributed); overturns restate totals, settle by the same proofs; standing converts by epoch proofs in coarse steps; NO ex-post steward-to-case linkage anywhere.
10. **The deadline** (NEW v0.4) — hybrid deadline (public clock AND delay function); quorate threshold per tier, oversampled seats; top-tie reads unresolvable → refund; identifiable-abort signing (withholding is the one attributed act, penalties rise with simultaneous withholders); one refill along the same fixed order; then the **pre-signed long-stop ladder ordered by objectively committed milestones** (bare refund would pay the deadlock-loving party), stake bound covers the best rung; long-stop fees burn.
11. **Sovereignty** — rules on the trade, never the person; accounts sellable (transfer markers); **key rotation/recovery**: successor signing with public delay, committed recovery key beats working key, recovery lineage = true ownership; lost keys = fresh start, no authority can restore.
12. **Economics** — deposits pre-fund disputes; deposits scale down with karma **to a floor** (decision-time security: fresh capital secures, karma only discounts); **aggregate exposure cap**: sum of open value-at-risk ≤ fixed multiple of a locked headroom bond (deposits don't count; karma never raises it; self-enforcing via client checks on the public record); verdict moves karma both ways; **unresolvable pays stewards from pre-posted fees** (below decided-verdict pay); protocol takes nothing, no earning model by design.
13. **Sybil resistance** — uniform creation sacrifice; decay unless renewed with distinct counterparties; **fabrication bounty** (bonded accusation to a quorum; ring's best-paid witness is its own member).
14. **Adoption** — network good, no lab proof possible; read existing costly graphs; Chronicle Network (Luka Dover) interop.
15. **Beyond disputes** — bounty-funded outcomeless questions; forecast ballot survives HERE only (wide panels required); forecasts seal and add like ballots, the rule reads two totals, no single answer or forecast ever opens (2026-07-17).
16. **Limits** — bought signing keys (a bought vote now fails the batch bar and forfeits its bond, 2026-07-17), off-protocol collusion, personhood-without-ID, graph purchase; **social fork as final backstop** (recompute standing under new fixed weights from the same log; attacker keeps entries, loses audience).
17. **Conclusion** + numbered **References** (15 entries, real).

**Open calls (Niko):** (a) RESOLVED 2026-07-17 — forecasts settle totals-only, no single answer opens ([[nameless-settlement]]); (b) RESOLVED 2026-07-17 — heavier machinery bought: nameless settlement removes ex-post linkage by mechanism; (c) parameter calibration: cap multiple, window spans, opening margin, ladder delay, degradation schedule — still open.

## 4. The website (public/index.html = nown-site.html)

Identity: ink & minted bronze on laid paper; serif body (Iowan stack) + mono furniture; canvas sortition-draw hero; light/dark via tokens; fully self-contained (fonts/icons inline); favicon = ink rounded square, extrabold bronze "n" + fading mirror (paths, not text).
Page order (current, reworked 2026-07-20 to trust-first): hero (known by your record, not your name /
Portable trust for sovereign individuals) → why it matters (the keeper problem; arbitration named as
ONE use) → pillars (Karma / Quorum / Sovereignty) → principles → related work (Chronicle, Luka Dover)
→ contribute → footer. Cut from the old v2: the Bitcoin-analogy hero ("Nown solves judgment"), the
"no token / no equity" crypto-defensive copy, the hedging ("does not promise truth"). The rich v2
(karma-over-time interactive, #case step-through, #simulations, #compare, #faq) is FROZEN pending
protocol finalization; its sim frame + copy are preserved in git history / legacy for when it returns.
Nav: NOWN · Whitepaper · Article · GitHub + LIGHT toggle.
Hard rules: animate transform/opacity only, NEVER gate content behind opacity:0; reduced-motion = static legible fallback; honesty captions on all simulations ("illustration of the incentive design, not a measurement"); no invented numbers.

## 5. Ops

- **Source of record:** this directory (NOWN/). Repo mirrors it: WHITEPAPER.md, KARMA.md, build tooling at root; site in `public/`. MASTER-DESIGN.md, CLAUDE.md, wiki/, CHANGELOG/TODO, ATTACKS/RESEARCH/LINEAGE stay LOCAL (ops + research, not for the repo).
- **Public build (2026-07-17):** `nown-site.html` is the DEV master and carries local-only content (the simulations) inside HOLD markers. The repo's `public/index.html` = `./strip-hold.py nown-site.html OUT` (mechanically removes every HOLD region and asserts no sims leak). Never copy the dev master to the repo directly. Prod carries: lander, interactive whitepaper, FAQ, GitHub link, nothing else, until Niko releases the sims.
- **Workflow:** local edit → sync to repo clone → verify.sh + structural checks → commit branch → PR → Niko merges (= deploys). Never merge, never deploy directly.
- **PDF:** `./build-pdf.sh` (pandoc + pdflatex, Bitcoin-paper template `nown.latex`); metadata-free by construction (SOURCE_DATE_EPOCH, pdfinfoomitdate, trailerid, empty creator/producer). Check `pdfinfo` after every rebuild.
- **verify.sh** must be GREEN before any commit.
- **Vault:** this directory doubles as the Obsidian vault (open folder as vault). Conventions per FSP vault-librarian: wikilinks everywhere, one node per concept in `wiki/`, CHANGELOG = ship log, TODO ☀️ START HERE = session state, zero-loss (nothing deleted; superseded → `legacy/`).

## 6. Decision log (newest first)

- **2026-07-20 (karma-flow mechanism + full rework to the new model, launch-ready v0.1):** Niko ran a
  10-statement spec round then an architect round that produced the fundamental building block,
  [[karma-flow]]: karma changes only through an interaction inside a user-defined CONTEXT (which fixes
  the success oracle + the karma rule); on success karma RADIATES to a key from the standing its
  counterparty staked, bounded by stake times counterparty standing, once the oracle confirms; on
  failure the failer is permanently marked and the voucher loses its staked standing. Who/how-much/
  from-where/when all answered; never a free vouch ([[no-endorsement]]). **Success oracle** = attestation
  / drawn [[quorum]] (also ratifies contracts) / karma-as-its-own-oracle (hiring, access). Karma is a
  DENSITY over a trailing window (age counts for nothing; quick to climb, hard to hold; idle standing
  decays); constants still open. The old burn / conservation / [[tenure-ceiling|tenure]] model is
  formally dead (superseded, tombstoned to legacy/, not deleted). Keys are PROPERTY (public = identity,
  private = ownership, sellable; a company sells with its key). **WHITEPAPER.md** reworked to this
  (MVP-complete, known issues each linking a "Work on this problem" GitHub PR). **ARTICLE.md** fully
  rewritten as the deep construction (density math, the three oracles, the quorum in full, anti-ring,
  keys-as-property, ZK, versions, worked uses) with the sims removed. **Site** reworked off the old
  arbitration-first / Bitcoin-analogy / "no token" / hedging copy to trust-first (arbitration named as
  one use). **Launch:** WP + article + site ship together as **v0.1**; on Niko's word the old GitHub
  edits are removed and the final is uploaded as a clean day-1 publish. STRICT ARCHIVING (zero-loss).
  Merge = deploy; only Niko pushes.
- **2026-07-20 (architect protocol + definitive rewrite + adversarial review):** 199-agent
  adversarial review run ([[REVIEW-2026-07-20]]): 65 confirmed findings, 3 fatal, 20 refuted
  (14 of them attacks on burn-conservation, which held). Architect 21-question protocol run
  with Niko → [[ARCHITECTURE]] bible written, now LAW above this file; [[librarian]] +
  architect skills installed globally, wired into CLAUDE.md. Reputation-first reframe locked
  (karma the product, disputes one use). **True finality (Q7):** funds final AND record final,
  no appeal and no overturn. Steward accountability settles ONCE from the batch at the close of
  the settlement span (clearing peer-prediction score + convex correlated-error σ(k) on
  coincident blocs, from the opened counts, no truth oracle, no second look); a panel bought
  whole is a NAMED LIMIT. The Schelling convergence on the shared evidence IS the mechanism, by
  design (Niko's praxeology), not a flaw. Note: mid-session the assistant wrongly "fixed" the
  review's "zero-price court" finding by constructing a bounty review; Niko rejected it (breaks
  Q7 + misreads the game) and it was reverted — [[verdict-review]] is the rejected-record note.
  Whitepaper rewritten (v0.1 stays, register clean, Chronicle reference restored, steward pay
  must clear reading cost); HTML+PDF re-rendered from source. ARTICLE.md: rousing "commoditizing
  trust" opening, Chronicle/Dover adoption restored (§17.2 + ref 12, zero-loss), §9.6 = settle
  once from the batch (true finality). [[PIPELINE]] seeded. Stays v0.1 until Niko calls release
  (Q14); article publishes when hardened (Q15). **Publish-ready build COMPLETED 2026-07-20**
  ([[CHANGELOG]] 2026-07-20.b): 7 technical fixes + 11 consistency items integrated; sim4 rebuilt
  to burn-conservation (math-verified) + sims 1/5 corrected + all anchors remapped; Fig 1 redrawn;
  12-item reputation-first FAQ + #uses section + de-overclaimed copy; article sim sources relocated
  into repo build/ (reproducible). verify GREEN, all pages serve, strip-hold valid. READY FOR REVIEW.

- **2026-07-18 (publish scope):** Niko: the LIVE SITE and public repo host ONLY the latest whitepaper (with figures), the lander, and the GitHub link. The full academic thesis (ARTICLE.md + nown-article.html), case studies, testing, and interactive simulations become a SEPARATE ongoing LOCAL project that informs the published paper; he publishes only the whitepaper at first. Prepared PR #2 (tip `bf582ca`, review-fixes-1) to carry v0.5 whitepaper + 6 figures + sims-free lander; dropped stale KARMA.md (vouching model, superseded, moved to legacy); added figures/ + tooling for reproducibility. Whitepaper figures un-HOLD (public paper content). NOT deployed (Niko merges). public/ = index.html + nown-whitepaper.html + nown-whitepaper.pdf only.

- **2026-07-17 (restructure):** Niko: compress WHITEPAPER to bitcoin-paper length (nothing critical lost); move full scope to a SEPARATE long-form academic article with interactive simulations. Two protocol calls locked: burn-conservation karma ([[karma]]) and NO endorsement layer ([[no-endorsement]], "vouching for someone you didn't deal with defeats the whole purpose"). Endorsement designed exhaustively (14-mechanism menu + ZK staked variants) then cut on principle; research preserved. Deep-review also produced: new architecture ("The record") + deployment sections, §5 rail paragraph, figure plan (9→7), and a farming red-team. PDF pipeline rebuilt (TikZ figures from figures/manifest.json via inject-figures.py; build-pdf.sh injects them). Single-source-of-truth standing rule added to CLAUDE.md.

- **2026-07-17 (hold):** Niko: simulations are LOCAL-ONLY until built out in peace; prod/GitHub = lander + whitepaper + FAQ + GitHub link. PR #2 tip `0f414dd` removes all sims from the public build; strip-hold.py instituted. Whitepaper diagrams (bitcoin-paper style) commissioned, to be reviewed LOCALLY before anything ships.

- **2026-07-17 (sims v2):** simulations rebuilt from first principles on Niko's brief ("prove something or be cut"): hypothesis-experiment-result frame (claim, win condition, predict, run, computed ledger, WHY anchors); stall sim cut to a static four-exits figure (WP §10's milestone-ordered ladder already answers the forced-default worry; the old sim failed to model the ladder, the paper did not); lazy-steward, bribery (5 routes incl. buy-unanimity), and appeal-counterfactual added; exact-zero coincidence scoring; all outcomes computed, winnable-but-ruinous replaces rigged-unwinnable; section headline replaced (the old one was falsified by the exit sim's own arithmetic). On PR #2 (`f739228`).

- **2026-07-17:** nameless settlement shipped to PR #2 (design → adversarial attack → integrate; sound-with-revisions): both ex-post-linkage concessions in the paper replaced by mechanism; open calls (a)+(b) closed; sim captions carry the human-action caveat (Niko-approved). Niko ordered the simulations rethought from first principles ("prove something or be cut") — redesign workflow in flight.

- **2026-07-16 (late):** copy rule locked (no rhetorical absolutes, concise everywhere); whitepaper line-edited with mechanism-loss audits (~9,100 words); sim 04 exit-scam-vs-exposure-cap added; site copy tightened.

- **2026-07-16 (v0.4):** SP layer cut from §9 (tribunal: SE ±0.21 at n=5, flips 80/20 majorities 40-48%); two new sections (case file, deadline); panel-self-tally; no-redraw sortition; exposure cap; deposit floor; fabrication bounty; key recovery; social fork; young-network disclosure; canonical karma computation. License → Unlicense everywhere. v0.3 "Draft/working name" markers removed. References written (15). PDF 15pp metadata-free. Favicon designed. Site v2 features commissioned. UAP dir → NOWN.
- **2026-07-16 (launch):** live at nown.to; Git-connected auto-deploy; repo nownto/nown.
- **2026-07-15:** name = Nown; wordmark + mirror; site + interactive whitepaper built; anonymous-publishing runbook (now historical); whitepaper v0.3 (karma integrated, 0 crypto words).
- **2026-07-14:** project born (Heliaia); 16-agent red-team broke v0; v0.2 hardened design; provenance = Niko's ~2018 Weconomy (LINEAGE.md).

## 7. Standing constraints (never violate without Niko's word)

No token, no company, no earning model, **true finality (no appeal, no retrospective review, no overturn — funds AND record final; steward accountability settles once from the batch, [[correlated-error-slashing]])**, quorum never custodies funds, whitepaper claims stay a-priori, everything public-domain (Unlicense), stewards hold all per-case power, TIME is the equalizer, "no truth, only consequence." Full standing set in [[ARCHITECTURE]] §3.
