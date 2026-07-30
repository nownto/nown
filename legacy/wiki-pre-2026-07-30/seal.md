> **Reconciled 2026-07-26 to the current protocol.**

# Seal

Permanent, signed marks attached to a key: a credential, membership, ownership, authorship, or another
attestation. Issued by a key or ratified by a [[quorum]]. ([[ARCHITECTURE]] §0.)

A key's history is what it did; its seals are what others have certified about it. **A seal is a
[[dealing]] like any other**, so its two outcomes and its [[oracle]] are fixed at issuance and a challenge
calls a panel to pick one: **affirm** (the seal stands, the issuer correct) or **deny** (no seal, the
issuer marked and deducted). Without that there would be nothing for a later panel to rule and no
mechanism behind "a false seal costs the issuer".

**A denied certification marks the issuer alone** (Niko, 2026-07-26). The two outcomes attach to the
issuer's claim; the subject countersigns to consent to the seal and is not a party to the ruling. The cost
is accepted openly: the buyer of a false credential is not marked, only the man who sold it.

Some seals are permanent, some carry a term and lapse: a seal meant to lapse carries its ending inside it,
a timed dealing that appends a voiding mark at a stated block, and a client reads the pair as a lapsed
term. Ownership of a firm is written as a quorum-ratified seal on the firm's key, which makes transfer a
matter of handing over the key and re-sealing. A steward seal is how a key makes its stewarding known
without naming a case ([[consent-and-consequence]]).

**Seal accumulation is an incentive, never a cap** (2026-07-24, superseding the receiver-cap framing). No
cap exists on either side, and none could be instituted. The granting side is priced by risk, since an
issuer carries a mark and a deduction if a panel denies his claim; the receiving side is priced by weight,
since a seal adds only what its issuer's karma band says it adds, so marks from unknowns add nothing
however many a key collects. OPEN ([[ARCHITECTURE]] §6.4): how an application weighs many marks from few
issuers, slug convergence, the firm-to-key binding, and fractional-ownership sealing.

Schema fixed 2026-07-23, extended 2026-07-26 ([[ARCHITECTURE]] §5b): one fixed-shape entry (subject,
issuer, tick, term, capped opaque slug, 32-byte payload hash, the challenge terms, signature); the
document stays off-record with the holder, provable against the hash; the subject countersigns, so no seal
lands without consent. Semantics live application-side ([[seal-slug]]).

Neighbors: [[key]] · [[quorum]] · [[dealing]] · [[consent-and-consequence]] · [[seal-slug]]
