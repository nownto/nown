# Nown: A Protocol for Portable Trust

**v0.1.** Released into the public domain (the Unlicense).

## Abstract

Nown is a protocol for trust between strangers. You act under a key, and the record of how that key has behaved is public and permanent, readable by anyone who runs the protocol. You build your standing by dealing well with others, and you carry that standing wherever Nown is read. No platform grants it, and none can take it away. The measure of your standing is called karma. It rises when you succeed and falls when you fail, and it flows to you from the keys who deal with you and stake their own standing on the outcome. Settling a dispute is one use of it. There is no company behind Nown, no owner, and nothing it charges for.

## 1. The problem

Two strangers cannot deal until each believes the other will keep his word. For as long as there has been trade, a third party has supplied that belief: a guild, a court, a bank, a platform. Each of them can be bribed, coerced, shut down, or quietly corrupted, and each owns the reputation it keeps. Your standing lives on its servers, under its rules, at its pleasure, and it vanishes when the keeper does. The stranger you want to deal with is trusting the keeper, not you. Nown removes the keeper and leaves the trust with the two people who need it.

## 2. The key and the record

You act under a key. Whoever holds the key is you, as far as the network can tell, and no registrar stands between you and it. Trust needs someone to trust, so a key is meant to be kept. Throw one away after each deal and you build nothing; keep one and it gathers a history. The key carries no name unless you add one. You may write to your own key the things you want a counterparty to see, a brand, a handle, a claim about who you are, and the network carries them beside everything the key has done.

Every key's history sits on one public record that only grows. A deal closed, a dispute lost, a mark of standing gained: each is written once and never unwritten. Nothing is edited after the fact, nothing is deleted, nothing is hidden. What a key did is what it did, for as long as the network runs. Hardening that record against tampering, without spending real energy to do it, is not yet fully solved.

## 3. Karma

Karma is the measure others read from your record. It is your standing, held under your key, computed by anyone who cares to look.

Age counts for nothing. A key ten years old that has done little is worth less than a key a month old that has dealt well and often. Trust follows conduct, not existence. Karma measures how densely a key has dealt well over a recent stretch of time, weighed against the harm it has done. Leave the key idle and the measure thins, because time keeps moving while your conduct does not. Holding high standing means earning it again and again, the way a business keeps its place only by continuing to serve. Climbing is quick. Staying up is the work. A key that has held its density high across many years has shown the one thing a young key cannot, that it lasts.

## 4. How karma moves

Karma changes through a single kind of event: an interaction between keys that resolves as success or failure. Two keys enter a context, deal, and the outcome is recorded against both.

A context is a construct one user sets up for a use of trust. It fixes two things: how the outcome is decided, and how karma flows from it. Whoever needs the trust defines the context, and other keys step into it under their own keys.

Karma flows through association. To gain it you need another key to deal with you and the deal to succeed. A key that deals with you puts a measure of its own standing behind the outcome. On success, karma flows to you from that standing, in an amount set by two things: the stake the two of you put at risk, and how much standing the other key carried. Dealing well with a proven key is worth more than dealing with an unknown, and each of you flows standing to the other. On failure, the key that broke the deal takes a permanent mark against it, and the key that vouched by dealing loses the small standing it had staked. That loss is why a high-standing key is careful whom it deals with, and that care is what makes its trust worth carrying.

So the four questions answer themselves. The parties to the deal are who gains or loses. The amount is bound by the stake and the standing behind it. It flows from the standing of the keys willing to deal with you, never printed from nothing. And it moves the moment the outcome is settled.

## 5. The success oracle

Something has to decide whether a deal succeeded. Three ways serve, and a context may combine them.

The parties can attest. Both sign that the deal closed, and silence with no complaint reads as success.

A quorum can judge. When one party disputes, or when a context needs a fact ratified, a panel of high-karma strangers is drawn at random for the single case, unknown to the parties and to each other. Each reads the same evidence and judges alone. The same panel that settles a payment can ratify a contract or confirm a delivery, so trust reaches past money into any agreement two keys can write down.

Karma can be its own oracle. A context can read standing directly and let the outcome follow from it. An employer sets the karma a role demands and the keys that clear it are the ones considered; a gate opens when a key's standing passes a bar. Here no panel is called. The karma balance decides, and the interaction settles on its own.

