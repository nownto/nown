# ARCHITECTURE section 0, as it stood before the 2026-07-29 rewrite

Kept whole under the zero-loss law. Superseded by the clean section 0 written on 2026-07-29 from
Niko's four rounds of correction; the dated ruling history it carried inline now lives in section 7.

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
writes a permanent mark and a karma deduction. (Niko, 2026-07-28: **vouching is not a thing at all. We
just deduct or add karma.** The clause that a key which vouched for the incorrect key takes a deduction is
RETIRED, along with the word. There is no vouch object, no voucher, and no third key drawn into a ruling:
a dealing is between its two keys and the ruling moves their karma alone. The 2026-07-17 no-endorsement
principle stands and is now simply a consequence, since there is nothing to endorse with.) (Niko, 2026-07-26: **there is ONE kind of dealing and money is voluntary.** A dealing
that carries money is the same object with deposits attached; certifications, quorum seats, and node
service are not separate species. **The arbitration fee is posted at creation** by the party who opens the
dealing: unused it returns, used it pays the panel, and where the dealing carries money the loser
reimburses it from his deposit. This is what pays a panel called to ratify a fact no money rides on.
**There is no middle state**: a dealing between two keys has THREE polar rulings and no fourth (both
correct, or one correct and the other not, either way round), and a deadline that passes with no
attestation and no verdict closes it as BOTH CORRECT, which is where a dealing that simply went well
arrives anyway (Niko, 2026-07-27: *"timeout is not one of the solutions, it is the same solution as if the
dealing was successful"*). The timeout is not an outcome of its own. Separately and not to be confused
with it: the ORACLE is either the parties attesting or a quorum ruling. The word **unresolved is banished** from Nown; a lapsed call is not a third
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
**both-correct outcome**, exactly as a dealing that went well, so the polar law holds.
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
stewards are or how they will vote. Seats are taken in the open, so the number of them is public and the
ballots are public once opened; what is never public, in this case or any other, is which man holds a seat
(corrected 2026-07-26, second pass, item 8 below). Each steward posts a **separate bond** to accept a seat, and
privately selects one of the **pre-agreed outcomes** before a block-time deadline. The majority answer is
the verdict; final. A steward who matches the majority earns a **bounty**; one who votes otherwise or is
silent **forfeits the bond**. The quorum decides the outcome but **never takes custody of the funds**.
(Niko, 2026-07-26, the seating and settlement package, all approved:
**(1) The seat is a dealing** the steward opens with the case: he posts the bond knowing both endings.
**(2) The bounty is a FIXED amount**, not a share of a pool, and forfeited bonds go **to the parties**, not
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
**(7) The seat writes NOTHING to the steward's key.** It settles in money alone: bond back plus the bounty,
or bond forfeited. Crediting karma to a steward would name him as a panel member, which the anonymity rule
forbids; a key that wants its stewarding known affixes a **steward seal**, which names no case.
**(8) Panel size is PUBLIC, by Niko's ruling** (2026-07-26, second pass: *"for now we keep quorum size
visible public information and later consider if it is a problem to be solved"*). It cannot be hidden
without machinery this design refuses: a seat is taken by a public bond and a public tagged registration,
every node has to compare those tags to refuse a second seat from one key, and the panel minimum has to be
checkable by everyone or the ballot clock cannot start. What IS hidden is WHO holds the seats: a steward
cannot tell which keys sit beside him, so he cannot coordinate, and an attacker cannot find them, so he
cannot buy them. The article discusses the choice in its quorum section and leaves it open to revisit in
a network that exists.
**(9) THE PANEL IS ONE SIDE OF A DEALING, AND THAT IS WHAT SETTLES THE BOND** (Niko, 2026-07-26,
clarified by him 2026-07-28 after I built it wrong). **The quorum is a COOPERATIVE.** The oracle is all
stewards together, and that one side makes a dealing with EACH steward SEPARATELY, so every steward deals
with a part of himself, one share in the total size of the quorum: a dealing between a cooperative company
and one of its members. There are as many dealings as there are seats. Each has its two outcomes fixed
when its steward bonds (right, his bond and his bounty are wired to him as the dealing closes; wrong, he
forfeits the bond and his seat closes), and each resolves on its own against the same verdict.
**There is no joint pot, no threshold, and nothing for a majority to sign.** My earlier reading, that the
registered one-time keys formed a multisig a majority had to sign, was an invention on top of his words
and it is what produced the verdict-versus-settlement collision logged at 6.1a-i. That collision does not
exist and the entry is closed.
**(10) THE VERDICT IS THE MAJORITY OF THE BALLOTS OPENED, NEVER OF THE SEATS** (Niko, 2026-07-27,
correcting me): empty seats are not votes for anything. **The panel is ODD**, so a majority always exists.
If dropouts or laggards leave an even count, ONE BALLOT IS SET ASIDE AT RANDOM, drawn by the same
verifiable random function that chose the panel, exactly as a tie is settled by a coin nobody holds; the
rule that named a position (first registered, highest tag) is dead, because a named position is something a
steward can try to land on or avoid. That steward's bond returns and he neither gains nor loses.
**(11) THE PANEL CANNOT FALL BELOW ITS MINIMUM** (Niko, same ruling: *"there cannot be a situation where
the quorum size drops below the minimum threshold"*), so the frozen-bond case I raised does not arise. What
GUARANTEES enough voluntary voters is genuinely unsolved and is written open in the article and in
`OPEN-PROBLEMS.md`, on his instruction.
**(12) EACH DEALING SETTLES ALONE.** A matching steward takes his bond and his fixed bounty along the path
he fixed when he bonded; a missing one forfeits his bond to the party who posted the fee. Nothing is
assembled and nothing is signed at settlement, so a steward who missed can stall nothing: his signature
was never needed. No covenant, no custodian, no oracle attesting the verdict to the rail.
Niko's words: the possible outcomes
in each individual steward dealing are that he is right, and his bond plus the bounty is wired to him as
the dealing closes, or he is wrong, and he forfeits the bond and loses his position as the dealing
closes.)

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
may build one, and Nown owns no escrow either way. Steward selection and panel membership stay hidden from
everyone, permanently; individual ballots stay hidden from the stewards until the deadline; the number of
seats is public from the moment they fill, and the ballots are public once opened (§0 Quorums 8). The base protocol accepts no external authority as an
oracle (a network that did would be a fork). Karma filters, thresholds, rankings, and presentation belong to
the application layer. Open construction problems (escrow-path bridge, quorum authorization, bond
construction) are in §6; they are NOT to be presented as implemented.
