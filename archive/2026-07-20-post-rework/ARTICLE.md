# Nown: The Full Construction

### Companion to *Nown: A Protocol for Portable Trust*

Released into the public domain (the Unlicense).

## Abstract

The whitepaper states the protocol in brief. What follows builds it in full: the key and the record a person acts under, the density figure that karma is, the flow that moves karma from one key to another, the oracles that decide success and failure, the quorum that serves as an oracle when strangers disagree, the cost that makes faking standing unprofitable, the sale of a key on the open market, the proofs that let a key show a fact without opening its history, and the reading that lets more than one Nown exist at once. Where a mechanism is not yet nailed down, it is named as an open problem rather than dressed up as solved. The reasoning is a priori throughout: what follows is design and its consequences, not a report on any deployment.

## 1. The key and the record

A person acts under a key. The private half is held and never shown; the public half is the identity every counterparty sees. Whoever holds the private half is the person, as far as the protocol can tell, and no authority stands between a person and the key he generated. Nothing binds a key to a legal name, and a person may hold as many keys as he likes, each with its own standing and its own history, revealing nothing of the others.

The network runs on these public keys as lasting pseudonyms. A key kept across many dealings gathers a history that a counterparty can weigh; a key thrown away after each dealing carries nothing anyone can trust. So the key is meant to be kept, and its value grows with its use.

A key's owner may write to it. Alongside the record of what the key has done, the owner appends the things he wants a counterparty to see: a brand, a handle, a claim about who he is, a link to something off the network. These are appended, never amended. What a key writes about itself sits beside what the key has done, and a reader takes both for what they are.

Every key's history lives on one public record that only grows. Each event is written once and never unwritten. A dealing closed, a dispute lost, a mark of standing gained, a note the owner appended: each is fixed the moment it is written, and no later act edits it, deletes it, or hides it. The record is the ground the whole protocol stands on. A reader who trusts the record can compute a key's standing without trusting anyone else.

Making that record tamper-proof, without spending real energy to secure it, is the first open problem. A public record can be hardened by forcing every writer to spend power, so that rewriting the past would cost more power than anyone holds. That guarantee works, and it is wasteful. Nown needs a guarantee as strong and far cheaper, and finding it is open work.

## 2. Karma is a density, not a hoard

Karma is the standing a reader computes from a key's record. It is not stored on the key as a number the key controls; it is derived from the events on the record that name the key, by rules every reader shares.

Age is not one of those rules. A key that has existed for years and done little is worth less than a young key that has dealt well and often, because trust follows conduct, and a long empty history is a long record of nothing. What a reader wants to know is not how old a key is but how much good dealing it has packed into recent time, against how much harm.

So karma is a density. Write each event on a key as a signed magnitude, positive for a success, negative for a failure, each weighted by the stake at risk and by the standing behind it. Karma at a moment is the sum of those magnitudes over a trailing window, discounted so that older events count for less than newer ones. A convenient form multiplies each event's magnitude by a decay factor that shrinks with its age, and karma is the running total of those weighted magnitudes. The decay carries the window forward on its own: an event that mattered a year ago barely registers today, and a key that stops dealing watches its karma thin toward zero without a single bad mark against it.

Two consequences follow, and they are the point. Climbing is quick. A key that deals well and often raises its density fast, because many fresh positive events pile up faster than the decay can carry the old ones away. Holding is slow. To keep a high figure the key must keep dealing, replacing what the decay removes, the way a business keeps its position only by continuing to serve. A key that has held its density high across many years has shown the one thing a burst of activity cannot fake: that it lasts. The strongest signal is not a large total but a high density sustained over a long stretch, and no amount of money buys the stretch.

The exact decay rate and the exact weighting of stake and standing are constants, and setting them is an open problem in its own right. The shape is fixed here; the numbers are chosen so that neither the patient nor the rich can climb faster than honest dealing allows.

## 3. How karma moves

Karma changes through one kind of event: an interaction between keys that resolves as success or failure. Two keys enter a context, deal, and the outcome is written against both.

