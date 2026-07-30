# Nown: A Protocol for Portable Trust

**v0.1.** Released into the public domain (the Unlicense).

## Abstract

Nown is a protocol for trust between strangers. A person acts under a key, and everything that key has done is written once to one public record, held by independent nodes, ordered by block time, editable by no one. From that record each reader computes the key's karma, its score. Karma is minted only when two keys deal and the dealing is ruled correct, each key's gain bounded by the standing the other put at risk. A key ruled incorrect takes a permanent mark and a karma deduction, and so does any key that vouched for it. What decides which happened is an oracle the parties fix before they deal: their own attestation, or a panel of bonded strangers whose majority is final, paid from the loser's stake, with the forfeited bonds of stewards who missed a bonus to those who matched. A key also carries seals, signed marks others have attached to it. Nothing in the protocol takes custody of money or bonds.

## 1. Trust between strangers

Trust began personal. Two men who deal with each other repeatedly each hold the other's history in his own head, and neither needs a third party to vouch for anything. Breaking your word costs you every dealing that would have followed, and that cost, borne by the man who breaks it, is the whole of the mechanism.

It works only as far as memory reaches. Past the people you can know, and the people they can vouch for, there is no history to hold, so dealing with a stranger has always needed someone in the middle who keeps records on him: a guild, a court, a bank, a platform. That keeper can be bought, coerced, or closed, and the standing you build under one belongs to him, so it cannot be carried out his doors and it ends when he does. The stranger you deal with is trusting the keeper, not you.

Nown extends the personal mechanism of trust to stranger scale. Every dealing a key makes is written to one public record, and anyone can read from that record what the key has done and compute what its word is worth. The history is held by everyone rather than by a keeper, and the cost of breaking your word is again borne by you.

## 2. Pretty Good Trust

Perfect trust is not on offer anywhere, at any price, and Nown does not claim it. Evidence can be faked. A man can be stupid, drunk, or lying. Worth is subjective, so no protocol can measure what a dealing was truly worth to either side. Nown supplies what is attainable, which is pretty good trust:[^pgt] enough to act on, computed by each reader for himself, owned by no one.

That standard sets what Nown does and does not do. It does not verify who is behind a key. It does not police motives or methods, and it passes no judgment on how a man plays a deal. It does not detect fraud. What it does is make every outcome permanent and readable, so that an incorrect outcome costs you and a correct one pays.

The protocol is open to anyone. A protocol that chose its users would need someone to do the choosing, and that someone is the keeper Nown removes. Your enemies may hold keys and build standing exactly as you do. Their record is as readable as yours, which is the whole of the defense you need against them.

## 3. Keys

You act under a keypair. The public half is the account others know and the anchor of everything the key has done. It is not a name and it proves nothing about who you are. You may append a name, a brand, or a claim about yourself, and most keys carry none.

The private half proves control without being revealed. Whoever holds it is you, as far as the protocol can tell, and no registrar stands between you and the key you made.

A key is property. You keep it, lend it, or sell it, and whoever holds the private half holds everything the key carries. A change of hands is written only if someone writes it.

You may hold any number of keys. Each begins at nothing and must build its own standing from its own dealings, so a thousand keys are a thousand climbs from zero. A key that has never dealt is indistinguishable from any other empty key, so readers catalog only keys with history. Until a key deals, it is invisible.

## 4. The record

Every key's history sits on one public record that only grows. A dealing closed, a dispute lost, a mark of standing gained: each is written once and never unwritten. Nothing is edited after the fact, nothing is deleted, nothing is hidden.

Independent nodes hold the record and verify it, and anyone may check a copy against any other. What a key did is what it did, for as long as the network runs.

## 5. Karma

Karma[^karma] is your key's score on the record. It rises when a dealing succeeds and falls when a failure or a deduction is written against it, and every event that moves it is public. Time alone never moves it.

No balance of karma sits anywhere. There is only the record and the rules for reading it, and each reader computes the score for himself. Two readers running the same rules on the same record reach the same figure. A fresh key computes to zero, because it has nothing to read.

The record carries two readings of the same key: the total, everything the key has accumulated and lost across its dealings, and the density, that total divided by the key's time alive. Both are computed from the same public history, and which one a use reads is the application's choice.

## 6. Dealings

A dealing is any exchange two keys put something behind: a trade, a job, a contract, a document to certify, a course taught. Before they deal, the parties fix the outcomes the dealing can have and the oracle[^oracle] that will choose between them. The rulings are polar: both sides correct, or one correct and one incorrect. Each key puts standing at risk on the result, but no karma is escrowed anywhere; the record simply adds and deducts when the ruling is written.

A dealing also fixes when its quorum may enter: only if the parties come to disagree, or from the start, called at creation to ratify the outcome. A certification is the common dealing of the second kind, and it carries no money. The panel affirms and the seal is affixed, or the call lapses and the record writes the dealing unresolved, with no seal affixed and no mark against anyone.

