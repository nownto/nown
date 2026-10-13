# Dealing

A dealing is any interaction requiring an element of trust between strangers, and **it is the only kind
of entry there is** (Niko, 2026-07-28; [[ARCHITECTURE]] §0). A trade with money in escrow, a course taught
for nothing, a certification a panel ratifies, a [[quorum]] seat, a [[node]]'s promise to keep the record:
all of these are the same object with different things attached.

**Everything it can do is agreed by both keys before it opens**: what it can resolve to, who rules it
(the [[oracle]]), whether a quorum may be called and when. Money is voluntary; a dealing that carries
money is the same object with deposits attached. The **arbitration fee is posted at creation** by the
party who opens the dealing: unused it returns, used it pays the panel, and in the reference two-of-two
[[escrow]] the ruled path reimburses it from the loser's deposit once both traders sign that path. That is
what pays a panel called to ratify a fact no money rides on.

**Three polar rulings and no fourth**: up for both, or up for one and down for the other, either way
round. A ruling for a key leaves it a [[receipt]]; a ruling against a key lands as one [[mark]] down. A
ruling that marked both keys down would be a judgment about worth wearing a ruling's clothes, so the
protocol has no such outcome.

**No middle state.** A deadline that passes with neither attestation nor verdict closes the dealing as
**up for both**, which is where a dealing that simply went well arrives (Niko, 2026-07-27: the timeout is
not an outcome of its own), so a timeout leaves each key a receipt. Who decides is a separate question:
the parties attesting, or a quorum ruling.

**The dealing itself is never written.** [[the-record]] holds marks down and [[seal]]s, so the terms, the
outcomes, the oracle, the deadlines, the fee, the evidence, the ballots and who dealt with whom stay off
it. The writing is **one touch** at close. One close per dealing is open, with a candidate
([[closing-rule]]).

**The sybil bound puts no price on the dealing.** A reader credits a receipt only if his own dealings
reach the key that signed it ([[ARCHITECTURE]] §0); the bound replaced the record's [[zero-key-rule]] on
2026-10-13. The worth of a trade is never read, because worth is subjective. The genesis, once open here
([[ARCHITECTURE]] §6.1), retired the same day: reach starts from each reader's own dealings, so nothing
has to be injected at launch ([[DECISIONS]] 2026-10-13).

**Repetition is not a protocol question** (Niko, 2026-07-28). Two keys may deal as often as they like.
Every rule that would have priced repetition needed the protocol to know a pair had dealt before, and the
record holds no pair. Reading a pattern is [[application-layer]] work. A receipt shown to a reader names
the key that signed it, so he sees repetition himself, and the [[pair-tag]] candidate retired on that
ground (Niko, 2026-10-13).

Neighbors: [[mark]] · [[receipt]] · [[karma]] · [[zero-key-rule]] · [[karma-flow]] · [[oracle]] · [[quorum]] · [[escrow]] · [[deadline]] · [[closing-rule]] · [[consent-and-consequence]] · [[no-endorsement]] · [[pair-tag]] (retired) · [[MASTER-DESIGN]]
