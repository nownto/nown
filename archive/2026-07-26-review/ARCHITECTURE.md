# NOWN — ARCHITECTURE

**This document is law.** Written 2026-07-20 from Niko's answers to the architect
21-question protocol. When any other document — [[MASTER-DESIGN]], [[WHITEPAPER]],
[[ARTICLE]], site copy, wiki — conflicts with this one, this one wins and the other is a
bug. Every session reads this file first, in full. When a decision changes, this file is
updated in the same session, with a decision-log entry.

---

## 0. What is Nown? — CANONICAL DEFINITION (LAW; changes ONLY on Niko's explicit say-so)

Source: `nown-protocol-overview.md` (Niko-authored). This is the authoritative definition of the protocol.
No session may alter it without Niko's word. Every other document (WHITEPAPER, ARTICLE, site, wiki) conforms
to it; where any of them conflicts, this section wins. Nown is built from eight concepts.

**Keys.** Every participant acts through a public/private keypair. The public key is the account others know
and the anchor for its record. The private key proves control without being revealed; public-key
cryptography lets others verify control without seeing or holding it. Keys are property, kept, transferred,
or sold. One person may hold any number of keys.

**The Record.** One public, append-only, permanent record. Independent nodes hold and verify it. Ordered by
block time, a public clock no participant controls. Anyone may verify it. (Niko, 2026-07-22: the record is
NOT advertised as anchored to bitcoin's timechain. Nown is impartial and must not be coupled to any single
network; which clock, and whether Nown mints its own, is an open problem, §6.7.)

**Karma.** A key's score on the record. Tied to the key, not to any platform. Anyone can compute it from
the public record. A fresh key begins at zero. Minted only through successful dealings. It moves only when
an event is recorded to the key: a success raises it, a failure or deduction lowers it; time alone never
moves it. (Niko, 2026-07-22: karma is the SCORE. 2026-07-23: base karma does not and cannot decline with
time; only recorded events move it. 2026-07-24: **Karma DOT is an application-layer metric, not a protocol
object** — no separate DOT section anywhere; the papers name it in the application layer as the example of
a metric computable from the record, with the karma-dot figure kept there.
2026-07-26, Niko: **there is no staked standing, and karma is never staked, escrowed, or transferred.**
The word "stake" leaves karma prose entirely. Two rules replace it, both protocol-fixed:
(a) a dealing **ruled correct adds to each key an amount fixed from the OTHER key's karma band**, so a
proven counterparty confers more, a key with no karma confers none, and two empty keys dealing only with
each other add exactly nothing (this, not any stake, is the sybil bound);
(b) a dealing **ruled incorrect writes a permanent mark on the failing key and deducts a fixed share of
that key's OWN karma**, so the established lose more for a failure and a key with nothing carries the
permanent mark, which is the whole of what it has to lose. Niko asked for the raised stakes on the
established side; sizing the deduction by the failing key's own score rather than the counterparty's is
the form that gives him that without making it costless to fail a newcomer.)

**Dealings.** A dealing is any interaction requiring an element of trust between strangers. Its possible
rulings are fixed before it begins, and they are polar: both sides correct, or one correct and one
incorrect; there is no ruling where both fail. A correct outcome adds karma to a key, an incorrect one
writes a permanent mark and a karma deduction, and a key that vouched for the incorrect key takes a
deduction as well. (Niko, 2026-07-26: **there is ONE kind of dealing and money is voluntary.** A dealing
that carries money is the same object with deposits attached; certifications, quorum seats, and node
service are not separate species. **The arbitration fee is posted at creation** by the party who opens the
dealing: unused it returns, used it pays the panel, and where the dealing carries money the loser
reimburses it from his deposit. This is what pays a panel called to ratify a fact no money rides on.
**There is no middle state**: every dealing ends in one of the two outcomes it fixed, and one of those two
is the timeout outcome, so a deadline that passes with no attestation and no verdict resolves the dealing
rather than leaving it open. The word **unresolved is banished** from Nown; a lapsed call is not a third
state, it is the outcome both parties agreed to at creation.) (Niko, 2026-07-23: winners and losers, correct and incorrect; the record simply adds and deducts.
2026-07-24: **the quorum's moment is a setup term** — a dealing fixes at creation whether a quorum is
called only on a dispute, or at once to ratify. 2026-07-25, Niko settled the ratification outcomes:
**like any dealing, a certification fixes exactly two outcomes, both agreed at creation, and the panel
picks one.** They are **affirm** (seal affixed, the issuer correct) and **deny** (no seal, the issuer
marked). There is NO third "decline the fact" outcome — deny IS one of the two, so this is not an open
question. (Niko, 2026-07-26: **a denied certification marks the ISSUER alone.** The two outcomes attach to
the issuer's claim; the subject countersigns to consent to the seal and is not a party to the ruling, so
no middle state arises. Cost accepted openly: the buyer of a false credential is not marked, only the man
who sold it.) Separately, if the CALL goes unanswered no panel seats and the dealing resolves to the
**timeout outcome it fixed at creation**, which is one of its two outcomes, so the polar law holds.
**Terminology (Niko, 2026-07-25): the panel is CALLED, never "drawn," because a called steward may answer
or decline; "drawn" is banished from Nown prose.**)

