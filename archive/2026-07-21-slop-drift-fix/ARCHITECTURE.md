# NOWN — ARCHITECTURE

**This document is law.** Written 2026-07-20 from Niko's answers to the architect
21-question protocol. When any other document — [[MASTER-DESIGN]], [[WHITEPAPER]],
[[ARTICLE]], site copy, wiki — conflicts with this one, this one wins and the other is a
bug. Every session reads this file first, in full. When a decision changes, this file is
updated in the same session, with a decision-log entry.

---

## 1. Identity — what Nown is (the confirmed mirror, corrections verbatim)

Nown is **portable reputation for sovereign individuals** — the quintessential bond
between strangers, reinvented. It is NOT a trade-dispute platform; dispute resolution is
one obvious example use and the origin of the idea, never the definition.

**Karma is the product**: proof of conduct you own. It is a **density of good dealing over time**
(default unit **Karma DOT**, delta over time), not a hoard and not seniority. It **flows** to your key
from the standing a counterparty stakes by dealing with you, confirmed by an oracle; it is never minted
from nothing and never granted by a free assertion. Impossible to buy outright, readable by anyone, owned
by no platform, held under a key that is yours to keep or sell. You are judged by your **merits, not your
certificates; by peers, not gatekeepers**. NOWN = "known to": what are you known to do, what are you known
for, what work do you stand behind.

**Trust, action, consequence (Niko, verbatim in substance):** the verdict is not
consequential because money moves on it. It is consequential because **every action is
costly, and acting against the civilization is very expensive — monetarily,
reputationally, or otherwise**. You are free to do what you want, but you inextricably
carry the consequences, whether they are hidden to you or not. Nown makes the
consequences **visible**.

**Privacy model:** public karma lives inside the confines of privacy — everyone may
**selectively reveal** the karma profiles they want. Anyone can hold an **unlimited
number of karma keys/profiles** (each paying its own creation sacrifice); sensitive
one-time dealings can ride a throwaway key. Whoever chooses to deal with an anonymous
profile does so knowing the risks and the possible consequences if it goes wrong.

