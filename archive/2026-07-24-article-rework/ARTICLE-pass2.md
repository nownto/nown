# Nown

Released into the public domain (the Unlicense).

## Abstract

WP-INTRO

## 1. Trust between strangers

Trust between strangers has always run through a keeper of records: a guild, a court, a bank, a platform. Nown writes every dealing to one public record instead, so a stranger's history is readable by anyone and the cost of a broken word lands on the man who broke it.

EXPLORE

The parts of our economy that still run on personal trust, a trade between neighbors, a supplier a firm has used for twenty years, run on it well. The record is memory, the enforcement is the loss of future business, and both sit with the two people who bear the risk. The mechanism is sound. Its limit is reach.

The arrangements that extended that reach put a keeper in the middle. A guild vouched for its members, a court held the parties to their bond, a bank stood behind a draft, a platform holds a seller's ratings. Each supplies the missing history, and each owns it. The keeper can be bribed, coerced, or shut down; the standing built under him lives on his servers, under his rules, and ends when he does. His service has a price, and everyone who needs a stranger's history pays it.

What one public record changes is who bears the cost of a broken word, and who can see it. Every action carries consequences, monetary, reputational, or otherwise, whether the actor watches them land or not. A keeper shows a stranger only the consequences it pays him to show. The record shows them all, to anyone who cares to look, at no charge and at no one's discretion.

## 2. Pretty Good Trust

Perfect trust is not on offer anywhere, at any price. What Nown supplies is pretty good trust[^pgt]: enough to act on, computed by each reader for himself, owned by no one.

EXPLORE

Phil Zimmermann faced the same limit when he built PGP,[^pgp] and answered it the same way: no central authority granting a key's authenticity, and no promise of perfection. Every user judged for himself, from signatures he had collected, whether a key was good enough to rely on, in what Zimmermann called a "decentralized fault-tolerant web of confidence."[^web] It was never perfect. It was pretty good, and pretty good was usable where perfect was not available.

Human action runs on the same standard. A man dealing with a stranger needs enough to act on, not certainty: priced for the risk he is taking, computed for himself rather than handed to him. PGP proved the shape, and karma asks more of it: signing that a key belongs to a person is a narrow, nearly binary fact, while conduct across dealings is graded and never finished. What Nown takes from Zimmermann is the standard: decentralized, reader-computed, plainly imperfect.

Authenticity is why the protocol runs no test for fraud. Whether a dealing was real, whether a party lied, whether an exchange was worth what either side claims, are judgments, and the protocol has no place to stand to make one. It records outcomes and makes them permanent. The judging stays where it has always been, with the person deciding whom to deal with, who now reads a record instead of a rumor.

The openness is symmetric. Your competitors, your critics, and your enemies hold keys and build standing exactly as you do, and their records are as readable as yours. A protocol that screened them would need someone to do the screening, and that someone is the keeper again.

A record that showed only successes would be a brochure, and would be read as one. The record carries a man's failures beside his wins, which is what makes it the record of a real person: fallible, particular, and readable enough to act on.

## 3. Keys

In Nown a person acts as a key. The public half is the account others know him by, the private half proves the key is his, and neither says who he is. A key is property, kept or sold, and worth nothing until it deals.

EXPLORE

How many keys[^key] a person holds is his own business, and the economics do the limiting. Each key starts from nothing and builds its own standing from its own dealings, so a crowd of keys is a crowd of separate lives to live. Most people will want a few: a public key, a private one, perhaps a working key for business and a quiet one for dealings they would rather keep apart. Past those, another key buys little. A double life stays possible and, as in the flesh, costly to keep.

The same economics screen the machines. A real history is dear to build, so keys spun up to flood or to fake stand out against a graph of genuine human dealing, and any application can filter them out without the protocol banning anyone.

A sale moves everything, because holding the private half is holding the history and the standing alike. A business that has dealt well for years can be sold with the key that carries its record, and the buyer steps into a going concern. Nothing announces the change of hands unless someone writes it, so the network reads new ownership the only way it reads anything: from conduct. An inherited history carries a buyer exactly as far as his own dealing sustains it, since idle time thins a density no matter whose it is.

## 4. The record

The record is one, public, and permanent. Everything a key ever did is written once, never edited and never erased, and independent nodes hold and verify every copy.

EXPLORE

Permanence is the property everything else leans on. A history that could be trimmed would be trimmed by exactly the people whose history matters most, and a reader who knows a record can be edited learns nothing from reading it. The cost is real and paid deliberately: a man's failures stay legible as long as his successes do. That is the price of a record anyone will believe, and it is why a key that has dealt for years carries something a fresh key cannot buy.

