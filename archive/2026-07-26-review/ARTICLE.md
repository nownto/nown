# Nown

Released into the public domain (the Unlicense).

## Abstract

Nown's goal is a reputation a person owns outright and can carry anywhere. Trust works on its own between people who know each other, because each holds the other's history and breaking his word costs him every dealing that would have followed. Past that reach it has needed a keeper of records, a guild, a court, a bank, a platform, who supplies the history the two strangers lack, owns it, prices it, and takes it with him when he goes. Nown writes every dealing to one public record instead, held by independent nodes and ordered by a clock no participant controls, so any reader computes for himself what a key's word is worth. Karma is earned only by dealing well with a counterparty who already carries some, and it is lost the same way, permanently and in the open. What the protocol supplies is consequence: every outcome readable, none erasable, each one landing on the key that earned it. A stranger is then dealt with on the record of what he has done, rather than on a certificate someone sold him or a rating a platform holds.

## 1. Trust between strangers

Trust between strangers has always run through a keeper of records: a guild, a court, a bank, a platform. Nown writes every dealing to one public record instead, so a stranger's history is readable by anyone and the cost of a broken word lands on the man who broke it.

EXPLORE

Personal trust still carries parts of the economy, a trade between neighbors or a supplier a firm has used for twenty years, and it carries them well. The record is memory, the enforcement is the loss of future business, and both sit with the two people who bear the risk. The mechanism is sound. Its limit is reach.

The arrangements that extended that reach put a keeper in the middle. A guild vouched for its members, a court held the parties to their bond, a bank stood behind a draft, a platform holds a seller's ratings. Each supplies the missing history, and each owns it. The keeper can be bribed, coerced, or shut down; the standing built under him lives on his servers, under his rules, and ends when he does. His service has a price, and everyone who needs a stranger's history pays it.

What one public record changes is who bears the cost of a broken word, and who can see it. Every action carries consequences, monetary, reputational, or otherwise, whether the actor watches them land or not. A keeper shows a stranger only the consequences it pays him to show. The record shows them all, to anyone who cares to look, at no charge and at no one's discretion.

## 2. Pretty Good Trust

Perfect trust is not on offer anywhere, at any price. What Nown supplies is pretty good trust[^pgt]: enough to act on, computed by each reader for himself, owned by no one.

EXPLORE

Phil Zimmermann faced the same limit when he built PGP,[^pgp] and answered it the same way: no central authority granting a key's authenticity, and no promise of perfection. Every user judged for himself, from signatures he had collected, whether a key was good enough to rely on, in what Zimmermann called a "decentralized fault-tolerant web of confidence."[cite:8] It was pretty good, and pretty good was usable where perfect was not available.[cite:9]

Human action runs on the same standard. PGP proved the shape, and karma asks more of it: signing that a key belongs to a person is a narrow, nearly binary fact, while conduct across dealings is graded and never finished. What Nown takes from Zimmermann is the standard: decentralized, reader-computed, plainly imperfect.

Judgment is why the protocol runs no test for fraud. Whether a dealing was real, whether a party lied, whether an exchange was worth what either side claims, are matters of judgment, and the protocol has no place to stand to make one. It records outcomes and makes them permanent. The judging stays where it has always been, with the person deciding whom to deal with, who now reads a record instead of a rumor.

The openness is symmetric. Competitors, critics and enemies hold keys and build karma exactly as anyone else does, and their records are as readable. A protocol that screened them would need someone to do the screening, and that someone is the keeper again.

A record that showed only successes would be a brochure, and would be read as one. The record carries a man's failures beside his wins, which is what makes it the record of a real person: fallible, particular, and readable enough to act on.

## 3. Keys

In Nown a person acts under a key. The public half is the account others know him by, the private half proves the key is his, and neither says who he is. A key is property, kept or sold, and worth nothing until it deals.

EXPLORE

How many keys[^key] a person holds is his own business, and the economics do the limiting. Opening a key costs almost nothing, by design: what is expensive in Nown is accumulating karma and holding it, never opening an account. Each key starts from nothing and builds its own history, so a crowd of keys is a crowd of separate lives to live. Most people will want a few: a public key, a private one, perhaps a working key for business and a quiet one for dealings they would rather keep apart. Past those, another key buys little. A double life stays possible and, as in the flesh, costly to keep.

The same economics screen the machines. A real history is dear to build, so keys spun up to flood or to fake stand out against a graph of genuine human dealing, and any application can filter them out without the protocol banning anyone.

Losing the private half is losing the key, and there is no recourse anywhere in the design. No authority can restore it, because an authority that could restore a key could take one, and that authority is the keeper the whole protocol exists to remove. What a key holder can do is what holders of bearer instruments have always done: generate the key on a machine that has never been online, write the recovery phrase on something that does not burn, keep it somewhere a flood will not reach, and never type it into anything. A key held that way survives a lost laptop. A key held any other way is one accident from being a stranger again.

A sale moves control and cannot remove it. Handing over the private half gives the buyer everything the key can do, and it does not stop the seller doing the same thing, because a private key is a number and numbers copy. So what the record proves is who was sealed as the owner and when, never who holds the key at this moment, and a buyer's protection is the same as everyone else's: a seller who keeps a copy and acts under the key has failed a dealing in the open, in front of the market he still has to sell into. A business that has dealt well for years can be sold with the key that carries its record, and the buyer steps into a going concern that the network will keep reading from conduct.

## 4. The record

The record is one, public, and permanent. Everything a key ever did is written once, never edited and never erased, and independent nodes hold and verify every copy.

EXPLORE

Permanence is the property everything else leans on. A history that could be trimmed would be trimmed by exactly the people whose history matters most, and a reader who knows a record can be edited learns nothing from reading it. The cost is real and paid deliberately: a man's failures stay legible as long as his successes do. That is the price of a record anyone will believe, and it is why a key that has dealt for years carries something a fresh key cannot buy.

The record also keeps no secrets. A key cannot prove one fact about itself while hiding the rest, because there is no rest hidden: every dealing it closed, every ruling against it, every seal it accepted sits there in the open. A browser may filter the view and show a reader only the slice he asked for. Nothing filters the record.

## 5. Karma