FIGURE karma-flow-plain :: A dealing without money. Fixed at setup: the outcomes, the oracle, and whether a quorum is called at once to ratify or only on a dispute.

A dealing ruled correct for both mints new karma for both keys, each key's gain bounded by the standing the other put at risk. Dealing well with a proven key is worth more than dealing with an unknown, because the proven key put more of itself at risk. The mint rate is fixed by the protocol, one rate per kind of dealing, expressed as a percentage rather than an amount, so no client can name its own number.

What the mint reads is standing, never the worth of the trade. The same exchange is precious to one man and trifling to another, and no figure the protocol could see would rank one dealing above another. Two empty keys dealing only with each other stake nothing, so they mint nothing. That bound is the defense against a thousand keys made to farm the mint. A newcomer climbs by dealing with keys that already carry standing, the way a first reputation has always been built, and the first standing in the network is a genesis convention, written openly into the record's first entries.

A key ruled incorrect takes a permanent mark and a karma deduction, and every key that vouched for it takes a deduction as well. That second deduction is the discipline of the system: a high key that vouches carelessly is deducted alongside the failures it backed, so it vouches only where it expects the other side to perform. A bare assertion that another key is reliable puts nothing at risk and moves nothing.

## 7. Oracles

Something has to decide which ruling a dealing gets. The parties name that oracle before they deal, and its answer is the outcome. Nown claims nothing beyond it: how a party played, fairly or cleverly or neither, is not something the protocol can see, and whatever the oracle rules is what the record carries.

Two oracles are available. The first is the parties themselves: both sign that the dealing closed as agreed, and what silence past the deadline means is a term the context fixed at the start. The second is the quorum,[^quorum] drawn when the parties disagree, when a fact needs certifying that neither can rule alone, or from the start where the dealing fixed it so.

The record admits only oracles no one owns, because a corruptible source would dilute the trust the record exists to hold.

## 8. Quorum

A quorum is a panel of high-karma strangers drawn at random for one case. A steward[^steward] does not know who else was drawn, how many sit, or how anyone voted.

When a dispute opens, both parties post their evidence to the case file inside a window counted in blocks. At the window's close the file is fixed, and every steward reads the same file.

Each steward posts a separate bond to accept a seat. Each then privately selects one of the outcomes the parties fixed before they dealt, before a deadline counted in blocks. The majority answer is the verdict, and it is final.

FIGURE quorum-flow :: A quorum arbitration, opening to settlement, counted in blocks.

The bonds settle the moment it is. A steward who matches the majority takes his own bond back and is paid a prize; a steward who misses it, or stays silent past the deadline, forfeits his bond to the stewards who matched. So the careless pay the careful, and reading with care is the paying move.

The panel is paid by the party the verdict ruled against. The arbitration fee is a fixed share of the stake at risk, carved from the loser's deposit under every pre-signed disputed outcome, so the reward scales with the case. A dispute is not open the moment a party wants it: the call goes out first, and the dispute opens only once the panel's minimum has answered and committed bonds. A call that lapses unanswered resolves the dealing by its pre-signed timeout path, and the record writes it unresolved.

The panel can choose no answer the parties did not already name, and it can move nothing but what they committed to before they dealt. Neither the protocol nor the quorum ever holds the money or the bonds; each moves along conditions fixed at the start.

Where a dealing carries money, the reference construction is a two-of-two escrow that commits, at funding, to every way it can end: the mutual close the parties use when they agree, and one pre-signed path per outcome a quorum may choose between. A funded output cannot gain new conditions later, so opening a dispute rewrites nothing; it activates a path already written. The verdict's only power is to complete exactly one of them. Nown owns no escrow: the protocol supplies the verdict, and any escrow service may implement Nown as its resolver.

FIGURE karma-flow-money :: A dealing that carries money: deposits locked in a two-of-two escrow with every outcome pre-signed, ruled by attestation or a quorum, settled along the ruled path.

A steward is never identifiable: not to the parties, not to the other stewards, not afterward, in any context.

A seat is itself a dealing. The steward deals his service, stakes his bond on his reading, and the verdict is the oracle for his dealing exactly as it is for the parties'. Matching the majority is a successful dealing and mints karma for him, bounded by the bond he staked; a wrong or silent vote is a failed one, and the bond goes to the stewards who matched.

Capture is beaten by size. The panel cannot be found, so an attacker cannot buy its members; all he can do is corrupt the pool it is drawn from, and a random majority is only likely once he owns a majority share of that pool. The pool is the network itself, so the price of capture grows with the network, and a case that stalls for want of answers is met by drawing more seats.

FIGURE quorum-draw :: Stewards vote in secret under bond. The majority is the verdict, paid from the loser's deposit, and the forfeited bonds are a bonus to the stewards who matched.

## 9. Seals

A seal is a mark bolted onto a key that travels with it on the record: a credential, a membership, a certification, an authorship, a season ticket, the ownership of a firm. A key's history is what it did. Its seals are what others have certified about it.