**Oracles.** An oracle supplies the fact an interaction depends on. The parties may settle by mutual
agreement; if they disagree, a quorum may decide **between the outcomes agreed before the dealing**.
(Niko, 2026-07-24: those TWO are the only oracles. Reading karma or any metric from the record is an
**application-layer gate**, an oracle only in a figurative sense; a gate rules nothing, risks nothing,
and is never presented in the same category as attestation or the quorum. The papers separate the two
clearly; the article is where the application layer is contemplated at depth.
2026-07-26, Niko: **a panel with no power over the event is a witness, not an oracle.** An oracle picks
between outcomes a dealing fixed; a panel asked to attest a fact that fixed no outcomes rules nothing and
moves nothing. Consequence, and the reason it matters: **a seal is a dealing like any other**, so its two
outcomes and its oracle are fixed at issuance and a challenge calls the panel to pick one. Without that,
"a false seal costs the issuer" has no mechanism, because there is nothing for a later panel to rule.)

**Quorums.** A random, anonymous panel of high-karma strangers. A steward does not know who the other
stewards are, how many sit, or how they voted. Each steward posts a **separate bond** to accept a seat, and
privately selects one of the **pre-agreed outcomes** before a block-time deadline. The majority answer is
the verdict; final. A steward who matches the majority earns a **prize**; one who votes otherwise or is
silent **forfeits the bond**. The quorum decides the outcome but **never takes custody of the funds**.
(Niko, 2026-07-26, the seating and settlement package, all approved:
**(1) The seat is a dealing** the steward opens with the case: he posts the bond knowing both endings.
**(2) The prize is a FIXED amount**, not a share of a pool, and forfeited bonds go **to the parties**, not
to the matching stewards. Both payees are known when the bond is posted, so every path is pre-signable on
a rail with no covenants, and no one needs the panel's size or the tally to settle. This supersedes the
2026-07-24 "forfeits are a bonus to the matchers" ruling, and it restores the correction recorded in
[[EDITORIAL-WP]] Q4 on 2026-07-22 that was never applied.
**(3) Ballots are committed, then revealed** after the deadline, so no steward can read a running count and
copy it. A seat that does not reveal inside the reveal window forfeits exactly as a wrong one does.
**(4) A seated steward has n blocks to answer or forfeit**, counted from the moment the panel fills.
**(5) Seats open at a block no one can predict**, derived from the case and a later block, so a call cannot
be front-run.
**(6) The roster for a case excludes the parties.** Their keys are public, so every verifier removes them
and no identity test touches a steward. This is what makes "strangers" true rather than asserted.
**(7) The seat writes NOTHING to the steward's key.** It settles in money alone: bond back plus the prize,
or bond forfeited. Crediting karma to a steward would name him as a panel member, which the anonymity rule
forbids; a key that wants its stewarding known affixes a **steward seal**, which names no case.
**(8) Panel size is hidden while the case is open**, which is the property that matters: no steward can
reason about the others, and no one can know the size in advance. After the reveal the ballots are on the
record, so the count is public like everything else. This is the one place Niko asked for more than the
mechanism can give, and it is stated rather than claimed away.)

**Seals.** Permanent, signed marks attached to a key: a credential, membership, ownership, authorship, or
another attestation. Issued by a key or ratified by a quorum. Every seal is permanent, like everything on
the record; a seal meant to lapse carries its ending inside it: at sealing the parties sign a timed
dealing that, at a stated block, appends a voiding mark aimed at the seal. Both marks are permanent, and a
client reads the pair as a lapsed term. (Niko, 2026-07-23.)

