# Karma

Portable trust, the product of the protocol. The standing a reader computes from a key's public record by rules every reader shares, so two readers reach the same figure (canonical per-key computation, WHITEPAPER.md §3, ARTICLE.md §2). Karma is not stored on the key as a number the key controls; it is derived from the events on the record that name the key.

**A density, not a hoard.** Age counts for nothing. Karma is the density of good dealing over a trailing window: each event is a signed magnitude (positive for a success, negative for a failure), weighted by the stake at risk and the standing behind it, discounted so older events count for less. Idle standing thins toward zero on its own. Quick to climb (fresh positives pile up faster than decay removes them), hard to hold (you must keep dealing to replace what decays). Sustained high density over a long stretch is the strongest signal, and no amount of money buys the stretch. The decay rate and the stake/standing weights are constants, still open ([[TODO]] known issues).

**It flows, it is never minted.** Karma changes only through an interaction that an oracle resolves as success or failure ([[karma-flow]]). On success it radiates to a key from the standing the counterparty staked by dealing, bounded by stake × counterparty standing. On failure the failer takes a permanent negative event and the voucher loses the standing it staked. Never a free vouch ([[no-endorsement]]); never printed from nothing.

**Held under your key, which is property.** Karma IS Nown, carried by whoever holds the private key, sellable like any going concern ([[sovereignty]]). Success is decided by the [[karma-flow#success-oracle|success oracle]] (attestation / [[quorum]] / karma-as-oracle). Arbitration is one use, not the point.

Supersedes the old burn/[[tenure-ceiling|tenure]]/conservation model (legacy). Hub: [[MASTER-DESIGN]] §3. Source: [[SPEC]], [[karma-flow]]. Paper: WHITEPAPER.md §3-5, ARTICLE.md §2-3.
