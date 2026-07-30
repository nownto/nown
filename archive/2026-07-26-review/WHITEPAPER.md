# Nown: A Protocol for Portable Trust

**v0.1.** Released into the public domain (the Unlicense).

## Abstract

Nown is a protocol for trust between strangers. A person acts under a key, and everything that key has done is written once to one public record, held by independent nodes, ordered by block time, editable by no one. From that record each reader computes the key's karma, its score. A dealing ruled correct adds karma to both keys, and what it adds is fixed by the protocol from the other key's karma, so a key that carries none confers none. A dealing ruled incorrect writes a permanent mark against the failing key and deducts a share of its karma, and any key that vouched for it takes a deduction as well. What decides which happened is an oracle the parties fix before they deal: their own attestation, or a panel of bonded strangers whose majority is final. A key also carries seals, signed marks others have attached to it. Nothing in the protocol takes custody of money or bonds.

## 1. Trust between strangers

Trust began personal. Two men who deal with each other repeatedly each hold the other's history in his own head, and neither needs a third party to vouch for anything. Breaking a word costs the man who breaks it every dealing that would have followed, and that cost is the whole of the mechanism.

It works only as far as memory reaches. Past the people a man can know, and the people they can vouch for, there is no history to hold, so dealing with a stranger has always needed someone in the middle who keeps records on him: a guild, a court, a bank, a platform. That keeper can be bought, coerced, or closed, and the standing built under him belongs to him, so it cannot be carried out his doors and it ends when he does. The stranger on the other side is trusting the keeper, not the man.

Nown extends the personal mechanism of trust to stranger scale. Every dealing a key makes is written to one public record, and anyone can read from that record what the key has done and compute what its word is worth. The history is held by everyone rather than by a keeper, and the cost of breaking a word is again borne by the man who breaks it.

## 2. Pretty Good Trust

Perfect trust is not on offer anywhere, at any price, and Nown does not claim it. Evidence can be faked. A man can be mistaken, drunk, or lying. Worth is subjective, so no protocol can measure what a dealing was truly worth to either side. Nown supplies what is attainable, which is pretty good trust:[^pgt] enough to act on, computed by each reader for himself, owned by no one.

That standard fixes the scope. Nown verifies no one behind a key, polices no motives or methods, and runs no test for fraud. It makes every outcome permanent and readable, so that an incorrect outcome costs the key that took it and a correct one pays.

The protocol is open to anyone. A protocol that chose its users would need someone to do the choosing, and that someone is the keeper Nown removes. A man's enemies may hold keys and build standing exactly as he does. Their record is as readable as his, which is the whole of the defense he needs against them.

## 3. Keys

A person acts under a keypair. The public half is the account others know and the anchor of everything the key has done. It is not a name and it proves nothing about who its holder is. A name, a brand, or a claim may be appended to it, and most keys carry none.

The private half proves control without being revealed. Whoever holds it is the key's owner, as far as the protocol can tell, and no registrar stands between a man and the key he made. It follows that a key is lost when its private half is lost, and gone when its private half is taken. Nothing can restore it, because there is no one to do the restoring, and a key generated with care and kept offline is the only protection there is.

A key is property. Its holder keeps it, lends it, or sells it, and whoever holds the private half holds everything the key carries. A sale hands the buyer control and cannot take control from the seller, so a sale is worth what the seller's conduct after it is worth, and what the record shows is who was sealed as owner, not who holds the key today.

A person may hold any number of keys. Each begins at nothing, and karma comes only from dealings that someone with karma took part in, so a crowd of keys is a crowd of separate lives to live.[cite:2] A key that has never dealt is indistinguishable from any other empty key, so readers catalog only keys with history. Until a key deals, it is invisible.

## 4. The record

Every key's history sits on one public record that only grows. A dealing closed, a dispute lost, a mark of standing gained: each is written once and never unwritten. Nothing is edited after the fact, nothing is deleted, nothing is hidden.

Independent nodes hold the record and verify it, and anyone may check a copy against any other. What a key did is what it did, for as long as the network runs.

## 5. Karma

Karma[^karma] is a key's score on the record. It rises when a dealing succeeds and falls when a failure or a deduction is written against it, and every event that moves it is public. Time alone never moves it.

No balance of karma sits anywhere, and no karma is ever staked, escrowed, or handed from one key to another. There is only the record and the rules for reading it, and each reader computes the score for himself. Two readers running the same rules on the same record reach the same figure. A fresh key computes to zero, because it has nothing to read.

