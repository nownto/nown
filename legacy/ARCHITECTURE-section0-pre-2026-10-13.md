# ARCHITECTURE section 0, as it stood before the 2026-10-13 amendment

Kept whole under the zero-loss law. Superseded on 2026-10-13, when Niko's two 2026-10-06 rulings (the record holds
only consequences; trust is read from each reader's own dealings) were written into section 0 on his four clicks.
The rulings and the clicks are logged in [[DECISIONS]]; the amended text is [[ARCHITECTURE]] section 0.

---

## 0. What is Nown? — CANONICAL DEFINITION (LAW; changes ONLY on Niko's explicit say-so)

The protocol as it is. Every other document conforms to this one; where any of them conflicts, this wins
and the other is a bug. Rewritten clean on 2026-07-29 after four rounds in which Niko corrected the
assistant's model of his own protocol. The dated ruling history that produced this text lives in §7, and
the text this replaced is kept whole at `legacy/ARCHITECTURE-section0-pre-2026-07-29.md`.

**Nown is a karma keep.** That sentence is the whole of it, and every line below is what it takes to
mean it.

**Keys.** A person acts under a public/private keypair. The public half is the account others know and the
anchor of everything the key carries; it is not a name and it proves nothing about who holds it. The
private half proves control without being revealed. A key is property: kept, lent, or sold, and whoever
holds the private half holds everything the key carries. A sale hands over control and cannot take control
back from the seller. A person may hold any number of keys. A key lost is gone, and no party exists that
could restore it.

**The Record.** One public, append-only, permanent record. Independent nodes hold and verify it. Ordered
by block time, a public clock no participant controls. Anyone may verify it. **It holds karma marks and
seals. Nothing else, ever.** No data about a dealing is public: not its terms, not the outcomes it fixed,
not its oracle, not its deadlines, not its fee, not the evidence, not the ballots, not who dealt with
whom. Only the karma result of a dealing lands. Privacy is therefore structural rather than a policy, and
working out from patterns and timing which keys dealt together is an application-layer exercise the
protocol neither offers nor prevents.

**Karma.** A key's score on the record, tied to the key and to no platform, computed by every reader from
the record. **Karma is not fractionable**: a dealing writes one mark, in one direction or the other, and a
key's karma is the sum of its marks. There is **no limit in either direction**, and a key whose downward
marks outnumber its upward ones carries a score below zero. A fresh key is at zero. Only a recorded event
moves it; time alone never does. Karma is **minted, never transferred**: a mark is written, nothing moves
from one key to another, and karma is never staked, escrowed, or lent.

**The sybil bound.** A key at zero **confers nothing**. It can only receive a mark from a counterparty who
already carries karma. Two empty keys dealing with each other therefore write nothing to either, however
often they deal. This is the whole of the defense and it needs no other.

**The karma entry.** A mark is valid on a zero-knowledge proof that a valid counterparty, who is not the
signer and whose karma is not zero, co-signed the dealing. The counterparty is never named.

**Dealings.** A dealing is any interaction requiring an element of trust between strangers, and it is the
only kind of entry there is. Everything it can do is agreed by both keys before it opens: what it can
resolve to, who rules it, whether a quorum may be called and when. It stays open until it closes, by
attestation, by timeout, or by a quorum ruling, and the writing is **one touch** at close. Its rulings are
polar and there are exactly **three**: a mark up for both, or up for one and down for the other, either
way round. There is no ruling where both fall and no fourth state. **A deadline that passes with neither
attestation nor verdict closes the dealing as up for both**, which is where a dealing that simply went
well arrives; the timeout is not an outcome of its own. Who decides is a separate question from how it
ends.

**Oracles.** An oracle supplies the fact a dealing depends on, and there are two: the parties attesting,
or a quorum ruling. The record admits no outside authority; a use that needs one belongs to a fork.
Reading a key's karma and acting on it is an **application-layer gate**, an oracle only figuratively: it
rules nothing and writes nothing. A panel asked to attest something that fixed no outcomes is a
**witness**: it reports, and nothing turns on it.