Karma[^karma] is the score a key's record adds up to. Every reader computes it from the record for himself, and a fresh key computes to zero.

EXPLORE

No balance of karma exists anywhere, on the key or in the network, and nothing is ever staked. There is only the record of what a key did and a figure each reader computes from it under rules everyone shares, so two readers running the same rules reach the same number, and there is no balance anywhere for anyone to freeze or seize.

That karma is never staked is worth stating plainly, because most reputation designs reach for a stake and Nown does not. A stake would have to be held by someone, released by someone, and priced by someone, and each of those is a keeper. What the protocol does instead is simpler and needs no custodian: it writes. A ruling adds to a key or it deducts from one, and the only question is how much, which the next section answers.

## 6. Dealings

A dealing is any exchange two keys put something behind, and everything about it is agreed before it begins: what it can resolve to, who rules it, when a panel may be called, and what a panel is paid. Winning adds karma sized by whom you dealt with. Losing writes a permanent mark and a deduction.

EXPLORE

There is one kind of dealing. A trade with money in escrow, a course taught for nothing, a certification a panel ratifies, a seat on a panel, a promise by a node to keep the record: all of these are the same object with different things attached to it. Adding species to a protocol is how a protocol acquires corners, and Nown has one shape repeated.

The size of what a correct ruling adds comes from the other key. Dealing well with a key that carries a great deal of karma adds more than dealing well with an unknown, and a key that carries none adds none. Two consequences follow, and they are the whole of the sybil argument. Two empty keys dealing only with each other add nothing to each other, however many times they do it, so a farm of fresh keys mints itself nothing and a thousand of them mint a thousand zeros.[cite:1] And a newcomer climbs by finding someone who already carries karma and dealing well with him, which is how a first reputation has always been built.

The rate is fixed in the protocol, one rate per kind of dealing, in percentages rather than amounts. If clients could name the number, anyone could print karma by declaring dealings. What the rate reads is karma, never worth: the same exchange is precious to one man and trifling to another, and even a price in money is only what these two agreed, never a yardstick that ranks their dealing against anyone else's.

The proven side of that trade gets nothing, and it should be said out loud rather than left for a reader to find. If a newcomer's karma adds nothing to his counterparty, then a man with a long record gains no karma by dealing with a beginner, and he still carries the full downside if it goes wrong. He does it for the trade. Karma is the residue of commerce, not its motive, and a design that paid people to onboard strangers would be paying for exactly the dealings that are cheapest to fake. What follows is a newcomer discount: proven keys will price a stranger's first dealing accordingly, which is what Friedman and Resnick showed a generation ago is the unavoidable price of identities that cost nothing to create.[cite:2] Nown does not repeal that. It makes the discount legible and lets a newcomer work it off in public.

A failure is priced from the failing key's own record, not from its counterparty's. A key ruled incorrect takes a permanent mark and a deduction of a fixed share of its own karma, so a man who has built a great deal loses a great deal, and a key that has built nothing loses nothing but carries the mark, which is the only thing it had. The asymmetry is deliberate: sizing the deduction by the counterparty would make failing a newcomer free, which is precisely backwards.

Vouching is disciplined by the same risk. A key that vouched for one ruled incorrect takes a deduction beside it, so a high key has reason to vouch only where it expects performance, and its willingness to deal is worth something precisely because it is not given away. A vouch is not a separate instrument with its own rules; it is a key answering for a counterparty it actually dealt with. A bare assertion that another key is reliable answers for nothing and moves nothing; there is no endorsement layer to buy.

Circles are how people deal, and the mint lets them. A company deals within itself constantly; a family, a guild, a town are the same shape. A circle that has earned karma adds genuinely on its internal dealings, while a ring of empty keys adds nothing however busily it deals. And every circle grows fastest at its edge, where the outside world brings karma of its own, so the record simply shows a tight circle for what it is: deep inside, thin at the border, weighed by each reader as he likes.

Everything about a dealing is fixed before it opens, including how it ends if nobody says anything. One of its two outcomes is the timeout outcome, and a deadline that passes with no attestation and no verdict resolves the dealing that way. There is no third state and no dealing left hanging: the parties chose at the start which way silence falls, and it falls that way. The fee that would pay a panel is posted at the same moment, by whoever opened the dealing. Unused, it returns to him. Used, it pays the panel, and where money rides the loser reimburses it out of his deposit, so the judgment is paid for by the party it went against without the panel having to wait for a loser to exist.

The moment of the quorum is a setup term, and it divides dealings into two working shapes. A dealing between opposed interests, a trade, a job, a contract, calls its panel only if the parties come to disagree; most such dealings close on attestation and no panel ever forms. A certification calls its panel at creation, because ratification is the point. Like any dealing it fixes exactly two outcomes and the panel picks one: affirm, and the seal is written; or deny, and no seal lands while the issuer of the claim takes the mark. The panel never reaches for a third answer, because there is none to reach for.

FIGURE karma-flow-plain :: A dealing without money. Fixed at setup: the outcomes, the oracle, and whether a quorum is called at once to ratify or only on a dispute.

The design has a priced edge and it is worth naming. A proven key can deal with its own fresh keys and lift them, manufacturing a second reputation out of its first. Nown does not forbid it, because keys are property and a forbidden version would simply be sold instead. What it produces is a history whose karma all flows from one source, and the record shows that source to any reader who looks: a mono-source history reads the way a young company with a single investor reads. Whether such lending inflates the supply faster than real dealing grows it is a question for simulation, and it is open.

CAROUSEL-START problems-mint