**The philosophy of judgment (Niko, Q10 — law for every review and rewrite):** the
protocol does not promise truth. It promises the correct verdict **according to
evidence, without prejudice or a possibility of corruption**. Evidence can be faked — it
is every day, in highly held courts; the issue is not solvable and is **tolerated**.
A steward may be having a bad day, be under the influence, coerced, or plain stupid —
Nown accommodates human authenticity and promotes it to a key element of all human
action, where trust is always a scarce commodity. **Perfect is the worst enemy of
functional.** Parts of the protocol that "cannot be fixed" because humans are imperfect
SHOULD NOT be fixed; attacking them leads to Minority-Report-style thinking. Crime,
stupidity, and human action we hate must be tolerated — **but every action must have a
consequence**. Nown brings consequence back into a world of infinite subsidies, rampant
corruption, and distaste for accountability. **Nown is commoditizing trust.** (This is
the seed of the article's opening — make it rousing.)

Reach: Bitcoin is the only truly decentralized money, so it is the only option for truly
permissionless, unstoppable settlement — but nothing stops a **fiat/centralized rail from
adopting Nown as its conflict resolver**. Karma is monetizable trust; the resolution
protocol provides an **oracle statement of what protocol adopters hold in esteem**.
Decentralized trust is applicable anywhere. A civilization without trust is a band of
thieves and lawyers.

## 2. The 21 answers — law, verbatim where quoted (2026-07-20)

| # | Question | Niko's answer |
|---|---|---|
| 1 | What is Nown? | **Bigger than both** trust + judgment: portable reputation for sovereign individuals; use cases endless; P2P trading just the obvious origin. "Stop being stuck in the dispute-resolution case." |
| 2 | The product? | **Karma is the product**; dispute resolution is one use of it (WP §2 stands). |
| 3 | First user / wedge? | **Bitcoin circular economies** — communities already trading P2P, culturally aligned. |
| 4 | Success in 5y? | **Live network with real disputes settling** + karma read by third parties — plus the reputation-first lesson above. |
| 5 | Rename karma? | **Keep karma.** (renown/nown noted as candidates if it ever polarizes — [[PIPELINE]] PARKED.) |
| 6 | Locked mechanisms? | **Everything is revisable on demonstrated proof.** Principles (burn-conservation, no endorsement, no token, no company, no earning model, quorum never custodies, tenure) are strong defaults, not dogma — they fall only to proof, and only on Niko's word. |
| 7 | Finality? | **True finality everywhere.** No appeal on funds AND no retrospective review/overturn of the record. Correlated-error slashing must work without a second look. The review/overturn machinery is CUT (archived, [[PIPELINE]] PAST). |
| 8 | Steward pay? | **Pay must clear the cost of honest reading, including risk.** The anti-farming inequality gets its defense elsewhere (decay priced against gross pay, eligibility burn as the farming tax). |
| 9 | The rail? | **Bitcoin-shaped**: designed concretely against the only truly decentralized money; papers keep the functional register. AND Nown serves centralized rails as an adopted conflict-resolution oracle — decentralized trust is applicable anywhere. Open question he flagged: make trustworthiness mathematically irrefutable AND compelling to normal people, who adopt nothing without a clear incentive. |
| 10 | Evidence scope? | **All evidence, humans judge, imperfection tolerated** (full philosophy in §1). No "checkable-only" gate. Fake evidence is a tolerated imperfection, as in every court, priced by the design — not engineered away. |
| 11 | Karma surfaces to name? | **All four**: gated access & standing · credit & counterparty pricing · work & hiring (nown for your work) · governance/stewardship eligibility (never vote weight). |
| 12 | Chronicle Network? | **Article carries the full adoption/interop treatment; whitepaper regains the Chronicle reference** (+ one adoption line where it earns its place). Zero-loss restoration from legacy v0.4. |
| 13 | WP length? | **Bitcoin-length stays law** (~4k words). Depth belongs to the article. |
| 14 | Versioning? | **Stays v0.1 until Niko says release.** Only from that moment is the editing history shown in GitHub. No public version bumps or history before his word. |
| 15 | Article disposition? | **Publish when hardened** — once review fixes are integrated and sims are honest. The full construction is the credibility engine. |
| 16 | Sims mandate? | **Rebuild every sim against the post-rewrite spec** (burn-conservation ledger, real exposure multiple, live anchors, claims weakened to what the toy proves), then they ship with the article. *(SUPERSEDED 2026-07-21: sims FROZEN out of v0.1; the model is density-flow, not burn-conservation. Any future rebuild follows [[karma-flow]] + the majority-vote quorum, see decision log.)* |
| 17 | Pipeline ledger? | **PIPELINE.md at root, seeded now** — ACTIVE/PARKED/PAST, maintained every session per the librarian law. |
| 18 | Bible home? | **This file.** MASTER-DESIGN.md remains the operational map (site, ops, section index), subordinate to it. |
| 19 | Review-findings intake? | **All 65 confirmed findings integrated in ONE pass** — the definitive rewrite lands complete (each finding first re-judged against §1's tolerated-imperfection law: some "flaws" are design). |
| 20 | Open parameters? | **The article derives a defensible default for every parameter** (with reasoning + the inequality it must satisfy); whitepaper states principles only; defaults are v1 proposals, not law. |
| 21 | The mirror? | Confirmed with the consequence + privacy corrections now folded into §1. |

## 3. Standing constraints (strong defaults — revisable only on proof, only by Niko's word)

No token · no company · no protocol earning model · **true finality (no appeal, no
retrospective review)** · quorum never custodies funds · stewards hold all per-case power ·
**the quorum is a majority-vote guessing game, nothing more** (no sealed/homomorphic tally, no
surprisingly-popular scoring, no vote-changing, no corner-case machinery; hide everything but each
ballot's yes/no) · **density-of-conduct karma that flows from real dealings (Karma DOT), never minted,
no free-endorsement layer** (staking your name on someone you actually dealt with, e.g. a tutor's badge,
is the flow, not a free vouch) · **karma time is measured against blocktime (timechain), never
wall-clock** · whitepaper claims a-priori, bitcoin-length, register per [[MASTER-DESIGN]] §2 ·
everything public domain (Unlicense) · **zero-loss** (nothing deleted; cuts land in their
designated home the same session; [[PIPELINE]] records every state change) · merge =
deploy, only on Niko's explicit word · paper stays v0.1 until Niko calls release.

## 4. Document map (single source of truth per surface)

- **ARCHITECTURE.md** — law (this file).
- **[[WHITEPAPER]]** — the normative public paper, bitcoin-length, v0.1 until release.
- **[[ARTICLE]]** — the full construction: everything the paper defers, all math, all
  reasoning, sims, case studies, parameter derivations, adoption/interop (Chronicle).
  Nothing cut from the paper may fail to land here. Publish when hardened.
- **[[MASTER-DESIGN]]** — operational map: register rules, site architecture, ops,
  decision log. Subordinate to this file.
- **[[PIPELINE]]** — the idea ledger: ACTIVE / PARKED / PAST.
- **wiki/** — one node per concept, wikilinked; the graph is the brain.
- Renders: nown-whitepaper.html + .pdf and nown-article.html are generated from the md
  sources via the build tooling — three renderings of one text, never hand-drifted.

## 5. Decision log (newest first)

- **2026-07-21** — Karma model corrected off burn-conservation to **density-of-conduct that flows**
  ([[karma-flow]], [[SPEC]]): a density over time (**Karma DOT**, measured against blocktime), flowing from
  real dealings via an oracle, never minted. Burn-conservation + tenure fell to Niko's proof (revising Q6),
  tombstoned to legacy/. Keys are property (sellable). **Quorum simplified to a plain majority-vote guessing
  game** (the sealed-tally / surprisingly-popular / correlated-error machinery was assistant
  overcomplication, cut). New directions to explore in the article: the **timechain tether** for the
  tamper-proof record and as the Karma-DOT clock; **PGT** (pretty good trust, by analogy to PGP) as the
  honest good-enough guarantee; PoW reframed as impractical rather than wasteful (its token incentive is
  the thing Nown lacks). New open problem: **what counts as "a dealing," and how a bogus dealing is caught,
  is another oracle problem.** New example uses: karma-filter hiring (sign-to-prove-eligibility becomes a
  legal oracle for the hirer), credential replacement via a tutor's staked badge, and a trustless notary
  (wedding certificate, translation attest). [[GUARDRAILS]] written and wired into [[CLAUDE]] to stop the
  AI slop + agenda drift Niko caught in the first rewrite.
- **2026-07-20** — Bible created from the architect 21-question protocol. Reputation-first
  identity locked (§1); true finality everywhere (Q7: retrospective review CUT); steward
  pay must clear reading cost (Q8); all-evidence philosophy (Q10); four karma surfaces
  named (Q11); Chronicle restored article+WP-reference (Q12); v0.1 until release, history
  public only after (Q14); article publishes when hardened (Q15); sims rebuilt to
  post-rewrite spec (Q16); all 65 review findings integrated in one pass, each re-judged
  against the tolerated-imperfection law (Q19); article derives parameter defaults (Q20).
