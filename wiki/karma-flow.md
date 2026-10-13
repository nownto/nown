> **Reconciled 2026-07-30 to the karma-keep model.** **There is no staked standing and there is no band.**
> Karma is never staked, escrowed, or transferred, and it is **not fractionable**: a dealing ruled correct
> writes ONE [[mark]] UP, one ruled incorrect writes ONE MARK DOWN, with **no limit in either direction**.
> Nothing sizes a mark. The sybil bound is the [[zero-key-rule]]: a key at zero confers nothing and can
> only receive. The current model is [[karma]] (the sum of the marks) and [[karma-dot]] (that sum over the
> blocks the key has been alive). Snapshot of the band-era text: `legacy/wiki-pre-2026-07-30/`.

---

# Karma flow: how karma is attained and radiated

The fundamental building block (Niko's architect question, 2026-07-20): how does a key attain and
radiate karma as it associates with other keys, what variables are tracked and ZK-provable, what is
the success oracle, and in a dealing how does karma move (who gets how much, from where, when).
This is the mechanism [[karma]] and [[SPEC]] rest on. A design proposal, defensible; open edges are
in [[TODO]] known issues.

## 1. The unit: one dealing

Karma changes only through a [[dealing]], and there is **one kind of dealing**. Money is voluntary: a
dealing that carries money is the same object with deposits attached, and certifications, [[quorum]] seats
and [[node]] service are not separate species. The dealing fixes two things before it begins: its two
possible outcomes, and the [[oracle]] that picks between them. An application may wrap a dealing in a
context of its own (a trade, a hire, an access grant), which is [[application-layer]] presentation and
changes nothing the record holds.

The **arbitration fee is posted at creation** by whoever opens the dealing. Unused it returns, used it
pays the panel, and in the reference two-of-two [[escrow]] the ruled path reimburses it from the loser's
deposit once both traders sign that path.

**There is no middle state.** Every dealing ends in one of the two outcomes it fixed, and one of the two
is the **timeout outcome**, so a deadline that passes with no attestation and no verdict resolves the
dealing rather than leaving it open.

## 2. The success oracle: two, and no more

An oracle decides which of the two fixed outcomes the dealing lands on.
- **Attestation.** Both parties sign that the dealing completed. Silence with no dispute reads as the
  outcome the parties fixed for it.
- **Quorum.** On a dispute, or where a dealing fixed at creation that a panel ratifies a fact, a
  [[quorum]] of high-karma strangers is **called** and picks one of the two pre-agreed outcomes. The same
  panel that settles a money dispute can ratify a dealing no money rides on, which is what the fee posted
  at creation pays for.

Reading karma is **not a third oracle**. It is an [[application-layer]] gate: it rules nothing, risks
nothing, and moves nothing on the record ([[oracle]]).

## 3. Attainment and radiation: the flow

Karma is not printed and not a hoard. It moves only when an event is recorded to a key.

To gain karma a key needs another key to **deal** with it, and the dealing to be ruled correct.

- **Ruled correct**, the record writes **one mark up** on the key, provided its counterparty's karma is
  not zero ([[zero-key-rule]]).
- **Ruled incorrect**, the key takes **one mark down**. No third key is touched (2026-07-28: vouching
  retired), and there is no floor: a key with more marks down than up carries a score below zero.

This answers the four questions. **Who:** the parties to the dealing. **How much:** one mark, always;
karma is not fractionable, and no counterparty, sum at stake, or judgment of worth changes it. **From
where:** nowhere. A mark is **minted**, and nothing is taken from anyone to write it. **When:** at the
close, once the oracle has spoken, in one touch. The mark follows a **dealing**, and there is no other way
karma moves, so [[no-endorsement]] holds as a consequence rather than as a rule.

## 4. Density over time

The raw score answers one question: how much dealing a key has ever carried. The working figure is
[[karma-dot]], the score divided by the blocks the key has been alive, read at the application layer as
score over age plus a settling constant. Sustained dealing is the strongest signal. Age by itself is
nothing. Quick to climb, hard to hold.

## 5. Anti-farming: why a ring cannot radiate to itself

Two empty keys dealing only with each other write exactly nothing, because a key at zero confers nothing.
**This, and no stake, is the sybil bound** ([[zero-key-rule]]). A ring of empty keys can deal internally
all it likes and mint a thousand nothings. To climb, the ring needs an outside key that already carries
karma to deal with it, and that key gains nothing from the dealing while carrying the full downside.

Repetition between keys that DO carry karma is not a protocol question (Niko, 2026-07-28): the record
holds marks and seals, so there is no pair to look at, and reading a pattern is [[application-layer]] work.

## 6. ZK-provable variables

The mark itself carries a proof about the counterparty: **a different key from the one being marked, whose
karma is not zero**, and nothing more, so the record never learns who he was. Beyond that, a key proves
to a reader, without revealing its history:
- **Score under a ruleset.** "My karma under ruleset R, at time T, is at least X."
- **Oracle outcome.** "The oracle ruled the dealing correct (or incorrect)."
- **Selective disclosure.** Reveal only the figure a reader needs, nothing else.

*(2026-07-30: the per-event "counterparty karma band" variable is dead with the band. The counterparty
proof is one bit: karma not zero.)*

Related: [[karma]] · [[mark]] · [[zero-key-rule]] · [[karma-dot]] · [[dealing]] · [[oracle]] · [[quorum]] · [[no-endorsement]] · [[consent-and-consequence]] · [[sovereignty]] · [[SPEC]] · [[ARCHITECTURE]] · [[TODO]]