Karma is one figure fixed by the record. How a use reads it, ranks it, or transforms it belongs to the application layer.

## 6. Dealings

A dealing is any exchange two keys put something behind: a trade, a job, a contract, a document to certify, a course taught. There is one kind of dealing. A dealing that carries money is the same object with deposits attached, and money is never required.

Before they deal, the parties fix four things: the two outcomes the dealing can have, the oracle[^oracle] that will choose between them, when a quorum may be called, and the fee that will pay a panel if one rules. The rulings are polar: both sides correct, or one correct and one incorrect. One of the two outcomes is the timeout outcome, which is what the dealing resolves to if the deadline passes with no attestation and no verdict, so a dealing that goes silent still ends, and it ends the way both parties agreed it would.

The fee is posted at creation by the party who opens the dealing. If no panel is ever called it returns to him. If a panel rules, it pays the panel, and where the dealing carries money the loser reimburses it from his deposit, so the party the verdict went against bears the cost of the judgment.

FIGURE karma-flow-plain :: A dealing without money. Fixed at setup: the outcomes, the oracle, and whether a quorum is called at once to ratify or only on a dispute.

A dealing ruled correct adds karma to both keys. What it adds to each is fixed by the protocol from the other key's karma: dealing well with a proven key is worth more than dealing with an unknown, and a key that carries no karma confers none. Two empty keys dealing only with each other therefore add nothing to each other, however often they do it, and that is the defense against a thousand keys made to farm the record.[cite:1] A newcomer climbs by dealing with keys that already carry karma, the way a first reputation has always been built.

The rate is fixed by the protocol, one rate per kind of dealing, expressed as a percentage rather than an amount, so no client can name its own number. What the rate reads is karma, never the worth of the trade. The same exchange is precious to one man and trifling to another, and no figure the protocol could see would rank one dealing above another.

A key ruled incorrect takes a permanent mark and a deduction of a fixed share of its own karma, so a key that has built much loses much, and a key that has built nothing carries the mark, which is all it has to lose. Every key that vouched for it takes a deduction as well. A vouch is not a separate instrument: it is a key answering for a counterparty it actually dealt with, so a key that vouches carelessly is deducted alongside the failures it backed. A bare assertion that another key is reliable, with no dealing behind it, moves nothing.

## 7. Oracles

Something has to decide which ruling a dealing gets. The parties name that oracle before they deal, and its answer is the outcome. Nown claims nothing beyond it: how a party played, cleverly or otherwise, is not something the protocol can see, and whatever the oracle rules is what the record carries.

Two oracles are available. The first is the parties themselves: both sign that the dealing closed as agreed, and what silence past the deadline means is a term the dealing fixed at the start. The second is a quorum,[^quorum] called when the parties disagree, or called from the start where the dealing is a certification and ratification is the point.

The record admits no outside authority as an oracle. An authority a party could buy would decide what the record says, and the record exists to be worth reading without trusting anyone. A panel asked to attest a fact where nothing was fixed to rule on is a witness rather than an oracle: it says what it saw, it decides nothing, and no outcome turns on it.

## 8. The call

A panel is not appointed. It assembles from a roster, and the roster is every key whose karma stands above the bar at the block the case opens, less the two parties themselves. The parties' keys are public, so every reader removes the same two and no test of anyone's identity is needed to keep a man off the panel judging him.

The bar is a share of the live distribution rather than a number, so it moves with the network and needs no authority to set it.

The call goes out carrying the case preview: the class of dealing, the weight band of what is at stake, the size of the evidence, and the terms of a seat. It never carries a party. Evidence publishes for a fixed span from the call and the file closes on its own block, so no one can time the close against the other side, and every steward[^steward] reads the same fixed file.

Seats open at a later block that no one can predict, derived from the case itself, so a call cannot be waited out or front-run. Each roster member then runs a function over the case that returns a value only he can produce and anyone can check,[cite:3] and qualifies if his value falls below the threshold set for the panel wanted. Qualification stays private until it is used, so no one learns the panel, including the men on it.

A qualified key takes a seat by posting a bond. It registers with a signature that proves its author is one key on the roster and never which one, and that refuses a second seat from the same key.[cite:5] At the panel minimum the ballot clock starts.

FIGURE quorum-call :: How a panel assembles: the roster less the parties, the call and its preview, the evidence window, seats opening at an unpredictable block, private qualification, and bonds.