**Application layer.** Every conforming application computes the same karma from the same record. The
application decides how to filter and present the record; client-side rules do not change the record or the
karma. Karma may gauge competence without knowing the individual behind a key. (Niko, 2026-07-24: this is
where **Karma DOT** lives, the example metric, score over time alive, with the karma-dot figure; and where
**gates** live, a record reading used for access or eligibility, an oracle only figuratively.
2026-07-26: **DOT needs a prior.** Score ÷ age divides by zero at a key's first appearance and is maximal
at birth, so a key one block old with a single dealing outranks every veteran. The reading applications
use is score ÷ (age + a settling constant), the ordinary correction for an average over a short life. It
changes no protocol object, because DOT is not one. The article carries the arithmetic.)

**Consent and consequence (LAW, Niko 2026-07-26, verbatim in substance).** *"Everything that gets written
to the key has to come from consent and consequence."* Nothing lands on a key that its holder did not
agree to carry: a dealing he opened, a seal he countersigned, or the consequence of one of those. This is
why a seat writes nothing to a steward's key, why no seal lands without a countersignature, and why
negative history enters the record only through a dealing that failed.

**Agreed constraints (LAW).** The protocol takes no custody of trade funds or steward bonds. A quorum may
choose only between outcomes agreed before a dealing, never a third outcome and never redirecting funds. The
majority verdict is final within a block-time deadline. **The verdict is enforced by consequence, not by
cryptography** (Niko, 2026-07-26): the ruling is public, signing the ruled path is the last act of the
dealing, and a party who refuses has failed a dealing and takes the mark and the deduction for it. The
adaptor construction is dropped from the papers; an escrow service that wants cryptographic enforcement
may build one, and Nown owns no escrow either way. Steward selection, panel membership, panel size, and
individual ballots stay hidden from the stewards. The base protocol accepts no external authority as an
oracle (a network that did would be a fork). Karma filters, thresholds, rankings, and presentation belong to
the application layer. Open construction problems (escrow-path bridge, quorum authorization, bond
construction) are in §6; they are NOT to be presented as implemented.

---

## 1. Identity — what Nown is (the confirmed mirror, corrections verbatim)

Nown is **portable reputation for sovereign individuals** — the quintessential bond
between strangers, reinvented. It is NOT a trade-dispute platform; dispute resolution is
one obvious example use and the origin of the idea, never the definition.

**Karma is the product**: proof of conduct you own. It is a **density of good dealing over time**, the
default unit being **Karma DOT** (delta over time). The span of time is real and counts in the figure;
what counts for nothing is seniority by itself. A key that has existed for years and done little is worth
little; a dumb fifty-year-old and a smart twenty-year-old. Conduct over the span is everything. Karma is
**computed by every reader from the record**, not a balance stored on or controlled by the key. It
**flows** to a key from the standing a counterparty stakes by dealing with it, and it is **minted** for
new legitimate users so the network is not locked to first-movers (see §2, the mint). Impossible to buy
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
evidence, without prejudice or a possibility of corruption**. Evidence can be faked — it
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

**The key.** A person acts under a keypair: the public half is the visible account others know it by and
the anchor of its record, not a name and not proof of identity (a name may be appended, never by default);
the private half proves control and ownership. Nown is about trust, not identity. A key is
property (keep, sell, transfer). Anyone can create any number of keys at any time; we cannot and do not
stop that. Extra keys have **rapidly declining marginal utility** — a person wants a few (a public key, a
private main key, maybe a business key like a LinkedIn profile, maybe an anonymous key for sensitive
dealings). A double life is possible and, as in meatspace, **costly**; Nown is what makes it costly in
cyberspace. The main benefit is a **provable, permanent, sovereign identity**. Side effect: bot and sybil
behavior is easy to filter out of a real human graph, so any app can screen it without the protocol
banning anything.

**The record.** One public, append-only, permanent record, the monolith of truth. Tamper-proof without a
company via the **timechain tether** (borrow bitcoin's proof-of-work permanence, and its blocks as the
shared clock). Coarse blocks are enough; per-second time is client-side presentation.

