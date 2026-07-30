# Editorial journey — WHITEPAPER

Paragraph-by-paragraph pass, opened 2026-07-22 on Niko's instruction: read a paragraph, judge it against
the full protocol, propose a rewrite or a relocation, get his ruling, move on. Every item is recorded here
with its verdict, so the reasoning behind the final text is recoverable and nothing is re-litigated twice.

Governing files: [[ARCHITECTURE]] (law) · [[VOICE_NOWN]] (register) · [[GUARDRAILS]] (standing orders).

Legend: **P##** paragraph index in the pass · **verdict** = keep / rewrite / relocate / cut ·
**ruling** = Niko's word, verbatim where he gave one.

| # | Section | Verdict | Ruling | Landed |
|---|---------|---------|--------|--------|
| P01 | Abstract | proposed | pending | |

---

## P01 — Abstract

**Current text**

> Nown is a protocol for trust between strangers. A person acts under a key, and everything that key has
> done is written once to one public record that anyone can read and no one can edit. From that record each
> reader computes the key's karma, its score, and Karma DOT, the score divided by the time the key has been
> alive. Karma is minted only when two keys deal and the dealing succeeds, bounded by the standing each of
> them staked on the outcome. A dealing that fails marks the failing key permanently and burns the standing
> that backed it, so a key with standing to lose is careful whom it deals with, and that care is what makes
> its word worth carrying. Whether a dealing succeeded is settled by an oracle the parties fix before they
> deal: their own attestation, a reading of karma, or a panel of bonded strangers whose majority is final
> and whose wrong bonds pay the ones who read it right. No part of the protocol takes custody of anyone's
> money. What it produces is not certainty about a stranger but a legible history of him, which is what
> people have always acted on.

**Analysis**

Correct against §0 on every claim. Faults: sentence five leaves description for argument (the §7 incentive,
borrowed early); the closing line is sentiment and duplicates §2; seals and the record's nodes/clock are
absent though the reader meets both; eleven sentences, several triple-clause.

**Proposal** — cut the argument and the sentiment, add the two missing primitives, land on the custody rule.
Eight sentences, 150 words, mechanism only.

**Ruling** — Niko: "loc in the abstract" (locked in). Landed 2026-07-22.

---

## Protocol Q&A — 2026-07-22 (ten questions, answers folded into [[ARCHITECTURE]])

Niko put ten construction questions to test whether the protocol was understood rather than transcribed.
The answers are law now; the ones that were undefined became decisions, and one shipped claim was wrong.

| # | Question | Where it landed |
|---|----------|-----------------|
| 1 | Fixed verification commitment for a dynamic panel | §6.7 PROPOSED: adaptor secrets, one per pre-agreed outcome, committed at funding. The rail verifies a secret, never a verdict. |
| 2 | Majority to one authorization, identities hidden | §6.8 PROPOSED: PVSS to the epoch roster, threshold = majority; the published artifact is one scalar. |
| 3 | Bonds verify verdict and deadline, no custody | §6.9 PROPOSED: the bond is the steward's own output with precommitted paths and an outcome commitment. |
| 4 | Bond, prize, forfeits | §6.9 CORRECTION: the shipped split formula is not implementable without covenants. Fixed prize P per matcher, residue to the parties. |
| 5 | No majority at the deadline | §6.13 DECIDED: grow the panel, then the no-verdict path; all bonds return; the dealing is recorded **unresolved**. |
| 6 | Unpredictable, verifiable selection with hidden size | §6.11 PROPOSED: VRF sortition, qualification private until used. |
| 7 | Eligibility, one seat, no cross-case linkage | §6.11 PROPOSED: per-case derived key, membership proof, VRF output as nullifier. |
| 8 | Admissible evidence and its closure | §6.12 DECIDED: publish until the close block, Merkle root written at close, stewards read by root. |
| 9 | What a verdict writes | §6.14 DECIDED: including that steward karma is for SERVICE, never for matching the majority. |
| 10 | Reorganizations and node convergence | §6.15 DECIDED: deadlines counted in confirmed blocks at depth d; the record is ordered by its own roots, so it does not fork when the rail does. |