A context is a construct one user sets up for a use of trust. It fixes two things: how the outcome will be decided, and how karma flows from it. The person who needs the trust defines the context, and other keys step into it under their own keys. A marketplace defines a context for its trades; an employer defines one for a role; two parties define one for a single contract. The protocol carries the construct; the users give it meaning.

Karma flows through association. To gain it, a key needs another key to deal with it, and the dealing to succeed. A key that deals with you puts a measure of its own standing behind the outcome, the way a man who does business with a stranger stakes a little of his own name on the stranger performing. That stake is the source of your gain and the reason it cannot be faked.

On success, karma flows to your key from the standing of the key that dealt with you, in an amount set by two quantities. The first is the stake, the value the two of you put at risk in the dealing; a larger stake carries a larger signal, because a man who trusts you with more tells the reader more. The second is the standing of the key that dealt with you; dealing well with a proven key flows more karma than dealing with an unknown, because the proven key had more to lose by trusting you. Each party flows standing to the other, weighted the same way, so a successful dealing between two strong keys lifts both, and a successful dealing between a strong key and a weak one lifts the weak one more.

On failure, two things happen. The key that broke the dealing takes a negative event, sized to the stake and the harm, and that mark is permanent. And the key that vouched by dealing loses the small standing it had staked, because it trusted someone who failed. That second loss is the whole discipline of the system. A high-standing key that deals carelessly bleeds its standing to the failures it backed, so a high-standing key learns to deal only with keys it believes will perform, and its willingness to deal with you becomes worth something precisely because it is not given freely.

The four questions the flow must answer answer themselves. Who gains or loses: the parties to the dealing. How much: the stake times the standing behind it, under the context's rule. From where: from the standing of the keys willing to deal with you, never printed from nothing and never taken from a party who was not there. When: the moment the outcome is settled by the oracle. Karma is created by successful dealing and destroyed by failed dealing, and its amount is bounded at every step by real value at real risk between real counterparties.

This is not a free vouch. A key gains nothing by another key merely asserting it is trustworthy; it gains only when another key deals with it and the dealing succeeds. Endorsement without a dealing moves no karma, because standing a key can hand out for free is standing a ring can hand itself, and it proves nothing about conduct.

## 4. The success oracle

Something has to decide whether a dealing succeeded. Three oracles serve, and a context may combine them.

The parties can attest. Both sign that the dealing closed as agreed, and the matching signatures write a success event for both. Silence, with the agreed time passed and no complaint raised, reads as success on its own, so an honest dealing that goes right needs no third party at all. Most dealings resolve here, cheaply and without anyone else ever looking.

A quorum can judge. When one party disputes the outcome, or when a context needs a fact ratified that the parties cannot settle between themselves, a panel of high-karma strangers is drawn at random for the single case. The panel reads the evidence and rules, and its ruling writes the outcome. The same panel that decides who is owed money in a dispute can ratify that a contract's terms were met, or confirm that a delivery arrived, so the quorum reaches past money into any agreement two keys can put into words.

Karma can be its own oracle. A context can read standing directly and let the outcome follow from the reading, with no panel called. An employer sets the karma a role demands, in a context of his own definition, and the keys that clear the bar are the ones he considers; the match is automatic, and the karma balance is the oracle. A gate opens when a key's standing passes a threshold. A lender offers terms that follow from a key's density. Here the interaction resolves the instant the reading is done, and the flow of karma from it follows the context's rule like any other dealing.

The context's creator picks the oracle that fits his use, and a counterparty who steps in knows which oracle governs before he acts. An oracle can be layered: attestation by default, a quorum on dispute, a karma bar to enter at all.

## 5. The quorum

When the oracle is a quorum, it must be drawn so that no one can find it, bribe it by name, or pack it, and it must rule so that reading the evidence is the paying move for each steward. The construction has three parts: the draw, the sealed vote, and the deadline.