**Karma DOT, the product.** Karma is a **density of good dealing over time**: Karma DOT, delta over time.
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
reserve gives zero benefit and, once it is on the record, quietly costs DOT every idle block. An unused,
unregistered key is invisible (like an unused address); the moment a key lives on the record, idleness bleeds
its DOT. This is the opposite of hoarding, and it is what a portable reputation should do. Karma is **computed by each reader from the record**, not a balance the key holds. The
base protocol fixes the **default Karma-DOT metrics**; browsers filter on top; more defaults added over
time. See the article's DOT figure.

**Fresh keys are ZERO, and minting happens through dealing.** A brand-new key holds **nothing**, worthless
like a bitcoin address that has never been used. No starting seed, not even near-zero (Niko corrected my
earlier "small seed" AND my earlier "never minted"; both were wrong). Karma is **minted by successful real
dealing**: when two keys deal and it succeeds, new standing is created for each, **bounded by the standing
the OTHER side staked** (karma-flow radiation, restored 2026-07-23: karma flows to you from the trust your
counterparty put at risk on you). So the supply grows with the honest dealing done in the network,
never locked to first-movers, with no free handout at birth. Two zero keys dealing only with each other mint exactly **nothing** (each bounded by standing the other
does not have) — that is the sybil defense, with no smuggled floor.
Because a key with no history is indistinguishable from any other empty key, **karma browsers catalog only
keys that have history**; an unused key is invisible, like an unused address. **The mint amount is NOT the
client's to set** (or anyone could print karma by creating events and naming a stake). It is **fixed in the
protocol, one rate per kind of dealing**, and expressed in **percentages, never raw numbers** (Niko: Nown
works in percentages only — scale-free, no arbitrary magnitudes). **We CANNOT measure the worth of a
dealing** (Niko, HARD PROBLEM): value is subjective (the same exchange is precious to one, trifling to
another; even a money price is only what two agreed, not a common yardstick), so the mint canNOT be
value-proportional. Nown mints in the one quantity it can read, **standing** (staked karma), bounded by the
standing staked, so two empty keys mint nothing. That leaves the **genesis unsolved (the hardest problem)**:
at the start no one has standing to stake, and there is no worth-measure to seed the first standing without
opening a faker's door. Mint RATES (%, per dealing type) + low inflation also OPEN. Value-quantification =
HARD PROBLEM, fully explained in ARTICLE §17, kept OUT of the WP until solved or redundant (§6).

**Truth is the verdict — we do not police "fakes."** Whether a dealing was "real" or a party "lied" is
**subjective**, and Nown makes no claim about the truth of the world. It **defines** the outcome through the
oracle a context chose (the two parties, or a quorum), and **that verdict is the only truth it records**.
Users may play a deal however they like, by any means; their incentives are their own business, not an
interesting problem to solve. A "fixed" or fraudulent trade that the counterparty accepts, or that a quorum
rules for, is **true for Nown**, because the oracle said so and no higher court exists. What the protocol
does is make **losing costly** (permanent negative mark, staked money moves, a karma deduction), so
honest dealing is the paying strategy without anyone judging the players' hearts. There is NO "authenticity
oracle problem" and NO fraud detector; that framing was wrong.

**The flow.** On success, a dealing mints standing for each, bounded by the standing the other staked. On failure, the failing key is marked and the voucher loses the standing it staked. Standing handed
out for free is worthless (a ring would hand it to itself), so a bare assertion moves nothing.

**Clustering is natural, not an attack.** People and firms deal within their own circles; a corporation
deals within itself constantly. Banding together to attain more is the cornerstone of civilization, and
karma must respond to that natural growth, not fight it. There is **no "closed-ring problem."**

**Seals (name CONFIRMED by Niko) + corporate keys.** A **seal** is any permanent (or termed) fixture bolted
onto a key that travels with it on the record: a credential, a badge of honor, a certification, a membership
or **season ticket**, or a company's ownership record. **The key's history is what it did; its seals are
what others have certified about it.** A seal is granted through an oracle (a signer who stakes his standing,
or a quorum that ratifies), so a false seal costs the sealer like a failed dealing. **Seal accumulation — an incentive, never a cap** (Niko, 2026-07-24,
superseding the receiver-cap framing): no cap exists on either side, and none could be instituted; policies
fail to predict human action. The granting side is priced by risk (a sealer stakes standing on every mark; a
school graduates a class at once). The receiving side is priced by weight: a seal adds only what its
issuer's standing says it adds, so marks from unknowns add nothing however many a key collects. What stays
open is the READING: how an application weighs many marks from few issuers, and slug convergence (§6.4). Some seals are permanent (a degree), some lapse (a
season ticket). A company is NOT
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
node service as a dealing paid in standing — a node pledges the whole record, proves on challenge it still
holds every part against the committed fingerprint, earns standing for faithful service, takes a deduction
for going dark; Chronicle-credited receipts make each acceptance checkable; clients may hold shards for
breadth. The BET (unproven): standing alone can pay for a storage network. OPEN: the incentive itself, the
proof, its frequency, the shard, the handoff (§6).

