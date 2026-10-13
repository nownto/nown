# Nown — open problems

Everything here is genuinely unsolved. Nothing in the whitepaper is. The paper carries what is built;
this file carries what is not, so a stranger can pick one up without reading either paper end to end.

Seventeen problems follow, in the order the article's cards give them. Each problem below is linked from
the [collaborative research paper](nown-article.html), which states it in context and explains why the
obvious answers do not work. Start there, then come back here.

Released into the public domain (the Unlicense), like everything else.

Problems retired by the 2026-07-29 model corrections are kept in
`legacy/OPEN-PROBLEMS-retired-2026-07-30.md`, with the ruling that retired each one. The two retired on
2026-10-13 with the amended law, two keys looping and the genesis, are kept in
`legacy/OPEN-PROBLEMS-retired-2026-10-13.md`, with the ruling that retired each one.

---

## Reading the tally

Karma is a sum in two directions with no limit either way: every receipt a reader credits counts one up,
and every mark down counts one down for every reader, so a tally differs by reader. The protocol names a
ruling correct or incorrect, which compares a result to terms the two parties fixed themselves, and it
names the two directions of karma up and down, which are directions on a line. Neither word carries a
judgment of the man, and that is deliberate: the protocol cannot measure worth, so it declines to name
quality and names direction instead.

**Open:** whether applications converge on a shared vocabulary for reading a tally; what an interface
should show a person who has never seen one, given that the sum alone hides the shape of the history
behind it; and whether a reader needs anything beyond the sum and the count in each direction to judge a
key well.

## Rings of keys

Many keys can deal among themselves and hold receipts from one another. Keys made for the purpose can
raise any score that treats every key alike; a score computed by flow along paths from the reader's own
position can be sybilproof (Cheng and Friedman, 2005). So karma is read from the reader's side: a reader
credits a receipt only if his own dealings reach the key that signed it, and a ring that has only dealt
with itself earns no credit with him at any size.

A ruling for a key leaves it a receipt, signed by a counterparty who is not that key, which the key
carries and shows to whom it chooses. Receipts are never on the record, and a seat settles in money alone
and yields no receipt. Showing a receipt shows the key that signed it, and anyone can check a signature,
so a reader handed a receipt can hand it on.

The candidate names each receipt's dealing by a fingerprint of fresh values both keys give at opening, so
two dealings on identical terms leave two different receipts. Under the candidate a key shows a receipt
through a proof made for one key (a designated verifier proof; Jakobsson, Sako and Impagliazzo, 1996):
after the reader signs a fresh challenge with his key, the holder proves he has the counterparty's
signature, or knows the private half of the reader's key. The reader knows the holder has the signature,
and a copy he passes on proves nothing, since he could have made it himself. Every message a key signs
begins with a prefix naming its kind, so the reader's signature on the challenge cannot count as one on a
receipt, a dealing or a seal (Anderson and Needham, 1995; Kelsey, Schneier and Wagner, 1997). Any holder
of a signature can make such a proof without the signer (Steinfeld, Bull, Wang and Pieprzyk, 2003). In
Juraj Bednar's confidential mode for Routstr, a receipt is the node's signed statement, and the proofs
convince only the other party to the session (Bednar, 2026).

The candidate also lets a key show a proof that so many of its receipts came from keys the reader's own
dealings reach, without saying which. That proof needs both sides' counterparties, so the two compute it
together, each entering its receipts hidden. The same receipts go into every reading, so the computation
must keep both inputs hidden through an abort and after it ends (Huang, Katz and Evans, 2012; Bednar,
2026). Whether a receipt may be shown can be a term the two keys agree at opening.

**Open:** what a receipt holds; a construction for the proof that names no counterparty, and what a reader
learns from it by choosing what he enters; whether a proof that names no counterparty should show how many
different keys signed the receipts it counts; readers whose keys others hold with them, jointly or in
hardware they trust; how far a reader's trust should travel along paths; and how a key's receipts pass
with its private half on a sale, and what a seller who kept copies can still show.

## One close per dealing

The record holds nothing about a dealing, so it cannot know how a dealing closed. A ruling against a key
lands as one mark down, and a deadline that passes with neither attestation nor verdict closes the dealing
as up for both, which leaves each key a receipt. Under these rules a key a ruling went against can still
show that dealing's timeout receipt, up for both, beside the mark down the ruling put on the record. A
dealing closed twice could write two marks down. A record can confirm that something was signed. It cannot
confirm that something was not, except by a deadline that passed with nothing valid arriving before it.

