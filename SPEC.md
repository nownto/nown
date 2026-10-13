# NOWN — confirmed spec (Niko, 2026-07-20)

> **History, kept as confirmed (note 2026-10-13).** Niko's 2026-07-20 round, written before the
> karma-keep model. [[ARCHITECTURE]] §0 is the law and wins on every conflict, and the whitepaper is
> written from it. Under §0 as amended on 2026-10-13 the record holds marks down and seals. Nothing else,
> ever. A ruling for a key leaves it a receipt, signed by a counterparty who is not that key, which the
> key carries and shows to whom it chooses. Karma is computed by every reader from his own dealings, the
> receipts shown to him, and the record ([[DECISIONS]] 2026-10-13).

The protocol as Niko confirmed it in the 10-statement round. This is the source of truth for the
whitepaper rewrite. Supersedes the earlier burn/mint/conservation/tenure model, which was not his.
Deep theory and mechanism goes to the article; the whitepaper states this spec barebones, in his
voice ([[write-like-a-boss]]), no hedging, no crypto/bitcoin comparisons, no meta-references, no slop.

## What Nown is
- An open protocol that lets strangers establish **reasonable trust** between each other, without
  trusting a platform, a company, or any intermediary. Portable trust for sovereign individuals.
- Trade/dealing is one thing trust enables, not the core. Arbitration is one use, not the definition.

## Keys and identity
- You hold a Nown keypair. Your **public key is your identity** on the network. Your reputation is
  attached to that key and **held by you** (knowing the private key is owning it). Not "no one", not "Nown".
- **Pseudonymous, not anonymous.** Trust needs a persistent identity to attach to. A fully anonymous
  network cannot carry trust.
- You may **append** data to your public identity: branding, identifiers you choose to share. Append only.

## The record
- One public, **append-only, immutable** record. A key's whole history — dealings, flags, strikes,
  additions, rises and falls — is written and can never be amended or erased. The "monolith of truth".

## Karma = density of action over time (NOT total, NOT seniority)
- **Account age gives no value.** Young can be trustworthy, old can be deceitful.
- What matters is the **density of karma-actions across a time window** — good and bad. This is the
  leading karma figure, not a total accumulated.
- Karma **dilutes as time passes** unless you keep up the density of action (like expanding a business).
- Consequence: **fast and easy to climb** to high karma; **hard to hold** it long term.
- Over a **long horizon**, sustained high density is the strongest signal. An old key with low density
  has low karma; a high-density key, old or young, has high karma.
- Costly to fake because density is built only from **real recorded dealings with distinct
  counterparties**, and every bad act stays on the key forever. No burning of value anywhere.

## Reputation is computed, and the network can fork by use
- No one issues standing; each **user or node computes it by applying the same rules**.
- Different **versions of Nown** can run for different uses (different defaults, functions). Network
  effects concentrate usage on the useful ones; lesser-trust networks stay possible but fringe.

## Keys are property; Nown carries value
- A key and its reputation can be **owned and sold on the open market**. Nown can carry monetary value:
  a key is worth what someone will pay for it. Selling a company can carry its key to the new owner.
- **Transfers are opt-in and unenforceable.** Nothing forces or prevents an off-network ("sneaker net")
  handover. An ownership change is recorded only if someone appends it; the network may never know a key
  changed hands, though later conduct may show it. This is fine. It is the market, with no gray market.

## One use: arbitration
- Merit-based dispute resolution is one application: civilizational arbitration raised to its highest
  form by empowering the individual. Not the whole of what Nown is.

## Known issues (present as issues to solve, not as unsolvable)
- **Tamper-proofing the record without energy-burning proof-of-work.** Needs a more sophisticated
  mechanism than Bitcoin-style PoW. Open. → [[TODO]].
- (Add others as they surface: anti-ring density inflation, cross-version reading, etc.)

## What Nown does not attempt
- It does not try to solve human action (unsolvable) or to stop bad actors. Exit scams and hostile
  takeovers can and will happen. It puts conduct on one honest, permanent record so there is one market,
  judged on the record rather than on permission.

Related: [[ARCHITECTURE]] · [[first-principles-grounding]] · [[karma]] · [[MASTER-DESIGN]] · [[TODO]]
