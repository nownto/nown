# Quorum

One of the two [[oracle]]s: the one **called** for a dispute, or to ratify a fact two parties cannot settle
between themselves. A panel of [[steward]]s of high [[karma]], called for one case, anonymous to the
parties and to each other, each free to answer the call or decline it. It holds all power within the case,
and no appeal sits above it. ([[ARCHITECTURE]] §0; rebuilt 2026-07-30 to the karma-keep model.)

**The quorum is a cooperative** (Niko, 2026-07-28). The oracle is all stewards together, and that one side
makes a dealing with EACH steward separately, so every steward deals with a part of himself, one share in
the total size of the quorum, as a member deals with the cooperative he belongs to. There are as many
dealings as there are seats; each has its outcomes fixed when its steward signs, and each resolves on its
own against the same verdict. **There is no joint pot, no threshold, and nothing signed at settlement.**

**Signing is seating.** A steward signs every outcome his own dealing can have at the moment he accepts,
and the stewards sign the oracle side together. The slot stays open only until the quorum is full, and
whoever has not signed by then is left out of it. How a panel comes to exist is [[sortition]]; the call
that carries the invitation is [[application-layer]].

**A plain majority guessing game, nothing more.** Each steward receives the evidence as an encrypted
package that opens only for a key called in the round that took a seat, reads it, and answers in private
which of the pre-agreed outcomes the case falls to. The panel invents nothing and reaches for no third
answer. It does not find truth; it converges on the evidence, because strangers who cannot coordinate each
answer what they expect the others to answer, which on clear evidence is what the evidence shows.

**Committed, then opened after the deadline**, so no one can read a running count and copy it. A seat that
does not open inside the window has stayed silent, and silence settles exactly as a miss does. The verdict
is the outcome most of the OPENED choices carry, never a count of seats. The panel is odd so a majority
always exists, and where silence leaves an even count **one seat is dropped by the protocol's own
[[randomness]]**, with that steward's bond returned. ([[voting]])

**The seat writes nothing to a steward's key** ([[consent-and-consequence]]). It settles in money alone:
for a match, bond back plus a bounty out of the fee plus a share of the bonds the missing seats
forfeited; for a miss or a silence, the bond goes to the seats that matched (Niko, 2026-07-30). Crediting karma to a
steward would name a key as a member of a particular panel, and the anonymity rule is the one the design
cannot spend. A key that wants its service known affixes a steward [[seal]], which names no case.

**The record carries no seat.** The bond and the bounty are an escrow on a settlement rail, stewards on one
side and the oracle aggregate on the other; neither the protocol nor the quorum ever holds the money
([[escrow]]).

**Capture is priced, never detected.** An attacker cannot find the panel, so all he can do is hold keys
among those that **answer**. For a panel of n seats, an attacker holding a share p of the answering
population, and a tolerated failure probability e, the bound is **n >= ln(1/e) / (2(1/2 - p)^2)**. Panel
size grows with the network and with the weight of what is arbitrated; a lapsed call resolves the dealing
to the **timeout outcome it fixed at creation**, every bond returns, and no bounty is paid.

Its ruling writes a [[mark]] up on the key ruled correct and a mark down on the other, and moves the money
the two of them set aside along the path they pre-signed ([[karma-flow]]). The same panel that settles a
money dispute can ratify a contract, a delivery, a translation, or a marriage.

*(Superseded 2026-07-30: the roster, the public tagged registration, "panel size is public" as a protocol
fact, and the majority-signs-the-settlement reading. Snapshot: `legacy/wiki-pre-2026-07-30/`. The earlier
sealed-tally / peer-prediction machinery was cut 2026-07-21; see [[GUARDRAILS]], [[PIPELINE]] PAST.)*

Related: [[sortition]] · [[steward]] · [[voting]] · [[randomness]] · [[karma-flow]] · [[deadline]] · [[escrow]] · [[case-file]] · [[GUARDRAILS]] · [[SPEC]] · [[MASTER-DESIGN]]