**Quorums.** A panel of strangers of high karma, called at random for one case, each free to answer or
decline. **The quorum is a cooperative.** The oracle side is the 100% aggregate of all stewards, and that
one side makes a dealing with **each steward separately**, so every steward deals with a part of himself,
one share in the total size of the quorum, as a member deals with the cooperative he belongs to. There are
as many dealings as there are seats.

**Signing is seating.** A steward signs every possible outcome of his own dealing on accepting, and the
stewards sign the oracle side together. The signature slot stays open only until the quorum is full;
whoever has not signed by then is left out. Nothing is signed at settlement.

**The vote.** Each steward reads the evidence and privately picks one of the pre-agreed outcomes, casting
his ballot as a commitment and opening it after the deadline. A ballot is a 1/0 input, not a record
object. **The verdict is the outcome most of the opened ballots chose**; a silent seat is not a vote for
anything. The panel is odd, and where silence leaves an even count one seat is dropped at random by the
protocol's own randomness. The verdict is final. A steward who matches it takes his bond back, a
**bounty** out of the fee, and **a share of the bonds forfeited by the seats that missed**; one who misses, or
stays silent, **forfeits his bond to the seats that matched** (Niko, 2026-07-30, restoring his own
original design: forfeited bonds to the winning stewards is how a steward gets paid). Both the verdict and
the COUNT of matching seats are public once the choices open, so a steward signs **one paying path per
possible count of matching seats** when he accepts and the case selects one; nothing is signed afterward. The bond and the bounty are an escrow on
the settlement rail, stewards on one side and the oracle aggregate on the other; **the protocol holds
nothing**. **A steward is never identifiable, in any context**, and nothing about a seat is ever written
to his key.

**The evidence.** The quorum receives an encrypted package at the start of the session. It opens only for
a key that both was included in the call round and signed the quorum dealing. Where it is stored is an
open problem (§6).

**The call.** The call and its invitations are **application layer**, carried by the client. The protocol
fixes who may answer; how a man learns his key qualified is a client's problem, because the protocol
cannot push to a key without an address and an address is what the anonymity rule forbids.

**Seals.** A protocol-defined limited free-text field carried on a key: a credential, a membership, an
ownership, an authorship, or any other attestation. A seal is a dealing, so both parties consent to every
consequence before it opens, and it may be ratified by a quorum call. **A seal mints karma from nothing**;
it is a bookkeeping mark, not a transfer. Nothing bounds issuance and nothing needs to: a school
certifying thousands is judged by its graduates. What a seal should carry, and how templates become
standard, is open and will be settled by what the market does with it.

**Block time and randomness, two different objects.** **Block time** is the borrowed clock, kept by
globally verified proof of work; there is no other block time. **Pulse time** is the clock Nown would keep
from its own activity, later. Separately, Nown derives **network entropy from the action of the protocol**
and uses it wherever the protocol needs randomness: the call, the dropped seat, and whatever comes next.
Both bootstrap the same way, on an established outside source, and both switch to the native one at a
threshold nobody has yet established. The two are never to be conflated.

**Application layer.** Everything a user touches. Every conforming application computes the same karma
from the same record; what an application decides is what to show, what to filter, what bar to set, and
what to compute on top. **Karma DOT** lives here, the example metric: a key's score over its age plus a
settling constant. So do gates, seal templates, the quorum call, the reference client, and any reading of
patterns the record does not itself offer. Client-side rules never change the record or the karma beneath.
**The bar for the whole design (Niko):** the question is not how something will be used, but how to make
the base protocol so useful the applications write themselves.

**Consent and consequence (LAW).** *"Everything that gets written to the key has to come from consent and
consequence."* Nothing lands on a key that its holder did not agree to carry: a dealing he opened, a seal
he countersigned, or the consequence of one of those.

**Agreed constraints (LAW).** The protocol takes custody of nothing. A quorum may choose only between
outcomes agreed before a dealing, never a third and never redirecting funds. The majority verdict is final
within a block-time deadline. The base protocol accepts no external authority as an oracle. Vouching does
not exist. Karma is never staked. The steward is never identifiable. Nown owns no escrow: it supplies the
verdict, and any escrow service may implement it as a resolver. Filters, thresholds, rankings and
presentation belong to the application layer. Open problems are in §6 and are never presented as built.
