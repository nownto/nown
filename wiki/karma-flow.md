> **Reconciled 2026-10-13 to [[ARCHITECTURE]] §0 as amended on Niko's clicks** ([[DECISIONS]] 2026-10-13).
> The record holds marks down and seals. A ruling against a key lands as one [[mark]] down; a ruling for a
> key leaves it a [[receipt]], signed by a counterparty who is not that key, which the key carries and
> shows to whom it chooses. Karma is computed by every reader from his own dealings, the receipts shown to
> him, and the record, so it differs by reader. The sybil bound moved to the reader. How a reader dates a
> key that has no entry on the record (Karma DOT's age) is open.
>
> **Reconciled 2026-07-30 to the karma-keep model.** **There is no staked standing and there is no band.**
> Karma is never staked, escrowed, or transferred, and it is **not fractionable**: a dealing ruled correct
> writes ONE [[mark]] UP, one ruled incorrect writes ONE MARK DOWN, with **no limit in either direction**.
> Nothing sizes a mark. The sybil bound is the [[zero-key-rule]]: a key at zero confers nothing and can
> only receive. The current model is [[karma]] (the sum of the marks) and [[karma-dot]] (that sum over the
> blocks the key has been alive). Snapshot of the band-era text: `legacy/wiki-pre-2026-07-30/`.
> *(Superseded 2026-10-13 where it speaks of marks up, the sybil bound, and karma as the sum of the marks:
> see the banner above.)*

---

# Karma flow: how karma is attained and radiated

The fundamental building block (Niko's architect question, 2026-07-20): how does a key attain and
radiate karma as it associates with other keys, what variables are tracked and ZK-provable, what is
the success oracle, and in a dealing how does karma move (who gets how much, from where, when).
This is the mechanism [[karma]] and [[SPEC]] rest on. A design proposal, defensible; open edges are
in [[OPEN-PROBLEMS]] and [[ARCHITECTURE]] §6.

## 1. The unit: one dealing

Karma changes only through a [[dealing]], and there is **one kind of dealing**. Money is voluntary: a
dealing that carries money is the same object with deposits attached, and certifications, [[quorum]] seats
and [[node]] service are not separate species. Everything a dealing can do is agreed by both keys before
it opens: what it can resolve to, who rules it, whether a quorum may be called and when ([[ARCHITECTURE]]
§0). An application may wrap a dealing in a context of its own (a trade, a hire, an access grant), which
is [[application-layer]] presentation and changes nothing the record holds.

The **arbitration fee is posted at creation** by whoever opens the dealing. Unused it returns, used it
pays the panel, and in the reference two-of-two [[escrow]] the ruled path reimburses it from the loser's
deposit once both traders sign that path.

**There is no middle state.** A dealing's rulings are polar and there are exactly three: up for both, or
up for one and down for the other, either way round. A deadline that passes with neither attestation nor
verdict closes the dealing as up for both, which is where a dealing that simply went well arrives; the
timeout is not an outcome of its own ([[ARCHITECTURE]] §0). A timeout therefore leaves each key a receipt.

## 2. The success oracle: two, and no more

An oracle supplies the fact a dealing depends on, and there are two: the parties attesting, or a quorum
ruling ([[ARCHITECTURE]] §0).
- **Attestation.** Both parties sign how the dealing closed. A ruling against a key lands as one mark
  down whoever ruled, so a loss both sides attest writes one too (Niko, 2026-10-13). Silence with no
  dispute closes the dealing as up for both at its deadline.
- **Quorum.** On a dispute, or where a dealing fixed at creation that a panel ratifies a fact, a
  [[quorum]] is **called** and picks one of the pre-agreed outcomes. It is a panel of strangers of high
  karma as both parties read it ([[ARCHITECTURE]] §0). The same panel that settles a money dispute can
  ratify a dealing no money rides on, which is what the fee posted at creation pays for.

Reading a key's karma and acting on it is an **application-layer gate**, an oracle only figuratively: it
rules nothing and writes nothing ([[ARCHITECTURE]] §0, [[oracle]]).

## 3. Attainment and radiation: the flow

Karma is **minted, never transferred**: a receipt is signed or a mark is written, nothing moves from one
key to another, and karma is never staked, escrowed, or lent. Only an event moves it; time alone never
does ([[ARCHITECTURE]] §0).

To gain karma with a reader, a key needs another key to **deal** with it, a ruling for it, and the
reader's own dealings to reach the key that signed its receipt.

- **A ruling for the key** leaves it a [[receipt]], signed by a counterparty who is not that key, which
  the key carries and shows to whom it chooses. The record never holds one. Every receipt a reader
  credits counts one up, and he credits it only if his own dealings reach the key that signed it.
- **A ruling against the key** lands as **one mark down**, whoever ruled, and counts one down for every
  reader. No third key is touched (2026-07-28: vouching retired), and there is no floor: a key whose
  downward marks outnumber the receipts a reader credits carries a score below zero for him.

This answers the four questions. **Who:** the parties to the dealing. **How much:** one up for each
receipt a reader credits and one down for each mark down; karma is not fractionable, and no counterparty,
sum at stake, or judgment of worth changes it. **From where:** nowhere; both are minted. **When:** at the
close, by attestation, by timeout, or by a quorum ruling, and the writing is one touch ([[ARCHITECTURE]]
§0). Every receipt and every mark down comes from a **dealing**, so [[no-endorsement]] needs no rule of
its own.

## 4. Density over time

The raw score answers one question for a reader: how much of a key's dealing he credits, net of its marks
down. The working figure is [[karma-dot]], that score divided by the blocks the key has been alive, read
at the application layer as score over age plus a settling constant. How a reader dates a key that has no
entry on the record is open ([[ARCHITECTURE]] §6.21). Sustained dealing is the strongest signal. Age by
itself is nothing. Quick to climb, hard to hold.

## 5. Anti-farming: why a ring cannot radiate to itself

A reader credits a receipt only if his own dealings reach the key that signed it. A key his dealings do
not reach **confers nothing**. Two empty keys dealing only with each other therefore earn no credit with
any other reader, however often they deal ([[ARCHITECTURE]] §0). This is the whole of the defense and
it needs no other. A ring of keys made for the purpose can deal internally all it likes and hold
receipts from one another, and to a reader whose dealings reach none of them it reads as zero at any size. To climb with a
reader, the ring needs a key his dealings reach to deal with it. Open ([[OPEN-PROBLEMS]] "Rings of
keys"): how far reach travels, and whether a proof that names no counterparty should show how many
different keys signed the receipts it counts. The bound replaced the record's [[zero-key-rule]] on
2026-10-13.

Repetition is dealing, and it is not a protocol question (Niko, 2026-07-28): the record holds marks down
and seals, so there is no pair to look at, and reading a pattern is [[application-layer]] work. A receipt
shown to a reader names the key that signed it, so he sees repetition himself; the [[pair-tag]] candidate
retired on that ground (Niko, 2026-10-13).

## 6. ZK-provable variables

**The karma entry** ([[ARCHITECTURE]] §0): a mark is valid on a zero-knowledge proof that a valid
counterparty, who is not the marked key, co-signed the dealing. A mark down also proves that the dealing
was ruled against that key. The counterparty is never named. How a mark down proves its panel qualified
is open. Beyond that, a key proves to a reader, without revealing its history:
- **Receipts the reader credits.** The key shows a receipt through a proof made for one key
  ([[designated-showing]]), or proves that so many of its receipts came from keys the reader's own
  dealings reach, without saying which. The key and the reader compute that second proof together, each
  side entering its receipts hidden. Both are candidates (Niko, 2026-10-06 and 2026-10-12).
- **Oracle outcome.** That a ruling went for the key, which its [[receipt]] shows ([[ARCHITECTURE]] §0).
- **Selective disclosure.** The key carries its receipts and shows each one to whom it chooses
  ([[ARCHITECTURE]] §0).

*(2026-07-30: the per-event "counterparty karma band" variable is dead with the band. The counterparty
proof is one bit: karma not zero.)* *(Superseded 2026-10-13: the karma test left the entry, and §0's karma
entry above is the current one.)*

Related: [[karma]] · [[mark]] · [[receipt]] · [[designated-showing]] · [[zero-key-rule]] · [[pair-tag]] (retired) · [[karma-dot]] · [[dealing]] · [[oracle]] · [[quorum]] · [[no-endorsement]] · [[consent-and-consequence]] · [[sovereignty]] · [[SPEC]] · [[ARCHITECTURE]] · [[TODO]] · [[MASTER-DESIGN]]
