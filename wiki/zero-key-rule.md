# The zero-key rule

**Status: moved to the reader on 2026-10-13** ([[ARCHITECTURE]] §0 as amended on Niko's clicks;
[[DECISIONS]] 2026-10-13; his 2026-10-06 ruling "Trust is read from each reader's own dealings"). The sybil
bound now reads: "A reader credits a receipt only if his own dealings reach the key that signed it. A key
his dealings do not reach confers nothing. Two empty keys dealing only with each other therefore earn no
credit with any other reader, however often they deal. This is the whole of the defense and it needs no
other." The karma entry tests no counterparty's karma. A mark is valid on a zero-knowledge proof that a
valid counterparty, who is not the marked key, co-signed the dealing. How a mark down proves that its
panel qualified is open ([[ARCHITECTURE]] §6.19). Niko's 2026-10-06 ruling "Not zero" is superseded, since
marks up left the record and reach replaces the zero test.

**Under the amended bound.** A fresh key is at zero. A newcomer earns credit with a reader by dealing with
keys that reader's dealings reach: each [[receipt]] the reader credits counts one up. The cost is stated:
a reader who has dealt with no one reads every key at zero apart from its marks down ([[ARCHITECTURE]]
§6.22). How far reach travels is open ([[OPEN-PROBLEMS]] "Rings of keys").

**The genesis retired** the same day ([[DECISIONS]] 2026-10-13). Reach starts from each reader's own
dealings, so nothing has to be injected at launch (his 2026-10-06 ruling 2: "no genesis beacon"). Its
card and section are in `legacy/OPEN-PROBLEMS-retired-2026-10-13.md`, and [[ARCHITECTURE]] §6.1's body in
`legacy/ARCHITECTURE-body-pre-2026-10-13.md`.

The text below is the record rule as it stood from 2026-07-29 to 2026-10-13, kept as history.

---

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
co-signed: a different key from the one being marked, and one whose karma is not zero. The proof carries
those two facts and nothing more, so the record never learns who the counterparty was.

**A newcomer climbs by dealing with someone who already carries karma**, which is how a first reputation
has always been built. The proven side gains nothing from the dealing and carries the full downside, so he
does it for the trade, and he prices a stranger's first dealing accordingly. That discount is the price of
identities that cost nothing to create; Nown makes it legible and lets a newcomer work it off in public.

**What it leaves open is the genesis:** at the network's first block every key is at zero, so nothing can
move. Candidate and open edges in [[OPEN-PROBLEMS]] "The genesis" and [[ARCHITECTURE]] §6.1.

Neighbors: [[receipt]] · [[karma]] · [[mark]] · [[dealing]] · [[key]] · [[the-record]] · [[MASTER-DESIGN]]