The record also keeps no secrets. A key cannot prove one fact about itself while hiding the rest, because there is no rest hidden: every dealing it closed, every ruling against it, every seal it accepted sits there in the open. A browser may filter the view and show a reader only the slice he asked for. Nothing filters the record.

## 5. Karma

Karma[^karma] is the score a key's record adds up to. Every reader computes it from the record for himself, no one can grant or confiscate it, and a fresh key computes to zero.

EXPLORE

No balance of karma exists anywhere, on the key or in the network. There is only the record of what a key did and a figure each reader computes from it under rules everyone shares, so two readers running the same rules reach the same number, and no one can grant it, freeze it, or take it away. The record carries both the total a key has accumulated and, for any reader who divides, the density it has sustained; what to make of each is the application layer's business.

## 6. Dealings

A dealing is any exchange two keys put standing behind, and everything about it is agreed before it begins: what it can resolve to, who rules it, and when a panel may be called. Winning mints karma bounded by what the other side risked. Losing writes a permanent mark.

EXPLORE

The mint reads standing because standing is the one quantity it can read. Worth is subjective: the same exchange is precious to one man and trifling to another, and even a price in money is only what these two agreed, never a yardstick that ranks their dealing against anyone else's. So no figure of worth enters the mint. What enters is what each key put at risk, and each side's gain is bounded by the standing the other staked.

The rate is fixed in the protocol, one rate per kind of dealing, expressed in percentages rather than amounts. If clients could name the number, anyone could print karma by declaring dealings; percentages of staked standing leave nothing to name and no magnitude to invent.

The bound is what makes the system startable without a handout. Two empty keys dealing only with each other stake nothing and mint exactly nothing, and a thousand of them mint a thousand zeros. A newcomer climbs by dealing with someone who already carries standing and puts a measure of it at risk on him.

The moment of the quorum is a setup term, and it divides dealings into two working shapes. A dealing between opposed interests, a trade, a job, a contract, calls its panel only if the parties come to disagree; most such dealings close on attestation and no panel ever forms. A certification calls its panel at creation, because ratification is the point: the panel affirms and the seal is affixed, both sides correct, or the call lapses and the record writes the dealing unresolved, no seal affixed and no mark against anyone. A lapse is not a ruling, so the polar law holds either way. Whether a seated ratification panel should be able to decline the fact outright rather than let the call lapse, and what a decline would write against whom, is under discussion.

FIGURE karma-flow-plain :: A dealing without money. Fixed at setup: the outcomes, the oracle, and whether a quorum is called at once to ratify or only on a dispute.

The bound has a priced edge. A proven key can stake standing onto its own fresh keys and manufacture a second reputation out of its first. Nown does not forbid it, because keys are property and a forbidden version would simply be sold instead. What it produces is a history whose standing all flows from one source, and the record shows that source to any reader who looks: a mono-source history reads the way a young company with a single investor reads. Whether such lending inflates the supply faster than real dealing grows it is a question for simulation, and it is open.

Vouching is disciplined by the same risk that feeds the mint. A key that vouched for one ruled incorrect takes a deduction beside it, so a high key has reason to vouch only where it expects performance, and its willingness to deal is worth something precisely because it is not given away. A bare assertion that another key is reliable stakes nothing and moves nothing; there is no endorsement layer to buy.

Circles are how people deal, and the mint lets them. A company deals within itself constantly; a family, a guild, a town are the same shape. A circle that has earned standing mints genuinely on its internal dealings, because real standing is at risk inside it, while a ring of empty keys mints nothing however busily it deals. And every circle grows fastest at its edge, where the outside world brings standing of its own to risk, so the record simply shows a tight circle for what it is: deep inside, thin at the border, weighed by each reader as he likes.

CAROUSEL-START problems-mint

