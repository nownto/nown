# NOWN — ARCHITECTURE

**This document is law.** Written 2026-07-20 from Niko's answers to the architect
21-question protocol. When any other document — [[MASTER-DESIGN]], [[WHITEPAPER]],
[[ARTICLE]], site copy, wiki — conflicts with this one, this one wins and the other is a
bug. Every session reads this file first, in full. When a decision changes, this file is
updated in the same session, with a decision-log entry.

---

## 0. What is Nown? — CANONICAL DEFINITION (LAW; changes ONLY on Niko's explicit say-so)

The protocol as it is. Every other document conforms to this one; where any of them conflicts, this wins
and the other is a bug. Rewritten clean on 2026-07-29 after four rounds in which Niko corrected the
assistant's model of his own protocol. The dated ruling history that produced this text lives in §7, and
the text this replaced is kept whole at `legacy/ARCHITECTURE-section0-pre-2026-07-29.md`. Amended on
2026-10-13 to carry Niko's rulings, logged in [[DECISIONS]]. The text before the amendment is kept whole
at `legacy/ARCHITECTURE-section0-pre-2026-10-13.md`.

**Nown is a karma keep.** That sentence is the whole of it, and every line below is what it takes to
mean it.

**Keys.** A person acts under a public/private keypair. The public half is the account others know and the
anchor of everything the key carries; it is not a name and it proves nothing about who holds it. The
private half proves control without being revealed. A key is property: kept, lent, or sold, and whoever
holds the private half holds everything the key carries. A sale hands over control and cannot take control
back from the seller. A person may hold any number of keys. A key lost is gone, and no party exists that
could restore it.

**The Record.** One public, append-only, permanent record. Independent nodes hold and verify it. Ordered
by block time, a public clock no participant controls. Anyone may verify it. **It holds marks down and
seals. Nothing else, ever.** No data about a dealing is public: not its terms, not the outcomes it fixed,
not its oracle, not its deadlines, not its fee, not the evidence, not the ballots, not who dealt with
whom. A ruling against a key lands as one mark down. Privacy is therefore structural rather than a policy,
and working out from patterns and timing which keys dealt together is an application-layer exercise the
protocol neither offers nor prevents. A ruling for a key leaves it a receipt, signed by a counterparty who
is not that key, which the key carries and shows to whom it chooses.

**Karma.** A key's score, tied to the key and to no platform, computed by every reader from his own
dealings, the receipts shown to him, and the record. **Karma is not fractionable**: every receipt a reader
credits counts one up, every mark down counts one down for every reader, and a key's karma is the sum.
There is **no limit in either direction**, and a key whose downward marks outnumber the receipts a reader
credits carries a score below zero for him. A fresh key is at zero. Only an event moves it; time alone
never does. Karma is **minted, never transferred**: a receipt is signed or a mark is written, nothing
moves from one key to another, and karma is never staked, escrowed, or lent.

**The sybil bound.** A reader credits a receipt only if his own dealings reach the key that signed it. A
key his dealings do not reach **confers nothing**. Two empty keys dealing only with each other therefore
earn no credit with any other reader, however often they deal. This is the whole of the defense and it
needs no other.

**The karma entry.** A mark is valid on a zero-knowledge proof that a valid counterparty, who is not the
marked key, co-signed the dealing. A mark down also proves that the dealing was ruled against that key.
The counterparty is never named.

**Dealings.** A dealing is any interaction requiring an element of trust between strangers, and it is the
only kind of entry there is. Everything it can do is agreed by both keys before it opens: what it can
resolve to, who rules it, whether a quorum may be called and when. It stays open until it closes, by
attestation, by timeout, or by a quorum ruling, and the writing is **one touch** at close. Its rulings are
polar and there are exactly **three**: up for both, or up for one and down for the other, either way
round. There is no ruling where both fall and no fourth state. **A deadline that passes with neither
attestation nor verdict closes the dealing as up for both**, which is where a dealing that simply went
well arrives; the timeout is not an outcome of its own. Who decides is a separate question from how it
ends.

**Oracles.** An oracle supplies the fact a dealing depends on, and there are two: the parties attesting,
or a quorum ruling. The record admits no outside authority; a use that needs one belongs to a fork.
Reading a key's karma and acting on it is an **application-layer gate**, an oracle only figuratively: it
rules nothing and writes nothing. A panel asked to attest something that fixed no outcomes is a
**witness**: it reports, and nothing turns on it.

**Quorums.** A panel of strangers of high karma as both parties read it, called at random for one case,
each free to answer or decline. **The quorum is a cooperative.** The oracle side is the 100% aggregate of
all stewards, and that one side makes a dealing with **each steward separately**, so every steward deals
with a part of himself, one share in the total size of the quorum, as a member deals with the cooperative
he belongs to. There are as many dealings as there are seats. A seat settles in money alone and yields no
receipt.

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
it is a bookkeeping mark, not a transfer. Its karma reaches a reader as the receipt its dealing leaves,
signed by the issuer. Nothing bounds issuance and nothing needs to: a school certifying thousands is
judged by its graduates. What a seal should carry, and how templates become standard, is open and will be
settled by what the market does with it.

**Block time and randomness, two different objects.** **Block time** is the borrowed clock, kept by
globally verified proof of work; there is no other block time. **Pulse time** is the clock Nown would keep
from its own activity, later. Separately, Nown derives **network entropy from the action of the protocol**
and uses it wherever the protocol needs randomness: the call, the dropped seat, and whatever comes next.
Both bootstrap the same way, on an established outside source, and both switch to the native one at a
threshold nobody has yet established. The two are never to be conflated.

**Application layer.** Everything a user touches. Every conforming application computes the same karma for
the same reader from the same record and receipts; what an application decides is what to show, what to
filter, what bar to set, and what to compute on top. **Karma DOT** lives here, the example metric: a key's
score over its age plus a settling constant. So do gates, seal templates, the quorum call, the reference
client, and any reading of patterns the record does not itself offer. Client-side rules never change the
record or the karma beneath. **The bar for the whole design (Niko):** the question is not how something
will be used, but how to make the base protocol so useful the applications write themselves.

**Consent and consequence (LAW).** *"Everything that gets written to the key has to come from consent and
consequence."* Nothing lands on a key that its holder did not agree to carry: a dealing he opened, a seal
he countersigned, or the consequence of one of those.

**Agreed constraints (LAW).** The protocol takes custody of nothing. A quorum may choose only between
outcomes agreed before a dealing, never a third and never redirecting funds. The majority verdict is final
within a block-time deadline. The base protocol accepts no external authority as an oracle. Vouching does
not exist. Karma is never staked. The steward is never identifiable. Nown owns no escrow: it supplies the
verdict, and any escrow service may implement it as a resolver. Filters, thresholds, rankings and
presentation belong to the application layer. Open problems are in §6 and are never presented as built.

---

## 1. Identity — what Nown is (the confirmed mirror, corrections verbatim)

Nown is **portable reputation for sovereign individuals** — the quintessential bond
between strangers, reinvented. It is NOT a trade-dispute platform; dispute resolution is
one obvious example use and the origin of the idea, never the definition.