A seal is issued by a key that puts its standing behind it, or ratified by a quorum. An expert who certifies a student signs the seal under his own key and takes the deduction if the certification is ruled incorrect, exactly as he would for a dealing that failed. Where no single signer can carry the fact alone, a quorum ratifies: two parties bring a marriage, a panel drawn at random reads the evidence and ratifies by majority, and the seal is written to both keys. Every seal is permanent, like everything on the record. A seal meant to lapse carries its ending inside it: at sealing, the parties sign a timed dealing that, at a stated block, appends a voiding mark aimed at the seal. Both marks are permanent, and a reader sees the pair for what it is, a term that has run.

FIGURE seals :: A seal is one signed entry naming type, subject, term and issuer. A key issues it, or a quorum ratifies it.

## 10. Block time

Karma is measured against block time.[^blocktime] The protocol needs one clock that every reader reads the same way, that no participant can stop or wind back, and that keeps ticking without anyone's permission. Wall-clock time meets none of those conditions, since it comes from whoever you ask.

Every key's first appearance is stamped to a block, and every deadline in the protocol is counted in blocks. Finer time is presentation: a client may show a human date beside a block height, and nothing in the protocol reads it.

## 11. Nodes

The clock orders the record but does not hold it. A full history of every key is far larger than any clock small enough to be shared could carry, so the record lives on nodes that each keep a copy and serve it, and anyone may check one copy against another.

## 12. The application layer

Every conforming application computes the same karma from the same record. What an application decides is what to show: which slice of the record it reads, what threshold it sets, how it ranks and filters what it finds. One weighs recent dealing, another long histories, a third only the dealings that bear on a trade. None of it changes the record or the karma beneath.

From the same record an application computes its metrics. Karma DOT[^dot] is the example: divide a key's karma by the time it has been alive and you have delta over time, the density of good dealing the key has sustained. Under that reading seniority by itself is worth nothing, since the years sit in the denominator and add nothing to the numerator, and idle time thins the density, since the time keeps growing while the score does not.

FIGURE karma-dot :: Karma DOT, an application-layer metric: the area under a key's score divided by the blocks it has been alive.

An application may also read the record as a gate. A context sets a bar of standing, and any key whose record clears it is read in: a role filled, access granted, a match made. A gate rules nothing and puts nothing at risk. It is an oracle only in a figurative sense, and no gate touches the record.

This is what lets many uses sit on one Nown: a gate, a market, a registry, a hiring floor, each the same protocol read through its own criteria.

FIGURE one-record :: Two applications cut the same keys by different criteria. The record beneath them, and the karma, are one.

## Closing

The whole of the protocol is one exchange, repeated. Two keys put standing at risk on an outcome, the oracle they chose rules it, and the record keeps the ruling for as long as the network runs. A quorum seat is that exchange, a seal is that exchange made to certify, and karma is the shape a key's exchanges leave behind. What they add up to is trust between strangers, with no keeper to pay.

[Read the collaborative research paper.](nown-article.html) · [Contribute on GitHub.](https://github.com/nownto/nown)

## References

1. J. R. Douceur. The Sybil Attack. IPTPS, 2002.
2. E. J. Friedman, P. Resnick. The Social Cost of Cheap Pseudonyms. Journal of Economics and Management Strategy, 2001.
3. S. Micali, M. O. Rabin, S. P. Vadhan. Verifiable Random Functions. FOCS, 1999.
4. T. Dryja. Discreet Log Contracts. MIT Digital Currency Initiative (manuscript), 2017.
5. L. Dover. Chronicle: An Open Protocol for Public Trust and Accountability on the Web. Cartographers Guild, https://chronicle-network.org (accessed 2026). Related work.

[^karma]: The score a key accumulates on the record: every outcome ruled correct adds to it, every one ruled incorrect deducts from it, and anyone can compute it from the public history. The word is borrowed from the idea that a person's actions accumulate into what he is.
[^dot]: Delta over time. A key's karma divided by the time it has been alive, giving the density of good dealing it has sustained rather than the total it has amassed. An application-layer metric, computed from the record like any other reading.
[^oracle]: An agreed source that settles a question a system cannot settle for itself, the way an oracle in antiquity was consulted for an answer taken as final. Here: the parties' own attestation, or a quorum.
[^quorum]: Originally the least number of members a body needs present for its decision to count; by extension, the panel itself. Here, the panel of strangers drawn to rule one case by majority.
[^steward]: One who keeps a duty in trust for others and answers for it without owning what he keeps. Here, a member of a quorum, drawn to rule a single case and paid for ruling it with care.
[^pgt]: Pretty good trust, by descent from pretty good privacy: usable, decentralized, computed by each reader, sufficient for people to act on, and never perfect.
[^blocktime]: Block time is a decentralized measure of time defined by globally verified proof of work rather than any clock, government, or trusted authority.