**The draw.** A dispute opens with a signed record naming the dealing in question, and the moment it lands freezes the set of keys eligible to sit: those above a karma threshold, past a minimum density, and several steps removed from both parties in the record of who has dealt with whom, so no one who knows either party can sit. Randomness is taken from the protocol's own activity rather than from any outside committee, because an outside source of randomness would be one more party to capture. Each eligible key carries a seed that changes as it acts. After the case file closes, the seeds of keys active in a fixed window are combined and passed through a function that takes a fixed span of wall-clock time no parallel hardware can shorten, so no one holds the draw's result before the window closes and no one can grind the input toward a panel he likes. Each eligible key then checks privately, under its own key, whether the seed selected it, and can prove it was selected without revealing which key it is. The panel is a set of pseudonyms that exists for the one case, unknown to the parties, to each other, and to any relay that carries the traffic. No draw of this kind is perfectly unbiasable, and the residual bias is priced so that skewing a draw costs more than winning the dispute it would decide.

**The sealed vote.** The panel opens its own tally, with no trusted opener to subpoena. Its members jointly build one key for the case that never wholly exists in any one place. Each steward seals a ballot under that key, carrying a short proof that the ballot holds one valid answer, and sealed ballots add without opening, so the panel reveals the counts alone and never a single ballot. A steward may re-seal its ballot at random moments, so a vote changed under threat looks the same as one that changed nothing, and a briber cannot tell whether he was obeyed. The ballot reads for one party, for the other, or unresolvable, the last returning the stakes, because the common hard case is honest ambiguity rather than deceit.

**The reward, and the deadline.** A steward is paid, and its standing is scored, so that reading the evidence and reporting what it best supports is the move that pays. The panel does not find the truth; it converges on the point that independent readers of the same evidence reach, and the reward pays agreement with the other stewards above what their voting habits would produce by chance, computed from the public counts alone. A steward whose vote runs with a bloc that reads the evidence the same wrong way pays for it, since strangers drawn apart should not err in unison. And the case cannot hang forever, because a verdict that could be withheld would be worth money to withhold. A public clock and a delay function both run their course, absences are absorbed by seating more stewards than the vote needs, and if the panel fails twice the stakes move anyway along outcomes the parties pre-signed at setup, ordered by what the record objectively committed. A ruling writes a karma event for each party, a success for the one upheld and a failure for the one against, flowing standing exactly as any settled dealing does.

## 6. The cost of faking

A standing anyone can read is worth faking, so the flow is built so that faking costs more than it returns.

Karma is never printed. It flows only from a real dealing with a real, separate counterparty, at a real stake, confirmed by an oracle. To raise a key's density you must find keys willing to deal with you and to succeed, and each of them stakes its own standing to do so. There is no event that creates karma without a counterparty on the other side risking something real.

A ring of keys is the obvious attack: keys that deal only with each other, succeeding every time, raising each other's density. The ring fails on two counts. Its members can flow only their own standing to each other, which is bounded and, at the start, near zero, so the ring cannot bootstrap itself above the honest baseline by dealing internally. And the ring shows on the record as a closed loop, a cluster of keys that deal with each other and rarely with the wider graph, which a reader weighs down. To raise its standing for real the ring needs an outside high-standing key to deal with it, and that key stakes its own standing to do so, which it will not do for a cluster it can see is closed.

The exact reading, how a reader measures the shape of the graph and discounts a closed cluster without also punishing a small honest community that happens to deal mostly among itself, is not yet airtight. The direction is clear: the more a key's dealings concentrate among a small mutually-dealing set, the less each success flows, and the more they spread across independent high-standing counterparties, the more each flows. Fixing the exact function is an open problem.

## 7. A key is property

A key is owned by whoever holds its private half, and it can be kept, lent, or sold like any other property, because holding the private half is holding everything the key carries, its history and its standing alike.

This makes standing portable in a second sense. A reputation built under one key can pass to a buyer, so a business that has dealt well for years can be sold with the key that carries its standing, and the buyer steps into a going concern rather than starting from zero. A key is worth what someone will pay for it, and a market in keys prices reputations the way a market in businesses prices goodwill. Nown carries monetary value for exactly this reason, without a coin of its own: the value rides on the keys.

