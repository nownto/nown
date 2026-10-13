> **Aligned 2026-10-05 to [[ARCHITECTURE]] §0 and the 2026-07-30.b ruling.** The 2026-07-26 text (forfeits
> to the parties, a majority signing the settlement) is kept whole at
> `legacy/drift-fixes-2026-10-05/steward.md`. Every sentence below about the seat is §0's wording.

---

# Steward

A [[quorum]] member: one of the strangers of high [[karma]] as both parties read it, called to judge a
single case. Each steward reads the evidence and privately picks one of the pre-agreed outcomes, casting
his ballot as a commitment and opening it after the deadline. A ballot is a 1/0 input, not a record
object. **The verdict is the outcome most of the opened ballots chose**; a silent seat is not a vote for
anything. No later panel reviews the ruling; it is final.

**He knows the size of his panel and not one of its members.** The record carries no seat, so panel size
is a fact of the call round and the settlement rail ([[sortition]]); who holds the seats is what stays
hidden. **A steward is never identifiable, in any context**, and nothing about a seat is ever written to
his key.

**Signing is seating.** A steward signs every possible outcome of his own dealing on accepting, and the
stewards sign the oracle side together. The signature slot stays open only until the quorum is full;
whoever has not signed by then is left out. Nothing is signed at settlement.

**The quorum is a cooperative** (Niko, 2026-07-28). The oracle side is the 100% aggregate of all stewards,
and that one side makes a dealing with **each steward separately**, so every steward deals with a part of
himself, one share in the total size of the quorum, as a member deals with the cooperative he belongs to.
There are as many dealings as there are seats.

**What the seat pays** (Niko, 2026-07-30). A steward who matches the verdict takes his bond back, a
**bounty** out of the fee, and **a share of the bonds forfeited by the seats that missed**; one who misses,
or stays silent, **forfeits his bond to the seats that matched**. Both the verdict and the count of
matching seats are public once the choices open, so a steward signs **one paying path per possible count
of matching seats** when he accepts and the case selects one. The bond and the bounty are an escrow on the
settlement rail; **the protocol holds nothing**.

**Nothing is written to his key** (Niko, 2026-07-26), and a seat settles in money alone and yields no
[[receipt]] (Niko, 2026-10-12; law since 2026-10-13). Crediting karma to a steward would name him as a
panel member, which the anonymity rule forbids. A key that wants its stewarding known affixes a steward
[[seal]], which names no case. This is [[consent-and-consequence]] applied to the seat.

Open edges, not law: how the paying path is selected on a rail that cannot read the verdict
([[seat-payout]]); how a bond is funded without linking its source; how a steward proves both parties'
readings without being named and without either party at the call ([[sortition]], [[ARCHITECTURE]]
§6.20). See [[review-2026-10-05]] and [[OPEN-PROBLEMS]].

Supersedes the old sealed-ballot / batch-score / correlated-error version (cut 2026-07-21, [[GUARDRAILS]]).

Related: [[quorum]] · [[sortition]] · [[voting]] · [[deadline]] · [[case-file]] · [[consent-and-consequence]] · [[mark]] · [[receipt]] · [[seat-payout]] · [[GUARDRAILS]] · [[MASTER-DESIGN]]
