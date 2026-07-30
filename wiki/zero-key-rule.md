# The zero-key rule

**A key at zero confers nothing.** It can receive a [[mark]] from a counterparty who already carries
[[karma]], and it can give none. Two keys at zero dealing only with each other therefore write nothing to
either, however often they deal, and a thousand of them write a thousand nothings. (Niko, 2026-07-29;
[[ARCHITECTURE]] §0 and §1.)

**This is the sybil bound**, and it is the whole of it. Identities are cheap by design: opening a [[key]]
costs almost nothing, and what is expensive in Nown is accumulating karma and holding it. A protocol that
let cheap identities confer on each other would be printing standing for free. This rule prices that at
zero without banning anyone, without an identity test, and without asking the protocol to see anything it
cannot see.

It replaced the karma band (2026-07-29). The band made a mark's size a function of the counterparty's
score, which priced a dealing by who was in it; the zero rule keeps the sybil defense and drops the
pricing, because [[karma]] is not fractionable and a mark is a mark.

**What it asks of the cryptography is two bits.** A mark is valid on a proof that a counterparty
co-signed: a different key from the one being marked, and one whose karma is above zero. The proof carries
those two facts and nothing more, so the record never learns who the counterparty was.

**A newcomer climbs by dealing with someone who already carries karma**, which is how a first reputation
has always been built. The proven side gains nothing from the dealing and carries the full downside, so he
does it for the trade, and he prices a stranger's first dealing accordingly. That discount is the price of
identities that cost nothing to create; Nown makes it legible and lets a newcomer work it off in public.

**What it leaves open is the genesis:** at the network's first block every key is at zero, so nothing can
move. Candidate and open edges in [[OPEN-PROBLEMS]] "The genesis" and [[ARCHITECTURE]] §6.1.

Neighbors: [[karma]] · [[mark]] · [[dealing]] · [[key]] · [[the-record]]