**The oracle.** Something decides whether a dealing succeeded. On the main net there are TWO oracles and
no more: the parties attest, or a **quorum** judges. Reading karma is an application-layer gate, never an
oracle (corrected 2026-07-26; the third oracle died on 2026-07-24 and this line survived it). A **trusted or outside oracle
is NOT allowed on the main net** — a corruptible party would dilute the very trust karma exists to produce.
A use case that needs a changeable or trusted oracle is a **fork** (below), never the main net.

**The quorum — a majority-vote guessing game, nothing more.** A panel called at random, anonymous, voting
in secret; the **majority answer wins**; nothing else. We do **not** detect collusion. We make collusion
**infeasible by cost**: the quorum's **size and entropy scale with the network**, so swinging enough
stewards becomes practically impossible as the network grows. **If a count is not reached** (a stall or
grief), the answer is to **grow the quorum** (more entropy, harder to capture), up to a **limit derived
from network size** — a bigger network fields larger, smarter quorums. That limit is an OPEN parameter (§7).

**Forks vs. views — two different things the assistant kept confusing.** (1) **Views/browsers** are
entirely **client-side**, built from the same spec, reading the one record; they extract different filters
and views, but the protocol and the record are one. This is what "read karma however you like" means.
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
quorum size and entropy scale with network size, and a stalled count is answered by a larger quorum ·
**density-of-conduct karma (Karma DOT), computed by each reader from the record, measured against
blocktime**; the base protocol fixes the default DOT metrics and any browser filters as it likes ·
**karma is minted for new legitimate users** (sybil/DDoS-resistant, low inflation) and **flows** from real
dealings; no free-endorsement layer (a staked vouch on someone you actually dealt with is the flow) ·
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
2026-07-23): the steward deals service, stakes his bond, and the verdict is the oracle for that dealing
exactly as for the parties' — matching the majority returns the bond with a **fixed prize** from the fee,
and a miss or a silence **forfeits the bond to the parties**; the seat writes nothing to the steward's key
(2026-07-26, §0 Quorums) · **silence = forfeit**: a steward who does not reveal inside the reveal window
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

- **Escrow paths (SIMPLIFIED 2026-07-26, Niko: enforcement by consequence).** The adaptor construction is
  DROPPED. Its keystone could not be closed: each path was locked to an adaptor point committed at funding,
  and at funding the panel does not exist, so no one can hold the secret behind it. What replaces it needs
  no new primitive. The two traders hold the money in a 2-of-2 of their own with every ending pre-signed at
  funding, the verdict is public on the record, and signing the ruled path is the last act of the dealing.
  A party who refuses has failed a dealing: permanent mark and deduction, readable by everyone he will ever
  deal with again. Nown owns no escrow; a service that wants cryptographic enforcement may build one.
- **The vote (REVISED 2026-07-23 to the anonymity hard rule).** A steward PUBLISHES NOTHING attributable,
  ever. He takes a seat by an anonymous ring-signed registration carrying a fresh one-time payout key and
  a case-scoped nullifier; he casts a ballot the same way. Per [[GUARDRAILS]] §2, everything is hidden
  except each ballot's choice: the tally counts the choices of valid anonymous ballots, the majority is
  the verdict, and the steward's CLIENT reads the verdict as its oracle — it sweeps his bond plus his
  share of the forfeited bonds if he matched, or does nothing and the bond falls to the winners if he did
  not. No share-publishing, no attributable act at any step. OPEN: funding the bond without linking its
  source (the hard residue), and the exact anonymous-ballot scheme.
- **The call, then the dispute (Niko, 2026-07-23, revised 2026-07-26).** A dispute is not open when a party
  wants it; it is open when a panel exists. The call goes out with the preview. The evidence window runs a
  fixed span from the call and closes on its own tick, so no registrant can time the close against a party.
  **Seats open at a later block no one can predict**, derived from the case and a block after the call.
  Qualified keys commit bonds; at the panel minimum the dispute opens and the ballot clock starts, and every
  seated steward has n blocks to commit and reveal or forfeit. A lapsed call resolves the dealing to the
  **timeout outcome fixed at creation**; there is no "unresolved" state.
