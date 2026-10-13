> **HISTORICAL SOURCE, kept verbatim (zero-loss). Not a live surface.** This is Niko's own authored
> input, the document [[ARCHITECTURE]] §0 was built from. §0 is the living definition and wins on every
> conflict. Read §0, then this, never the other way round.
>
> **Every inline "superseded" note below is itself out of date** (2026-07-30). They were written against
> the 2026-07-26 model, and the model changed again on 2026-07-28 and 2026-07-29. What is true now, in one
> block: **the record holds karma marks and seals and nothing else**, a dealing is never visible, **a mark
> is a mark** (karma is not fractionable, no limit in either direction, and nothing sizes it), the sybil
> bound is that **a key at zero confers nothing**, a **seal mints** and is short free text, the **quorum
> call is application layer**, there is **no roster** (eligibility is a bar each key tests privately, and
> the parties are excluded at the call), and **randomness is a separate object from the clock**. Treat
> anything here that disagrees as history.
>
> *(Superseded 2026-10-13, [[DECISIONS]]: under §0 as amended the record holds marks down and seals.
> Nothing else, ever. A ruling against a key lands as one mark down. A ruling for a key leaves it a
> receipt, signed by a counterparty who is not that key, which the key carries and shows to whom it
> chooses. Karma is computed by every reader from his own dealings, the receipts shown to him, and the
> record. The sybil bound: a reader credits a receipt only if his own dealings reach the key that signed
> it. Every conforming application computes the same karma for the same reader from the same record and
> receipts.)*

# What is Nown?

*A peer-to-peer protocol for portable trust between strangers.*

Nown is built from eight simple concepts.

## Keys

- Every participant acts through a public/private keypair.
- The public key is the account others know and the anchor for its record.
- The private key proves control of the public key without being revealed.
- Public-key cryptography lets others verify that control without seeing or holding the private key.
- Keys are property. They may be kept, transferred, or sold.
- One person may hold any number of keys.

## Karma

- Karma is the standing of a key: the density of its successful dealings over block time.
- It is tied to the key, not to any platform.
- Anyone can compute it from the public record.
- A fresh key begins at zero.
- Karma is minted only through successful dealings.
- It declines over time unless renewed through fresh successful dealings.

## Dealings