The candidate is a nullifier on every mark down, derived from the dealing and the key it marks and
revealing neither. The record accepts one mark down per nullifier and the first valid one stands, so one
dealing writes at most one mark down on any one key. A mark is valid on a zero-knowledge proof that a
valid counterparty, who is not the marked key, co-signed the dealing. A mark down also proves that the
dealing was ruled against that key. The nullifier rides inside the mark down. An earlier form of the
candidate also settled a race: a key publishing the timeout ahead of the verdict. A timeout writes no mark
down, so the race is gone.

**Open:** how a reader tells that a timeout receipt comes from a dealing a ruling closed; a dealing closed
twice, once against each key, whose two marks down carry different nullifiers; and how the nullifier is
derived.

## Enough voluntary voters

Everything the quorum promises rests on the panel filling. Seats are voluntary, and nothing in the
protocol makes enough competent readers answer a call. Pricing the bond and the bounty against the cost of
a careful evening is the obvious lever, and it is not obviously sufficient: the same fee has to clear for a
case nobody finds interesting as for one everybody does, and a steward who declines loses nothing. Because
the fee is posted by the party who opens a dealing, a small dispute may call and find no one willing, and
the dealing then closes on its deadline as up for both, which leaves each key a receipt.

A matcher is paid twice over, from the fee and from the bonds the missing seats forfeited, so the return
on a seat rises with the share of careless seats. That prices the seat in the right direction and it does
not by itself guarantee anyone answers.

**Open:** what guarantees a sufficient supply of willing readers, without paying anyone to sit who will
not read, without a standing body of appointed stewards, and without letting a case be starved by
indifference; the fee level; the bond priced against the cost of careful reading; the deposit margin above
the fee; and whether the parties of a lapsed call may mark each other, each taking a mark down of his own,
which would take a change to the protocol, since a mark down proves that its dealing was ruled against the
key it marks.

## The panel size function

The capture floor is settled arithmetic: an attacker holding share p of the keys that answer carries a
majority of n seats with probability at most exp(-2n(1/2 - p)^2), so n is at least ln(1/q) over
2(1/2 - p)^2 for a tolerated capture probability q.

**Open:** how the minimum grows with the weight of what is being arbitrated; what the ceiling is; and how
a specialist call scales up as its eligibility narrows the crowd a panel hides in.

## The bar and the answer rate

A quorum is a panel of strangers of high karma as both parties read it. The bar is a share of the live
distribution, so it moves with the network and nobody sets it. Each party computes karma from his own
dealings, the receipts shown to him, and the record, and reads that distribution for himself, so the bar is
read from two positions, and no key can test it for itself. Seats are voluntary, which makes the answer
rate the real security parameter: a key that always answers is over-represented among those who do.

**Open:** which share of the live distribution the bar takes, and how it behaves where a party's reading is
thin; how a steward proves he clears it without being named and without either party at the call; how many
keys qualify once reach is fixed; how a mark down proves its panel qualified; and the bond and bounty levels
that keep enough competent readers answering.

## Storing the evidence

The evidence reaches the panel as an encrypted package that opens only for a key that was called in the
round and took a seat. The package has to live somewhere between the call and the verdict, and no company
exists to host it.

**Open:** where a case file rests and who serves it, at whose cost; how long it survives and who decides;
how a steward fetches one without the fetch itself identifying him; and what a party can rely on if the
file becomes unavailable mid-case.

## Murky evidence

The quorum converges because the evidence is the most obvious thing for strangers who cannot coordinate to
coordinate on. That holds where a file is clear and weakens as it gets murkier.

**Open:** how to price panel size against the readability of a case without asking anyone to judge
readability, and what the design should concede about cases that are genuinely close.

## Bribing a panel

A party can promise every seat that opens his outcome a little more than the most a match pays, if that
outcome loses, and nothing if it wins. Opening his outcome then pays a seat more whichever way the case
goes, so a seat that counts only money and believes him opens it. Where most seats do and the other side
promises nothing, his outcome wins and the promise costs him nothing. He holds no seat, so the capture
bound does not price it. He can post the promise where any seat will see it, or file it in the
evidence. Andrew Miller conceived the attack, and Vitalik Buterin published it in 2015 as the
P + epsilon attack.

What the party needs is to be believed. A rail cannot read a verdict, so today the promise rests on his
reputation or a trusted escrow. Ballots a rail can count, the aim of the seat-payout work, would let him
lock the promise to the same ballots that pay the seats, and then it would need no trust. The known
way to remove the attack is a ballot no seat can prove to anyone, which needs a sealed tally or a vote
that can be changed, and the quorum has neither.

**Open:** how large the bonds must be, against what a case moves, for a believable promise to need more
backing than the case can win, which is the lever Buterin credits to Paul Sztorc; what bonds that large do
to the answer rate; and what a promise from the other side changes.