- **Panel arithmetic (Niko, 2026-07-23, corrected 2026-07-26).** The verdict must always resolve one of two
  ways, so the panel is guaranteed odd: if the revealed count is even, the ballot with the **highest linking
  tag** is dropped. "First registered" was not implementable, because anonymous registrations reach nodes in
  different orders and two nodes could compute opposite verdicts; a linking tag is a value every node
  derives identically from the ballot itself. **A dropped steward's bond returns**, and he neither gains nor
  forfeits. A minimum panel is guaranteed per case, from the WEIGHT of what is being arbitrated and from the
  capture bound in §6.3; under-minimum widens the call. OPEN: the weight-to-size function.
- **Steward selection (VRF sortition).** **The roster for a case is every key above the standing bar at the
  opening block, less the two parties** (their keys are public, so every verifier removes them and no
  identity test touches a steward: this is what makes "strangers" a fact rather than a claim). Each roster
  member computes a verifiable random function over (case id, opening tick) and qualifies below a threshold
  set for the wanted panel size. Qualification stays private until used, so membership and size stay hidden,
  including from stewards. The VRF output is the nullifier: one seat per key per case, no correlation across
  cases, enforced by a linkable ring signature rather than by an unenforceable convention.
- **The case file.** Exhibits publish until the close tick; admissible means committed AND readable before
  close (a hash whose bytes are not on the record is not evidence). At close the file's Merkle root is
  written; stewards read by that root, so all read identical bytes.
- **Case preview (Niko, 2026-07-23).** Before accepting a seat, a prospecting steward sees the case's
  characteristics — class, weight band, evidence size, terms (bond, prize, deadline) — and NEVER a party.
  The preview is what makes joining an informed decision. OPEN: exact preview fields, and how the preview
  avoids becoming a fingerprint of the parties.
- **No verdict at the deadline (revised 2026-07-26).** Grow the panel to the limit first. If a count still
  fails, the dealing resolves to the **timeout outcome it fixed at creation**, every bond returns, and no
  prize is paid. There is no third record state: the parties chose at creation which way a silent deadline
  falls, and it falls that way.
- **What a verdict writes.** Parties: success event for the upheld key (mint bounded by standing staked);
  permanent failure mark on the other, a deduction against its own karma, and a deduction for any voucher;
  money along the precommitted path. Seals untouched, except an ownership case writes the new ownership
  seal and marks the old superseded. Stewards: the seat IS a dealing (§4), so matching mints karma bounded
  in money alone: bond back plus a fixed prize for a match, bond to the parties for a miss or a silence.
  Nothing is written to the steward's key (2026-07-26).
- **The seal entry — schema (Niko-approved shape, 2026-07-23).** The protocol constrains the SHAPE of a
  seal, never its meaning. One fixed-schema record entry: `subject` key(s) · `issuer` (a key, or the case
  id of a ratifying verdict) · issuance `tick` · `term` (permanent or expiry tick) · `label` (the slug:
  raw bytes, protocol-normalized lowercase NFC, hard cap ~32 bytes, otherwise opaque) · `payload hash`
  (32 bytes committing to whatever document the seal is about) · the `challenge terms` (a seal is a dealing,
  so its two outcomes and its oracle are fixed at issuance, 2026-07-26) · `signature` (issuer's, or the
  quorum threshold artifact). The DOCUMENT is never written to
  the record: it stays with the holder or application; the record proves what was sealed, when, by whom,
  with what at stake, and anyone shown the document verifies it against the hash — sealed facts private
  by default, provable on demand. **The subject countersigns to accept**: no seal lands without consent
  (kills the graffiti vector; negative history comes only from failed dealings, never from seals). A
  later quorum ruling a seal false costs the issuer his stake, like a failed dealing. Semantics —
  taxonomy, directories, filters, convergence — are application-side ([[ARTICLE]] carries the slug
  discussion, §6.8 the open edges).
