# Quorum

One of the two [[oracle]]s: the one **called** for a dispute, or to ratify a fact two parties cannot settle
between themselves. A panel of strangers of high [[karma]] as both parties read it, called at random for
one case, each free to answer or decline ([[ARCHITECTURE]] §0). Its [[steward]]s are anonymous to the
parties and to each other. It holds all power within the case, and no appeal sits above it. How a steward
proves both parties' readings without being named, and without either party at the call, is open
([[sortition]], [[ARCHITECTURE]] §6.20). (Rebuilt 2026-07-30 to the karma-keep model; "as both parties
read it" is Niko's click of 2026-10-13.)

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

**Committed, then opened after the deadline**, so no one can read a running count and copy it. Each
commitment is a hash of its seat's tag, the choice and a fresh random value, and it is checked with the
tag of the seat that published it. A steward who copies another seat's commitment has cast nothing
(Niko, 2026-10-13). A seat that does not open inside the window has stayed silent, and silence settles
exactly as a miss does. The verdict is the outcome most of the OPENED choices carry, never a count of
seats. The panel is odd so a majority always exists, and where silence leaves an even count **one seat
is dropped by the protocol's own [[randomness]]**, with that steward's bond returned. ([[voting]])

**The seat writes nothing to a steward's key** ([[consent-and-consequence]]). A seat settles in money alone
and yields no receipt (Niko, 2026-10-12; law since 2026-10-13): for a match, bond back plus a bounty out of
the fee plus a share of the bonds the missing seats forfeited; for a miss or a silence, the bond goes to
the seats that matched (Niko, 2026-07-30). Crediting karma to a steward would name a key as a member of a
particular panel, and the anonymity rule is the one the design cannot spend. A key that wants its service
known affixes a steward [[seal]], which names no case.

**The record carries no seat.** The bond and the bounty are an escrow on a settlement rail, stewards on one
side and the oracle aggregate on the other; neither the protocol nor the quorum ever holds the money
([[escrow]]).

**Capture is priced, never detected.** An attacker cannot find the panel, so to take seats he has to hold keys
among those that **answer**, each of them of high karma as both parties read it. For a panel of n seats,
an attacker holding a share p of the answering population, and a tolerated failure probability e, the
bound is **n >= ln(1/e) / (2(1/2 - p)^2)**. Panel size grows with the network and with the weight of what
is arbitrated. A lapsed call leaves the dealing to its timeout, which closes it as up for both and leaves
each key a [[receipt]]. Every bond returns, and no bounty is paid.

**Bribing a panel** (open: [[OPEN-PROBLEMS]] "Bribing a panel", [[ARCHITECTURE]] §6.18). A party who holds no
seat promises every seat that opens his outcome X a little more than the most a match pays, B + b + S_max + ε
(bond, bounty, the largest forfeit share, a little), if X loses, and nothing if X wins. Opening X then pays a
seat more in both cases and silence forfeits in both, so a seat that counts only money and believes him opens X;
where most seats do and the other side promises nothing, X wins and the promise costs nothing. Where every seat
counts only money, all n open, at most (n-1)/2 miss, and S_max = B(n-1)/(n+1). The capture bound never applies
(p = 0), and unfindability does not stop it: the promise can be posted where any seat will see it, or filed in
the evidence, which opens for every seated key. It needs belief. The rail cannot read the verdict, so today the
promise rests on his reputation or a trusted escrow; ballots a rail can count ([[seat-payout]]) would let him
lock it to the attestations that pay the seats. The backing he must show grows with n and B, since it covers
every seat that opened X in a case X lost, so the lever is bond size against what a case moves, Paul Sztorc's as
Buterin reports it: it raises the backing and leaves the attack standing. The known way to remove it, a ballot
no seat can prove to a briber (receipt-free ballots, in the voting literature), needs a sealed tally or a vote
that can be changed, both banned by [[GUARDRAILS]] §2. Credit: Andrew Miller conceived it; Vitalik Buterin
published it (The P + epsilon Attack, 2015). First applied to this design in [[ATTACKS]] B2 (2026-07-14) and
[[REVIEW-2026-07-20]] §6; restated in [[review-2026-10-05]] §4 and finding F6 of [[redesign-2026-10-06]].

Its ruling against a key lands as one [[mark]] down. A ruling for a key leaves it a [[receipt]], signed by a
counterparty who is not that key, which the key carries and shows to whom it chooses. In the reference
two-of-two [[escrow]], the money the two of them set aside follows the ruled path once both sign it, and
the timeout path when either does not. The same panel that settles a money dispute can ratify a contract,
a delivery, a translation, or a marriage.

*(Superseded 2026-07-30: the roster, the public tagged registration, "panel size is public" as a protocol
fact, and the majority-signs-the-settlement reading. Snapshot: `legacy/wiki-pre-2026-07-30/`. The earlier
sealed-tally / peer-prediction machinery was cut 2026-07-21; see [[GUARDRAILS]], [[PIPELINE]] PAST.)*

Related: [[sortition]] · [[steward]] · [[voting]] · [[randomness]] · [[mark]] · [[receipt]] · [[seat-payout]] · [[karma-flow]] · [[deadline]] · [[escrow]] · [[case-file]] · [[GUARDRAILS]] · [[SPEC]] · [[MASTER-DESIGN]]