CARD :: The genesis :: The mint is bounded by standing already at risk, so at the network's first tick, when no key holds any, nothing can move: the problem is how to launch. The candidate is a genesis beacon, declared openly in the record's first entries: a node that grants each new key one small karma injection and shuts itself down for good once block time and network action pass a stated saturation. Open: the injection's size and schedule, the saturation test, and the math that leaves the earliest keys no advantage over those who come after. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: The mint's rates :: One rate per kind of dealing, in percentages, fixed in the protocol. Open: the percentages themselves, and how the supply grows with real dealing without cheapening what earlier dealing earned, with the mono-source lending bound as part of the same simulation. [Work on this problem.](https://github.com/nownto/nown/issues)

CAROUSEL-END

## 7. Oracles

Every dealing ends the way its oracle[^oracle] says it ended. The oracle is the parties agreeing, or a quorum ruling, and no court sits above either.

EXPLORE

Attestation settles the dealing that goes right, and it is two parties agreeing that it did. A context that reads silence as success treats the deadline as the objection window: an unobjected dealing is an agreed one, and a seller who delivered is not held hostage by a satisfied buyer too lazy to sign. A context that wants stricter reading demands both signatures. Either way the rule sits on the record beside the outcome, so no reader guesses what a success meant. A trade that goes right needs no judge.

The quorum[^quorum] is the oracle for everything the parties cannot settle alone: the dispute one of them raises, and the fact a certification asks it to ratify from the start.

Whatever the oracle rules is the only truth the record carries. This is narrower than justice, deliberately. The parties may play a deal with charm, cunning, or hard bargaining; the protocol passes no judgment on how a man plays, and a deal one side rigged can still be ruled correct by the counterparty who accepted it or the quorum that read the evidence. No higher court sits above the oracle, so the ruling stands. What the protocol does is make losing cost: a permanent mark, the deposits moved, a deduction for every key that vouched wrong. Price losing high enough and correct dealing is the paying move on its own.

One corner case leaves the network entirely. A use that needs an oracle someone owns, a court, a registry, an exchange, cannot run on the record, because a corruptible source would dilute the trust the record exists to hold. It runs, if enough people need it, as a fork: a separate network with its own rules, its own record, and its own web of trust, where an old bureaucracy's rulings can be given a portable, permanent home without its weaknesses touching the record everyone else reads.

## 8. Quorum

A quorum is a panel of high-karma strangers drawn at random for one case. No one can find it, every seat is bonded, every ballot is secret, and the majority is final. The loser's stake pays the panel.

EXPLORE

The panel exists to stay invisible. It is drawn at random from keys of high standing, for one case, and dissolves when the case ends; nothing about its members is visible to the parties, to each other, or to anyone relaying the traffic. The draw publishes nothing about who was drawn, and no one chooses the panel, so there is no member list to buy and no seat to hand out. A steward[^steward] who could be found could be bought, threatened, or flattered, and a panel that could be found is a court with extra steps.

Each steward reads the same fixed case file and, in private, picks between the outcomes the parties signed before they dealt. The panel invents nothing and reaches for no third answer. The quorum is a guessing game whose focal point is the evidence: each steward is answering what he believes most other careful readers of the same file will conclude. On clear evidence, strangers who cannot coordinate converge on the reading the file best supports, because that is the only answer each can expect the others to reach.

Only the count is ever published. A vote that could be proven afterward is a vote that could be bought beforehand, so each ballot is unprovable, and a briber is left with nothing to verify and a thug with no one to blame.

The settlement runs on plain arithmetic. A panel of n stewards each posts the same bond b, and the parties' fee f sits with the case. When the count closes, m have matched the majority: each of the other n minus m forfeits his bond into the pool, and each of the m takes his own bond back plus an equal share of the fee and of the pool. The fee is the wage and the pool is a bonus on top, largest exactly when care is scarcest, since every miss feeds it. A silent seat forfeits exactly as a wrong one does, so there is no free option in sitting and not reading.

The fee is a percentage of the stake at risk, fixed with the other terms at initiation and carved from the loser's deposit under every pre-signed disputed outcome, which is implementable exactly because each outcome already knows who lost under it. A mutual close pays no fee. Because the fee scales with the case, a small dispute may call and find no one willing, and that consequence is accepted: cheap cheating will often go unjudged, and the record still writes the unresolved mark for the next counterparty to read.

A dispute opens when a panel exists, not the moment a party wants it. The call goes out carrying the case preview, its class, its weight band, the size of the evidence, and the terms of a seat, never a party. Prospecting stewards commit bonds against it, the dispute opens when the minimum has answered, the case file closes, and the deadline starts. A call that lapses unanswered resolves the dealing by its pre-signed timeout path, and the record writes it unresolved: neither success nor failure for either key. Whether the parties of a lapsed call should be able to mark each other, each taking a deduction of his own to write a grievance the other cannot erase, is under discussion: it would give small dealings teeth, and it would hand every sore loser a knife.

FIGURE quorum-flow :: A quorum arbitration, opening to settlement, counted in blocks.

Money is arranged before the dealing, never after. The escrow commits at funding to every way it can end: the mutual close, and one pre-signed path per outcome the quorum may choose between. A funded output cannot gain new conditions, so opening a dispute rewrites nothing; the verdict's only power is to complete exactly one path already written. Nown owns no escrow: the protocol supplies the verdict, and any escrow service may implement it as its resolver.

FIGURE karma-flow-money :: A dealing that carries money: deposits locked in a two-of-two escrow with every outcome pre-signed, ruled by attestation or a quorum, settled along the ruled path.

A seat is taken without an attributable act at any step. The eligibility roster's public keys form a ring, and a ring signature[^ring] proves that some member of the roster signed while giving the verifier no way to tell which, so the panel stays hidden inside the crowd it was drawn from. Registration is a ring-signed message carrying a fresh one-time payout key and a nullifier derived from the steward's key and this case alone: the same key registering twice produces the same nullifier and is refused, and registrations across cases cannot be linked. The ballot is cast the same way. At the deadline an even count drops the first ballot registered, so the panel is always odd and the verdict always resolves; a case that cannot seat its minimum, derived from the weight of what is arbitrated, grows the draw rather than lowering the bar.

Then each steward's client is its own oracle. It reads the public verdict; if the ballot matched, it sweeps the bond and the winnings through the one-time key, and if it did not, there is nothing it can do, because the bond's only remaining path leads to the winners. The seat itself is a dealing: service dealt, bond staked on the reading, the verdict its oracle, karma minted for a match and bounded by the bond, a permanent mark for a miss. One kind of interaction carries the whole protocol, and judging a case is an instance of it, not an exception.

Capture is beaten by size, never detected. An attacker cannot find the panel, so all he can corrupt is the pool it is drawn from, and a random majority is only likely once he owns a majority share of that pool. The pool is the network, so the price of capture grows with the network, and a case that stalls for want of answers is met by drawing more seats.

FIGURE quorum-scaling :: The panel grows with the network, and the cost of buying a majority of it grows faster.

CAROUSEL-START problems-quorum

CARD :: Panel size :: The draw prices out capture, so the panel must grow with the network, and it must also grow with the weight of what is arbitrated: a heavier case demands a larger minimum. Open: both functions, the growth limit, and how a filtered specialist draw scales up as its eligibility narrows the crowd. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: The bond and the fee :: The fee is a percentage of the stake, paid by the loser, so the reward scales with the case and a small dispute may find no panel. The bond must cost enough that silence hurts exactly as error does. Open: the cut, the bond priced against the cost of careful reading, the deposit margin above the fee, and whether the parties of a lapsed call may mark each other at a deduction of their own. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: Funding a bond unlinkably :: A steward is never identifiable, in any context, yet his bond must be funded from somewhere, and a funding source links a key to a case. Open: breaking that link without a custodian and without weakening the bond's precommitted paths. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: The case preview :: A prospecting steward decides on class, weight band, evidence size, and terms. The preview must inform the decision and fingerprint no party. Open: the exact fields, and the proof that they do not leak. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: Settling on an outside rail :: A funded output cannot gain conditions, so every path is pre-signed and the rail is asked to verify a secret rather than a verdict. Open: the adaptor details per rail, fee handling, the timeout path, and the anonymous-ballot scheme that turns a majority of hidden ballots into exactly one reconstructable secret. [Work on this problem.](https://github.com/nownto/nown/issues)

CAROUSEL-END

## 9. Seals

A seal is what someone else certified about a key: a credential, a membership, an ownership. Whoever grants one answers for it with his own standing.

EXPLORE

A man who wants to prove he knows a field studies under a working expert instead of paying a university for a certificate. The teaching is a dealing: the master is paid, and at the end he fixes a seal to the student's key under his own, at his own risk, since a seal on a student who cannot do the work costs him exactly what a failed dealing costs a voucher. Years later an employer reads on the key that a prominent name in the field put his standing behind this man. A credential becomes a chain of people who answered for it, readable end to end.

Where no single signer can carry the fact, a quorum ratifies it. Two people marry and want it on a record that outlives any registry; a translator swears his translation is faithful; the certification is opened as a dealing that calls its panel at creation, the panel reads the evidence and affirms by majority, and the seal is written like any other outcome. The record holds the fact, and the standing of whoever certified it answers for it, with no office holding the paper and no notary holding the stamp.

A seal is one small fixed-shape entry, and the shape is all the protocol constrains. It names its subject and its issuer, a key or the case that ratified it; it carries the tick of issuance and a term, permanent or expiring; a short label, the slug, raw bytes the protocol caps and normalizes but never interprets; a thirty-two-byte hash committing to whatever document the seal is about; and the standing the issuer put at risk, under his signature or the quorum's artifact. The document itself never touches the record: it stays with its holder, and anyone shown it verifies it against the hash. Sealed facts are private by default and provable on demand. And no seal lands without the subject's countersignature, so no key is branded with a mark it never agreed to carry: negative history enters the record through failed dealings alone.

FIGURE seals :: A seal is one signed entry naming type, subject, term and issuer. A key issues it, or a quorum ratifies it.

Taxonomy is emergent, because a taxonomy needs a maintainer and a maintainer is a keeper. An expert sealing welders writes "welder"; other issuers adopt the slug because filters select on it, and it becomes a standard by being used. A slug is not ownable and carries no weight of its own: a seal reading "surgeon" from a key with no standing moves nothing, so the meaning of a slug at any moment is the standing of the issuers who have used it. A karma filter over a slug is a professional directory that no one runs.

Nothing caps seals, on either side. The granting side is priced by risk: a sealer answers with standing for every mark he signs, and a school that certifies a class has put its name at risk one graduate at a time. The receiving side is priced by weight: a seal adds to a key only what its issuer's standing says it adds, so marks from unknowns add nothing however many a key collects. A cap would be a policy doing an incentive's work. What remains open is the reading: how an application weighs many marks from few issuers, and how slug conventions converge as issuers multiply.

Ownership is a seal, and a company is a key. Someone with authority to bind the firm signs a key into being; from then on that key is the firm's reputation, and its dealings build history exactly as a person's do. Who owns the firm rides on the key as a quorum-ratified seal; to sell the business is to hand over the key and re-seal its ownership to the buyer, so the chain of owners reads end to end. A share is the same idea divided: a cap table is a set of fractional ownership seals, and a sale of shares is a re-sealing. A dispute over who owns what goes where every dispute goes.

CAROUSEL-START problems-seals

CARD :: Sealing a company :: A firm's key is its reputation and its ownership a ratified seal, so transfer is re-sealing and a cap table is a set of fractional seals. Open: the firm-to-key binding, fractional sealing and re-sealing on a sale, and how an ownership dispute is drawn and ruled. [Work on this problem.](https://github.com/nownto/nown/issues)

CARD :: Reading the seals :: A seal weighs what its issuer's standing weighs, and no cap exists on granting or holding. Open: how an application weighs many marks from few issuers, how slug conventions converge and split, and whether accumulation needs any price beyond the weight a reader assigns. [Work on this problem.](https://github.com/nownto/nown/issues)

CAROUSEL-END

## 10. Block time

Nown counts time in blocks.[^blocktime] The measure is kept by proof of work rather than by any clock, government, or authority, and every reader reads it the same.

EXPLORE

A record ordered in time needs a clock nobody owns. The clock must read the same for every reader, tick without anyone's permission, and never run backward; a clock any party could pause, hurry, or serve differently to different readers would put that party's hand directly on every key's history. What the protocol asks of the clock is thin: a public, ordered, permanent tick. Precision belongs to clients.

Every clock with those properties today belongs to a network Nown does not govern. Borrowing one works from day one, and it makes the protocol a dependent: a tick produced by people who owe the record nothing, under incentives that are not its own. The problem is to replace that dependence with a native ability. Nown needs a way to keep time from its own activity: a clock that is decentralized, checkable by every reader, and no other network's to lend or to stop.

The candidate under work is the pulse clock. The record already produces an ordered sequence, the roots its nodes commit, and the tick is simply the next root. Two properties make the sequence a clock. A verifiable delay function[^vdf] between one root and the next puts a floor of real, sequential time under every tick, so a year cannot be manufactured in an afternoon. And each tick is weighted by the standing put at risk in the dealings it carries, so the clock cannot be driven: spam from empty keys carries no standing and moves nothing, and a heavy key that churns dealings to hurry the clock pays standing to do it and decays with everyone else. Slowing the clock takes the whole network going quiet, and when the whole network is quiet, in an outage or a war, a slowed clock is the correct reading: a network holding its breath is not aging its keys.

Adoption asks for no leap. From the first day the native clock is specified and runs in shadow: its ticks are computed and recorded beside a borrowed proof-of-work tick that stays authoritative meanwhile. When the pulse's breadth, the count of distinct keys contributing saturated standing per tick, holds above a threshold for a set span, every node reads the same switchover from the record itself; ages carry over one for one, and only the production rule changes. The switch is one-way, the borrowed clock stays as a passive checkpoint, and like every rule in open software it is the community's to revise.

CARD :: The pulse clock :: Karma is measured against time, and every qualifying clock today belongs to an outside network; the problem is a native way to keep time from the protocol's own activity. The pulse clock is the candidate. Open: the exact pulse function, the saturation threshold and span, the delay function's calibration and its hardware-advantage bound, and the interaction with the nodes that commit the roots. [Work on this problem.](https://github.com/nownto/nown/issues)

## 11. Nodes

The record outlives any single machine because many machines keep it. Each node holds a full copy, serves it, and can be checked against every other.

EXPLORE

At intervals the network commits a fingerprint of the whole record to a tick, and any copy can be checked against it, so a machine that quietly altered the past fails a check anyone can run. Checkability is solved arithmetic. Persistence is not.

A record no one is paid to keep has no one bound to keep it. Money solved this for itself by minting coin for the machines that guard it; Nown mints no coin and moves no money, so what pays a machine to hold the whole record and serve it for years is unsolved. It is an incentive problem, not a storage problem: disks are cheap, and reasons are not.

The candidate under discussion pays in the one thing the protocol mints. Node service becomes a dealing: a node pledges to hold the whole record, proves on challenge that it still has every part, checkable against the committed fingerprint, and earns standing for faithful service exactly as a key earns it by dealing well, taking a deduction if it goes dark. A receipt mechanism, borrowed with credit from Dover's Chronicle, would make each acceptance a checkable promise: a node that accepts an event returns a signed receipt naming the root it will commit under, inclusion is checkable against that root, and a dishonored receipt is proof. Beside the proving nodes, every client holding a small shard of the record would add a breadth no single loss can dent. None of this is settled, and the bet under it, that standing alone is wage enough for a storage network, is unproven.

CARD :: Keeping the record :: The record must stay whole and served with no company behind it and no coin to pay its keepers. The candidate makes node service a dealing paid in standing, with proof-of-holding as its oracle and receipts making every acceptance checkable. Open: the incentive itself, the proof and its frequency, the shard a client carries, and whether standing alone can pay for a storage network at all. [Work on this problem.](https://github.com/nownto/nown/issues)

## 12. The application layer

Everything a user ever touches is an application: the browser that renders a record, the filter that ranks keys, the metric that turns a history into one number. Applications read and interpret. The record and the karma stay one beneath them all.

EXPLORE

A Nown browser is a client that reads the one record and shows a user the slice he asks for. One weights recent dealing and forgets fast; another rewards long steady histories; a hiring application reads only the dealings that bear on work; a lender reads only debts paid. None can lie about what a key did, because the record beneath them is one, and every filter is client-side: the strictest browser and the laxest compute the same karma from the same history.

FIGURE one-record :: Two applications cut the same keys by different criteria. The record beneath them, and the karma, are one.

Karma DOT[^dot] is the worked example of an application metric, and its arithmetic is one division: the area under a key's karma curve divided by the span it covers, the mean height of the curve over the key's life. A fifty-year-old of poor judgment and a sharp twenty-year-old have both lived every one of their years; what parts them is what they did with them. DOT reads a key the same way, weighing what it packed into its time rather than how long the time has run.

FIGURE karma-dot :: Karma DOT, an application-layer metric: the area under a key's score divided by the blocks it has been alive.

Two consequences follow from the division. Climbing is quick: a burst of good dealing lifts a young key's mean fast. Holding is slow: the denominator never stops growing, and only fresh dealing keeps the mean from sagging, the way a business keeps its place only by continuing to serve. Idle time bleeds: every block a key sits idle adds nothing to the numerator and one more block to the denominator, so a key held in reserve thins for every block it waits, and generating a key early buys no seniority.

Read together, the total and the density answer different questions. A top total on an average density is the proven veteran: enormous lifetime volume at a low current tempo. A high density on a modest total is the sprinter: dense recent dealing, unproven at scale. A lender sizing an exposure reads the total, because a ceiling on risk is a ceiling on demonstrated volume; a hirer judging present competence reads the density; and the pair together tells the retired institution from the hot newcomer, which is why an application keeps both in view and lets the reader weigh them.

A gate is the application layer's own resolver, and it is an oracle only in a figurative sense. A context fixes the standing a use demands, and any key whose record clears the bar is read in: a role filled, access granted, a match made. Nothing is ruled, nothing is put at risk, and nothing touches the record; the gate reads and acts, and it resolves the moment it reads. A dealing that pays money out on a reading alone, a giveaway triggered at a stated standing, is possible and rare, and it is an application construct end to end.

One shape of problem recurs wherever strangers meet: a stranger must be trusted, misjudging him is costly, and the only party who can vouch for him is a silo that owns his reputation and can be gamed or bought. An employer reads a resume the applicant wrote and calls references the applicant chose, and one federal case uncovered thousands of purchased nursing diplomas, a third of whose buyers passed the licensing exam regardless. A buyer reads star ratings the platform owns and the seller can buy, and fake reviews are reckoned to sway on the order of a hundred and fifty billion dollars of spending a year. A lender prices a stranger's promise against a bureau that is central, gameable, and blank for tens of millions. Half of internet traffic is machines, and the day-old identities behind romance scams took billions in a year. Each is the same shape, and a karma browser answers them the same way: it issues no badge and grants no credential; it lets whoever must decide read an unerasable history, filtered to what he cares about.

An employer describes the standing a role demands: this much, in dealings of this kind, held this steadily. The browser finds the keys that clear it, and a candidate proves he is one by signing a fresh message with his private key; the signature beside the public record is proof of eligibility with no resume, no reference, and no school. The signature and the bar together are the gate the hiring context resolves on: no panel is called, and nothing is ruled.

A record of past conduct says nothing about a first dealing, so a genuine newcomer starts indistinguishable from a fresh fake. Cost and permanence raise the price of faking a history without making it impossible. The record is blind to harm nobody reports, and to the man who was reliable until the moment he was not. And a permanent public record of one's dealings is a thing to handle with care, which is why a person holds more than one key and shows a dealing only the standing it needs. Karma is built for dealings that repeat between strangers, where conduct adds up and the next counterparty reads it. A one-time deal, a private fact, a claim to be checked rather than a person to be trusted: for those, an application reads something else.

Each of these is the same protocol read through different criteria, and no one's permission is needed to build any of them.

CAROUSEL-START uses

CARD :: A dispute, settled :: Two strangers fund an escrow that commits, at funding, to every way it can end: the mutual close, and the outcomes a quorum may choose between. If the deal goes right they close together and no one else ever looks. If it goes wrong, the panel picks one of the outcomes they already fixed, the money moves along it, and both records carry the result. The money is never in anyone's hands but theirs.

CARD :: A worker, hired :: An employer describes the standing a role demands: this much, in dealings of this kind, held this steadily. Keys that clear the bar raise a hand, and a candidate proves he is one of them by signing a fresh message with his private key. The signature beside his record is proof of eligibility with no resume, no reference, no school.

CARD :: A degree, replaced :: A student studies under a working expert. The teaching is a dealing: the master is paid, and at the end he fixes a seal to the student's key under his own, putting his standing at risk on the student's competence. A false seal costs him what a failed dealing costs a voucher. The credential is a chain of people who put their names at risk, readable end to end.

CARD :: A fact, notarized :: Two people marry and want it on a record that outlives any registry. A translator swears a translation is faithful. A quorum reads the evidence, ratifies by majority, and the seal is written. Anyone can read both the fact and the standing behind it, with no office holding the paper and no notary holding the stamp.

CARD :: A loan, priced :: A lender reads the raw total of a key's karma to size what he is willing to have at risk, and its Karma DOT to judge how steadily it deals. No bureau scores the borrower, no file is missing, and the borrower's history cannot be wiped by opening a new account.

CARD :: A market, without ratings :: A marketplace reads the record instead of keeping stars. A seller's history follows him from every platform he ever sold on, and opening a new account resets nothing. The platform competes on its filter, not on the reputation it holds hostage.

CARD :: A firm, sold with its key :: A company's key carries its history, and its ownership is a quorum-ratified seal on that key. Selling the business is handing over the key and re-sealing to the buyer, so the chain of owners reads end to end, and proving who owns a firm is reading the last seal.

CARD :: A specialist panel :: A context writes slug eligibility into its pre-agreed terms, so a dispute over a weld draws stewards sealed as welders. The filter narrows the crowd a panel hides in, so the panel grows to match, and the base draw stays unfiltered beneath it.

CARD :: A human, told from a machine :: Years of real dealing are dear to fake and cheap to read. An application that wants accountable humans filters for keys whose history costs more to build than pretending pays. The protocol prices pretending and bans no one.

CAROUSEL-END

Dover's Chronicle is a protocol for costly public orientation on the web: a participant publishes a signed judgment toward or away from any subject, priced by provable sacrifice, and nodes batch the events, commit them, and publish the record for anyone to read. Chronicle records what people paid to say; Nown records what happened between people. The two are layers, impression and consequence, and they meet without either bending. The cheapest integration is a naming convention: a Nown key, even a single dealing or verdict, can be a Chronicle subject, so a key carries two independent axes, what it did and what many paid to say about it, and an application reads both without touching either protocol.

Value flows the other way as well. Chronicle's reputation algorithms weigh opinion by the standing of whoever paid to voice it, and opinion is all they have to weigh; Nown's ruled outcomes are ground truth those algorithms can anchor to. A subject Chronicle shows as contested is a fact in want of a ruling, and a drawn panel is built for exactly that. The boundary holds by design: Chronicle permits unilateral judgment about anyone, priced in sacrifice; Nown admits no mark without a dealing or a countersignature.

A protocol proves itself in a client, and the smallest useful one is a draft under work, non-normative from its first line: the record and the rules of reading are the only things clients must share. It does eight things.

- Holds keys: generates keypairs, any number, and keeps the private halves where only their holder can reach them.
- Verifies what it reads: syncs the committed roots, checks the record against them, and carries a shard of it if the storage design settles on one.
- Reads any key: computes karma and the metrics over it, Karma DOT first, and shows the history, the seals, and the voiding pairs, for any public key it is given.
- Opens and joins dealings: writes a context's terms, the outcomes, the oracle, the quorum's moment, the deadlines, the deposits, and steps into one under its holder's key.
- Attests: signs a closing, and applies the context's silence rule when the window runs out.
- Disputes: invokes the quorum path, posts evidence inside the window, and settles automatically on the verdict, since the ruling is public and the paths are pre-signed.
- Sits as a steward: watches the calls, shows the preview, takes a seat anonymously, casts the ballot, and sweeps the bond and the fee share when the verdict lands, all without exposing its holder in any context.
- Seals: issues a seal with the countersignature flow, accepts or declines one, and displays what others carry.

## Closing

Trust between strangers is built from three parts: a history, a way to read it, and a price for breaking a word. Every keeper that has supplied them, guild, court, bank, platform, owned the history it kept, and owning the history made it the judge of everyone in it. Nown supplies the same parts and no keeper: a record held by everyone, a score any reader computes, a verdict strangers reach and no one overturns, a price paid in standing that was earned at risk and is lost the same way. A man who deals well under it carries his good name in his own pocket, to any market, under any name or none. His word is worth exactly what his record says it is.

[Read the protocol in the whitepaper.](nown-whitepaper.html) · [Work on the open problems on GitHub.](https://github.com/nownto/nown/issues)

## References

1. J. R. Douceur. The Sybil Attack. IPTPS, 2002.
2. E. J. Friedman, P. Resnick. The Social Cost of Cheap Pseudonyms. Journal of Economics and Management Strategy, 2001.
3. S. Micali, M. O. Rabin, S. P. Vadhan. Verifiable Random Functions. FOCS, 1999.
4. C. Komlo, I. Goldberg. FROST: Flexible Round-Optimized Schnorr Threshold Signatures. SAC, 2020.
5. D. Boneh, J. Bonneau, B. Bunz, B. Fisch. Verifiable Delay Functions. CRYPTO, 2018.
6. T. Dryja. Discreet Log Contracts. MIT Digital Currency Initiative (manuscript), 2017.
7. P. R. Zimmermann. PGP User's Guide, Volume I: Essential Topics. Version 2.6.2. Phil's Pretty Good Software, 1994.
8. P. Zimmermann, J. Callas. The Evolution of PGP's Web of Trust. In Beautiful Security, O'Reilly Media, 2009.
9. J. Callas, L. Donnerhacke, H. Finney, D. Shaw, R. Thayer. OpenPGP Message Format. RFC 4880. IETF, 2007.
10. E. Hughes. A Cypherpunk's Manifesto. 1993 (essay, activism.net).
11. L. Dover. Chronicle: An Open Protocol for Public Trust and Accountability on the Web. Cartographers Guild, https://chronicle-network.org (accessed 2026). Related work.
12. U.S. Department of Justice. Operation Nightingale: fraudulent nursing diploma scheme (7,600 diplomas/transcripts). USAO Southern District of Florida, 2023.
13. World Economic Forum. Fake online reviews are a $152 billion problem. 2021.
14. Imperva. 2024 Bad Bot Report (bots 49.6% of internet traffic in 2023). 2024.
15. Consumer Financial Protection Bureau. Data Point: Credit Invisibles (26M credit-invisible, ~45M unscorable). 2015.
16. Federal Bureau of Investigation, IC3. 2024 Internet Crime Report ($16.6B losses; $5.8B relationship-investment fraud). 2025.

[^key]: A keypair: two matched numbers. The private one is a secret only its holder knows, used to sign; the public one is shared and lets anyone check those signatures. Holding the private key is owning everything the key carries, its history and its standing.
[^ring]: A ring signature is a signature produced with one private key out of a named set of public keys, verifiable against the whole set. It proves that some member of the set signed, and gives the verifier no way to tell which member. Invented for leaking a secret credibly without identifying the leaker; used here so a steward can prove he was drawn without ever being named.
[^vdf]: A verifiable delay function is a computation that takes a set amount of sequential work to perform, cannot be sped up by running it on more machines, and produces a proof that anyone can check in an instant. It turns elapsed time into something provable without asking a clock anyone owns.
[^pgp]: Pretty Good Privacy, Phil Zimmermann's 1991 email-encryption software. Its web of trust let each user judge a key's authenticity from signatures collected from other people, with no central authority, on a good-enough rather than perfect standard.
[^web]: Zimmermann, PGP User's Guide, Volume I, 1994.