**Karma is the product**: proof of conduct you own. It is a **density of good dealing over time**, the
default unit being **Karma DOT** (delta over time). The span of time is real and counts in the figure;
what counts for nothing is seniority by itself. A key that has existed for years and done little is worth
little; a dumb fifty-year-old and a smart twenty-year-old. Conduct over the span is everything. Karma is
**computed by every reader from the record**, not a balance stored on or controlled by the key. **Karma
is not fractionable**: a dealing writes one mark, in one direction or the other, and a key's karma is the
sum of its marks (§0; aligned 2026-10-05, old text in `legacy/drift-fixes-2026-10-05/`). (Superseded
2026-10-13, [[DECISIONS]]: karma is computed by every reader from his own dealings, the receipts shown to
him, and the record; every receipt a reader credits counts one up, every mark down counts one down for
every reader, and a key's karma is the sum, §0.) Impossible to buy
outright, readable by anyone, owned by no platform, held under a key that is yours to keep or sell. You are
judged by your **merits, not your certificates; by peers, not gatekeepers**. NOWN = "known to": what are
you known to do, what are you known for, what work do you stand behind.

**Trust, action, consequence (Niko, verbatim in substance):** the verdict is not
consequential because money moves on it. It is consequential because **every action is
costly, and acting against the civilization is very expensive — monetarily,
reputationally, or otherwise**. You are free to do what you want, but you inextricably
carry the consequences, whether they are hidden to you or not. Nown makes the
consequences **visible**.

**Privacy model:** public karma lives inside the confines of privacy — everyone may
**selectively reveal** the karma profiles they want. Anyone can hold an **unlimited
number of karma keys/profiles** (creation costs next to nothing, by design: what is hard is accumulating
karma and holding it, never opening a key); sensitive
one-time dealings can ride a throwaway key. Whoever chooses to deal with an anonymous
profile does so knowing the risks and the possible consequences if it goes wrong.

**The philosophy of judgment (Niko, Q10 — law for every review and rewrite):** the
protocol does not promise truth. It promises the correct verdict **according to
evidence, without prejudice or a possibility of corruption**. (Scoped 2026-10-13 on Niko's click: a
promise to pay the seats that open one outcome if it loses is a possibility of corruption the capture bound
does not price; it is stated open, §6.18.) Evidence can be faked — it
is every day, in highly held courts; the issue is not solvable and is **tolerated**.
A steward may be having a bad day, be under the influence, coerced, or plain stupid —
Nown accommodates human authenticity and promotes it to a key element of all human
action, where trust is always a scarce commodity. **Perfect is the worst enemy of
functional.** Parts of the protocol that "cannot be fixed" because humans are imperfect
SHOULD NOT be fixed; attacking them leads to Minority-Report-style thinking. Crime,
stupidity, and human action we hate must be tolerated — **but every action must have a
consequence**. Nown brings consequence back into a world of infinite subsidies, rampant
corruption, and distaste for accountability. **Nown is commoditizing trust.** (This is
the seed of the article's opening — make it rousing.)

Reach: Bitcoin is the only truly decentralized money, so it is the only option for truly
permissionless, unstoppable settlement — but nothing stops a **fiat/centralized rail from
adopting Nown as its conflict resolver**. Karma is monetizable trust; the resolution
protocol provides an **oracle statement of what protocol adopters hold in esteem**.
Decentralized trust is applicable anywhere. A civilization without trust is a band of
thieves and lawyers.

## 2. The protocol as it actually is (living basis — keep this correct; Niko 2026-07-21)

This is the mechanism, corrected. When prose drifts from this, the prose is the bug. The method throughout
is the **David rule**: take away everything that is not Nown until only Nown remains. Most "problems" the
assistant keeps inventing are not Nown's to solve.

**The key.** A person acts under a keypair. The public half is the visible account others know it by and
the anchor of everything the key carries; it is not a name (a name may be appended, never by default), and
it proves nothing about who holds it (§0 Keys). The private half proves control and ownership. Nown is about trust, not identity. A key is
property (keep, sell, transfer). Anyone can create any number of keys at any time; we cannot and do not
stop that. Extra keys have **rapidly declining marginal utility** — a person wants a few (a public key, a
private main key, maybe a business key like a LinkedIn profile, maybe an anonymous key for sensitive
dealings). A double life is possible and, as in meatspace, **costly**; Nown is what makes it costly in
cyberspace. The main benefit is a **provable, permanent, sovereign identity**. Side effect: bot and sybil
behavior is easy to filter out of a real human graph, so any app can screen it without the protocol
banning anything.

**The record.** One public, append-only, permanent record, the monolith of truth. It holds marks down and
seals. Nothing else, ever (§0, 2026-10-13). Tamper-proof without a company via the **timechain tether**
(borrow bitcoin's proof-of-work permanence, and its blocks as the shared clock). Coarse blocks are enough;
per-second time is client-side presentation.

**Karma DOT, the product.** Karma is the score; **Karma DOT** is its density over time, delta over time.
**Math (CORRECTED 2026-07-25, APPROVED by Niko 2026-07-25.b): DOT = a key's karma score ÷ the blocks it has been
alive.** The earlier "mean of the key's karma curve = area under the curve ÷ time alive" is RETIRED as
mathematically inconsistent with the idle-erodes property Niko wants: under the area/mean reading an idle
block at a positive score ADDS area, so for any key whose current score exceeds its lifetime mean (the
normal climbing key) idling RAISES the mean, the opposite of erosion. Plain score ÷ age is the one
formulation under which every stated consequence holds, and it is what the whitepaper already carried in
three places. Under it: a fresh burst lifts a young key fast (small denominator), holding is hard (the
denominator never stops growing), **idle time actively erodes DOT** (score fixed ÷ growing age falls), the
longer a key sits the lower it goes. So **seniority by itself is worth nothing**, **sustained dealing is the strongest signal** (quick to
climb from zero, hard to hold), and **there is no banking a key**: pre-generating one and holding it in
reserve gives zero benefit, and once a reader can date it, every idle block quietly costs it DOT. This is
the opposite of hoarding, and it is what a portable reputation should do. A key with no mark down and no
seal has no entry on the record, so how a reader dates it is open (§6.21). Karma is **computed by every
reader from his own dealings, the receipts shown to him, and the record** (§0, 2026-10-13). The base
protocol fixes the **default Karma-DOT metrics**; browsers filter on top; more defaults added over time.
See the article's DOT figure.

**Fresh keys are ZERO, and minting happens through dealing.** A brand-new key holds **nothing**, worthless
like an address that has never been used. No starting seed, not even near-zero (Niko corrected my earlier
"small seed" AND my earlier "never minted"; both were wrong). Karma is **minted by dealing**: when a
dealing closes, a ruling against a key lands as one mark down, and a ruling for a key leaves it a receipt,
signed by a counterparty who is not that key (§0, 2026-10-13). So nothing is locked to first-movers, and
there is no free handout at birth. Because a key with no history is
indistinguishable from any other empty key, an unused key is invisible, like an unused address. A browser
that reads the record alone sees a key once it carries a mark down or a seal; the rest of its history
reaches a reader as the receipts it shows him.

**A mark is a mark (2026-07-29, and this replaces every earlier amount rule).** Karma is **not
fractionable**, so there is no amount, no rate, no percentage, no band and no ladder. Nothing sizes a
mark: not the counterparty's karma, not the sum at stake, not a judgment of what the dealing was worth.
**We CANNOT measure the worth of a dealing** (Niko, HARD PROBLEM): value is subjective, the same exchange
is precious to one and trifling to another, and even a money price is only what two agreed. A protocol
that scaled a mark by value would be publishing a number nobody can compute, and sizing it from the
counterparty has the same defect one step removed. What the protocol can observe is that a dealing closed
and how it was ruled. A ruling against a key lands as one mark down. Every receipt a reader credits counts
one up, every mark down counts one down for every reader, and a key's karma is the sum (§0, 2026-10-13).
(The dead text is preserved in
`legacy/ARCHITECTURE-body-pre-2026-07-30.md`.)

**The sybil bound (rewritten 2026-10-13: the zero rule moved from the record to the reader).** A reader
credits a receipt only if his own dealings reach the key that signed it. A key his dealings do not reach
**confers nothing**. Two empty keys dealing only with each other therefore earn no credit with any other
reader, however often they deal. A thousand keys dealing only among themselves earn none with a reader
whose dealings reach none of them. A newcomer climbs with a reader by dealing with keys that reader's dealings reach. Each reader's own key is
his genesis, so nothing is injected at launch (§6.1, dissolved). A reader who has dealt with no one reads
every key at zero apart from its marks down (§6.22). Old text: `legacy/ARCHITECTURE-body-pre-2026-10-13.md`.

**Truth is the verdict — we do not police "fakes."** Whether a dealing was "real" or a party "lied" is
**subjective**, and Nown makes no claim about the truth of the world. It **defines** the outcome through the
oracle a context chose (the two parties, or a quorum), and **that verdict is its only truth**.
Users may play a deal however they like, by any means; their incentives are their own business, not an
interesting problem to solve. A "fixed" or fraudulent trade that the counterparty accepts, or that a quorum
rules for, is **true for Nown**, because the oracle said so and no higher court exists. What the protocol
does is make **losing costly** (a permanent mark down), so
dealing well is the paying strategy without anyone judging the players' hearts. There is NO "authenticity
oracle problem" and NO fraud detector; that framing was wrong.

**The flow (rewritten 2026-07-29; again 2026-10-13).** A dealing's rulings are polar and there are exactly
**three**: up for both, or up for one and down for the other, either way round. The writing is **one
touch** at close. A ruling against a key lands as one mark down. A ruling for a key leaves it a receipt, signed by a
counterparty who is not that key, which the key carries and shows to whom it chooses; receipts are never on
the record. A deadline that passes with neither attestation nor verdict closes the dealing as up for both,
so a timeout leaves each key a receipt. No third key is touched (2026-07-28: vouching retired), and there
is **no limit in either direction**: a key whose downward marks outnumber the receipts a reader credits
carries a score below zero for him, and a key that has dealt well for years can carry a large one. Nothing
is staked by anyone. Karma handed out for free is worthless (a ring would hand it to itself), so a bare
assertion moves nothing, and a reader credits a receipt only if his own dealings reach the key that signed
it. Old text: `legacy/ARCHITECTURE-body-pre-2026-10-13.md`.

**Clustering is natural, not an attack.** People and firms deal within their own circles; a corporation
deals within itself constantly. Banding together to attain more is the cornerstone of civilization, and
karma must respond to that natural growth, not fight it. There is **no "closed-ring problem."**

**Seals (name CONFIRMED by Niko) + corporate keys.** A **seal** is any permanent (or termed) fixture bolted
onto a key that travels with it on the record: a credential, a badge of honor, a certification, a membership
or **season ticket**, or a company's ownership record. **The key's history is what it did; its seals are
what others have certified about it.** A seal is granted through an oracle (a signer who answers for it
with his own karma, or a quorum that ratifies), so a seal a panel denies costs the sealer like a failed
dealing. **A seal MINTS karma from nothing** (Niko, 2026-07-29): it is a bookkeeping mark, and it moves
nothing from one key to another. Its karma reaches a reader as the receipt its dealing leaves, signed by the
issuer (§0, 2026-10-13), so a reader credits it only if his dealings reach the issuer. **No cap on either
side, and none needed** (Niko, 2026-07-24 and 2026-07-29, superseding both the receiver-cap and the issuer-weight
framings): nothing bounds issuance, because a school that certifies thousands is read through the
graduates it certified, and issuing carelessly makes the seal mean what careless issue means. The supply
of seals is bounded by the reputation of the people issuing them. What stays open is the READING: how an
application weighs many seals from few issuers, and label convergence (§6.4). Some seals are permanent (a
degree), some lapse (a season ticket). A company is NOT
"just a key": a human with authority to bind the firm **creates** a key for it; that key **is** the firm's
reputation and travels with control of the firm. Ownership is a quorum-ratified seal on the key; transfer =
hand over the key + re-seal to the buyer; a share is a fractional ownership seal (a cap table on the key);
disputes go to a quorum. Exact binding + seal rate/price + ownership-dispute construction: OPEN (§6). Full
article section written (ARTICLE §16).

**Where the record lives.** The timechain keeps the record honest and ordered but does NOT hold it (far too
much data). The record itself lives on a **network of nodes**, each keeping a copy and serving it, so there
is no central store and no single point of loss; the timechain anchors it (periodic fingerprint committed
to a block) so no node can quietly rewrite the past. **Paying the nodes — CANDIDATE, not spec** (Niko, 2026-07-24, demoting the earlier "approved hybrid": the
two-layer design is NOT in the spec and must never be presented as settled; the WP states only that nodes
hold and serve the record). The storage question is an INCENTIVE problem, not a protocol or storage one:
disks are cheap, reasons are not. The candidate under discussion (ARTICLE §12 explore, labeled candidate):
node service as a dealing paid in karma: a node pledges the whole record, proves on challenge it still
holds every part against the committed fingerprint, earns a receipt for faithful service, takes a mark
down for going dark; signed acknowledgments, borrowed from Chronicle, make each acceptance checkable; clients
may hold shards for breadth. The BET (unproven): karma alone can pay for a storage network. OPEN: the
incentive itself, the proof, its frequency, the shard, the handoff (§6).

**The oracle.** Something decides whether a dealing succeeded. On the main net there are TWO oracles and
no more: the parties attest, or a **quorum** judges. Reading karma is an application-layer gate, never an
oracle (corrected 2026-07-26; the third oracle died on 2026-07-24 and this line survived it). A **trusted or outside oracle
is NOT allowed on the main net** — a corruptible party would dilute the very trust karma exists to produce.
A use case that needs a changeable or trusted oracle is a **fork** (below), never the main net.

**The quorum — a majority-vote guessing game, nothing more.** A panel called at random, anonymous, voting
in secret; the **majority answer wins**; nothing else. We do **not** detect collusion. We make collusion
**infeasible by cost**: the quorum's **size and entropy scale with the network**, so swinging enough
stewards becomes practically impossible as the network grows. (Scoped 2026-10-13 on Niko's click: this prices
collusion by holding keys; a promise to pay the seats that open one outcome if it loses needs no seat and is
stated open, §6.18.) **If a count is not reached** (a stall or
grief), the answer is to **grow the quorum** (more entropy, harder to capture), up to a **limit derived
from network size** — a bigger network fields larger, smarter quorums. That limit is an OPEN parameter (§7).

**Forks vs. views — two different things the assistant kept confusing.** (1) **Views/browsers** are
entirely **client-side**, built from the same spec, reading the one record and the receipts shown to their
reader; they extract different filters and views, but the protocol and the record are one. This is what
"read karma however you like" means.
(2) A **fork** is a **separate** Nown network with different rules (e.g. one that permits a trusted or
changeable oracle) for a specific use case, a different web of trust, viable only if it gathers enough
users. "More than one Nown in its entirety" as separate protocols was wrong: one protocol, many client
views, and optional separate forks.

**PGT — pretty good trust.** By honest analogy to PGP's pretty good privacy: usable, decentralized,
good-enough trust, computed by each reader, never perfect. Enough for human action.

**Not Nown's problems (the David rule).** Nown does not care how rich or patient you are; money and free
time are not the protocol's business, and a key that deals more or bigger and so grows faster is correct,
not a bug. Nown does not stop spam or bots (it makes them not worth it and lets any app filter them). Nown
does not verify the person behind a key. Nown does not certify that a dealing was authentic. Each is left
alone on purpose; solving it would be building something that is not Nown.

## 3. The 21 answers — the architect snapshot (2026-07-20; superseded where §2 corrects it)

| # | Question | Niko's answer |
|---|---|---|
| 1 | What is Nown? | **Bigger than both** trust + judgment: portable reputation for sovereign individuals; use cases endless; P2P trading just the obvious origin. "Stop being stuck in the dispute-resolution case." |
| 2 | The product? | **Karma is the product**; dispute resolution is one use of it (WP §2 stands). |
| 3 | First user / wedge? | **Bitcoin circular economies** — communities already trading P2P, culturally aligned. |
| 4 | Success in 5y? | **Live network with real disputes settling** + karma read by third parties — plus the reputation-first lesson above. |
| 5 | Rename karma? | **Keep karma.** (renown/nown noted as candidates if it ever polarizes — [[PIPELINE]] PARKED.) |
| 6 | Locked mechanisms? | **Everything is revisable on demonstrated proof.** Principles (burn-conservation, no endorsement, no token, no company, no earning model, quorum never custodies, tenure) are strong defaults, not dogma — they fall only to proof, and only on Niko's word. |
| 7 | Finality? | **True finality everywhere.** No appeal on funds AND no retrospective review/overturn of the record. Correlated-error slashing must work without a second look. The review/overturn machinery is CUT (archived, [[PIPELINE]] PAST). |
| 8 | Steward pay? | **Pay must clear the cost of honest reading, including risk.** The anti-farming inequality gets its defense elsewhere (decay priced against gross pay, eligibility burn as the farming tax). |
| 9 | The rail? | **Bitcoin-shaped**: designed concretely against the only truly decentralized money; papers keep the functional register. AND Nown serves centralized rails as an adopted conflict-resolution oracle — decentralized trust is applicable anywhere. Open question he flagged: make trustworthiness mathematically irrefutable AND compelling to normal people, who adopt nothing without a clear incentive. |
| 10 | Evidence scope? | **All evidence, humans judge, imperfection tolerated** (full philosophy in §1). No "checkable-only" gate. Fake evidence is a tolerated imperfection, as in every court, priced by the design — not engineered away. |
| 11 | Karma surfaces to name? | **All four**: gated access & standing · credit & counterparty pricing · work & hiring (nown for your work) · governance/stewardship eligibility (never vote weight). |
| 12 | Chronicle Network? | **Article carries the full adoption/interop treatment; whitepaper regains the Chronicle reference** (+ one adoption line where it earns its place). Zero-loss restoration from legacy v0.4. |
| 13 | WP length? | **Bitcoin-length stays law** (~4k words). Depth belongs to the article. |
| 14 | Versioning? | **Stays v0.1 until Niko says release.** Only from that moment is the editing history shown in GitHub. No public version bumps or history before his word. |
| 15 | Article disposition? | **Publish when hardened** — once review fixes are integrated and sims are honest. The full construction is the credibility engine. |
| 16 | Sims mandate? | **Rebuild every sim against the post-rewrite spec** (burn-conservation ledger, real exposure multiple, live anchors, claims weakened to what the toy proves), then they ship with the article. *(SUPERSEDED 2026-07-21: sims FROZEN out of v0.1; the model is density-flow, not burn-conservation. Any future rebuild follows [[karma-flow]] + the majority-vote quorum, see decision log.)* |
| 17 | Pipeline ledger? | **PIPELINE.md at root, seeded now** — ACTIVE/PARKED/PAST, maintained every session per the librarian law. |
| 18 | Bible home? | **This file.** MASTER-DESIGN.md remains the operational map (site, ops, section index), subordinate to it. |
| 19 | Review-findings intake? | **All 65 confirmed findings integrated in ONE pass** — the definitive rewrite lands complete (each finding first re-judged against §1's tolerated-imperfection law: some "flaws" are design). |
| 20 | Open parameters? | **The article derives a defensible default for every parameter** (with reasoning + the inequality it must satisfy); whitepaper states principles only; defaults are v1 proposals, not law. |
| 21 | The mirror? | Confirmed with the consequence + privacy corrections now folded into §1. |

## 4. Standing constraints (strong defaults — revisable only on proof, only by Niko's word)

No token · no company · no protocol earning model · **true finality** (no appeal, no retrospective review) ·
quorum never custodies funds · stewards hold all per-case power · **the quorum is a plain majority-vote
guessing game** (called at random, committed then revealed ballots, majority wins; no sealed-tally, peer-prediction,
correlated-error, or vote-changing machinery) · **collusion is made infeasible by cost, never detected**:
quorum size and entropy scale with network size, and a stalled count is answered by a larger quorum (this prices
collusion by holding keys; a promise to the seats is stated open, §6.18, 2026-10-13) ·
**karma computed by every reader from his own dealings, the receipts shown to him, and the record, with
Karma DOT as its density, measured against block time**; the base protocol fixes the default DOT metrics and
any browser filters as it likes · **a mark is a mark** (karma is not fractionable, no limit in either
direction) and **a reader credits a receipt only if his own dealings reach the key that signed it** (§0,
2026-10-13; it replaces the zero rule); **no vouch object at all** (2026-07-28: karma moves on a ruling
between the two keys, and nothing else moves it; narrowed 2026-10-13 to what is written, since a reader's
own dealings change what he credits) ·
**authenticity of a dealing is not policed** (it is subjective); faking is made too expensive, never
detected · **clustering / inside-dealing is natural and allowed**, not an attack · a **trusted or outside
oracle is forbidden on the main net** and lives only in a fork · **one protocol, many client-side views**;
separate **forks** for use cases that need different rules · whitepaper a-priori, bitcoin-length, register
per [[MASTER-DESIGN]] §2 · everything public domain (Unlicense) · **zero-loss** (nothing deleted; cuts land
in their designated home the same session; [[PIPELINE]] records every state change) · merge = deploy, only
on Niko's explicit word · paper stays v0.1 until Niko calls release · **the steward is
NEVER identifiable, in any context** (Niko, 2026-07-23: "nothing about the steward can be visible. the
whole system falls apart if the stewards can be identifiable in any context. this is a hard rule.
otherwise the quorum of strangers is just theatre") · **Nown owns no escrow**: the protocol supplies the
verdict, and any escrow system or service may implement Nown as its resolver; the 2-of-2 construction in
the papers is the reference construction, never the protocol · **a quorum seat is a dealing** (approved
2026-07-23): the steward deals service, posts his bond, and the verdict is the oracle for that dealing
exactly as for the parties' — matching the majority returns the bond with a **bounty** from the fee
plus **a share of the forfeited bonds**, and a miss or a silence **forfeits the bond to the seats that
matched** (2026-07-30, superseding the 2026-07-26 "forfeits to the party who posted the fee"); the seat
settles in money alone and yields no receipt, and nothing about it is written to the steward's key
(2026-07-26 and 2026-10-12, §0 Quorums) · **silence = forfeit**: a steward who does not reveal inside the reveal window
loses his bond exactly as a wrong one does, so either you join to be right or you do not join at all, and
the bond is priced to make that real.

## 5. Document map (single source of truth per surface)

- **ARCHITECTURE.md** — law (this file).
- **[[WHITEPAPER]]** — the normative public paper, bitcoin-length, v0.1 until release.
- **[[ARTICLE]]** — the **Collaborative research paper**, mirrored 1:1 to the whitepaper's
  sections (Niko, 2026-07-24). Each section opens with a short original intro and expands
  into a **"Dive deeper"** disclosure carrying the reasoning, uses, and open problems of THAT
  section; only the Abstract is injected from the whitepaper by compose-article.py, so the
  section intros are hand-written and must be checked against the paper by hand. Open-problem
  cards live with their sections. Nothing cut from the paper may fail to land here.
- **[[MASTER-DESIGN]]** — operational map: register rules, site architecture, ops,
  decision log. Subordinate to this file.
- **[[PIPELINE]]** — the idea ledger: ACTIVE / PARKED / PAST.
- **wiki/** — one node per concept, wikilinked; the graph is the brain.
- Renders: nown-whitepaper.html + .pdf and nown-article.html are generated from the md
  sources via the build tooling — three renderings of one text, never hand-drifted.

## 5b. Reference constructions (PROPOSED, under discussion — not law until Niko rules)

Working designs from the 2026-07-22/23 construction discussion ([[EDITORIAL-WP]] has the Q&A map). Each is
the current best candidate, revised to Niko's rulings; none is settled protocol. The papers may present
only what §0 and §4 make law; these live in the ARTICLE as the collaborative research frontier.

- **Escrow paths (SIMPLIFIED 2026-07-26, Niko: enforcement by consequence; NARROWED 2026-10-13, F5: a refusal writes no further mark).** The adaptor construction is
  DROPPED. Its keystone could not be closed: each path was locked to an adaptor point committed at funding,
  and at funding the panel does not exist, so no one can hold the secret behind it. What replaces it needs
  no new primitive. The two traders hold the money in a 2-of-2 of their own with every ending fixed at
  funding, the verdict reaches the parties, and signing the ruled path is the last act of the dealing.
  (CORRECTED 2026-07-30: the verdict is NOT on the record. The record holds karma marks and seals (marks
  down and seals since 2026-10-13), so the parties learn the verdict through the case, never by reading it
  off the record.)
  (CORRECTED 2026-10-13, finding F5 of [[redesign-2026-10-06]]: no ruled path can carry both signatures
  from funding, because a path both traders signed in advance could be broadcast with no verdict. The ruled
  path moves the money only when both sign it after the verdict, and the timeout path moves it when either
  does not. That path is fixed at funding and cannot see the verdict, so whatever split between the two
  traders it fixes, one of them can gain at least half of what the ruling moves by refusing to sign a ruled
  path that goes against him, at the price of a wait both share. A refusal writes no further mark, since
  the writing is one touch at close.) Nown owns no escrow; a service that wants cryptographic
  enforcement may build one.
- **The vote (REVISED 2026-07-23 to the anonymity hard rule; settlement rebuilt 2026-07-26).** A steward
  PUBLISHES NOTHING attributable, ever. He takes a seat by an anonymous registration under a LINKABLE ring
  signature carrying a fresh one-time payout key, with the CASE bound into the linking tag so a second seat
  from one key is refused while nothing links across cases. A hash of that tag and the protocol's own randomness for the call must fall
  below the threshold, so the registration that seats him proves he qualified and names no key. He casts his
  ballot as a COMMITMENT and opens it after the
  deadline; the commitment is a hash of his seat's linking tag, his choice and a fresh random value, and it
  is checked with the tag of the seat that published it, so a steward who copies another seat's commitment
  has cast nothing (Niko, 2026-10-13); an opening published before the deadline voids the seat and forfeits the bond, and a seat that
  never opens has stayed silent. The outcome most of the OPENED ballots chose is the verdict; the panel is
  odd, and where silence leaves an even count one seat is dropped at random by the protocol's own
  randomness (§0 "The vote").
  The steward's CLIENT then reads the verdict as its oracle. A steward who matches it takes his bond back,
  a bounty out of the fee, and a share of the bonds forfeited by the seats that missed; one who misses, or
  stays silent, forfeits his bond to the seats that matched (2026-07-30.b). He signs one paying path per
  possible count of matching seats when he accepts, and NOTHING is signed at settlement:
  each seat's dealing with the panel closes on its own (§0 Quorums (9) and (12)). No share-publishing and
  no attributable act at any step. OPEN: funding the bond without linking its source.
- **The call, then the dispute (Niko, 2026-07-23, revised 2026-07-26).** A dispute is not open when a party
  wants it; it is open when a panel exists. The call goes out with the preview. The evidence window runs a
  fixed span from the call and closes on its own tick, so no registrant can time the close against a party.
  **Seats open at a later block no one can predict**, derived from the case and a block after the call.
  Qualified keys commit bonds; at the panel minimum the dispute opens and the ballot clock starts, and every
  seated steward has n blocks to commit and reveal or forfeit. A lapsed call leaves the dealing to its
  timeout, which closes it as up for both and leaves each key a receipt (§0 Dealings); the money follows
  the timeout path fixed at funding, and there is no "unresolved" state.
- **Panel arithmetic (RETIRED 2026-07-26, and worth keeping as a record of a dead end).** The old rule
  forced the panel odd, because a verdict was the majority of the ballots OPENED and an even count could
  split. Two versions were tried and both were wrong: dropping the first ballot registered is not
  implementable at all (anonymous registrations reach nodes in different orders, so two honest nodes
  compute opposite verdicts on a close split), and dropping the highest linking tag merely made the
  arbitrariness deterministic and gave a steward a position to aim at or avoid. The live rule (§0 "The
  vote") is an ODD panel, and where silence leaves an even count one seat is dropped at random by the
  protocol's own randomness, with that steward's bond returned. A
  minimum panel is still guaranteed per case, from the WEIGHT of what is being arbitrated and from the
  capture bound in §6.3; under-minimum widens the call. OPEN: the weight-to-size function.
- **Steward selection (VRF sortition; REBUILT 2026-07-30 to the karma-keep model; eligibility narrowed
  2026-10-13).** Eligibility is high karma as both parties read it (§0 Quorums). The bar is a share of the
  live distribution (2026-07-30), and each party reads that distribution for himself, so a key no longer
  tests the bar privately against its own record. How a steward proves both parties' readings without being named and
  without either party at the call is open, and so is how many keys qualify once reach is fixed (§6.20; old
  text in `legacy/ARCHITECTURE-body-pre-2026-10-13.md`). No roster is published anywhere, because a
  published roster is a list of people worth approaching. The **two parties are kept out of their own case
  at the call**: the record carries nothing about a dealing, so the protocol cannot learn who the parties
  are, and the parties' own clients issue the call and omit two keys, which reveals nothing about the ones
  they kept. (The old rule assumed the parties' keys were public because they signed the dealing on the
  record. They are not. Dead text in `legacy/ARCHITECTURE-body-pre-2026-07-30.md`.) Each eligible key
  then computes a verifiable random function over the case id, whose output is the key's case-bound tag,
  and qualifies when a hash of that tag
  and the protocol's own randomness for the call falls below a threshold set for the wanted panel size. The tag depends on the key and
  the case id alone, so widening an unfilled call cannot give one key a second tag.
  Qualification stays private until used, so membership stays hidden, including from stewards. The VRF
  output is the nullifier: one seat per key per case, no correlation across cases, enforced by a linkable
  ring signature with the CASE bound into the tag rather than by an unenforceable convention.
- **The case file (corrected 2026-10-13 to §0 "The evidence").** Exhibits enter the file until the close
  tick; admissible means committed AND readable before close (a hash whose bytes are not in the file is not
  evidence). At close the file's Merkle root is fixed, and stewards read by that root, so all read identical
  bytes. The record holds none of it (§0: "not the evidence"); the file is the encrypted package of §0 "The
  evidence", and where the file and its root rest is open (§6.9).
- **Case preview (MOVED to the application layer 2026-07-30).** The quorum call is application layer, in
  the reference client (Niko, 2026-07-28), so what a client shows a prospecting steward is a client's
  design decision rather than a protocol rule. What stayed a protocol problem is where the encrypted
  evidence package lives between the call and the verdict: **Storing the evidence** (§6, [[OPEN-PROBLEMS]]).
- **No verdict at the deadline (revised 2026-07-26).** Grow the panel to the limit first. If a count still
  fails, the money follows the **timeout path fixed at funding**, every bond returns, and no bounty is paid.
  There is no fourth state. A deadline that passes with neither attestation nor verdict closes the dealing
  as up for both, which is where a dealing that simply went well arrives (§0 Dealings, 2026-07-27). A
  timeout leaves each key a receipt and writes nothing to the record (2026-10-13); the timeout is not an
  outcome of its own.
- **What a verdict writes (REWRITTEN 2026-07-30; again 2026-10-13 to §0 as amended).** Parties, as §0 makes
  law: **one mark down** on a key the ruling went against, written once, at the close. A ruling for a key leaves it a
  **receipt**, signed by a counterparty who is not that key, which the key carries and shows to whom it
  chooses; the receipt is never on the record. Money along the ruled path once both traders sign it, else
  along the timeout path. Seals untouched, except an ownership case writes the new ownership seal and marks
  the old superseded. Stewards: the seat IS a dealing (§4) and it settles in money alone: for a match, the
  bond back, a bounty out of the fee, and a share of the bonds forfeited by the seats that missed; for a
  miss or a silence, the bond forfeited to the seats that matched. The seat yields no receipt, and nothing
  is written to the steward's key (2026-07-26; 2026-10-12). Old text:
  `legacy/ARCHITECTURE-body-pre-2026-10-13.md`.
- **The seal entry (RETIRED SCHEMA, REPLACED 2026-07-28 by Niko: "at this point it's just free text").**
  The protocol constrains three things and no more: the field is **short**, both parties **consented**, and
  the entry is **permanent**. A seal is a **short free-text field** carried on a key. The eight-field schema
  that stood here was the assistant's invention, never Niko's; it is preserved in
  `legacy/ARCHITECTURE-body-pre-2026-07-30.md` and what a seal should carry is now an OPEN PROBLEM (§6).
  A seal is a dealing, so its outcomes and its oracle are fixed at issuance (2026-07-26), and
  **the subject countersigns to accept**: no seal lands without consent
  (kills the graffiti vector; marks down come only from failed dealings, never from seals). A
  later quorum that denies a seal writes a **mark down on the issuer**, like any failed
  dealing. The seal stays on the record; its karma reaches a reader as the receipt its dealing leaves,
  signed by the issuer, so a reader credits it only if his dealings reach the issuer (§0 Seals,
  2026-10-13). Semantics (taxonomy, directories, filters, convergence) are application-side
  ([[ARTICLE]] carries the label discussion, §6.8 the open edges).
- **Node acknowledgments (borrowed from Chronicle, which calls them receipts; UNDER DISCUSSION; description
  CORRECTED 2026-07-26; renamed 2026-10-13, since "receipt" now names the law's receipt, §0).** A node
  accepting an entry returns a signed acknowledgment **taking responsibility for including it in a later
  committed batch**. It cannot name the root: the batch does not exist yet. (The earlier wording,
  "a receipt naming the root it will be committed under," misdescribed Dover's published mechanism and is
  corrected here and in [[ARTICLE]].) An acknowledgment not honored in a later committed batch is proof
  against the node, and the node takes a failed-dealing mark down. Node service becomes one more dealing;
  suppression requires every node at once, each refusal after acknowledgment provable. OPEN:
  acknowledgment spam bounds, multi-node submission etiquette.
- **Rail reorganizations.** Deadlines count in CONFIRMED ticks (depth d), so shallow reorgs change
  nothing; deeper ones re-time the affected cases, and reconstructed verdicts stand. The record is ordered
  by its own committed roots, so it never forks when a rail does. OPEN: d, and the re-timing rule.

## 6. Open questions (genuinely unsolved — do NOT paper over with a guess)

1. **The genesis (REFRAMED 2026-07-24 as a LAUNCH problem; rebuilt 2026-07-30 on the zero rule).**
   Dissolved 2026-10-13, since Niko's 2026-10-06 ruling 2 (now in §0) makes each reader's own key his
   genesis, so nothing is injected at launch ([[DECISIONS]] 2026-10-13; body in
   `legacy/ARCHITECTURE-body-pre-2026-10-13.md`).
1a-i. **CLOSED 2026-07-28.** Two items were flagged here after the final sanity pass. The first, a
   collision between the verdict rule and the settlement rule, was not a collision in Niko's rulings: it
   came from my own invention of a joint multisig the panel had to sign. He corrected it (see §0 Quorums
   (9)): the quorum is a cooperative, each steward holds a separate dealing with the whole, and nothing is
   signed at settlement. Kept as a record so the dead end is not rediscovered.
   **The voucher question is CLOSED, 2026-07-28**, and not by answering it: Niko retired vouching
   entirely. *"Vouch is not a thing at all. We just deduct or add karma."* There is no voucher, so there
   is nothing to time. Swept from every surface.


1b. **Karma-looping — CLOSED 2026-07-28, and not by answering it.** Niko: *"if no data of a dealing is
   recorded, including the fact that a key dealt with another, how could we prevent the same keys from
   interacting? By design we must remain unaware of what two keys dealt with, only how it ended. There is
   no mechanism to prevent the same keys from dealing and I am not convinced there should be one."* Both
   candidates (once per pair; geometric decay per pair) required the protocol to know a pair had dealt
   before, and **the record holds karma marks and seals, so there is no pair to look at**. Reading a
   pattern is application-layer work: an application can weigh timing, volume, and the graph it infers, and
   decide that a tally built in a burst reads differently from one built over years. Retirement note in
   `legacy/OPEN-PROBLEMS-retired-2026-07-30.md`. **Standing lesson: before proposing any rule, check
   whether the protocol can see the thing the rule depends on.** (2026-10-13: the record now holds marks
   down and seals, and a receipt shown to a reader names the key that signed it, so the reader sees
   repetition himself; the pair tag that reopened this as §6.14 retired the same day.)

2. **Paying the nodes — CANDIDATE (demoted 2026-07-24; incentive problem).** Swarm + proving nodes
   earning standing by proof-of-retrievability is the current best candidate, never settled and never
   presented as design. Open: the incentive itself, the challenge, its frequency, karma earned, layer
   handoff. The bet, unproven: reputation alone pays for a node network.
3. **Panel size.** From network size (collusion priced out, function + limit to derive) AND from case
   weight (Niko 2026-07-23: the sufficient-steward threshold derives from the weight of what is
   arbitrated). Both functions open.
4. **Reading the seals + corporate keys (REFRAMED 2026-07-24: incentive, never a cap; 2026-07-29: a seal
   MINTS).** No cap on either side and none needed: the supply of seals is bounded by the reputation of the
   people issuing them. OPEN: what a seal should carry, now that it is a short free-text field; how
   applications weigh many seals from few issuers; label convergence under scale; the firm-to-key binding,
   fractional ownership, and the ownership-dispute draw; who signs the receipt a seal leaves where a quorum
   ratified it; whether a denied seal leaves its subject a receipt, since a denial marks the issuer alone
   (2026-07-26 (8)) and §0's rulings are polar (both added 2026-10-13).
5. **Default Karma-DOT metrics — NOT an open problem (Niko, 2026-07-24: "karma dot calculation is very
   straightforward").** The base % set remains ordinary design work; its problem card is REMOVED from the
   article and it is no longer presented as unsolved.
6. **Quorum economics (REWORKED 2026-07-23, REBUILT 2026-07-26 on Niko's rulings).** **The fee is posted
   at creation** by the party who opens the dealing, not carved from a loser who may not exist. Unused it
   returns; used it pays the panel; in the reference two-of-two escrow the ruled path reimburses it from
   the loser's deposit once both traders sign that path (F5, 2026-10-13). This is what pays a panel called to ratify a fact no money
   rides on, which the loser's-deposit rule could not. **The bounty comes from the fee and the forfeited bonds go to
   the seats that matched** (2026-07-30). The payout depends on one public number, the count of matching
   seats, so a steward signs one paying path per possible count when he accepts and no covenant is needed. **The call precedes the dispute**: the call goes out with the preview, the evidence window closes
   on its own tick, seats open at an unpredictable later block, and the dispute opens at the panel minimum;
   a lapsed call leaves the dealing to its timeout, which closes it as up for both. Consequence, accepted openly: small-stake
   disputes may find no panel, so cheap cheating often goes unjudged, close to how justice has always
   priced itself. UNDER DISCUSSION (article): whether the parties of a lapsed call may mark each other's
   karma (an unerasable grievance: gives small dealings teeth, hands every sore loser a knife). Under §0 as
   amended a mark down proves that the dealing was ruled against that key, and a lapsed call closes up for
   both, so the grievance would take a change to §0. OPEN: the
   fee level, the bond priced against the cost of careful reading, and the deposit margin above the fee.
7. **Pulse time (Niko, 2026-07-23: approved direction — time tethered to the protocol's own pulse; NAMED
   2026-07-26: the native clock is PULSE TIME, never "block time". Block time is bitcoin's, kept by
   globally verified proof of work, and it is what Nown borrows until pulse time is hard enough to forge).**
   Nown keeps its own time from its own activity, so a global quiet slows every clock equally and no
   outside network is trusted. The open pair: how exactly the pulse is measured, and how it cannot be
   gamed. Current best candidate ([[ARTICLE]] carries the dissection): the tick is the record's own
   committed-root sequence, a verifiable delay function between roots puts a floor of real, unparallelizable
   elapsed time under every tick, and the tick is weighted by the karma of the keys dealing in it — so
   spam from empty keys adds nothing (no karma to weigh), a whale who accelerates
   the clock lowers his own Karma DOT with everyone else's and pays to do it, no individual can
   slow the clock (only the whole network going quiet can, which is the feature), and a dead network's
   frozen clock is correct, not a failure. **Two-phase bootstrap (Niko, 2026-07-23, approved):** phase one, block time is a borrowed external tick
   (block time) and works from day one; pulse time is specified and built from launch but
   runs in SHADOW, its ticks computed and recorded, never authoritative. Activation is automatic and
   deterministic, no committee: when pulse breadth (distinct keys dealing per tick, each capped)
   sustains above threshold X for Y consecutive ticks, every node reads the same switchover from the
   record itself; tick continuity is 1:1 and only the production rule changes. The switch is written
   one-way with the borrowed clock kept as a passive checkpoint — and like everything in open software,
   revisable by the dev community if it deems it necessary (Niko: nothing is impossible in open
   software). (2026-10-13: under §0 as amended a dealing that closes up for both writes nothing to the
   record, and karma differs by reader, so which entries a tick counts, what weighs it, and what pulse
   breadth can count from the record are open.) OPEN: X and Y, the exact pulse function, saturation curve,
   VDF choice and its hardware-advantage bound, interaction with node root-commitment.
8. **Seal labels (Niko, 2026-07-23: brainstorm recorded; the word "slug" retired 2026-07-30 with the
   schema).** A seal is free text, opaque to the protocol. Taxonomy is emergent: popular labels get adopted
   because filters select on them, and a label is never ownable. Its meaning, for a reader, is the karma he
   reads for the issuers who used it, so a nobody issuing "harvard-md" moves nothing. Applications surface
   label frequency weighted by issuer karma as their reader reads it; karma filters over labels give professional directories with no registry. A
   quorum call MAY carry label
   eligibility as part of a context's pre-agreed terms — an application-layer construct, never base
   protocol (a filtered draw shrinks the anonymity set, so panel size must grow as the filter narrows;
   the base draw stays unfiltered). OPEN: convergence conventions, dilution interaction, the
   filtered-draw/anonymity tradeoff. Recorded as a use case, not protocol.
9. **Storing the evidence (REPLACES the case-preview question, 2026-07-30).** The quorum receives the
   evidence as an **encrypted package that opens only for a key that was called in the round AND signed the
   quorum dealing** (Niko, 2026-07-28). The package has to live somewhere between the call and the verdict,
   and no company exists to host it. OPEN: where a case file rests and who serves it, at whose cost; how
   long it survives; how a steward fetches one without the fetch identifying him; and what a party can rely
   on if the file becomes unavailable mid-case. (The preview question moved with the call to the
   application layer.)
9b. **Which root is the record (NEW 2026-07-26).** Tamper evidence was solved; agreement was never stated.
   Two nodes may each commit a well-formed root for the same interval, one carrying an entry the other
   omits, and nothing said which is the record. **Rule adopted:** the canonical root for an interval is the
   FIRST committed root whose contents are published and check out against it, ties broken by the lower
   root value, and a joining node follows that chain from the beginning, passing over any root it cannot
   expand. The paper states it. What stays OPEN: who pays to commit a root, how often, and the
   censorship bound (a node that anchors a root omitting an entry it acknowledged is provably at fault,
   which is what the acknowledgment mechanism is for, but the bound is unproven).
10. **Bond funding unlinkability.** A bond must be funded without linking the steward's funding source to
   the case — the hard residue of the anonymity rule.
11. **Binding the bond to the ballot — CLOSED 2026-07-26 by Niko, same day it was opened.** The panel is
   a cooperative: the oracle is all stewards together, and that side deals with EACH steward separately, so
   every seat is its own dealing with two paths fixed when its steward bonds. There is no joint pot to bind,
   nothing to sign at settlement, and therefore no binding question. See §0 Quorums (9) and (12).
   Nothing about it is open. Recorded here rather than deleted,
   because the dead end it replaced (a two-way condition nobody could express on a covenant-less rail)
   is worth not rediscovering.
12. **The native beacon (NEW 2026-07-30, from Niko's 2026-07-28 ruling that time and randomness are
   different objects).** The protocol needs randomness no participant can predict or steer: to call a
   panel, and to drop a seat where an even count leaves no majority. It derives that value from **its own
   activity**, so an attacker who wants to move the beacon has to move the record, which costs him what
   dealing costs everyone. (2026-10-13: the record now holds marks down and seals, so what moving it costs
   an attacker is open.) A young network cannot pay that price, so the same two-phase shape the clock
   uses applies: begin on an established outside source, run the native beacon in shadow, switch when the
   network's own activity carries enough entropy. **The clock and the beacon are separate switchovers on
   separate thresholds**, since a network can be busy enough to time itself while still being cheap to
   grind, or the reverse. OPEN: the extraction function and what it commits to; the cost of grinding it as
   a function of network activity; the threshold and span that trigger the switch; whether the borrowed
   source stays as a checkpoint the way the clock's does; and the beacon's behavior right after launch.
13. **Naming the two directions (NEW 2026-07-29, Niko's question).** Karma moves in increments in two
   directions and the available words smuggle judgments in (good/bad, quality/its absence, even
   positive/negative in ordinary use). **The answer adopted: two objects, two words.** A RULING is
   *correct* or *incorrect*, which compares a result to terms the two parties fixed themselves and says
   nothing about the man. *Up* and *down* are the two directions of karma on a line, which is all the
   protocol can compute: every receipt a reader credits counts one up, every mark down counts one down for
   every reader, and a key's karma is the sum (§0, 2026-10-13). The vocabulary falls out of the same limit as everything else: the protocol cannot
   measure worth, so it declines to name quality and names direction instead. OPEN (application layer): whether
   applications converge on a shared vocabulary for reading a tally, and what an interface shows a person
   who has never seen one.

14. **Two keys looping (REOPENED 2026-10-05 as an article candidate, on Niko's word; §6.1b closed it
   on 2026-07-28).** Retired 2026-10-13 on Niko's click, since a receipt shown to a reader names the key
   that signed it ([[DECISIONS]] 2026-10-13; body in `legacy/ARCHITECTURE-body-pre-2026-10-13.md`).

15. **Rings of keys (NEW 2026-10-06, article candidate on Niko's word; designated showing added 2026-10-12;
   the receipt became law on 2026-10-13).** Keys made for the purpose can raise any score that treats every
   key alike (Cheng and Friedman, 2005). Law (§0, 2026-10-13): a ruling for a key leaves it a **receipt**,
   signed by a counterparty who is not that key, which the key carries and shows to whom it chooses, and
   receipts are never on the record. A reader credits a receipt only if his own dealings reach the key that
   signed it, and every receipt a reader credits counts one up. A seat settles in money alone and yields no
   receipt (Niko, 2026-10-12; a seat is a dealing, and "the seat pays money, never karma"). Candidates, not
   law: **designated showing**, a proof made for one key (a designated verifier proof: Jakobsson, Sako,
   Impagliazzo 1996; Steinfeld et al. 2003), so a copy the reader passes on proves nothing; the **dealing
   fingerprint**, which names a receipt's dealing by fresh values both keys give at opening; and a **proof
   over receipts** computed together with the reader, each side entering its receipts hidden. OPEN: what a
   receipt holds; how far reach travels; whether a proof that names no counterparty should show how many
   different keys signed the receipts it counts; the no-name proof's construction and what a reader learns
   by choosing his inputs; reader keys that others co-hold; how a key's receipts pass with its private half
   on a sale, and what a seller who kept copies can still show. Credit: Juraj Bednar (receipt versus proof,
   the two-sided session id, no reuse of inputs). Old text: `legacy/ARCHITECTURE-body-pre-2026-10-13.md`.
   [[receipt]] · [[designated-showing]].
16. **One close per dealing (NEW 2026-10-06, article candidate; restated 2026-10-13 under §0 as amended).**
   The record cannot know a verdict exists. A ruling for a key writes nothing to the record, and neither
   does a timeout, so the race on the record is only over marks down. Candidate: a **nullifier** per key per
   dealing inside each mark down, derived from the dealing and the key it marks and revealing neither; the
   record accepts one mark down per nullifier, and the first valid one stands. A mark is valid on a
   zero-knowledge proof that a valid counterparty, who is not the marked key, co-signed the dealing. A mark
   down also proves that the dealing was ruled against that key (§0). OPEN: a
   key a ruling went against also showing that dealing's timeout receipt; two marks down from one dealing,
   one against each key, since their nullifiers differ; the nullifier's derivation and the proof a mark down
   carries (§6.19). Old text: `legacy/ARCHITECTURE-body-pre-2026-10-13.md`. [[closing-rule]].
17. **Paying the seat on the rail (NEW 2026-10-06, article candidate; broken as written).** A hash lock on
   a steward's own commitment pays a steward who lost. Candidate: ballots as DLC oracle attestations, each
   paying path locked to a majority of attestations including the seat; the rail can then enforce a
   **majority of seats** (not of opened ballots) and a **fixed split per seat** (not count-paths). Would
   reverse 2026-07-27 (1)(2) and 2026-07-30.b if adopted. As written it does not hold (findings F17 to F19
   of [[redesign-2026-10-06]]), and Niko withdrew the verdict question on 2026-10-06, so §0 "The vote"
   stands ([[DECISIONS]]). OPEN: a construction that pays the seat on a rail under "most of the opened
   ballots" (TODO item 5), and one that holds past fifteen seats, where the candidate's paths per seat run
   to the hundreds of thousands. What silence should cost when no outcome reaches a majority of seats is no
   longer asked, since the verdict question is withdrawn and §0 makes a silent seat forfeit its bond.
   [[seat-payout]].
18. **Bribing a panel (NEW 2026-10-13, open problem on Niko's click; finding F6 of [[redesign-2026-10-06]]).** A
   party who holds no seat promises every seat that opens his outcome a little more than the most a match pays,
   if that outcome loses, and nothing if it wins. Opening it then pays a seat more either way, so where most seats
   count only money and believe him, and the other side promises nothing, his outcome wins at no cost to him. The
   capture bound does not touch it (p = 0), and unfindability does not stop it (the promise is posted, or filed in
   the evidence). The rail cannot read the verdict, so today the promise rests on trust; ballots a rail can count
   (§6.17) would let it be locked to the same attestations. Ballots whose choice no steward can prove to a briber
   (receipt-free ballots, in the voting literature) would remove it; they need a sealed tally or
   vote-changing, which §4 bans. OPEN: bond size against what a case moves, so that a believable
   promise needs more backing than the case can win (Paul Sztorc's lever, as Buterin reports it); what such bonds
   do to the answer rate; a counter-promise from the other side. Credit: Andrew Miller (the attack), Vitalik
   Buterin (The P + epsilon Attack, 2015). [[OPEN-PROBLEMS]] "Bribing a panel" · [[quorum]].
19. **How a mark down proves its panel qualified (NEW 2026-10-13, open; [[DECISIONS]] 2026-10-13).** A mark
   is valid on a zero-knowledge proof that a valid counterparty, who is not the marked key, co-signed the
   dealing. A mark down also proves that the dealing was ruled against that key, and it reads the same
   whoever ruled, so the record still shows nothing of a dealing's oracle (§0: "not its oracle"; Niko's
   click, 2026-10-13). Where a quorum ruled, the proof has to show
   a panel §0 admits: strangers of high karma as both parties read it, called at random for one case. OPEN:
   how the proof shows that without saying a quorum ruled, without naming a steward, and without naming
   the counterparty.
20. **The bar, read by both parties (NEW 2026-10-13, open; narrows 2026-07-30 (3)).** A panel is
   "strangers of high karma as both parties read it" (§0 Quorums). The bar stays a share of the live
   distribution, and each party reads that distribution for himself, so a key no longer tests the bar
   privately against its own record (§5b Steward selection). OPEN: how a steward proves both parties'
   readings without being named and without either party at the call; how many keys qualify once reach is
   fixed. [[OPEN-PROBLEMS]] "The bar and the answer rate" · [[sortition]].
21. **A key's age (NEW 2026-10-13, open).** Karma DOT divides a key's score by the blocks it has been alive
   (§2). The record holds marks down and seals, so a key that carries neither has no entry there to date it
   by. OPEN: how a reader dates a key that has no entry on the record. [[karma-dot]].
22. **A reader who has dealt with no one (2026-10-13: a stated cost; no problem card).** A reader credits a
   receipt only if his own dealings reach the key that signed it, so a reader who has dealt with no one
   reads every key at zero apart from its marks down.

## 7. Decision log (newest first)

**From 2026-10-05 new decisions are logged in [[DECISIONS]] at the repository root.** The entries below
stay here as the record up to 2026-07-30.

- **2026-07-30.b (Niko restores his own settlement rule; the licensing swept)** — Two rulings.
  **(1) A FORFEITED BOND GOES TO THE SEATS THAT MATCHED.** Niko: *"steward bond forfeit goes to the
  stewards who were right."* This restores his own original design, which `nown-protocol-overview.md`
  states in his words: the *"delivery mechanism of forfeited bonds to winning stewards ... that's how they
  get paid; that's the only reason they will take the job."* It supersedes the 2026-07-26 assistant-era
  rule that forfeits went to the party who posted the fee, which had itself superseded a correct
  2026-07-24 ruling. **A matcher now takes his bond, a bounty out of the fee, and a share of the bonds the
  missing seats forfeited.** The construction that keeps it pre-signable with no custodian: the payout
  turns on ONE public number, the count of matching seats, which is known the moment the choices open and
  before which the panel is already a fixed set, so a steward signs **one paying path per possible count
  of matching seats** when he accepts and the case selects one. A nine-seat panel is nine paths. Nothing
  is signed at settlement, exactly as before. Applied to §0, §5, the whitepaper, the article,
  `what-is-nown.html`, the `quorum-draw` figure, GUARDRAILS, MASTER-DESIGN, the wiki and OPEN-PROBLEMS.
  **(2) The Unlicense is stated in words on every surface.** `CONTRIBUTING.md` was still licensing
  contributions **CC0 for documents and 0BSD for code**, which would have been the day-one public contract;
  it now reads the Unlicense, and its "merit-based arbitration" framing is gone. `GITHUB-SETUP.md`'s
  CC0/0BSD instructions are struck through and corrected. `what-is-nown.html` now names the license in a
  sentence rather than only in a footer link. MASTER-DESIGN's one-line description and its whitepaper
  section map (which still listed the dead §8 "The call" and twelve open problems) are current.

- **2026-07-30 (the law swept to match §0; the article rebuilt)** — §0 was rewritten on 2026-07-29 but
  sections 1, 4, 5 and 6 were left carrying inline "SUPERSEDED" patches and stretches of the dead model,
  so the law file contradicted itself. Swept, with every removed passage preserved verbatim in
  `legacy/ARCHITECTURE-body-pre-2026-07-30.md`. What changed in the law:
  **(1)** The mint-amount / rate / percentage / band paragraphs are gone; **a mark is a mark**, and the
  sybil bound is the zero rule.
  **(2)** The seal's eight-field schema is gone; a seal is a **short free-text field**, consented and
  permanent, and what it should carry is an open problem.
  **(3)** The roster is gone. Eligibility is a bar each key tests **privately**, no roster is published,
  and the parties are excluded **at the call**, which the parties' own clients issue, because the record
  carries nothing about a dealing and the protocol cannot see who the parties are.
  **(4)** "The verdict is public on the record" corrected: the record holds marks and seals, so the
  parties learn the verdict through the case.
  **(5)** Karma-looping closed rather than answered (§6.1b), and the case-preview question replaced by
  **Storing the evidence** (§6.9), since the call is application layer.
  **(6)** Two new open questions carded: **the native beacon** (§6.12) and **naming the two directions**
  (§6.13), the second answered in principle and left open only at the application layer.
  Downstream in the same session: [[ARTICLE]] rebuilt to the whitepaper's 13 sections (§8 "The call"
  folded into Quorum and the application layer, §11 "Randomness" added), [[OPEN-PROBLEMS]] rebuilt (three
  retired to `legacy/OPEN-PROBLEMS-retired-2026-07-30.md`, three added), `what-is-nown.html` corrected on
  five cards, and [[VOICE_NOWN]] given the mark/ruling vocabulary law.

- **2026-07-29 (§0 rewritten clean: the protocol is a karma keep)** — Four rounds of correction from Niko
  ended with a model much smaller than the one the papers were written from. §0 was a palimpsest of dated
  notes contradicting each other and has been rewritten; the prior text is whole at
  `legacy/ARCHITECTURE-section0-pre-2026-07-29.md`. The corrections, in his order:
  **(1) The record holds karma marks and seals. Nothing else, ever.** *"Dealings are not stored anywhere.
  No data about the dealing itself is ever public, only the karma score. A dealing is never visible in the
  network. The protocol is very simple: it is a karma keep."* Everything the papers had put on the record
  and that is not a karma mark or a seal was invention: the terms, the outcomes, the oracle, the
  deadlines, the fee, the case file, the evidence, the previews, the ballots, the seats. Privacy is
  structural, and reading patterns to guess who dealt with whom is an application-layer exercise.
  **(2) One entry type: a dealing.** A ruling is an action on it, a seat is a call accepted, a ballot is a
  1/0 input, a seal is a dealing, a voiding mark is a dealing with a pre-agreed timed outcome. "Root" had
  no referent and was mine. The dealing opens, stays open until it closes by attestation, timeout or
  ruling, and the writing is one touch at close.
  **(3) Karma is not fractionable, and the counterparty's karma sets no amount.** The band, the ladder,
  the rate per kind of dealing, the percentage and the proportional deduction are all dead. **There is no
  limit in either direction**: a key with more downward marks than upward carries a score below zero.
  What replaces the band as the sybil bound: **a key at zero confers nothing and can only receive from a
  counterparty who already carries karma.**
  **(4) A karma entry is a zero-knowledge proof** that a valid counterparty, not the signer and not at
  zero, co-signed. The counterparty is never named. (Noted against the 2026-07-22 "no ZK" ruling: that one
  was about the record being public with no secret-revealing of history; this is a different use.)
  **(5) The quorum is a cooperative and signing is seating.** The oracle side is the 100% aggregate of all
  stewards; that side deals with each steward separately; each signs every outcome on accepting and the
  slot closes when the quorum fills. Nothing is signed at settlement. The bond and bounty are an escrow on
  the settlement rail; the protocol holds nothing.
  **(6) The quorum call is application layer**, carried by the reference client, which also carries the
  MVP of every other use case.
  **(7) The evidence is an encrypted package** opening only for a key that was in the call round and
  signed the quorum dealing. Storage is open.
  **(8) A seal is free text and mints karma from nothing.** It does not move karma. Nothing bounds
  issuance: a school certifying thousands is judged by its graduates. What a seal should carry is open.
  **(9) Randomness is its own object, never the clock.** Network entropy from the protocol's own action,
  used for the call and the dropped seat, borrowed at launch and native at an unknown threshold, exactly
  as block time gives way to pulse time.
  **(10) Retired for the same reason, both of them:** Niko's own once-per-pair mint rule and the
  assistant's geometric decay per pair. Both need the protocol to know two keys have dealt before, and it
  structurally cannot and must not. *"There is no mechanism to prevent the same keys from dealing and I am
  not convinced there should be one."* Karma-looping is not a protocol question, because the protocol has
  no pair to look at.
  **(11) Vocabulary, open and pondered in the article:** the two directions want names that carry no
  emotional charge and no subjective absolute. Niko: quality up and down still smuggles "what is quality";
  his simplification is literally polar. Candidates are in [[RESEARCH-NOTES]] and the article.
  Working model of record for the assistant: [[RESEARCH-NOTES]].

- **2026-07-28.b (the schematic closed: six constructions written into the whitepaper)** — The paper's own
  bar is that a developer can build the protocol from it. Six mechanisms were named there without being
  constructible; each now is, and none of them needed a new primitive.
  **(1) The record has seven entry types and no others**: dealing, ruling, seat, ballot, root, seal,
  voiding mark. A dealing entry is written when it opens and carries the two keys, the outcomes, the
  oracle, the quorum's moment, the deadlines, the fee and both signatures, which is what makes the parties
  public for the roster exclusion.
  **(2) Registration closes.** Seats open at an unpredictable block, registration runs a fixed span, and
  the panel is whoever holds a seat when it closes. There are no late seats, so an even count can only
  come from silence. Minimum unmet at close means no panel and the dealing closes as both correct.
  **(3) The four spans are TERMS of the dealing**, fixed at creation and carried on its entry: the
  evidence window, the delay before seats open, the registration span, and the ballot deadline with its
  reveal window. They ride in the case preview, so a steward reads them before he bonds and declines a
  case whose windows are too short to read in. The market prices the terms rather than a constant nobody
  has calibrated.
  **(4) The tie-break is a beacon.** Where silence leaves an even count, rank the opened ballots by the
  tag each seat registered, take the hash of the block that closed the reveal window together with the
  case, and set aside the ballot at that index. Nobody chose his own tag, nobody could know the beacon
  while voting, and every node computes the same one. This is what Niko asked for on 2026-07-27, made
  computable.
  **(5) The bond's two paths are selected by the verdict without a signer.** The matcher's path opens
  against the opening of a ballot committed to the outcome the verdict named; the fee-poster's path opens
  after a delay. A steward who missed holds an opening that fits nothing and the delay simply runs out.
  A hash lock and a timeout, which every rail already has.
  **(6) The seal schema went into the paper**, eight fields. **SUPERSEDED 2026-07-29**: a seal is a
  protocol-defined limited free-text field and what it should carry is an open problem, not a schema.
  Also: the fee is now sized against the seats the case will actually seat, which (2) makes a fixed number.

- **2026-07-28 (vouching retired; the quorum is a cooperative)** — Two rulings from Niko, both correcting
  me, and both of which delete machinery rather than add it.
  **(1) Vouching is not a thing at all.** *"We just deduct or add karma."* No vouch object, no voucher, no
  third key drawn into a ruling. A dealing is between its two keys and the ruling moves their karma alone.
  The no-endorsement principle of 2026-07-17 now holds by construction rather than by rule, since there is
  nothing to endorse with. Swept from every surface; `wiki/no-endorsement.md` keeps the cut design under a
  banner.
  **(2) The quorum is a COOPERATIVE**, which is what his 2026-07-26 construction meant and I had read
  wrong. The oracle is all stewards together; that one side makes a dealing with EACH steward separately;
  every steward therefore deals with a part of himself, one share in the total size of the quorum, as a
  member deals with the cooperative he belongs to. As many dealings as seats, each with two paths fixed
  when its steward bonds, each resolving on its own against the same verdict. **There is no joint pot, no
  threshold, and nothing signed at settlement.** My multisig reading was an invention on top of his words,
  and everything that hung off it dies with it: the verdict-versus-settlement collision (§6.1a-i), the
  majority-of-SEATS verdict, the "composing the bonds into the panel's side" open problem, and every
  "spendable by" and "partial signature" in the corpus. His construction is carried as a block quote in
  both papers, on his instruction.
  Also this pass: **"bounty", never "prize"**, his word, swept everywhere including the quorum-draw figure.

- **2026-07-27 (three corrections to the quorum count and the clock)** — All from Niko, all reversing
  things I had put in.
  **(1) The verdict is the majority of the BALLOTS OPENED, never of the seats**: *"we cannot compare the
  vote to total seats because that would count empties. we must only consider those who voted."*
  **(2) The panel is ODD, and an even count sets one ballot aside AT RANDOM**, drawn by the same
  verifiable random function that chose the panel: *"it does not matter which one gets dropped. it should
  be random."* Every named-position rule (first registered, highest tag) is dead, because a named position
  is something a steward can aim at or avoid.
  **(3) The panel cannot fall below its minimum**, so the frozen-bond case does not arise. What guarantees
  enough voluntary voters is unsolved and is written open, on his instruction (§6, OPEN-PROBLEMS).
  **(4) The timeout is not an outcome of its own**: *"timeout is not one of the solutions, it is the same
  solution as if the dealing was successful."* Three polar rulings between two keys, and a deadline that
  passes with no attestation and no verdict closes the dealing as BOTH CORRECT. Who decides, attestation or
  quorum, is a separate question.
  **(5) Block time is bitcoin's clock**, kept by globally verified proof of work; there is no other block
  time, so his footnote sentence is restored verbatim. Nown's own future clock is **PULSE TIME**.
  **(6) Panel size is public, deliberately, for now**, to be revisited in a network that exists.
  Also: the three surfaces got their limits fixed (one-pager, schematic whitepaper, article), and the
  whitepaper was cut to a schematic accordingly.

- **2026-07-26 (the pre-publish review: eight protocol rulings, and the corpus rebuilt to them)** — A
  full adversarial read of every surface returned 110 flagged items; Niko answered them one by one and
  approved eight changes. All are folded into §0, §2, §4, §5b and §6 above.
  **(1) No staked standing.** Karma is never staked, escrowed, or transferred. A correct ruling adds an
  single mark up or down; a key at zero confers nothing, so two empty keys
  add nothing to each other: the sybil bound survives without any stake). An incorrect ruling writes a
  permanent mark and deducts a fixed share of the failing key's OWN karma. Niko: *"there is no staked
  standing. karma is just a positive or negative notch on your key and there is nothing to stake."* He
  kept the name karma and rejected "notch" as protocol vocabulary.
  **(2) One dealing type, money voluntary, fee posted at creation.** Certifications, quorum seats and node
  service are the same object with different attachments. The fee is posted by whoever opens the dealing;
  the loser reimburses it where money rides. This is what pays a panel asked to ratify a fact that carries
  no money, which the loser's-deposit rule could not.
  **(3) No middle state.** Every dealing ends in one of its two outcomes, one of which is the timeout
  outcome. "Unresolved" is banished. Niko: *"every dealing has exactly one of two outcomes: 1 or 0 and
  nothing else. there is no middle state we could stuck to."*
  **(4) The quorum package.** Fixed bounty instead of a share, forfeited bonds to the parties, ballots
  committed then revealed, n blocks to answer or forfeit, seats opening at an unpredictable block, and the
  parties removed from the roster for their own case. Together these make every payout pre-signable
  without covenants, kill the copy-the-running-count strategy, and make "strangers" a fact.
  **(5) A seat pays money, never karma.** Crediting karma to a steward would name him as a panel member
  and break the anonymity hard rule. A key that wants its stewarding known affixes a steward seal, which
  names no case. New law with it: **consent and consequence** governs everything written to a key.
  **(6) The verdict is enforced by consequence, not cryptography.** The adaptor-escrow construction is
  dropped; its keystone (a secret for a panel that does not exist at funding) could not be closed. Signing
  the ruled path is the last act of the dealing, and refusing is a failed dealing.
  **(7) Capture priced honestly.** The pool is the roster, not the network. Seats are voluntary, so the
  claim is stated over the answering population, and the paper carries the bound
  n >= ln(1/e)/(2(1/2-p)^2) rather than the false "only likely once he owns a majority."
  **(8) A denied certification marks the ISSUER alone** (Niko's call): the two outcomes attach to the
  issuer's claim, the subject countersigns to consent and is not a party to the ruling.
  Also adopted: **the canonical root is the one anchored first, and only if its contents are published and
  check out** (§6.9b), a **linkable** ring signature with the CASE bound into the tag so one seat per key
  per case is enforced rather than assumed, **DOT reads score ÷ (age + a settling constant)** at the
  application layer, key loss stated as final with seed-phrase care in the article, and five source
  corrections (the FBI romance-scam figure was wrong by roughly ten times; the Chronicle paper's title and
  its receipt mechanism were both misdescribed). Review record: `archive/2026-07-26-review/`.

  **SECOND PASS, same day, three more rulings from Niko and one consequence derived from them:**
  **(a) Panel size is PUBLIC and stays that way for now** (*"later consider if it is a problem to be
  solved"*), discussed in the article's quorum section. It turns out to be load-bearing rather than merely
  unavoidable, because of (c).
  **(b) Block time is bitcoin's clock**, kept by globally verified proof of work; there is no other block
  time, so his footnote sentence is restored verbatim. Nown's own future clock is **PULSE TIME**, never
  "block time" and never "the pulse clock". The two are named apart on every surface.
  **(c) The steward bond settles on the majority's own signatures**, his construction: the panel is ONE
  SIDE of a dealing. **SUPERSEDED 2026-07-28**: the multisig reading of that sentence was mine, not his. The
  quorum is a COOPERATIVE and each steward holds a separate dealing with the whole; nothing is signed at
  settlement (§0 Quorums (9) and (12)). It still CLOSES the bond-binding problem logged hours earlier.
  **(d) SUPERSEDED 2026-07-27 and 2026-07-28.** I derived a majority-of-SEATS verdict from the multisig I
  had invented. Niko reversed it: the verdict is the majority of the BALLOTS OPENED, the panel is ODD, and
  an even count sets one ballot aside AT RANDOM. See the 2026-07-28 entry.
  Also this pass: the article's twelve problem cards now link to their own sections of the new root file
  **`OPEN-PROBLEMS.md`**, so every invitation lands on the exact problem rather than an empty tracker.

- **2026-07-25.b (Niko's answers to the release report)** — All 10 fix-list items and all 5 flags approved.
  (1) **DOT** = score ÷ age, final ("use the sound math, don't ask"); reflected on every surface incl. the
  site. (2) **Ratification outcomes settled**: two pre-agreed outcomes (affirm/deny), the panel picks one;
  no "decline" third state; lapse (unanswered call) is separate. §0 Dealings note rewritten; the plain
  figure redrawn to show affirm/deny + lapse. (3) **"Called," not "drawn"** — because a called steward may
  decline; swept from both papers, figures, and footnotes. (4) **Genesis WP wording** — my cut stands
  (solutions-only WP states how newcomers climb, never the unsolved first tick). (5) **References**: inline
  bracketed [N] citations added to the WP (Sybil/pseudonyms/VRF/DLC at their use points) and to the article
  (FROST, Chronicle, and all five empirical stats, which the register requires sourced); a `[cite:N]`
  build feature renders them as [N] links in HTML and [N] in the LaTeX PDF, distinct from the term-note
  superscripts. verify GREEN, NOT pushed.

- **2026-07-25 (final pre-release scan: 42 confirmed defects killed; DOT formula corrected)** — A 6-lens
  adversarial scan (redundancy, logic, missing data, slop, site, cross-surface) over every surface found 42
  confirmed defects; all fixed this session. The load-bearing one, **the Karma DOT formula**: the rendered
  surfaces disagreed (whitepaper said score÷age in three places; article and the karma-dot figure said
  area-under-the-curve ÷ span, the mean of the curve). The area/mean reading is mathematically broken for
  the idle-erodes property, so ALL surfaces are unified to **score ÷ age** and the figure redrawn to it (the
  slope of the chord from the origin to a key's score today; idle flattens it). §2 corrected, AWAITING
  Niko's veto. Other fixes: gate/DOT bullets moved to the application-layer block on what-is-nown (they sat
  in the Oracles/Karma cards against §0); the quorum's two moments unified everywhere (the WP §7 listed
  three); WP §8 evidence sequencing aligned to call-then-close; the "unresolved mark" language corrected to
  "unresolved" (a lapse writes no mark); "Authenticity is why..." → "Judgment is why..." (subjectivity is
  the stated ground, and the deleted authenticity-oracle framing is not revived); "startable without a
  handout" narrowed to the sybil defense (the genesis IS a handout, open); the genesis-convention clause cut
  from the solutions-only WP; a vouch defined on the WP surface; a fingerprint/tamper-evidence sentence
  added to WP §11 (clock-neutral); the voiding-mark expiry mechanism landed in the article's §9; adaptor,
  saturated-standing, class, and weight-band glossed; the hiring/degree/loan use-cards de-duplicated against
  their sections; the quorum-draw figure relabeled ("fee from the loser's deposit"). FLAGGED for Niko, not
  silently decided: the DOT formula (above), the WP genesis wording (his standing flag), the draw-vs-call
  seating mechanism (open §5b), reference-anchor hygiene. verify GREEN, local only, NOT deployed.

- **2026-07-24.c (Karma DOT to the application layer; gates are not oracles; dealing modes; clean figures;
  "Dive deeper")** — Niko's final WP pass. RULINGS, all folded into §0 above with dated notes:
  (1) **No separate Karma DOT section** in either paper. DOT is an application-layer metric; the papers
  name it there as the example of a metric computable from the record, and the karma-dot figure moves
  there. Both papers renumber to 12 sections. (2) **Two oracles only**: attestation (the parties agreeing)
  and the quorum. Reading karma or any record metric is an application-layer GATE, an oracle only
  figuratively; never presented beside attestation and the quorum. Removed from the WP abstract, Oracles
  section, oracle footnote, figures, what-is-nown card; the article contemplates gates in its application
  layer. (3) **The quorum's moment is a setup term**: called on dispute, or at creation to ratify. A
  non-monetary dealing (a certification) is commonly ratified in advance: affirmed = seal affixed, both
  correct; a lapsed call = unresolved, no seal, no marks — a lapse is not a ruling, so the polar law
  holds. Open, in the article: whether a seated panel may DECLINE and what a decline writes. (4) **The two
  dealing figures now differ**: plain = the two modes (parties only / quorum from the start) with the
  ratification endings; money = escrow, deposits, pre-signed paths. (5) **quorum-flow figure condemned and
  redrawn** ("this type of a figure is never allowed"): diagram-first, minimal words, block time at the
  START of the axis, big type; annotations that crammed the old one are cut, prose carries them.
  (6) The article is the **"Collaborative research paper"** (never "a collaborative living research
  paper"); the meta line in the article abstract is cut. (7) Article sections open with a SHORT intro
  paragraph (content, never meta), then a **"Dive deeper"** disclosure with the exploration; the full
  WP-text injection is dropped (the intro/explore cutoff was unclear). (8) Standing lesson, again: ingest
  and dissect the IDEA; never transcribe instructions or mirror the input's phrasing into content.

- **2026-07-24 (the article rework: WP-mirrored structure + Niko's 22 flags)** — Niko reviewed the 24-section
  article: slop, hallucination, announcer bias, and speculation flagged across 22 screenshots; the whole
  article ordered rebuilt. RULINGS, all executed: (1) **Structure**: the article now mirrors the
  whitepaper's 13 sections exactly; each section = the WP text as intro + a "Let's explore more" disclosure
  with the research part; compose-article.py injects the WP text at build time so the surfaces cannot
  drift; footnote definitions single-sourced from the WP. (2) **Block time def is his sentence, verbatim**,
  both papers: "Block time is a decentralized measure of time defined by globally verified proof of work
  rather than any clock, government, or trusted authority." (3) **WP §12 two-layer node scheme cut** (not
  in spec); storage = open INCENTIVE problem; the hybrid demoted to a labeled candidate (§2 updated).
  (4) **Forks mentioned in exactly one place** (article §8 explore, as a corner case); the WP's fork
  sentences cut. (5) **Seal cap abolished** on both sides — incentive frame, "a cap would be a policy doing
  an incentive's work"; §2/§6.4 updated. (6) **Genesis reframed as a launch problem** with the beacon-node
  candidate + per-key injection, open math = no early advantage (§6.1). (7) **Default-metrics card
  removed** — not a problem (§6.5). (8) **Pulse-clock problem restated plainly**: the real problem is a
  native decentralized way to keep time, replacing the timechain dependency. (9) **karma-flow figure split
  in two** — karma-flow-plain (§7: attestation / karma reading / quorum) and karma-flow-money (§9:
  attestation or quorum only; karma-as-oracle in money dealings is rare, article-only); permanence stated
  once at the top; both figures mobile-first (420-wide, no zoom needed); old figure → legacy/. (10) **Cut as
  hallucination/boast/speculation** (archived, PIPELINE PAST): §4 market-in-keys/goodwill paragraphs, §5
  "independent machines check each other" boast, the "node paid in standing" uses card, the mono-source
  reference view, "buildable from the whitepaper alone", the fork one-liner in WP §13, the duplicate
  closer. (11) **Both closers rewritten**; the article closes "Take it apart." (12) Announcer bias banned
  and swept: we never say we are going to say a thing; we say it. verify GREEN; local only, NOT deployed.

- **2026-07-23 (Chronicle rulings; article finalized to 24 sections)** — Chronicle read and mirrored;
  MEETING-CHRONICLE.md one-pager written for Niko's meeting with Luka Dover. RULINGS: impression layer vs
  consequence layer is the frame; consent divergence + sacrifice-vs-skin-in-the-game are main talking
  points; NO destruction/burn anywhere in Nown (skin in the game = punished wrong, rewarded right,
  market-aligned); outcomes stay binary, interpretation is the application layer's business ("the app
  layer is where Nown becomes civilization; the protocol is the engine"); receipts borrowed with credit
  (§5b, under discussion); crossover fleshed out as ARTICLE §21; the reference client (minimum useful
  product) designed as ARTICLE §22 with a non-normative mono-source-discount reference view. ARTICLE
  retitles under the vocabulary law: §9 "Deductions and vouching", §10 "The verdict"; the loaded-word and
  karma-stake sweep applied article-wide; WP §12's node-pledge sentence aligned to §0 deduction
  mechanics (law-consistency fix on a locked surface, logged).

- **2026-07-23 (WP reading batch; vocabulary law; deduction mechanics; three polar outcomes)** — Niko's
  rulings, all folded into §0 and the WP: (1) **Vocabulary law**: honest/dishonest, good/bad,
  virtuous/malicious, true/false (outside boolean algebra) are banned as emotionally loaded; the protocol
  speaks in winners/losers, correct/incorrect. verify.sh now enforces it on the WP. (2) **Karma is never
  staked or escrowed**: a correct outcome ADDS, an incorrect one writes a permanent mark and a DEDUCTION;
  vouchers take a deduction too. "Burns the staked standing" is dead language. (3) **Rulings are polar**:
  both correct, or one correct and one incorrect; both-fail cannot exist. The karma-flow figure redrawn to
  show all three outcomes and the movement of the money deposits per phase. (4) **Seal expiry = a voiding
  mark**: a timed dealing signed at sealing appends a permanent voiding mark at a stated block; clients
  read the pair as a lapsed term. (5) "Nown EXTENDS the personal mechanism of trust to stranger scale"
  (never "puts it back"). (6) Empty absolutes ("there is no banking a key") weeded. (7) The article is
  named "a collaborative living research paper", never "the full construction". (8) The total-vs-density
  speculation moved out of the WP; the WP states only what is verifiably in the design. Also fixed this
  session: a renderer bug that ate up to three words before every footnote marker (the §8/§11 garbling
  Niko caught), and the WP closing's relative link.

- **2026-07-23 (brainstorms ruled; edit plan A-G approved and executed)** — (1) **Base karma never
  declines with time**; only recorded events (negative karma, a deduction) move it down; DOT alone carries
  time; the raw total is its own metric (top total + average DOT = the proven veteran at low tempo; the
  reverse = the unproven sprinter). §0 corrected, propagated everywhere. (2) **Asymmetric mint approved**:
  each side bounded by the OTHER's staked standing (karma-flow radiation restored); empty rings mint
  exactly zero; genesis narrowed to the t=0 convention + rates + sims (§6.1). (3) **Silence in
  attestation is a context term**, and its meaning is visible per-dealing on the record. (4) **Two-phase
  clock approved**: borrowed tick from day one, native pulse in shadow, deterministic saturation
  switchover, one-way but community-revisable (§6.7). (5) **Quorum economics reworked**: percentage cut
  of the stake, loser-pays from deposit, call-precedes-dispute, lapsed call = timeout + unresolved;
  small-stake impunity accepted openly; mutual-marking after a failed call UNDER DISCUSSION (§6.6).
  (6) **Seal schema fixed** (subject countersigned, payload-hash off-record, slug as capped opaque bytes;
  semantics application-side) (§5b). (7) **Closing links stand wherever Niko orders them**; VOICE gains
  the exception. Local preview only; NO deploy without his word.

- **2026-07-23 (final-pass flags AWAITING NIKO — protocol substance, not mine to decide):**
  (a) **Does the raw karma score decay with time, or only Karma DOT through its denominator?** §0 carries
  "Declines over time unless renewed" from the era when karma WAS the density; both papers now say the
  score moves only on events. One of them is wrong; his call, then every surface aligns in one session.
  (b) **Attestation silence.** The WP carried "silence past the deadline reads as success", which is in no
  law; cut from the WP pending his ruling on what silence means in party attestation.
  (c) **The genesis wording in the WP.** "Two empty keys stake nothing, so they mint almost nothing" gives
  a hostile reader the bootstrap dead-end (everyone starts at zero, mint bounded by stake, so nothing can
  ever mint). Genesis is banned from the WP as an open problem; the mint sentences need his ruling on how
  to state the bound without asserting a system that cannot start.
  (d) **Both papers' closings cross-link each other.** VOICE says pages never reference pages; the links
  were cut from the WP text (navigation lives in the page chrome); the article's closing links stand
  pending his call.

- **2026-07-23 (the construction discussion becomes structure; five rulings)** — The ten Q&A answers were
  NOT law (Niko: they were a discussion and a test); they now live as §5b reference constructions, under
  discussion, and §6 holds only the genuinely open. RULINGS folded in: (1) steward anonymity is a HARD
  RULE, in §4 — no attributable act at any step, the client reads the verdict as its oracle; (2) Nown owns
  no escrow — any escrow service implements Nown as its resolver, the 2-of-2 is the reference construction;
  (3) a quorum seat IS a dealing — matching mints (bounded by the bond), wrong or silent is a failed
  dealing, bond to the winners, the burn is the slash; (4) the panel is guaranteed odd (even count at the
  deadline drops the first-registered ballot) and a minimum panel derives from the case's weight; (5) the
  pulse clock direction approved — time from the protocol's own activity, measurement + anti-gaming open
  (§6.7); seal slugs recorded as emergent taxonomy (§6.8). Article gains a Voting section, a use-case
  carousel, and a "Work on these problems" carousel; the same carousel format will carry the simulations
  when the protocol is far enough along.

- **2026-07-22 (karma is the score, Karma DOT is the density; concept cards balanced)** — Niko's
  correction, now folded into §0: karma is a key's score on the record, and Karma DOT is that score divided
  by the time the key has been alive. `what-is-nown.html` carries five bullets per concept, each traceable
  to §0 or §2, so no card outweighs another.
- **2026-07-22 (the whitepaper carries solutions only)** — Niko's ruling: "wp only has solutions. article
  discusses possible issues and engages developers in discussion. wp is facts only." The paper's Open
  problems section is REMOVED (13 sections now), as is the block-time paragraph that framed the external
  clock as unfinished work. Every open problem, and every "Work on this problem" invitation, lives in
  ARTICLE §19 alone. The paper states what Nown is and how it is built; nothing in it may hedge, qualify,
  or invite debate. Nothing was lost: the article already carried all nine problems and now carries the
  developer links too.
- **2026-07-22 (concept order: the record before karma; one spine for all three surfaces)** — Niko's ruling.
  The record must be presented before karma, because karma is computed from the record and has nowhere to
  live without it. §0's concept order is now Keys, The Record, Karma, Dealings, Oracles, Quorums, Seals,
  Application layer; the wording of each block is untouched (`nown-protocol-overview.md` still carries the
  original order and is superseded on order alone). Every surface follows one first-principles spine:
  axioms, principles, architecture, the build, the application layer. **Dispute resolution is demoted out
  of the protocol body into the application layer** in both papers: needing trust between strangers does
  not imply a dispute, and no use case is promoted over another. **Pretty good trust becomes a named
  section**: tamper-proofing is not a problem Nown claims to solve, and framing it as unsolved was hedging.
  Nown supplies the attainable where the preferable does not exist, and it is impartial, open to anyone
  regardless of method or motive.
- **2026-07-22 (no ZK; the record is public; genuine trust)** — Niko flagged the "Proving without showing"
  (zero-knowledge / selective-disclosure) sections as made-up with logic holes. CORRECT model, now LAW: the
  record is **public and immutable**; there is no secret-revealing. A key **seals** what it wants read to
  itself (permanent); a **browser filters** the view but nothing filters the record. Trust grows from being
  **genuine, not perfect** — real, human, fallible, and therefore satisfactorily trustworthy. ZK sections +
  ref removed from both papers; article now ends on "Genuine trust." Consistent with §0 (public record).
- **2026-07-22 (canonical definition engrained as LAW)** — Niko authored `nown-protocol-overview.md` and made
  it the canonical definition (new §0), immutable without his say-so. It sharpened three things I had wrong
  or missing: (a) the quorum chooses ONLY between outcomes **agreed before the dealing** (never a third,
  never redirecting funds); (b) the escrow **commits every settlement path up front** (a funded bitcoin
  output cannot gain new conditions, so 2-party never becomes 3-party at dispute); (c) the **steward bond**,
  which I had wrongly dropped when simplifying the quorum — stewards post a separate case-bound bond, match
  the majority for a bounty, forfeit for a wrong or silent vote; the protocol holds no funds or bonds. New
  open construction problems logged (§6.7-9): escrow-path bridge, quorum authorization, bond construction.
  ACTIONS: article's last section → "What is Nown?"; add the bond + pre-agreed-outcomes + all-paths escrow
  to article/WP (minor); figures still owed (WP §3/§4/§5/§8). EXPOSURE CAP is NOT in the overview, so it is
  NOT added; left as a possible future item pending Niko.
- **2026-07-21 (fourth pass; value-subjectivity, node hybrid, seal dilution; → DEPLOY 0.1)** — **Worth of a
  dealing is subjective and unmeasurable** (Niko), so the mint canNOT be value-proportional; Nown mints in
  **standing** only; value-quantification is a HARD PROBLEM, explained in ARTICLE §17, kept OUT of the WP.
  The value lines ("a thousand dollars…", "value at risk") were removed from both papers. **Node payment =
  HYBRID** (approved): user-device swarm + karma-paid proving nodes (proof-of-retrievability); detailed as
  ARTICLE §9. **Seal dilution**: cap the RECEIVER, not the granter (a school issues many at once); a key
  that collects unlimited seals dilutes them; hard problem, ARTICLE §16/§17. **DEPLOY**: after this pass is
  verified, clean the GitHub history and post 0.1 live (Niko authorized). From 0.1 on, GitHub is the public
  record: push NOTHING (not even a PR) until worked through locally AND approved as a standing PR.
- **2026-07-21 (third pass; deliverables + brainstorm directions)** — **Idle actively erodes DOT** (not
  neutral): area ÷ growing time falls, so no banking keys; pre-generation is harmful, not just useless.
  **"Seal" CONFIRMED** as the name for permanent/termed key-fixtures (credential, badge, certification,
  season ticket, ownership); **limit seals** (cost + rate tied to block time) to curb bloat. **Mint**:
  amount fixed in-protocol per dealing type, **percentages only**; brainstorm how-much/from-where/
  proportion (leading: value at risk); bootstrap open. **Paying nodes**: major open problem; brainstorm
  karma-as-pay vs. user-device swarm (Pied Piper); no coin, no money-movement. **Quorum scaling
  visualized** in WP §9 (`quorum-scaling.svg`). **DOT figure** added (`karma-dot.svg`, WP renderer now
  supports FIGURE markers too). **Full article section on seals + corporate keys/ownership** written (§16),
  rigorous register (Niko: no throatclearing/slop/manifesto — these are scientific papers). Everything
  LOCAL, verify GREEN; deploy only when Niko is fully satisfied.
- **2026-07-21 (second correction pass; §2 tightened)** — Fresh keys are **ZERO**, not a near-zero seed,
  worthless like an unused bitcoin address; karma is minted **through successful dealing** (bounded by stake
  × standing), which reconciles "minted for newcomers" with "no free handout." **Cataloging**: browsers list
  only keys with history. **Truth is the verdict**: Nown does not police "fakes" (subjective); the oracle
  (parties or quorum) defines the outcome and that is the only truth; users may game by any means; make
  **losing** costly, not playing. The "authenticity / make-faking-too-expensive" framing is DELETED as wrong.
  **DOT math** confirmed as the mean of the karma curve over time alive (birth = first appearance); idle-
  after-activity craters it, pre-creation does not (no aging benefit exists). **Corporate keys**: a firm
  *creates* a key via an authorized human; the key *is* its reputation; ownership fixed on the key by a
  quorum-ratified **seal** (working name). **Seals** = signed/ratified add-ons carried with the key (tutor
  endorsement, certification, ownership) — a common name is wanted. **Storage**: the record lives on a
  **node network** (replicated, anchored to the timechain), its own article section; node incentive is open.
  DOT figure added. Do NOT deploy until Niko is satisfied.
- **2026-07-21 (protocol understanding corrected at the root; §2 rewritten)** — Niko corrected several
  things the assistant had wrong. **Karma IS minted** for new legit users (a fixed supply would capture the
  network for first-movers); "never minted" was wrong; the mint must resist sybil/DDoS and low inflation
  (§6.1). **Age/time counts** in Karma DOT (it is the denominator); only seniority-by-itself is worthless;
  "age counts for nothing" was wrong. **Collusion is beaten by cost, not detected** — no collusion-detector,
  no correlated-error scatter theory; quorum size + entropy scale with network size, and a **stalled count
  is answered by a larger quorum** (limit derived from network size, §6.3). **Clustering/inside-dealing is
  natural and allowed** (corporations deal within themselves; banding together is civilization), so there is
  **no "closed-ring problem"** to frame; corporate keys + provable ownership transfer is a likely killer app
  (§6.4). **Rich/patient growing faster is fine** — not the protocol's business; removed as a "constant"
  concern. **Multiple keys are fine** with rapidly declining marginal utility (2-5 typical: public / private
  / business / anon); a double life is possible but costly, like meatspace; we do not stop spam, we make it
  not worth it, and bots filter out of the human graph easily. **Trusted/outside oracles are main-net-
  forbidden**, only valid in a **fork** (a separate WoT). **"More than one Nown" corrected**: one protocol
  and one record, many **client-side views/browsers**; forks are separate networks, a different case.
  **Karma is computed by readers**, not stored on the key; the base protocol sets the default Karma-DOT
  metrics; browsers filter. Karma-browser filtering over a permanent WoT is a **killer app** (research +
  new article section). Method reaffirmed: the **David rule** — take away everything that is not Nown.
  This doc is the living basis; keep it correct.
- **2026-07-21** — Karma model corrected off burn-conservation to **density-of-conduct that flows**
  ([[karma-flow]], [[SPEC]]): a density over time (**Karma DOT**, measured against blocktime), flowing from
  real dealings via an oracle, never minted. Burn-conservation + tenure fell to Niko's proof (revising Q6),
  tombstoned to legacy/. Keys are property (sellable). **Quorum simplified to a plain majority-vote guessing
  game** (the sealed-tally / surprisingly-popular / correlated-error machinery was assistant
  overcomplication, cut). New directions to explore in the article: the **timechain tether** for the
  tamper-proof record and as the Karma-DOT clock; **PGT** (pretty good trust, by analogy to PGP) as the
  honest good-enough guarantee; PoW reframed as impractical rather than wasteful (its token incentive is
  the thing Nown lacks). New open problem: **what counts as "a dealing," and how a bogus dealing is caught,
  is another oracle problem.** New example uses: karma-filter hiring (sign-to-prove-eligibility becomes a
  legal oracle for the hirer), credential replacement via a tutor's staked badge, and a trustless notary
  (wedding certificate, translation attest). [[GUARDRAILS]] written and wired into [[CLAUDE]] to stop the
  AI slop + agenda drift Niko caught in the first rewrite.
- **2026-07-20** — Bible created from the architect 21-question protocol. Reputation-first
  identity locked (§1); true finality everywhere (Q7: retrospective review CUT); steward
  pay must clear reading cost (Q8); all-evidence philosophy (Q10); four karma surfaces
  named (Q11); Chronicle restored article+WP-reference (Q12); v0.1 until release, history
  public only after (Q14); article publishes when hardened (Q15); sims rebuilt to
  post-rewrite spec (Q16); all 65 review findings integrated in one pass, each re-judged
  against the tolerated-imperfection law (Q19); article derives parameter defaults (Q20).