## 6. Your key is your property

A key is yours to do with as you please. You keep it, you lend it, you sell it, because whoever holds the private key holds everything the key carries, standing and all. No one can force a sale onto the record, and no one can stop one off it. A change of hands is written only if someone writes it, so the network may never learn a key found a new owner. It learns soon enough from how the key behaves afterward.

## 7. Proving without showing

A key proves what a counterparty needs and shows nothing more. Under Nown a key can prove that its karma under a stated set of rules clears a bar, that a success it claims was with a counterparty of at least some standing, or that an oracle ruled as it says, all without opening its history or naming who it dealt with. The counterparty reads one fact, the one the context asked for, and the rest of the record stays the key's own business.

## 8. Reading, and more than one Nown

No one hands you your karma. Each reader computes it, applying the same rules to the same record and reaching the same figure. Different readers can run different rules for different purposes, so more than one Nown can exist at once. A network that serves people well draws them in, and its reading of trust becomes the one that counts, while the others keep working for whoever still wants them. The rules are open and the record is shared, so no version can lie about the past. A version can only choose how to weigh it.

## 9. Arbitration, one use of the whole

Trust settles most dealings before they can go wrong. When one goes wrong anyway, someone must decide who is owed what, and that decision has been captured by an authority in every age before this one. Nown draws it instead from the quorum, and the verdict is written like any other outcome. It moves the money the two traders had already set aside for exactly this, money no one but the two of them ever holds, and it marks the standing of each. The reward for a steward is shaped so that reading the evidence and reporting it plainly is the paying move. Arbitration is the use of karma where its teeth show clearest, and it is one use among as many as trust has prices.

## 10. Known issues

Some parts are not yet solved. Honesty puts them in the open, as the work that remains. Each is a place to build.

The record must be made tamper-proof without spending real energy to secure it. The crude way to harden a public record is to make writing to it burn power. Nown needs a cleaner guarantee.
[Work on this problem.](https://github.com/nownto/nown/issues)

A ring of real people can deal with each other honestly and often, raising each other's density with dealings that are real but closed. Telling a busy open trader from a busy closed clique is a matter of reading the shape of the graph, and the reading is not yet airtight.
[Work on this problem.](https://github.com/nownto/nown/issues)

The exact rule for how much karma a success flows, and how fast idle standing thins, has to be set so that neither the patient nor the rich can climb faster than honest dealing allows. The shape is fixed. The constants are open.
[Work on this problem.](https://github.com/nownto/nown/issues)

Telling one person from a thousand cheap keys, with no document binding a key to a human, is unsolved everywhere, and Nown does not solve it either. It raises the cost of pretending until pretending stops paying.
[Work on this problem.](https://github.com/nownto/nown/issues)

## 11. What it is for

Nown gives a person a trust that is his own: built by his conduct, carried under his key, read by anyone, held by no one who can take it back. It does not try to make people good or to catch every liar, and no protocol can. It puts conduct on one honest record, so a stranger is judged by what he has done rather than by whose permission he carries. Arbitration between strangers, the oldest work of civilization, becomes something one person can reach without asking anyone. The result belongs to everyone, because a thing meant for everyone must be owned by no one.

## References

1. J. R. Douceur. The Sybil Attack. IPTPS, 2002.
2. E. J. Friedman, P. Resnick. The Social Cost of Cheap Pseudonyms. Journal of Economics and Management Strategy, 2001.
3. S. Micali, M. O. Rabin, S. P. Vadhan. Verifiable Random Functions. FOCS, 1999.
4. V. Shnayder, A. Agarwal, R. Frongillo, D. C. Parkes. Informed Truthfulness in Multi-Task Peer Prediction. ACM EC, 2016.
5. T. Dryja. Discreet Log Contracts. MIT Digital Currency Initiative (manuscript), 2017.
6. E. Hughes. A Cypherpunk's Manifesto. 1993 (essay, activism.net).
7. L. Dover. Chronicle: An Open Protocol for Public Trust and Accountability on the Web. Cartographers Guild, https://chronicle-network.org (accessed 2026). Related work.

---

*Released into the public domain under the Unlicense. No rights reserved. No owner.*