- **Node receipts (borrowed from Chronicle, UNDER DISCUSSION; description CORRECTED 2026-07-26).** A node
  accepting an event returns a signed receipt **acknowledging it and taking responsibility for including it
  in a later committed batch**. It cannot name the root: the batch does not exist yet. (The earlier wording,
  "a receipt naming the root it will be committed under," misdescribed Dover's published mechanism and is
  corrected here and in [[ARTICLE]].) A receipt not honored in a later committed batch is proof against the
  node, and the node takes a failed-dealing deduction. Node service becomes one more dealing; suppression
  requires every node at once, each refusal-after-receipt provable. OPEN: receipt spam bounds,
  multi-node submission etiquette.
- **Rail reorganizations.** Deadlines count in CONFIRMED ticks (depth d), so shallow reorgs change
  nothing; deeper ones re-time the affected cases, and reconstructed verdicts stand. The record is ordered
  by its own committed roots, so it never forks when a rail does. OPEN: d, and the re-timing rule.

## 6. Open questions (genuinely unsolved — do NOT paper over with a guess)

1. **Measuring a dealing + the genesis (REFRAMED 2026-07-24: a LAUNCH problem, not a distribution one).**
   Worth is SUBJECTIVE and unmeasurable, so the mint cannot be value-proportional; Nown mints in standing.
   The mint is **asymmetric**: each side's gain is bounded by the standing the OTHER staked, so two empty
   keys mint exactly zero and a newcomer climbs by dealing with proven counterparties. This solves the
   steady state; the genesis is the question of how to LAUNCH. Niko's candidate (2026-07-24): a **genesis
   beacon** — a node, declared openly in the record's first entries, that grants each new key one small
   karma injection and shuts itself down for good once block time / network action reach a stated
   saturation. OPEN: (a) the injection's size and schedule + the saturation test + the math that leaves
   the earliest keys NO unfair advantage; (b) mint RATES (%, per dealing type) and whether asymmetric
   minting inflates faster than dealing grows (SIMS needed); (c) reputation-lending (mono-source
   histories priced by the reader, bounds to verify in sims). NO fraud detector.
2. **Paying the nodes — CANDIDATE (demoted 2026-07-24; incentive problem).** Swarm + proving nodes
   earning standing by proof-of-retrievability is the current best candidate, never settled and never
   presented as design. Open: the incentive itself, the challenge, its frequency, karma earned, layer
   handoff. The bet, unproven: reputation alone pays for a node network.
3. **Panel size.** From network size (collusion priced out, function + limit to derive) AND from case
   weight (Niko 2026-07-23: the sufficient-steward threshold derives from the weight of what is
   arbitrated). Both functions open.
4. **Reading the seals + corporate keys (REFRAMED 2026-07-24: incentive, never a cap).** No cap on either
   side; granting priced by standing at risk, receiving priced by issuer weight. OPEN: how applications
   weigh many marks from few issuers, slug convergence under scale; the firm→key binding, fractional
   ownership, the ownership-dispute draw.