No transfer can be forced onto the record, and none can be stopped off it. A change of hands is written only if someone chooses to write it, and there is no way to make a person announce that he sold a key or bought one. So the network may never learn that a key found a new owner. It learns soon enough from conduct. A buyer who keeps dealing well keeps the standing he paid for, and the density he inherits carries him only as far as his own dealings sustain it, because the decay thins an inherited history the same as any other. A buyer who cashes the standing out in a fast exit spends it, and the record keeps the exit. Both a patient buyer and a fast one already exist in the world of businesses changing hands, and Nown records both without preventing either. Whether a new owner enriches himself by continuing to deal well, or spends the inherited standing in a single scam, is his choice and his consequence, written plainly for the next counterparty to read.

## 8. Proving without showing

A key should prove what a counterparty needs and reveal nothing more. The record is public, but a person's whole dealing history is his own business, and a context usually needs one fact, not the ledger behind it.

Under Nown a key proves a fact about its standing in zero knowledge. It can prove that its karma, computed under a stated set of rules and in a stated context, clears a bar, without revealing the events the figure was computed from. It can prove that a success it claims was with a counterparty of at least some standing, without naming the counterparty. It can prove that an oracle ruled as the key says it did. In each case the counterparty checks a short proof and learns exactly the one fact the context asked for.

The variables a proof ranges over are the events on the key: for each, the context it belonged to, the standing bucket of the counterparty, the stake, the outcome, and the time. A proof shows that these, run through the shared rules, yield the claimed figure, and shows nothing else. So a person can walk into a market that demands a karma of a thousand under its rules and prove he has it, while the market learns neither whom he dealt with nor how much he holds beyond the bar. Selective disclosure is the default: reveal the figure a context needs, keep the rest.

## 9. Reading, and more than one Nown

No one issues a key's karma. Each reader computes it, running the shared rules over the shared record, and two readers who run the same rules over the same record reach the same figure to the last digit. Standing is settled by a computation anyone can repeat, not by an authority anyone must trust.

Because the rules are chosen and not decreed, more than one set of rules can run at once. A network for one use may weight recent dealing heavily and decay fast; a network for another may reward long steady histories and decay slow; a third may read a different slice of the record entirely. Each is a version of Nown, reading the same underlying record through a different lens. They do not fragment the truth, because the record is one and no version can lie about what a key did. A version can only choose how to weigh it.

Networks accrue value by being used, and a version that serves people well draws them in until its reading of trust is the one most counterparties mean when they ask for a key's karma. The others keep working for whoever still wants them, a smaller and more particular audience, always possible and rarely dominant. Keeping it legible which reading a claim was made under, as versions multiply, is a matter of convention still to be settled, and it is named among the open problems.

## 10. Uses

Karma is the product, and its uses are as wide as trust has prices. Three show the range.

**Arbitration.** Two strangers escrow a trade in an output only they control, and deal. If the dealing goes right they attest and the escrow releases; if it goes wrong they open a dispute, the quorum rules, and the ruling both moves the escrowed money and writes a karma event for each. This is the use where the teeth show clearest, because the oracle has real money to move and the outcome is sharp. It is one use, not the definition.

**A contract, ratified.** Two parties write an agreement whose performance a third party can check, a delivery, a milestone, a piece of work handed over. They set a context in which the quorum, or a single agreed checker, ratifies performance. When the terms are met the ratification writes a success for both, and when they are not it writes a failure for the party who fell short. Trust reaches a non-monetary agreement here, with no money changing hands, and the karma that flows is the whole reward.

**A hire, decided by karma itself.** An employer sets a context for a role: the karma a candidate must hold, computed under rules the employer states, in the dealings that bear on the role. Candidates prove they clear the bar without opening their histories, and the match follows from the reading with no panel called. Here karma is its own oracle, the interaction resolves on the reading, and a person is considered for what he has done rather than for a credential a school or a former employer chose to grant. The employer, in turn, stakes a little of his own standing by hiring, and a hire that works out flows standing to both.