The panel minimum comes from two things. The first is the weight of what is being arbitrated: a heavier case demands more readers. The second is the price of capture. A panel is a sample of the keys that answer, so an attacker who holds a share p of them carries a majority of n seats with probability no greater than exp(-2n(1/2 - p)^2), which falls away as n grows for any p below one half. Fix the capture probability a case will tolerate, call it q, and the panel it needs follows: n is at least ln(1/q) divided by 2(1/2 - p)^2. Panel size is the dial, and it is set against the worst share an attacker is thought to hold.

## 9. Quorum

A quorum is a panel of strangers called at random for one case, each free to answer the call or decline it. A steward does not know who else answered, how many sit, or how anyone voted.

Each steward reads the case file and privately chooses one of the outcomes the parties fixed before they dealt. He writes his ballot as a commitment, which says nothing about his choice, and opens it after the deadline. A steward who does not open his ballot inside the window that follows has stayed silent. Because no ballot can be read before every ballot is committed, no one can watch a count and copy it.

The majority of the opened ballots is the verdict, and it is final. If the count is even, the ballot with the highest opening value is set aside, so the panel is odd and the verdict always resolves; that steward's bond returns to him and he neither gains nor loses.

FIGURE quorum-flow :: A quorum arbitration, opening to settlement, counted in blocks.

The bonds settle the moment the verdict is final. A steward who matches the majority takes his own bond back and a fixed prize from the fee. A steward who misses the majority, or stays silent, forfeits his bond to the parties. Both endings are written into the bond when it is posted, and neither needs to know how many stewards sat or how they split, so nothing about the panel has to be published for the money to move.

The panel can choose no answer the parties did not already name, and it can move nothing but what they committed to before they dealt. Neither the protocol nor the quorum ever holds the money or the bonds; each moves along conditions fixed at the start.

Where a dealing carries money, the reference construction is a two-of-two escrow[cite:4] between the two traders that commits, at funding, to every way it can end: the mutual close they use when they agree, one path per outcome, and the timeout path. The verdict is public on the record, and signing the ruled path is the last act of the dealing. A party who refuses to sign it has failed a dealing like any other, and takes the mark and the deduction for it, in front of everyone he will deal with next. Nown owns no escrow: the protocol supplies the verdict, and any escrow service may implement Nown as its resolver.

FIGURE karma-flow-money :: A dealing that carries money: deposits locked in a two-of-two escrow with every outcome pre-signed, ruled by attestation or a quorum, settled along the ruled path.

A steward is never identifiable: not to the parties, not to the other stewards, not afterward, in any context. Nothing about a seat is written to his key. The seat is a dealing he opens with the case and settles in money alone, because a karma event naming him would name a man who sat on a panel, and that is the one thing the design cannot allow. A key that wants its stewarding known affixes a seal saying it serves as a steward, which names no case and reveals no verdict.

FIGURE quorum-draw :: Stewards vote in secret under bond. The majority is the verdict. The matchers take a fixed prize from the fee, and the bonds of those who missed go to the parties.

Capture is beaten by size. The panel cannot be found, so an attacker cannot buy its members; all he can do is hold keys among those that answer, and the arithmetic of the call prices that. The roster grows with the network, holding a share of it costs more as it grows, and a case that stalls for want of a count is met by calling more seats.

FIGURE quorum-scaling :: The panel grows with the network, and the cost of holding a majority of the keys that answer grows faster.

## 10. Seals

A seal is a mark bolted onto a key that travels with it on the record: a credential, a membership, a certification, an authorship, a season ticket, the ownership of a firm. A key's history is what it did. Its seals are what others have certified about it.

A seal is a dealing, so it fixes its two outcomes and its oracle when it is issued, and no seal lands without the subject's countersignature. Nothing is written to a key that its holder did not agree to carry, and negative history reaches a key only through a dealing that failed.

An expert who certifies a student signs the seal under his own key, and a later panel that denies the claim marks him and deducts from his karma exactly as a failed dealing would. The mark falls on the man who issued the claim, not on the man it was issued about. Where no single signer can carry the fact alone, a quorum ratifies: two parties bring a marriage, a panel called at random reads the evidence, and a majority affirms or denies. Affirmed, the seal is written. Denied, no seal lands and the issuer takes the mark.

Every seal is permanent, like everything on the record. A seal meant to lapse carries its ending inside it: at sealing, the parties sign a timed dealing that, at a stated block, appends a voiding mark aimed at the seal. Both marks are permanent, and a reader sees the pair for what it is, a term that has run.

FIGURE seals :: A seal is one signed entry naming subject, issuer, term and slug. A key issues it, or a quorum ratifies it.

## 11. Block time