## Funding a bond unlinkably

A steward is never identifiable, in any context, yet his bond has to be funded from somewhere, and a
funding source links a key to a case.

**Open:** breaking that link without a custodian and without weakening the bond's precommitted paths.

## Paying the seat on the rail

A rail checks signatures and cannot read a verdict. A paying path locked to a steward's own commitment
opens for a steward who lost as readily as for one who won.

An earlier candidate made each ballot an oracle attestation, as in a discreet log contract, and locked each
paying path to a majority of attestations that includes the seat, the way the contract specification
handles several oracles at once. As written it does not hold. A ballot's published point fixes a nonce and
leaves the choice open, so a seat that missed or stayed silent can sign the winning outcome itself and keep
its bond. Paths keyed to a majority of seats would replace the verdict, the outcome most of the opened
ballots chose, and one member of a bare majority could withhold his opening and leave the parties no
ruling. A fixed split per seat lets every seat claim as a matcher once an outcome holds a majority, and it
puts outputs quadratic in the panel on the rail. The candidate's paths per seat also grow with the panel: a
hundred and sixty-three at nine seats, about six hundred thousand at twenty-one. What survives is the aim,
ballots a rail can count under the verdict as it stands.

**Open:** a construction that pays the seat on a rail under the verdict as it stands, the outcome most of
the opened ballots chose; and one that holds past fifteen seats.

## What a seal carries

A seal is a short free-text field on a key, consented by both parties and permanent. The protocol fixes
those three things and leaves the contents to the applications that read them.

**Open:** whether a minimum shape is worth fixing after all; what the cap on length should be; how a
document is committed to without the document touching the record; and how far a free-text field can carry
a credential system before conventions have to be written down.

## Sealing a company

A firm's key is its reputation and its ownership is a quorum-ratified seal, so transfer is re-sealing and a
cap table is a set of fractional seals.

**Open:** the firm-to-key binding; fractional sealing and re-sealing on a sale; how an ownership dispute is
called and ruled; and what a buyer can rely on, given that a sale hands over control and leaves the seller
holding it too.

## Reading the seals

A seal's karma reaches a reader as the receipt its dealing leaves, signed by the issuer, so a seal weighs
what its issuer weighs for the reader, who credits it only if his own dealings reach the issuer. No cap
exists on granting or holding, because the supply of seals is bounded by the reputation of the people
issuing them.

**Open:** how an application weighs many seals from few issuers; how label conventions converge and split;
whether accumulation needs any price beyond the weight a reader assigns; who signs the receipt a seal
leaves where a quorum ratified it; and whether a denied seal leaves its subject a receipt, since a denial
marks the issuer alone.

## Pulse time

Karma is measured against block time, which belongs to a network Nown does not govern. The problem is a
native way for the protocol to keep time from its own activity. Pulse time is the candidate: the record's
own committed fingerprints as the tick, a verifiable delay function putting a floor of real sequential
time under each one, and the tick driven by the network's own activity beyond that floor. Weighting a tick
by the karma of the keys dealing in it would give every reader a different clock, since karma differs by
reader, and a dealing that closes up for both writes nothing to the record for a tick to count.

**Open:** which entries a tick counts and what weighs it; the exact pulse function, and how it prices one
person dealing his own keys against each other; the saturation threshold and span before the switch; the
delay function's calibration and its hardware-advantage bound; and the interaction with the nodes that
commit the fingerprints.

## The native beacon

The protocol draws the randomness it needs, to call a panel and to drop a seat where an even count leaves
no majority, from its own activity, so an attacker who wants to move the beacon has to move the record. A
young network carries too little activity to pay for that, so Nown starts on an established outside source
and switches to its own once its activity carries enough entropy.

A clock and a beacon are different objects with opposite requirements, so this switchover is a separate
decision from pulse time's, on a separate threshold.

**Open:** the extraction function and what it commits to; the cost of grinding it as a function of network
activity; the threshold and span that trigger the switch; whether the borrowed source stays as a
checkpoint the way the clock's does; and how the beacon behaves in the thin period right after launch.

## Keeping the record

The record has to stay whole and served with no company behind it and no coin to pay its keepers. The
candidate makes node service a dealing paid in karma, with proof-of-holding as its oracle and signed
acknowledgments making every acceptance checkable. Faithful service leaves a node a receipt, signed by a
counterparty who is not that node, and a ruling that it went dark lands as one mark down.

**Open:** the incentive itself; who signs a node's receipt; the proof and its frequency; the shard a client
carries; who pays to commit a fingerprint and how often; the censorship bound the acknowledgments
deliver; and whether karma alone can pay for a storage network at all.