- A dealing is any interaction requiring an element of trust between strangers.
- Participating keys agree an outcome, and the record adds to the key ruled correct and marks and deducts
  from the key ruled incorrect. (Superseded on this line by ARCHITECTURE.md §0, 2026-07-26: nothing is
  staked or put at risk; the original wording is kept below the line in the file's history.)
- A dealing ruled correct adds karma to both keys. (Superseded on this line by ARCHITECTURE.md §0,
  2026-07-26: the amount is fixed from the OTHER key's karma band, and the protocol reads the ruling,
  never anyone's conduct. The loaded word was banned on 2026-07-23.)
- A failed dealing permanently marks the failing key. (Superseded on this line by ARCHITECTURE.md §0,
  2026-07-28: vouching is retired, nothing is staked, and the ruling moves the two keys' karma alone.)

## Oracles

An oracle supplies the fact an interaction depends on.

- The parties may settle a dealing by mutual agreement.
- If they disagree, a quorum may decide between the outcomes agreed before the dealing.
- For a client-side application, a key's public record may itself serve as the oracle.

## Quorums

- A quorum is a random, anonymous panel of high-karma strangers.
- A steward does not know who the other stewards are. (Superseded on this line by ARCHITECTURE.md §0,
  2026-07-26 second pass: the seat count is public and the ballots are public once opened; what is never
  public is which man holds a seat.)
- Each steward posts a separate bond to accept a seat.
- Each steward privately selects one of the agreed outcomes before a deadline set in block time.
- The majority answer is the verdict. The verdict is final.
- A steward who matches the majority earns a prize. A steward who votes otherwise or remains silent forfeits the bond.
- The quorum decides the outcome but never takes custody of the funds.

## Seals

- Seals are permanent, signed marks attached to a key.
- A seal may represent a credential, membership, ownership, authorship, or another attestation.
- A seal may be issued by a key or ratified by a quorum.

## The Record

- Nown has one public, append-only, permanent record.
- Independent nodes hold and verify it.
- The record is anchored to Bitcoin's timechain.
- Anyone may verify it.

## Application Layer

- Every conforming application computes the same karma result from the same record.
- The application used to interpret the Nown network decides how to filter and present that record.
- Client-side rules do not change the record or the underlying karma.
- Karma may be used to gauge competence without knowing the individual behind a key.

---

# Research Notes

These are working notes for further protocol design, not a claim that every implementation detail is settled. They separate the agreed design constraints from the mechanisms that still need to be specified.

## Agreed Design Constraints

- The protocol does not take custody of trade funds or steward bonds.
- A quorum may choose only between outcomes agreed before a dealing. It cannot create a third outcome or redirect funds.
- The majority verdict is final and is reached within a deadline measured in block time.
- Steward selection and panel membership remain hidden, permanently. (Superseded on this line by
  ARCHITECTURE.md §0, 2026-07-26 second pass: panel size is public, deliberately, and it is what makes the
  settlement majority a majority of a defined set.)
- The base protocol does not accept an external authority as an oracle. A network that did so would be a fork.
- Karma filters, thresholds, rankings, and presentation rules belong to the application layer.

## Escrow Paths

A funded Bitcoin output cannot acquire new spending conditions after it has been created. A two-party escrow therefore cannot turn into a new three-party escrow when a dispute begins.

The dealing must commit to every valid settlement path before it is funded:

1. **Cooperative path:** the parties settle together without a quorum.
2. **Disputed path:** a valid quorum verdict authorizes one of the two pre-agreed outcomes.

Opening a dispute activates an existing path; it does not rewrite the escrow. The disputed path must limit the quorum to selecting an outcome. It must not give the quorum general control of the funds.

## Quorum Authorization

The minimal design discussed uses a case-specific quorum or threshold signature to represent the majority verdict. That signature would authorize the settlement transaction for the selected outcome and nothing else.

This construction must preserve three properties:

- no individual steward can produce the quorum authorization;
- the authorization is valid for only one case and one agreed outcome; and
- the authorization cannot change the recipients, amounts, or settlement terms.

One important construction problem remains open. The escrow's verification condition must be fixed when the dealing is funded, but the quorum is selected only after a dispute. The design therefore needs an explicit, precommitted way for a later, case-specific quorum verdict to satisfy the earlier Bitcoin spending condition. Bitcoin's spending rules cannot directly read the Nown record. The exact bridge has not yet been specified and should not be presented as implemented.

## Steward Bonds

Each steward bond should be separate from the traders' escrow. When a selected steward accepts a seat, the steward locks a case-bound bond under terms committed for that case.

The intended result is simple:

- a timely vote that matches the final majority earns the steward a prize and releases the bond;
- a vote that does not match the majority forfeits the bond; and
- silence by the voting deadline also forfeits the bond.

The protocol holds none of this value. Enforcement must come from precommitted spending conditions. The exact bond construction still needs to define how it verifies seat acceptance, ballot validity, the voting deadline, and the final majority verdict. The bond amount, prize source, and delivery mechanism of forfeited bonds to winning stewards need to be fleshed out (that's how they get paid; that's the only reason they will take the job).

## Minimal Dispute Flow

1. The parties agree to two possible outcomes, the required deadlines, and the available settlement paths.
2. They fund an escrow that commits to those paths from the start.
3. If they agree, they use the cooperative path and settle the dealing.
4. If either party opens a dispute in time, the existing disputed path becomes relevant, and the case evidence is fixed for review.
5. The protocol draws an anonymous quorum of eligible high-karma stewards.
6. A selected steward accepts the seat by posting a separate case-bound bond.
7. Each steward reviews the evidence and privately chooses one of the two agreed outcomes before the block-time deadline.
8. The majority answer becomes the final verdict.
9. The verdict authorizes only the corresponding pre-agreed settlement, subject to the unresolved construction described above.
10. Steward prizes and bond forfeitures settle from the same verdict.

## Incentive Logic

The steward's task is deliberately simple: choose the answer the majority is most likely to choose based on evidence available.

Because stewards do not know the other stewards, the panel size, or the other ballots, they cannot coordinate their answers within the process. Their best move is to examine the evidence and independently predict the conclusion other competent strangers will reach. Matching the majority earns the prize; departing from it or remaining silent loses the bond.

## Protocol and Application Layer

The base protocol supplies:

- keys and control proofs;
- the public record;
- the canonical karma calculation;
- dealings and their outcomes;
- quorum selection, voting, and verdict rules; and
- seals.

Applications decide:

- which karma levels or record facts matter for a particular use;
- how records are filtered, ranked, and displayed;
- what a user must prove or reveal; and
- how Nown is applied to marketplaces, certification, hiring, voting, notary work, or other uses of pretty good trust.

A karma browser reads Nown; it does not change Nown.