5. **Default Karma-DOT metrics — NOT an open problem (Niko, 2026-07-24: "karma dot calculation is very
   straightforward").** The base % set remains ordinary design work; its problem card is REMOVED from the
   article and it is no longer presented as unsolved.
6. **Quorum economics (REWORKED 2026-07-23, REBUILT 2026-07-26 on Niko's rulings).** **The fee is posted
   at creation** by the party who opens the dealing, not carved from a loser who may not exist. Unused it
   returns; used it pays the panel; where the dealing carries money the loser reimburses it from his
   deposit, so loser-pays survives economically. This is what pays a panel called to ratify a fact no money
   rides on, which the loser's-deposit rule could not. **The prize is a fixed amount per matcher, and
   forfeited bonds go to the parties**, so both payees are known when a bond is posted and no covenant is
   needed. **The call precedes the dispute**: the call goes out with the preview, the evidence window closes
   on its own tick, seats open at an unpredictable later block, and the dispute opens at the panel minimum;
   a lapsed call resolves the dealing to its **timeout outcome**. Consequence, accepted openly: small-stake
   disputes may find no panel, so cheap cheating often goes unjudged, close to how justice has always
   priced itself. UNDER DISCUSSION (article): whether the parties of a lapsed call may mark each other's
   karma (an unerasable grievance: gives small dealings teeth, hands every sore loser a knife). OPEN: the
   fee level, the bond priced against the cost of careful reading, and the deposit margin above the fee.
7. **The pulse clock (Niko, 2026-07-23: approved direction — time tethered to the protocol's own pulse).**
   Nown keeps its own time from its own activity, so a global quiet slows every clock equally and no
   outside network is trusted. The open pair: how exactly the pulse is measured, and how it cannot be
   gamed. Current best candidate ([[ARTICLE]] carries the dissection): the tick is the record's own
   committed-root sequence, a verifiable delay function between roots puts a floor of real, unparallelizable
   elapsed time under every tick, and the DOT denominator weights ticks by the standing staked in the
   dealings they carry — so spam from empty keys adds nothing (no standing staked), a whale who accelerates
   the clock decays his own standing with everyone else's and pays stake-at-risk to do it, no individual can
   slow the clock (only the whole network going quiet can, which is the feature), and a dead network's
   frozen clock is correct, not a failure. **Two-phase bootstrap (Niko, 2026-07-23, approved):** phase one, block time is a borrowed external tick
   (the timechain) and works from day one; the native pulse clock is specified and built from genesis but
   runs in SHADOW, its ticks computed and recorded, never authoritative. Activation is automatic and
   deterministic, no committee: when pulse breadth (distinct keys contributing saturated stake per tick)
   sustains above threshold X for Y consecutive ticks, every node reads the same switchover from the
   record itself; tick continuity is 1:1 and only the production rule changes. The switch is written
   one-way with the borrowed clock kept as a passive checkpoint — and like everything in open software,
   revisable by the dev community if it deems it necessary (Niko: nothing is impossible in open
   software). OPEN: X and Y, the exact pulse function, saturation curve, VDF choice and its
   hardware-advantage bound, interaction with node root-commitment.
8. **Seal slugs (Niko, 2026-07-23: brainstorm recorded).** A seal carries a free-text SLUG, opaque to the
   protocol. Taxonomy is emergent: popular slugs get adopted because filters select on them, and a slug is
   never ownable — its meaning is the standing of the issuers who used it, so a nobody issuing
   "harvard-md" moves nothing. Applications surface slug frequency weighted by issuer standing; karma
   filters over slugs give professional directories with no registry. A quorum call MAY carry slug
   eligibility as part of a context's pre-agreed terms — an application-layer construct, never base
   protocol (a filtered draw shrinks the anonymity set, so panel size must grow as the filter narrows;
   the base draw stays unfiltered). OPEN: convergence conventions, dilution interaction, the
   filtered-draw/anonymity tradeoff. Recorded as a use case, not protocol.
9. **Case-preview construction.** Informative to a prospecting steward, never a fingerprint of the parties.
9b. **Which root is the record (NEW 2026-07-26).** Tamper evidence was solved; agreement was never stated.
   Two nodes may each commit an honestly-formed root for the same interval, one carrying an event the other
   omits, and nothing said which is the record. **Rule adopted:** the canonical root for an interval is the
   one committed to block time FIRST, ties broken by the lower root value, and a joining node follows that
   chain from genesis. The paper states it. What stays OPEN: who pays to commit a root, how often, and the
   censorship bound (a node that anchors a root omitting an event it receipted is provably at fault, which
   is what the receipt mechanism is for, but the bound is unproven).
10. **Bond funding unlinkability.** A bond must be funded without linking the steward's funding source to
   the case — the hard residue of the anonymity rule.

## 7. Decision log (newest first)

- **2026-07-26 (the pre-publish review: eight protocol rulings, and the corpus rebuilt to them)** — A
  full adversarial read of every surface returned 110 flagged items; Niko answered them one by one and
  approved eight changes. All are folded into §0, §2, §4, §5b and §6 above.
  **(1) No staked standing.** Karma is never staked, escrowed, or transferred. A correct ruling adds an
  amount fixed from the OTHER key's karma band (so a key with no karma confers none, and two empty keys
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
  **(4) The quorum package.** Fixed prize instead of a share, forfeited bonds to the parties, ballots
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
  Also adopted: **the canonical root is the one anchored first** (§6.9b), a **linkable** ring signature so
  one seat per key per case is enforced rather than assumed, **drop the highest linking tag** on an even
  count with the dropped bond returned, **DOT reads score ÷ (age + a settling constant)** at the
  application layer, key loss stated as final with seed-phrase care in the article, and five source
  corrections (the FBI romance-scam figure was wrong by roughly ten times; the Chronicle paper's title and
  its receipt mechanism were both misdescribed). Review record: `archive/2026-07-26-review/`.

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
  the majority for a prize, forfeit for a wrong or silent vote; the protocol holds no funds or bonds. New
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
