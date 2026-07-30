> **Reconciled 2026-07-26 to the current protocol.** **There is no staked standing.** Karma is never staked, escrowed, or transferred, and the word "stake" is out of karma prose. Two protocol-fixed rules replace it: a dealing **ruled correct adds to each key an amount fixed from the OTHER key's karma band**, and a dealing **ruled incorrect writes a permanent mark on the failing key and deducts a fixed share of that key's OWN karma**. The radiation semantics survive in that first rule: what a counterparty confers is read off his band, so a key with no karma confers none. The current model is [[karma]] (the score) and [[karma-dot]] (score over the blocks the key has been alive).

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
pays the panel, and where the dealing carries money the loser reimburses it from his deposit.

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

- **Ruled correct**, the record adds to each key an amount the protocol fixes from the **other key's karma
  band**. Dealing with a proven key adds more than dealing with an unknown, and a key with no karma
  confers none. Both parties gain, each from the other's band.
- **Ruled incorrect**, the failing key takes a **permanent mark** and a **deduction of a fixed share of
  its own karma**. No third key is touched (2026-07-28: vouching retired). The established lose more for
  a failure; a key with nothing carries the permanent mark, which is the whole of what it has to lose.

This answers the four questions. **Who:** the parties to the dealing. **How much:** a protocol-fixed
amount read off the counterparty's band, expressed in percentages, never set by a client. **From where:**
from the band of the key willing to deal with you. **When:** at resolution, once the oracle has spoken.
The addition follows a **real dealing**, and there is no other way karma moves, so [[no-endorsement]]
holds as a consequence rather than as a rule.

## 4. Density over time

The raw score answers one question: how much dealing a key has ever carried. The working figure is
[[karma-dot]], the score divided by the blocks the key has been alive, read at the application layer as
score over age plus a settling constant. Sustained dealing is the strongest signal. Age by itself is
nothing. Quick to climb, hard to hold.

## 5. Anti-farming: why a ring cannot radiate to itself

Two empty keys dealing only with each other add exactly nothing, because each side's addition is fixed
from the other's band and neither has one. **This, and no stake, is the sybil bound.** A ring can deal
internally all it likes and still adds only what its own bands carry, and it shows on the record as a
closed loop. To climb, the ring needs an outside key with a band to deal with it, and that key carries a
mark and a deduction of its own if the dealing is ruled against it. Readers weigh the shape of the graph.
The exact reading is a known issue.

## 6. ZK-provable variables

Tracked per event, hidden but provable: dealing id, counterparty karma band, outcome, tick. A key proves,
without revealing its history:
- **Score under a ruleset.** "My karma under ruleset R, at time T, is at least X."
- **Counterparty weight.** "This correct ruling was with a counterparty in band at least W."
- **Oracle outcome.** "The oracle ruled the dealing correct (or incorrect)."
- **Selective disclosure.** Reveal only the figure a reader needs, nothing else.

Related: [[karma]] · [[karma-dot]] · [[dealing]] · [[oracle]] · [[quorum]] · [[no-endorsement]] · [[consent-and-consequence]] · [[sovereignty]] · [[SPEC]] · [[ARCHITECTURE]] · [[TODO]]