CARD :: The genesis :: What a correct ruling adds comes from the counterparty's karma, so at the network's first block, when no key holds any, nothing can move: the problem is how to launch. The candidate is a genesis beacon, declared openly in the record's first entries: a node that grants each new key one small injection and shuts itself down for good once block time and network action pass a stated saturation. Open: the injection's size and schedule, the saturation test, how a per-key injection is rationed when a person may open unlimited keys, and the math that leaves the earliest keys no advantage over those who come after. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: The rates :: One rate per kind of dealing, in percentages, fixed in the protocol, along with the share of its own karma a failing key is deducted. Open: the percentages themselves, and how the supply grows with real dealing without cheapening what earlier dealing earned, with the mono-source lending bound as part of the same simulation. [Work on this problem.](https://github.com/nownto/nown/issues)

CAROUSEL-END

## 7. Oracles

Every dealing ends the way its oracle[^oracle] says it ended. The oracle is the parties agreeing, or a quorum ruling, and no court sits above either.

EXPLORE

Attestation settles the dealing that goes right, and it is two parties agreeing that it did. A dealing that reads silence as success treats the deadline as the objection window: an unobjected dealing is an agreed one, and a seller who delivered is not held hostage by a satisfied buyer too lazy to sign. A dealing that wants stricter reading demands both signatures. Either way the rule sits on the record beside the outcome, so no reader guesses what a success meant. A trade that goes right needs no judge.

Whoever writes those terms has real power, and the answer is not that nobody does. Applications will offer templates, and a template that reads silence generously favors sellers while one that reads it strictly favors buyers. What keeps that from being a keeper in a new coat is that the terms are on the record, before the dealing, in the open. A counterparty who accepts terms accepted them, and an application whose templates keep producing outcomes people would not have chosen loses the people. Nothing is hidden, so nothing has to be trusted.

The quorum[^quorum] is the oracle for everything the parties cannot settle alone: the dispute one of them raises, and the fact a certification asks it to ratify from the start.

There is no third oracle. Reading a key's record and acting on what it says is a gate, and a gate rules nothing, risks nothing, and writes nothing, so putting it beside attestation and the quorum would flatter it into a category it does not belong in. A panel can also be asked to attest something that fixed no outcomes at all, and then it is a witness: it says what it read, and nothing turns on it. An oracle chooses between outcomes a dealing named. A witness does not choose, and a gate does not judge.

Whatever the oracle rules is the only truth the record carries. This is narrower than justice, deliberately. The parties may play a deal with charm, cunning, or hard bargaining; the protocol passes no judgment on how a man plays, and a deal one side rigged can still be ruled correct by the counterparty who accepted it or the quorum that read the evidence. No higher court sits above the oracle, so the ruling stands. What the protocol does is make losing cost: a permanent mark, the deposits moved, a deduction for every key that answered for the loser. Price losing high enough and correct dealing is the paying move on its own.

One corner case leaves the network entirely. A use that needs an oracle someone owns, a court, a registry, an exchange, cannot run on the record, because a corruptible source would dilute the trust the record exists to hold. It runs, if enough people need it, as a fork: a separate network with its own rules, its own record, and its own web of trust, where an old bureaucracy's rulings can be given a portable, permanent home without its weaknesses touching the record everyone else reads.

## 8. The call

A panel is not appointed, it assembles. The roster is every key above the karma bar at the opening block, less the two parties. Seats open at a block no one can predict, each roster member privately learns whether he qualifies, and a qualified key takes a seat by posting a bond.

EXPLORE

Every property the quorum claims is bought here, in how the panel comes to exist, so the call deserves more care than the vote.

Start with who may sit. The roster is drawn by karma, above a bar that is a share of the live distribution rather than a fixed number, so it moves with the network and nobody sets it. Then the two parties come out. Their keys are public, since they signed the dealing, so every reader removes the same two keys and arrives at the same roster. This matters more than it looks: the alternative, testing whether a given steward is a party, would mean linking a seat to a key, which is the one thing the design cannot do. Because the exclusion runs on public information it costs no anonymity at all, and "a panel of strangers" becomes a fact about the roster rather than a hope about who shows up.

The call itself carries a preview and never a party: the class of dealing, the weight band of what is at stake rather than the figure, the size of the evidence, and the terms of a seat. A steward decides on that. Evidence publishes for a fixed span from the call, and the file closes on its own block. Closing it on the block rather than on the panel filling is deliberate: if the file closed when the last seat filled, a party with a roster key could post his rebuttal and then seat the panel himself, and every steward would read a file the other side never got to answer.

Seats open later, at a block derived from the case that no one can compute in advance. Without that delay an attacker watches for calls and registers first every time. Then each roster member runs a verifiable random function[cite:3] over the case and learns privately whether his value falls below the threshold for the panel wanted. Qualification stays private until it is used, so no list of the panel exists anywhere, at any moment, for anyone to buy.

A qualified key registers by posting a bond under a linkable ring signature.[cite:4] An ordinary ring signature proves that some member of a named set signed and never which one, which is what hides the steward; a linkable one adds a tag derived from the signer's own key and this case, identical for any two signatures by the same key on the same case and unlinkable across cases. That tag is what refuses a second seat to one key. It matters that the scheme enforces this rather than the protocol merely asking for it: with a plain ring signature a steward could attach any nullifier he liked, register as many times as he wished, and no verifier could tell.

FIGURE quorum-call :: How a panel assembles: the roster less the parties, the call and its preview, the evidence window, seats opening at an unpredictable block, private qualification, and bonds.

How large the panel must be is arithmetic, and the arithmetic is the honest version of a claim the design used to make loosely. A panel is a sample, an attacker holds some share p of the keys that answer, and the chance he carries a majority of n seats is bounded by exp(-2n(1/2 - p)^2). That is small for large n and not small at all for the panel sizes a reader might imagine: with five seats and an attacker holding thirty percent of those who answer, he takes the case about one time in six. So the panel size is the security parameter, it is chosen against a tolerated capture probability, and n must be at least ln(1/q) over 2(1/2 - p)^2 for a tolerated probability q. Nothing about this says a minority cannot win a case. It says what it costs to make that likely, and that the cost rises without limit as the panel grows.

The share p is a share of the keys that answer, not of the roster, and that distinction is the one a design like this most easily gets wrong. Seats are voluntary. A key that always answers is over-represented among those who do, and an attacker always answers: if he holds a fraction a of the roster and honest members answer at rate d, his share of seats is a over a plus (1 - a)d, which exceeds a for every d below one. At a fifth of the roster and an honest answer rate of one in ten he holds most of the seats. The remedy is not a rule, it is a price. The bond and the prize have to be set so that reading a case is worth a competent stranger's evening, because the honest answer rate is what the whole capture argument rests on.

CAROUSEL-START problems-call

CARD :: The panel size function :: The capture floor is settled arithmetic. What sits above it is not: how the minimum grows with the weight of what is arbitrated, what the ceiling is, and how a specialist call scales up as its eligibility narrows the crowd a panel hides in. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: The bar and the answer rate :: The roster bar is a percentile of the live distribution, and the honest answer rate is the real security parameter, since seats are voluntary. Open: the percentile, how it behaves in a young network where the distribution is thin, and the bond and prize levels that keep enough competent readers answering. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: The case preview :: A prospecting steward decides on class, weight band, evidence size, and terms. The preview must inform the decision and fingerprint no party. Open: the exact fields, and the proof that they do not leak. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: Funding a bond unlinkably :: A steward is never identifiable, in any context, yet his bond must be funded from somewhere, and a funding source links a key to a case. Open: breaking that link without a custodian and without weakening the bond's precommitted paths. [Work on this problem.](https://github.com/nownto/nown/issues)

CAROUSEL-END

## 9. Quorum

A quorum is a panel of strangers, each free to answer a call or decline it. No one can find it, every seat is bonded, every ballot is sealed until the deadline, and the majority is final.

EXPLORE

The panel exists to stay invisible. It is called for one case and dissolves when the case ends; nothing about its members is visible to the parties, to each other, or to anyone relaying the traffic. A steward[^steward] who could be found could be bought, threatened, or flattered, and a panel that can be found can be reached before it votes.

Each steward reads the same fixed case file and, in private, picks between the outcomes the parties signed before they dealt. The panel invents nothing and reaches for no third answer. The quorum is a guessing game whose focal point is the evidence: each steward is answering what he believes most other careful readers of the same file will conclude. On clear evidence, strangers who cannot coordinate converge on the reading the file best supports, because that is the only answer each can expect the others to reach.

That convergence is the design's central bet, and it is worth stating as a bet rather than a result. It holds when the evidence is the most obvious thing for a stranger to coordinate on. Where a file is genuinely murky, there is nothing for careful readers to converge on and the vote is closer to a coin, which is why panel size and the weight of a case are tied together, and why a protocol that promised justice rather than a ruling would be lying.

A ballot is written as a commitment and opened after the deadline. The commitment says nothing about the choice inside it, so there is no running count for anyone to watch, and the cheapest attack on a panel is closed before it starts: without sealing, a steward could read nothing, wait until the last block, see which way the count was leaning, and vote with it, matching the majority almost every time at no cost while the stewards who actually read carried him. A steward who does not open his ballot inside the window that follows the deadline has stayed silent, and silence settles exactly as a miss does, so there is no free option in taking a seat and not reading.

The settlement runs on two fixed amounts. A steward who matches the majority takes his bond back and a fixed prize out of the fee the parties posted at creation. A steward who misses, or stays silent, forfeits his bond to the parties. Both endings are written into the bond at the moment it is posted, and this is not a stylistic choice: a payout that depended on how many stewards matched could not be written at all. At bonding time nobody knows how many will sit, how many will match, or which one-time keys they will use, and a rail without covenants cannot pay an amount computed later to a set of payees discovered later. A fixed prize and a known payee are what make the whole settlement expressible in signatures that exist before the vote.

It also means nothing about the panel has to be published for the money to move. Each steward compares his own ballot to the public verdict and knows which path his bond takes. No tally is needed, no count of matchers, no panel size. Nobody learns how many sat while the case is open, which is the property that matters, since a steward who cannot estimate the panel cannot reason about swinging it.

At the deadline, if the count of opened ballots is even, the ballot with the highest opening value is set aside so the panel is odd and the verdict resolves. The rule has to be computable identically by every node, which is why it keys on a value carried in the ballot itself rather than on which ballot arrived first: anonymous registrations reach different nodes in different orders, and a first-arrival rule would let two honest nodes compute opposite verdicts on a close split and settle money along opposite paths. The steward whose ballot is set aside gets his bond back and neither gains nor loses.

Money is arranged before the dealing, never after. The escrow commits at funding to every way it can end: the mutual close, one path per outcome, and the timeout path. A funded output cannot gain new conditions, so opening a dispute rewrites nothing.

What completes the ruled path is a signature, and the honest answer is that the parties supply it. An earlier draft of this design had the quorum make a secret reconstructable, one per outcome, committed at funding as an adaptor.[cite:6] It does not work, and the reason is worth recording: an adaptor point fixed at funding needs someone who knows the value behind it, and at funding the panel does not exist. It has no key, no members, and no size. So the rail is not asked to verify anything about the panel. The verdict is public on the record, and signing the path it names is the last act of the dealing. A party who refuses has failed a dealing like any other: a permanent mark, a deduction, and a record that every future counterparty reads before deciding whether to deal with him. The enforcement is the same enforcement the rest of the protocol runs on, and it needs no primitive that does not exist.

FIGURE karma-flow-money :: A dealing that carries money: deposits locked in a two-of-two escrow with every outcome pre-signed, ruled by attestation or a quorum, settled along the ruled path.

A seat is taken without an attributable act at any step, and it ends without one. The seat is a dealing the steward opens with the case, and it settles in money alone: bond and prize, or bond forfeited. Nothing is written to his key, and that is not an omission. Karma moves only when an event is recorded to a key, and every reader computes it from the public record, so an event that credited a steward would be an event that named a man as a member of a particular panel. The anonymity rule and a karma-paying seat cannot both hold, and anonymity is the one the design cannot spend.

FIGURE quorum-draw :: Stewards vote in secret under bond. The majority is the verdict. The matchers take a fixed prize from the fee, and the bonds of those who missed go to the parties.

That leaves a real question: what a steward gets for a reputation he cannot show. The answer is money, which is what he was owed, and an option he may take or leave. A key that wants its service known affixes a seal declaring that it serves as a steward. The seal names no case and reveals no verdict; it says only that this key does this work, and an application may keep a directory of such keys if a use for one appears. Whether that directory is wanted is not something a protocol should decide in advance. What matters is that it stays a choice, because everything written to a key comes from consent and consequence, and a steward consented to a bond, not to a public account of where he sat.

Capture is beaten by size, never detected. An attacker cannot find the panel, so all he can do is hold keys among those that answer, and the call's arithmetic prices that. The roster grows with the network, holding a share of it costs more as it grows, and a case that stalls for want of a count is met by calling more seats.

FIGURE quorum-scaling :: The panel grows with the network, and the cost of holding a majority of the keys that answer grows faster.

One consequence is accepted openly. Because the fee is posted by the party who opens a dealing and must clear a competent reader's evening, a small dispute may call and find no one willing. The dealing then falls to its timeout outcome, the one both parties fixed at the start, so nothing is left hanging and nobody is marked by default. Cheap cheating will often go unjudged, which is close to how justice has always priced itself. Whether the parties of a lapsed call should be able to mark each other, each taking a deduction of his own to write a grievance the other cannot erase, is under discussion: it would give small dealings teeth, and it would hand every sore loser a knife.

CAROUSEL-START problems-quorum

CARD :: The bond and the fee :: The fee is posted at creation and the prize is a fixed amount, so a small dispute may find no panel. The bond must cost enough that silence hurts exactly as error does. Open: the fee level, the bond priced against the cost of careful reading, the deposit margin above the fee, and whether the parties of a lapsed call may mark each other at a deduction of their own. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: Murky evidence :: The convergence argument holds where the evidence is the obvious thing for strangers to coordinate on, and weakens as a file gets murkier. Open: how to price panel size against the readability of a case without asking anyone to judge readability, and what the design should concede about cases that are genuinely close. [Work on this problem.](https://github.com/nownto/nown/issues)

CAROUSEL-END

## 10. Seals

A seal is what someone else certified about a key: a credential, a membership, an ownership. Whoever grants one answers for it with his own karma.

EXPLORE

A man who wants to prove he knows a field studies under a working expert instead of paying a university for a certificate. The teaching is a dealing: the master is paid, and at the end he fixes a seal to the student's key under his own, at his own risk, since a seal on a student who cannot do the work costs him exactly what a failed dealing costs. Years later an employer reads on the key that a prominent name in the field answered for this man. A credential becomes a chain of people who answered for it, readable end to end.

A seal is a dealing, and that is what gives the last sentence teeth. It fixes its two outcomes and its oracle at issuance, so a challenge years later calls a panel to pick between things that were named when the seal was made. Without that there would be nothing for a later panel to rule on and no outcome for it to pick, and "a false seal costs the issuer" would be a sentence with no mechanism under it.

When a panel denies a claim, the mark falls on the issuer alone. He made the claim and answered for it; the subject countersigned to accept a seal, not to underwrite it, and the two outcomes attach to the issuer's assertion. The cost of that choice is stated rather than hidden: a man who buys a false credential from a complicit issuer walks away unmarked, and only the man who sold it pays. The alternative marks a subject for a claim someone else made about him, and the design would rather let a buyer escape than write a mark on a key for something it did not do.

Where no single signer can carry the fact, a quorum ratifies it. Two people marry and want it on a record that outlives any registry; a translator swears his translation is faithful; the certification is opened as a dealing that calls its panel at creation, the panel reads the evidence and affirms by majority, and the seal is written like any other outcome. The panel is paid from the fee posted when the dealing was opened, which is why a certification that carries no money can still seat one.

A seal is one small fixed-shape entry, and the shape is all the protocol constrains. It names its subject and its issuer, a key or the case that ratified it; it carries the block of issuance and a term, permanent or expiring; a short label, the slug, raw bytes the protocol caps and normalizes but never interprets; a thirty-two-byte hash committing to whatever document the seal is about; the terms under which it can be challenged; and the issuer's signature, or the panel's threshold artifact.[cite:7] The document itself never touches the record: it stays with its holder, and anyone shown it verifies it against the hash. Sealed facts are private by default and provable on demand. And no seal lands without the subject's countersignature, so no key is branded with a mark it never agreed to carry: negative history enters the record through failed dealings alone.

A seal meant to lapse carries its ending inside it. At sealing, both parties also sign a timed dealing that, at a stated block, appends a voiding mark aimed at the seal, and any reader may publish that mark when the block arrives. A client shows a seal past its term as run whether or not anyone has bothered to publish it. Nothing is deleted; the seal and its expiry both stand on the record forever.

FIGURE seals :: A seal is one signed entry naming subject, issuer, term and slug. A key issues it, or a quorum ratifies it.

Taxonomy is emergent, because an imposed one would need a maintainer and a maintainer is a keeper. An expert sealing welders writes "welder"; other issuers adopt the slug because filters select on it, and it becomes a standard by being used. A slug is not ownable and carries no weight of its own: a seal reading "surgeon" from a key with no karma moves nothing, so the meaning of a slug at any moment is the karma of the issuers who have used it. A karma filter over a slug is a professional directory that no one runs.

Nothing caps seals, on either side. The granting side is priced by risk: a sealer answers with his own karma for every mark he signs, and a school that certifies a class has put its name at risk one graduate at a time. The receiving side is priced by weight: a seal adds to a key only what its issuer's karma says it adds, so marks from unknowns add nothing however many a key collects. A cap would be a policy doing an incentive's work. What remains open is the reading: how an application weighs many marks from few issuers, and how slug conventions converge as issuers multiply.

Ownership is a seal, and a company is a key. Someone with authority to bind the firm signs a key into being; from then on that key is the firm's reputation, and its dealings build history exactly as a person's do. Who owns the firm rides on the key as a quorum-ratified seal; to sell the business is to hand over the key and re-seal its ownership to the buyer, so the chain of owners reads end to end. A share is the same idea divided: a cap table is a set of fractional ownership seals, and a sale of shares is a re-sealing. What the last seal proves is who was sealed, not who holds the key at this moment, and a dispute over who owns what goes where every dispute goes.

CAROUSEL-START problems-seals

CARD :: Sealing a company :: A firm's key is its reputation and its ownership a ratified seal, so transfer is re-sealing and a cap table is a set of fractional seals. Open: the firm-to-key binding, fractional sealing and re-sealing on a sale, how an ownership dispute is called and ruled, and what a buyer can rely on given that a sale cannot take control from the seller. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: Reading the seals :: A seal weighs what its issuer's karma weighs, and no cap exists on granting or holding. Open: how an application weighs many marks from few issuers, how slug conventions converge and split, and whether accumulation needs any price beyond the weight a reader assigns. [Work on this problem.](https://github.com/nownto/nown/issues)

CAROUSEL-END

## 11. Block time

Nown counts time in blocks.[^blocktime] The measure is kept by verifiable, unforgeable work rather than by any clock, government, or authority, and every reader reads it the same.

EXPLORE

A record ordered in time needs a clock nobody owns, because a clock any party could pause, hurry, or serve differently to different readers would put that party's hand directly on every key's history. What the protocol asks of it is thin: a public, ordered, permanent tick, no more. Precision belongs to clients.

Every clock with those properties today belongs to a network Nown does not govern. Borrowing one works from day one, and it makes the protocol a dependent: a tick produced by people who owe the record nothing, under incentives that are not its own. The problem is to replace that dependence with a native ability. Nown needs a way to keep time from its own activity: a clock that is decentralized, checkable by every reader, and no other network's to lend or to stop.

The candidate under work is the pulse clock. The record already produces an ordered sequence, the fingerprints its nodes commit, and the tick is the next one. A verifiable delay function[cite:5] between one fingerprint and the next puts a floor of real, sequential time under every tick, so a year cannot be manufactured in an afternoon. Beyond that floor the clock is meant to be driven by the network's own activity, and that is exactly where the design is unfinished. Weighting a tick by the karma of the keys dealing in it is the obvious move and is not sufficient on its own: one person holding two keys of high karma can deal them against each other and attest each correct, forever, at no cost to either. Any weighting has to price that, and none of the candidates has been shown to.

This is why the borrowed clock is not a placeholder to be rushed off. From the first day the native clock is specified and runs in shadow: its ticks are computed and recorded beside a borrowed tick that stays authoritative meanwhile, and the switch happens only when the pulse is expensive enough to forge. Activation depends on the pulse's breadth, the count of distinct keys dealing in a tick, each counted only up to a cap so that breadth means many keys and not one large one. When that breadth holds above a threshold for a set span, every node reads the same switchover from the record itself; ages carry over one for one, and only the production rule changes. The switch is one-way, the borrowed clock stays as a passive checkpoint, and like every rule in open software it is the community's to revise.

Keeping the borrowed clock as a checkpoint is also what keeps the tamper argument from folding in on itself. A record whose fingerprints are its own clock is checked against a sequence it produced, which proves nothing by itself; what makes the sequence expensive to forge is the delay function's sequential work and the archived checkpoints from the era when the clock came from outside. A forger must redo the work, in order, and still match the anchors.

CARD :: The pulse clock :: Karma is measured against time, and every qualifying clock today belongs to an outside network; the problem is a native way to keep time from the protocol's own activity. The pulse clock is the candidate. Open: the exact pulse function and how it prices a pair of high-karma keys dealing with each other for free, the saturation threshold and span, the delay function's calibration and its hardware-advantage bound, and the interaction with the nodes that commit the fingerprints. [Work on this problem.](https://github.com/nownto/nown/issues)

## 12. Nodes

The record outlives any single machine because many machines keep it. Each node holds a full copy, serves it, and can be checked against every other.

EXPLORE

At intervals the network commits a fingerprint of the whole record to a tick, and any copy can be checked against it, so a machine that quietly altered the past fails a check anyone can run. That is tamper evidence, and it is solved arithmetic. It is not the same thing as agreement, and the difference was easy to miss.

Two nodes can each commit an honestly-formed fingerprint for the same interval, one carrying an event the other left out. Both copies pass a check against their own fingerprint, and without a rule for which one is the record, a node joining the network has nothing to prefer and the record is not one record. The rule is the simplest one that needs no authority: the fingerprint committed to block time first is the record for its interval, ties broken by the lower value, and a joining node follows that chain from the beginning. Every node that has read the record has then read the same one.

What the rule does not do is stop a node from committing a fingerprint that leaves an event out. That is where a receipt earns its place, and the idea is borrowed with credit from Dover's Chronicle.[cite:10] A node that accepts an event returns a signed receipt acknowledging it and taking responsibility for including it in a later committed batch. It cannot name the batch, because the batch does not exist yet. But a receipt that is never honored in any committed batch is proof against the node, and the node takes a failed-dealing deduction for it. Suppressing an event then requires every node to refuse it, and each refusal after a receipt is provable.

Persistence is the part nobody has solved. A record no one is paid to keep has no one bound to keep it. Money solved this for itself by minting coin for the machines that guard it; Nown mints no coin and moves no money, so what pays a machine to hold the whole record and serve it for years is open. It is an incentive problem, not a storage problem: disks are cheap, and reasons are not.

The candidate under discussion pays in the one thing the protocol writes. Node service becomes a dealing: a node pledges to hold the whole record, proves on challenge that it still has every part, checkable against the committed fingerprint, and earns karma for faithful service exactly as a key earns it by dealing well, taking a deduction if it goes dark. Beside the proving nodes, every client holding a small shard of the record would add a breadth no single loss can dent. None of this is settled, and the bet under it, that karma alone is wage enough for a storage network, is unproven. Chronicle answers the same question differently and worth studying: its nodes are paid public services that charge fees for accepting, relaying, anchoring and publishing. Nothing in Nown forbids a node charging its users, since the constraint is that the protocol has no earning model, not that node operators work for nothing.

CARD :: Keeping the record :: The record must stay whole and served with no company behind it and no coin to pay its keepers. The candidate makes node service a dealing paid in karma, with proof-of-holding as its oracle and receipts making every acceptance checkable. Open: the incentive itself, the proof and its frequency, the shard a client carries, who pays to commit a fingerprint and how often, the censorship bound the receipt mechanism actually delivers, and whether karma alone can pay for a storage network at all. [Work on this problem.](https://github.com/nownto/nown/issues)

## 13. The application layer

Everything a user ever touches is an application: the browser that renders a record, the filter that ranks keys, the metric that turns a history into one number. Applications read and interpret. The record and the karma stay one beneath them all.

EXPLORE

A Nown browser is a client that reads the one record and shows a user the slice he asks for. One weights recent dealing and forgets fast; another rewards long steady histories; a hiring application reads only the dealings that bear on work; a lender reads only debts paid. None can lie about what a key did, because the record beneath them is one, and every filter is client-side: the strictest browser and the laxest compute the same karma from the same history.

FIGURE one-record :: Two applications cut the same keys by different criteria. The record beneath them, and the karma, are one.

Karma DOT[^dot] is the worked example of an application metric, and its arithmetic is one division. A fifty-year-old of poor judgment and a sharp twenty-year-old have both lived every one of their years; what parts them is what they did with them. DOT reads a key the same way, weighing what it packed into its time rather than how long the time has run.

The division needs one guard, and it is the ordinary one for an average taken over a short life. Score divided by age has no value at all on the block a key first appears, since its age is zero, and it is at its largest immediately afterwards: a key one block old that closes a single dealing with a heavyweight would read above every veteran in the network. So the divisor a reader uses is the key's age plus a small settling constant, chosen so that a key reaches a stable reading after a meaningful stretch of dealing rather than after one lucky afternoon. With a constant of c blocks, a key of age a and score k reads k over (a + c): early on the constant dominates and the reading is damped toward zero, and as a grows past c the constant stops mattering and the metric becomes the plain density. It is the same correction a rating system applies when it refuses to rank a restaurant with one review above one with a thousand.

FIGURE karma-dot :: Karma DOT, an application-layer metric: a key's score today divided by the blocks it has been alive.

Three consequences follow from the division. Climbing is quick: a burst of good dealing lifts a young key's density fast, while the denominator is still small. Holding is slow: the denominator never stops growing, so only fresh dealing keeps the density from sagging, the way a business keeps its place only by continuing to serve. Idle time bleeds: every idle block adds nothing to the score and one more to the divisor, so a key that has dealt and then waits thins for every block it waits. Generating a key early buys no seniority either, for a different reason: age runs from a key's first appearance on the record, so an unused key has no age at all and nothing to thin.

Read together, the total and the density answer different questions. A top total on an average density is the proven veteran: enormous lifetime volume spread thin across its years. A high density on a modest total is the sprinter: dense recent dealing, unproven at scale. A lender sizing an exposure reads the total, because a ceiling on risk is a ceiling on demonstrated volume; a hirer judging present competence reads the density; and the pair together tells the retired institution from the hot newcomer, which is why an application keeps both in view and lets the reader weigh them. Neither reads alone as a defense against a manufactured history: density in particular is highest exactly where a record is thinnest, so a gate built on density alone lets through the one-dealing key it was meant to stop.

A gate is the application layer's own resolver, and it is an oracle only in a figurative sense. A context fixes the karma a use demands, and any key whose record clears the bar is read in: a role filled, access granted, a match made. Nothing is ruled, nothing is put at risk, and nothing touches the record; the gate reads and acts, and it resolves the moment it reads.

One shape of problem recurs wherever strangers meet: a stranger must be trusted, misjudging him is costly, and the only party who can vouch for him is a silo that owns his reputation and can be gamed or bought. An employer reads a resume the applicant wrote and calls references the applicant chose; one federal enforcement action uncovered more than seven thousand purchased nursing diplomas, bought to sit an exam their holders had not earned the right to take.[cite:11] A buyer reads star ratings the platform owns and the seller can buy, and fake reviews are reckoned to sway on the order of a hundred and fifty billion dollars of spending a year.[cite:12] A lender prices a stranger's promise against a bureau that is central, gameable, and blank for tens of millions.[cite:14] Half of internet traffic is machines,[cite:13] and romance scams took over six hundred million dollars in a single year.[cite:15] Each is the same shape, and a karma browser answers them the same way: it issues no badge and grants no credential; it lets whoever must decide read an unerasable history, filtered to what he cares about.

An employer describes the karma a role demands: this much, in dealings of this kind, held this steadily. The browser finds the keys that clear it, and a candidate proves he is one by signing a fresh message with his private key; the signature beside the public record is proof of eligibility with no resume, no reference, and no school. The signature and the bar together are the gate the hiring application resolves on: no panel is called, and nothing is ruled.

A record of past conduct says nothing about a first dealing, so a genuine newcomer starts indistinguishable from a fresh fake. Cost and permanence raise the price of faking a history without making it impossible. The record is blind to harm nobody reports, and to the man who was reliable until the moment he was not. And a permanent public record of one's dealings is a thing to handle with care, which is why a person holds more than one key and shows a dealing only the history it needs. Karma is built for dealings that repeat between strangers, where conduct adds up and the next counterparty reads it. A one-time deal, a private fact, a claim to be checked rather than a person to be trusted: for those, an application reads something else.

Each of these is the same protocol read through different criteria, and no one's permission is needed to build any of them.

CAROUSEL-START uses

CARD :: A dispute, settled :: Two strangers fund an escrow that commits, at funding, to every way it can end: the mutual close, the outcomes a quorum may choose between, and the timeout. If the deal goes right they close together and no one else ever looks. If it goes wrong, the panel picks one of the outcomes they already fixed, and signing that path is the last act of the dealing. The money is never in anyone's hands but theirs.

CARD :: A worker, hired :: An employer names the karma a role needs; the keys that clear the bar prove it with a single signature. Hiring becomes reading a record rather than trusting a document, with no resume, no reference, and no school in the middle.

CARD :: A degree, replaced :: A student learns under a working expert, who seals the skill to the student's key under his own name and at his own karma. The seal is worth what the expert's word is worth, and a false one costs him. No university, no registrar: a credential becomes a chain of people who answered for it.

CARD :: A fact, notarized :: Two people marry and want it on a record that outlives any registry. A translator swears a translation is faithful. A quorum reads the evidence, ratifies by majority, and the seal is written. Anyone can read both the fact and the karma behind it, with no office holding the paper and no notary holding the stamp.

CARD :: A loan, priced :: A lender prices a stranger with no bureau standing in the middle, reading the borrower's own record of debts paid. No thin file leaves him blind, and no new account buries a history the lender would want to see.

CARD :: A market, without ratings :: A marketplace reads the record instead of keeping stars. A seller's history follows him from every platform he ever sold on, and opening a new account resets nothing. The platform competes on its filter, not on the reputation it holds hostage.

CARD :: A firm, sold with its key :: A company's key carries its history, and its ownership is a quorum-ratified seal on that key. Selling the business is handing over the key and re-sealing to the buyer, so the chain of owners reads end to end.

CARD :: A specialist panel :: A dealing writes slug eligibility into its pre-agreed terms, so a dispute over a weld calls stewards sealed as welders. The filter narrows the crowd a panel hides in, so the panel grows to match, and the base call stays unfiltered beneath it.

CARD :: A human, told from a machine :: Years of real dealing are dear to fake and cheap to read. An application that wants accountable humans filters for keys whose history costs more to build than pretending pays. The protocol prices pretending and bans no one.

CAROUSEL-END

Dover's Chronicle[cite:10] is a protocol for costly public orientation on the web: a participant publishes a signed judgment toward or away from any subject, priced by provable sacrifice, and nodes batch the events, anchor them, and publish the record for anyone to read. Chronicle records what people paid to say; Nown records what happened between people. The two are layers, impression and consequence, and they meet without either bending. The cheapest integration is a naming convention: a Nown key, even a single dealing or verdict, can be a Chronicle subject, so a key carries two independent axes, what it did and what many paid to say about it, and an application reads both without touching either protocol.

Value flows the other way as well. Chronicle's reputation algorithms weigh opinion by the standing of whoever paid to voice it, and opinion is all they have to weigh; Nown's ruled outcomes are ground truth those algorithms can anchor to. A subject Chronicle shows as contested is a fact in want of a ruling, and a called panel is built for exactly that. The boundary holds by design: Chronicle permits unilateral judgment about anyone, priced in sacrifice; Nown admits no mark without a dealing or a countersignature.

A protocol proves itself in a client, and the smallest useful one is a draft under work, non-normative from its first line: the record and the rules of reading are the only things clients must share.

- Holds keys: generates keypairs, any number, and keeps the private halves where only their holder can reach them.
- Verifies what it reads: syncs the committed fingerprints, follows the first-anchored chain, checks the record against it, and carries a shard if the storage design settles on one.
- Reads any key: computes karma and the metrics over it, Karma DOT first, and shows the history, the seals, and the voiding pairs, for any public key it is given.
- Opens and joins dealings: writes the terms, the outcomes, the oracle, the quorum's moment, the deadlines, the deposits and the fee, and steps into one under its holder's key.
- Attests: signs a closing, and applies the dealing's silence rule when the window runs out.
- Disputes: invokes the quorum path, posts evidence inside the window, and signs the ruled path when the verdict lands.
- Sits as a steward: watches the calls, shows the preview, takes a seat anonymously, commits and opens the ballot, and sweeps the bond and the prize, all without exposing its holder in any context.
- Seals: issues a seal with the countersignature flow, accepts or declines one, and displays what others carry.

## Closing

Trust between strangers is built from three parts: a history, a way to read it, and a price for breaking a word. Every keeper that has supplied them, guild, court, bank, platform, owned the history it kept, and owning the history made it the judge of everyone in it. Nown supplies the same three and no keeper: a record held by everyone, a score any reader computes, and a price paid in karma that was earned in the open and is lost the same way, on a verdict strangers reach and no one overturns. A man who deals well under it carries his good name in his own pocket, to any market, under any name or none. His word is worth exactly what his record says it is.

[Read the protocol in the whitepaper.](nown-whitepaper.html) · [Work on the open problems on GitHub.](https://github.com/nownto/nown/issues)

## References

1. J. R. Douceur. The Sybil Attack. IPTPS, 2002.
2. E. J. Friedman, P. Resnick. The Social Cost of Cheap Pseudonyms. Journal of Economics and Management Strategy, 2001.
3. S. Micali, M. O. Rabin, S. P. Vadhan. Verifiable Random Functions. FOCS, 1999.
4. J. K. Liu, V. K. Wei, D. S. Wong. Linkable Spontaneous Anonymous Group Signature for Ad Hoc Groups. ACISP, 2004.
5. D. Boneh, J. Bonneau, B. Bunz, B. Fisch. Verifiable Delay Functions. CRYPTO, 2018.
6. T. Dryja. Discreet Log Contracts. MIT Digital Currency Initiative (manuscript), 2017.
7. C. Komlo, I. Goldberg. FROST: Flexible Round-Optimized Schnorr Threshold Signatures. SAC, 2020.
8. P. R. Zimmermann. PGP User's Guide, Volume I: Essential Topics. Version 2.6.2. Phil's Pretty Good Software, 1994.
9. P. Zimmermann, J. Callas. The Evolution of PGP's Web of Trust. In Beautiful Security, O'Reilly Media, 2009.
10. L. Dover. Chronicle: Bringing Trust and Accountability to the Web. https://chronicle-network.org (accessed 2026). Related work.
11. U.S. Department of Justice. Fraudulent Nursing Diploma Scheme Leads to Federal Charges Against 25 Defendants (more than 7,600 fake diplomas and transcripts). USAO Southern District of Florida, 2023.
12. R. Cavazos, University of Baltimore Merrick School of Business, and CHEQ. The Economic Cost of Bad Actors on the Internet: Fake Online Reviews 2021. 2021.
13. Imperva. 2024 Bad Bot Report (bots 49.6% of internet traffic in 2023). 2024.
14. Consumer Financial Protection Bureau. Technical correction and update to the CFPB's credit invisibles estimate (December 2020: 7.0M consumers with no credit record, 25.3M with an unscored record). 2025.
15. Federal Bureau of Investigation, IC3. 2024 Internet Crime Report ($16.6B total reported losses; $672,009,052 Confidence/Romance). 2025.

[^key]: A keypair: two matched numbers. The private one is a secret only its holder knows, used to sign; the public one is shared and lets anyone check those signatures. Holding the private key is owning everything the key carries, its history and its karma.
[^pgp]: Pretty Good Privacy, Phil Zimmermann's 1991 email-encryption software. Its web of trust let each user judge a key's authenticity from signatures collected from other people, with no central authority, on a good-enough rather than perfect standard.