In each case the pattern is the same. A user defines the context and the oracle for his use of trust; other keys step in under their own keys; the outcome, however decided, writes a karma event that flows standing between the parties by the one rule that governs all of them. The protocol supplies the trust; the users supply the uses.

## 11. Known issues

The protocol rests on reasoning about how people act, not on evidence that it works, and no early data would prove it. Four problems are not yet solved, and honesty puts them in the open, each a place to build.

**Securing the record without spending energy.** The record must be tamper-proof, and the crude way to harden a public record is to make writing to it cost power, so that rewriting the past would cost more power than anyone commands. That works and it wastes real energy. Nown needs a guarantee as strong and far cheaper, and finding it is open work.

**Reading a closed ring.** A cluster of keys that deal honestly and often among themselves raises its own density with dealings that are real but insular, and telling such a cluster from a busy open trader is a matter of reading the shape of the graph. The direction is clear, that concentration among a small mutually-dealing set flows less than dealings spread across independent counterparties, but the exact function, one that discounts a farming ring without punishing a small honest community, is not yet fixed.

**The constants of the flow.** The rate at which idle standing thins, and the exact weight a success carries as a function of stake and counterparty standing, must be set so that neither the patient nor the rich can climb faster than honest dealing allows. The shape of the flow is fixed. The constants are open, and choosing them well is the difference between a protocol that rewards conduct and one that can be gamed by capital or by patience.

**Telling persons apart.** Binding a key to a distinct human, with no document to appeal to, is unsolved everywhere, and Nown does not solve it. It raises the cost of standing up a thousand cheap keys until standing them up stops paying, and it says plainly that a determined attacker with a supply of real-seeming humans is bounded by cost, not by a wall.

Each of these is a problem to work on, not a reason the protocol cannot run. A version can launch with conservative constants and a simple graph reading, keep the value at risk in any single dealing bounded while the network is young, and tighten as the answers come.

## 12. Conclusion

Trade between strangers has rested on someone trusted to vouch and someone trusted to judge, and each such someone has been a point of failure. Nown takes the vouching from the standing that keys stake on each other when they deal, draws the judging from a crowd no one can find, holds the money with the parties alone, and keeps no power for itself. A person's standing becomes his own: built by his conduct, carried under his key, read by anyone, held by no one who can take it back. It does not make people good, and it does not catch every liar, because no protocol can. It puts conduct on one honest record, so a stranger can be judged by what he has done rather than by whose permission he carries, and it leaves the uses of that record to the people who need them. The result belongs to everyone, because a thing meant for everyone must be owned by no one.

## References

1. J. R. Douceur. The Sybil Attack. IPTPS, 2002.
2. E. J. Friedman, P. Resnick. The Social Cost of Cheap Pseudonyms. Journal of Economics and Management Strategy, 2001.
3. S. Micali, M. O. Rabin, S. P. Vadhan. Verifiable Random Functions. FOCS, 1999.
4. D. Boneh, J. Bonneau, B. Bunz, B. Fisch. Verifiable Delay Functions. Advances in Cryptology, 2018.
5. V. Shnayder, A. Agarwal, R. Frongillo, D. C. Parkes. Informed Truthfulness in Multi-Task Peer Prediction. ACM EC, 2016.
6. C. Komlo, I. Goldberg. FROST: Flexible Round-Optimized Schnorr Threshold Signatures. SAC, 2020.
7. J. Groth, M. Kohlweiss. One-Out-of-Many Proofs: Or How to Leak a Secret and Spend a Coin. Advances in Cryptology, 2015.
8. T. Dryja. Discreet Log Contracts. MIT Digital Currency Initiative (manuscript), 2017.
9. E. Hughes. A Cypherpunk's Manifesto. 1993 (essay, activism.net).
10. L. Dover. Chronicle: An Open Protocol for Public Trust and Accountability on the Web. Cartographers Guild, https://chronicle-network.org (accessed 2026). Related work.

---

*Released into the public domain under the Unlicense. No rights reserved. No owner.*
