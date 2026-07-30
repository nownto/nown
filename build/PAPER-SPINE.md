# Nown — the derivation spine

The logical backbone the academic paper is written on. Every line the paper keeps must trace to
a row here: derived from an axiom, proven mathematically, cited to a primitive, or a stated limit.
Anything that traces to none is fluff and is cut ([[1stprinciples]], David rule). Axioms from
[[reference_wow_book|The Way of the World]]; grounding in [[first-principles-grounding]].

## 0. Axioms (the ground — each irrefutable, none assumed)

- **A1 Action.** Human action is purposeful behavior. Denying it is an act, so the denial refutes itself. A priori.
- **A2 Body-ownership.** Every act runs through the actor's own body; disputing command of it requires exercising that command. Self-refuting to deny.
- **A3 Demonstrated preference.** A ranking is shown only by a choice that costs the chooser something he cannot recover. Speech is cheap; the paid act is the one window onto the ranking.
- **A4 Time-scarcity.** Time is the one resource no actor recovers, stores, or accumulates faster than another. It moves one way only.
- **A5 The one right.** A person owns his body and the fruits of his labor; this is universal (argumentation ethics: any denial spends what it denies). Corollary: no external authority is legitimate over what he freely produced or freely agreed to. Exit disciplines authority: authority that can be walked away from must be earned.

## 1. The problem (a precise gap, not a hammer)

- **Definitions.** Trade between strangers requires two things a party alone cannot supply: (i) an ex-ante estimate that the counterparty will perform, and (ii) an ex-post settlement of who is owed what if one does not.
- **Observation (empirical, must be cited not derived).** Every existing supplier of (i) or (ii) — platform, court, bureau, arbiter — is a third party that (a) can be captured (bribed, coerced, subpoenaed, shut down) and (b) owns and can revoke what it issues, which under A5 is a standing appropriation of the fruits of the user's conduct.
- **The question the paper answers.** Can (i) and (ii) be supplied with no capturable party, such that honest conduct is the paying strategy? The paper claims yes, up to four named limits (§5), and nothing more.

## 2. Propositions (statement | grounds | proof status | limit it may NOT exceed)

| # | Proposition | Grounds | Proof status | Limit (debate-test boundary) |
|---|---|---|---|---|
| P1 | A record of irreversible burns tied to settled dealings is an **unforgeable record of costly conduct**, ownable and portable. | A3 + unforgeable costliness (PoW) | Derived from A3; unforgeability cited (Douceur; PoW) | Proves the cost was paid, **not** that conduct was good. Value is conferred by others' acceptance, never by the burn. (cost ≠ value — Menger; WOW Ch2/19) |
| P2 | **Conservation / no-farming.** With mint g concave and capped, any set of accounts holds ≤ Σ g(its own burns); a closed ring mints only what it burned. | P1 + mint definition | **Proven mathematically** (article §2.2; g(x)=M(1−e^{−x/s})) | Raises the cost of faked standing; does not make it impossible. Does not stop a funded attacker who burns real value. |
| P3 | **Time is the unbuyable bound.** A ceiling on expressible standing denominated in elapsed real time cannot be bought or front-run. | A4 | Derived from A4 | Bounds what standing can be *expressed*, not what can be *created*; narrows wealth's advantage, does not erase it. |
| P4 | **Sovereignty.** Standing is a fruit of the key-holder's labor; it is owned by whoever holds the key, transfers only by consent, and no authority is legitimate over it. Sale resets tenure (P3). | A5 | Derived from A5 | The protocol cannot verify who holds a key; unknowable holder is the price of sovereignty. |
| P5 | **The court is an oracle, not a custodian.** A 2-of-2 escrow holds the funds; the quorum attests exactly one pre-signed outcome and holds no key. | Problem (ii) + "mover must not be capturable" | **Constructed** (adaptor signatures / DLC — Dryja; Aumayr et al.) | Requires one signing round after the draw; refusal is priced by the ladder, not forbidden by script. Rail-dependent. |
| P6 | **Sortition is unpredictable before the draw and unknown after.** Endogenous entropy + a delay function + private self-selection. | Problem (needs an unbribable panel) | **Constructed** (VRF — Micali-Rabin-Vadhan; VDF — Boneh et al.) | Not perfectly unbiasable; residual bias is priced below the value of the dispute, not eliminated. |
| P7 | **Reading the file is the paying strategy** among case-independent strategies. Peer-prediction (correlated-agreement) score over a batch, computed from opened counts. | Problem (honest report must pay) | **Cited theorem** (Shnayder et al. 2016, CA); computability proven (article §8.2) | **Silent to a bribe that moves a whole panel** — then agreement is high and honest-looking. This is a named limit (§5), not a fixable flaw. |
| P8 | **Finality, with accountability settled once.** No appeal (else the patient and rich grind the poor). Bond returns on the batch score; a coincident bloc forfeits on a convex schedule, settled at the batch's close from the opened counts. | A5 (exit, not appeal) + P7 | Derived + constructed (correlated-error slash; sealed tally — DKG Gennaro et al., FROST Komlo-Goldberg, homomorphic tally Cramer-Gennaro-Schoenmakers) | Deterrence is **probabilistic, not certain**, for the bought panel. No claim of certainty. |
| P9 | **Exit / social fork.** Karma is a computation over a public log; a captured graph is repudiated by everyone recomputing under new rules. | A5 (exit) | Derived from A5 | A coordination outcome among readers, **not** a cryptographic guarantee. |

