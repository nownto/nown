# ARCHITECTURE.md body passages superseded 2026-07-30

Zero-loss archive. [[ARCHITECTURE]] section 0 was rewritten on 2026-07-29 to the karma-keep model
(prior text at `legacy/ARCHITECTURE-section0-pre-2026-07-29.md`), but sections 1, 4, 5 and 6 were left
carrying inline "SUPERSEDED" patches and stretches of the dead band/rate/percentage model, so the law
file contradicted itself. This file holds the passages removed on 2026-07-30, verbatim, with the ruling
that killed each one. The decision log in [[ARCHITECTURE]] section 7 narrates the rulings themselves.

---

## 1. Minting, the flow, and the rates (killed by: karma is not fractionable, a mark is a mark)

> **SUPERSEDED 2026-07-29: karma is not fractionable, so there is no amount and no rate. A dealing writes
> one mark in one direction. The older text: the mint amount is NOT the client's to set** (or anyone could
> print karma by creating events and naming a stake). It is **fixed in the protocol, one rate per kind of
> dealing**, and expressed in **percentages, never raw numbers** (Niko: Nown works in percentages only,
> scale-free). **We CANNOT measure the worth of a dealing** (Niko, HARD PROBLEM): value is subjective (the
> same exchange is precious to one, trifling to another; even a money price is only what two agreed, not a
> common yardstick), so the mint canNOT be value-proportional. Nown reads the one quantity it has, **the
> counterparty's karma**, so two empty keys mint nothing. That leaves the **genesis unsolved (the hardest
> problem)**: at the start no key carries any karma to confer, and there is no worth-measure to seed the
> first without opening a faker's door. Mint RATES (%, per dealing type) + low inflation also OPEN.
> Value-quantification = HARD PROBLEM, fully explained in ARTICLE §17, kept OUT of the WP until solved or
> redundant (§6).

> **The flow (rewritten 2026-07-26).** On success, a dealing ADDS to each key an amount fixed from the
> OTHER key's karma, so a key with none confers none.

**The live rule.** A dealing ruled correct writes one mark up, one ruled incorrect writes one mark down,
and karma is the sum of a key's marks. Nothing sizes a mark. The sybil bound is the zero rule: a key at
zero confers nothing and can only receive.

## 4. What a verdict writes (killed by the same ruling)

> - **What a verdict writes.** Parties: success event for the upheld key (the amount fixed from the other
>   key's karma); permanent failure mark on the other and a deduction against its own karma; money along
>   the precommitted path.

## 5. The seal schema (killed by: a seal is a short free-text field, Niko 2026-07-28)

> - **The seal entry — schema (Niko-approved shape, 2026-07-23).** The protocol constrains the SHAPE of a
>   seal, never its meaning. One fixed-schema record entry: `subject` key(s) · `issuer` (a key, or the case
>   id of a ratifying verdict) · issuance `tick` · `term` (permanent or expiry tick) · `label` (the slug:
>   raw bytes, protocol-normalized lowercase NFC, hard cap ~32 bytes, otherwise opaque) · `payload hash`
>   (32 bytes committing to whatever document the seal is about) · the `challenge terms` (a seal is a
>   dealing, so its two outcomes and its oracle are fixed at issuance, 2026-07-26) · `signature` (issuer's,
>   or the quorum threshold artifact).

Niko, 2026-07-28: *"at this point it's just free text."* The eight-field schema was the assistant's, never
his. What a seal should carry is now an open problem, not a spec.

> **Seal accumulation.** The receiving side is priced by weight: a seal adds only what its issuer's
> standing says it adds, so marks from unknowns add nothing however many a key collects.

Niko, 2026-07-29: a seal **mints** karma from nothing, and nothing bounds issuance. The issuer is read
through the keys he sealed.

## 6. The roster (killed by: the record holds no dealing, so the protocol cannot see the parties)

> - **Steward selection (VRF sortition).** **The roster for a case is every key above the standing bar at
>   the opening block, less the two parties** (their keys are public, so every verifier removes them and no
>   identity test touches a steward: this is what makes "strangers" a fact rather than a claim).

The parties' keys are **not** public: a dealing is never written to the record. The exclusion moves to the
call, which is application layer in the reference client (Niko, 2026-07-28), and the parties' own clients
issue it. Eligibility stays a protocol-fixed bar that each key tests privately against its own record, and
no roster is published anywhere.

## 7. Karma-looping, once per pair (killed by: the protocol has no pair to look at)

> 1b. **Karma-looping between willing keys (NEW 2026-07-28, and Niko's candidate for it).** Two keys that
>    already carry karma may deal with each other as often as they like. [...] **Niko's candidate,
>    2026-07-28:** *"maybe karma can be minted only once per key with no limitation in dealings, just stops
>    karmalooping."* A given pair mints on their first ruled dealing and never again; every later dealing
>    between them is recorded, can still fail, and can still mark, but adds nothing. OPEN: whether the mint
>    is once per pair or once per key per counterparty class, what a failure between an already-minted pair
>    does, and whether this changes the rates in 1a.

Niko, 2026-07-28, closing it: *"if no data of a dealing is recorded, including the fact that a key dealt
with another, how could we prevent the same keys from interacting? By design we must remain unaware of
what two keys dealt with, only how it ended. There is no mechanism to prevent the same keys from dealing
and I am not convinced there should be one."* Reading a pattern is application-layer work. Full retirement
note in `legacy/OPEN-PROBLEMS-retired-2026-07-30.md`.

## 8. The case preview (moved, not killed)

> - **Case preview (Niko, 2026-07-23).** Before accepting a seat, a prospecting steward sees the case's
>   characteristics — class, weight band, evidence size, terms (bond, bounty, deadline) — and NEVER a
>   party. The preview is what makes joining an informed decision. OPEN: exact preview fields, and how the
>   preview avoids becoming a fingerprint of the parties.

The call is application layer, so what a client shows a prospecting steward is a client's design decision.
What stayed a protocol problem is where the encrypted evidence package lives: **Storing the evidence** in
[[OPEN-PROBLEMS]].