Karma is measured against block time.[^blocktime] The protocol needs one clock that every reader reads the same way, that no participant can stop or wind back, and that keeps ticking without anyone's permission. Wall-clock time offers no ordering anyone can verify, since it comes from whoever you ask.

Every key's first appearance is stamped to a block, and every deadline in the protocol is counted in blocks. Finer time is presentation: a client may show a human date beside a block height, and nothing in the protocol reads it.

## 12. Nodes

The clock orders the record but does not hold it. A full history of every key is far larger than any clock small enough to be shared could carry, so the record lives on a network of nodes, each keeping a copy.

At intervals the network commits a fingerprint of the whole record to the clock, and any copy checks against it, so a machine that quietly altered its past fails a check anyone can run. Where two fingerprints are offered for the same interval, the record is the one committed first, and where both landed together it is the lower of the two. A node joining the network follows that chain of fingerprints from the beginning, so every node that has read the record has read the same one.

## 13. The application layer

Every conforming application computes the same karma from the same record. What an application decides is what to show: which slice of the record it reads, what threshold it sets, how it ranks and filters what it finds. One weighs recent dealing, another long histories, a third only the dealings that bear on a trade. None of it changes the record or the karma beneath.

From the same record an application computes its metrics. Karma DOT[^dot] is the example: a key's karma divided by the time it has been alive gives delta over time, the density of good dealing the key has sustained. The divisor a reader uses is the key's age plus a small settling constant, because a key one block old has no age to divide by and a single dealing would otherwise put it above every veteran. Under that reading seniority by itself is worth nothing, since the years sit in the denominator and add nothing to the numerator, and idle time thins the density, since the time keeps growing while the score does not.

FIGURE karma-dot :: Karma DOT, an application-layer metric: a key's score today divided by the blocks it has been alive.

An application may also read the record as a gate. A context sets a bar of karma, and any key whose record clears it is read in: a role filled, access granted, a match made. A gate rules nothing and puts nothing at risk. It is an oracle only in a figurative sense, and no gate touches the record.

FIGURE one-record :: Two applications cut the same keys by different criteria. The record beneath them, and the karma, are one.

## Closing

The whole of the protocol is one exchange, repeated. Two keys agree what the outcomes are and who decides between them, the oracle they chose rules it, and the record keeps the ruling for as long as the network runs. A quorum seat is that exchange, a seal is that exchange made to certify, and karma is the shape a key's exchanges leave behind. What they add up to is trust between strangers, with no keeper to pay.

[Read the collaborative research paper.](nown-article.html) · [Contribute on GitHub.](https://github.com/nownto/nown)

## References

1. J. R. Douceur. The Sybil Attack. IPTPS, 2002.
2. E. J. Friedman, P. Resnick. The Social Cost of Cheap Pseudonyms. Journal of Economics and Management Strategy, 2001.
3. S. Micali, M. O. Rabin, S. P. Vadhan. Verifiable Random Functions. FOCS, 1999.
4. T. Dryja. Discreet Log Contracts. MIT Digital Currency Initiative (manuscript), 2017.
5. J. K. Liu, V. K. Wei, D. S. Wong. Linkable Spontaneous Anonymous Group Signature for Ad Hoc Groups. ACISP, 2004.
6. L. Dover. Chronicle: Bringing Trust and Accountability to the Web. https://chronicle-network.org (accessed 2026). Related work.

[^karma]: The score a key accumulates on the record: every outcome ruled correct adds to it, every one ruled incorrect deducts from it, and anyone can compute it from the public history. The word is borrowed from the idea that a person's actions accumulate into what he is.
[^dot]: Delta over time. A key's karma divided by the time it has been alive, giving the density of good dealing it has sustained rather than the total it has amassed. An application-layer metric, computed from the record like any other reading.
[^oracle]: An agreed source that settles a question a system cannot settle for itself, the way an oracle in antiquity was consulted for an answer taken as final. Here: the parties' own attestation, or a quorum.
[^quorum]: Originally the least number of members a body needs present for its decision to count; by extension, the panel itself. Here, the panel of strangers called to rule one case by majority.
[^steward]: One who keeps a duty in trust for others and answers for it without owning what he keeps. Here, a member of a quorum, called to rule a single case and paid for ruling it with care.
[^pgt]: Pretty good trust, by descent from pretty good privacy: usable, decentralized, computed by each reader, sufficient for people to act on, and never perfect.
[^blocktime]: Block time is a decentralized measure of time defined by verifiable, unforgeable work rather than any clock, government, or trusted authority.