## 3. The theorem the paper proves

**Given A1–A5, the two functions of trade between strangers can be supplied by P1–P9 with no
capturable party, and honest conduct is the payoff-maximal strategy, up to and only up to the
four limits of §5.** Nothing stronger. "Unstoppable", "trustless", "unbribable", "unavoidable
consequence", "no costless corruption" are all **false past §5** and are cut.

## 4. Cut list (David rule — discarded, with reason)

- Every absolute that contradicts §5: "no one can capture", "consequence unavoidable", "no costless corruption", "money became trustless / unstoppable". (Self-refuting against §5.)
- Cost/value conflation: "karma = value burned", "proves conduct and nothing else". (Violates P1's limit.)
- Speculation / "if only we had X": the covenant aside in the rail section. (Not axiom, not proof.)
- Legal conclusions asserted a-priori: "no custodial liability arises". (Reduce to the mechanical fact: the quorum holds no key.)
- Register fluff: philosophical-hammer openers before their groundwork; the Bitcoin analogy in a paper that carries zero bitcoin words; any recruiting or expository padding. (Not load-bearing.)

## 5. The four limits (the honest boundary — stated, never overclaimed past)

1. **A signing key can be bought.** What the sale buys is bounded: a vote too small fails the batch bar; a bloc large enough to move a verdict forfeits its bonds under the correlated penalty.
2. **Off-protocol collusion.** Peer-prediction weakens under it; the defense is only that stewards are drawn apart and cannot tell a confederate from a decoy.
3. **Personhood without an identity document is unsolved.** The cost of sybils is raised, not made infinite.
4. **The whole graph can be bought.** Expensive, not impossible; the terminal defense is the social fork (P9).

Each limit's claim is: *dearer than what it can win, and the margin is stated.* That is the whole claim, and it survives a hostile debate. The grander claim does not, so it is cut.

## 6. What "academic quality" means for this paper (the build standard)

- Every mechanism is a numbered proposition with an explicit grounds/proof/limit, as above.
- Every non-derived fact carries a primary citation ([[SOURCES-VERIFIED-2026-07-20]]).
- No sentence survives that does not advance the proof. Target: short and sharp, expert reader, David rule.
- The companion article carries the proofs (P2, P7 computability, P6/P8 constructions) in full; the short paper states the propositions and their limits.