The article's quorum section was rewritten to carry the correction rather than the elegant formula.

## Niko's rulings on the ten (2026-07-23) — the answers were DISCUSSION, not law

1. **Two-path 2-of-2** — YES, in the WP: mutual close or quorum path, both committed at funding. Done.
2. **Voting** — its own ARTICLE section (§13); WP touches only what is protocol. Nown must be compatible
   with ALL escrow systems: the protocol supplies the verdict, services implement it. Done.
3. **Share-publishing REJECTED** — the steward publishes NOTHING. Anonymity in every context is a hard
   rule (§4); the steward's client reads the verdict as its oracle and sweeps or forfeits. Rewritten (§5b).
4. **Panel arithmetic** — always resolves one of two ways: odd guaranteed (even count drops the
   first-registered ballot), minimum panel from the weight of the tx. In the article; sizing fn open.
5. *(folded into 4)*
6. **Steward karma** — a seat IS a dealing (approved): matching mints bounded by the bond, wrong is a
   failed dealing. The burn is the slash; existing karma untouched.
7. **Ring signatures** — explained in ARTICLE §13, alluded to in WP, WP stays lean. Done.
8. **Case file** — agreed; the hash-withholding sentence clarified: a hash whose bytes are not on the
   record is not evidence.
9. **Silence** — loses the bond to the winners, same as wrong. Join to be right, or do not join. The bond
   priced to make that real (open, §6.6). Case preview recorded (§5b + §6.9); slug-filtered quorum calls
   = application layer, recorded as a use case.
10. **Timechain reliance** — this is exactly why: the pulse clock direction approved, measurement +
    anti-gaming brainstormed into §6.7 and ARTICLE §15/§21.


---

## Brainstorm rulings — 2026-07-23 (plan A-G approved and executed)

1. **Karma never declines with time** (his ruling; §0 corrected, propagated to WP §5, ARTICLE §6,
   what-is-nown card, wiki). The two-axis reading (veteran vs sprinter) written into ARTICLE §6.
2. **Asymmetric mint approved** = karma-flow radiation restored. **P01 AMENDED under this ruling**: the
   locked abstract's "bounded by the standing each staked" became "each key's gain bounded by the standing
   the other staked." WP §7: empty keys mint exactly nothing; newcomer path; genesis convention sentence.
3. **Silence = context term**, visible per-dealing (ARTICLE §11; one WP sentence).
4. **Two-phase clock**: shadow pulse, deterministic saturation switchover, one-way but community-revisable
   ("nothing is impossible in open software").
5. **Quorum economics**: percentage cut of stake, loser-pays from deposit, call-precedes-dispute, lapsed
   call = timeout + unresolved; small-stake impunity accepted openly; mutual-marking after a failed call
   written as under-discussion (ARTICLE §12 + §21 card).
6. **Seal schema fixed**; semantics application-side (ARTICLE §14, ARCHITECTURE §5b).
7. **Closing links restored on his order**; VOICE_NOWN carries the exception.


---

## WP reading batch — 2026-07-23 (lander + what-is-nown + WP LOCKED after this)

All items from Niko's mobile read executed: vocabulary law (no emotionally loaded words, enforced by
verify.sh), karma deduction mechanics (never staked/escrowed), polar rulings, extends-not-back, §5
verifiable-only, banking-sentence cut, §8 rewritten (garbling was a renderer bug, also fixed), §9 capture
logic + evidence window + quorum-flow figure, §10 voiding-mark expiry, §13 blink, block-time + all
footnotes rewritten, closing link fixed and renamed, karma-flow redrawn to three outcomes with deposit
movement, mobile nav fixed. Article inherits the same rulings in its rewrite (queued after the Chronicle
jam).
