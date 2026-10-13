> **Reconciled 2026-07-26 to the current protocol.** STATUS: not in either paper. Niko flagged it as a dropped mechanism to restore ([[TODO]]); it is not part of the canonical definition in [[ARCHITECTURE]] §0 and must not be written as though it were.

---

# Exposure cap

Anti exit-scam bound. The sum of a key's open value-at-risk may not exceed a fixed multiple of a locked, seizable headroom bond that outlives every dealing it backs. The bond is money, like every bond in Nown. Escrow deposits never count toward it; [[karma-flow|karma]] never raises the multiple, because karma is never staked, escrowed, or pledged as collateral (2026-07-26), and at exit time it is already written off. Self-enforcing: openings are ledger-ordered, every client sums them, no informed counterparty signs a breaching opening. Keeps the value at risk in any single dealing bounded, most useful while a network is young. *(Noted 2026-10-13: under [[ARCHITECTURE]] §0 no data about a dealing is public and the record holds marks down and seals, so no client can sum open value-at-risk from it; how a cap would be enforced is open.)*

Related: [[escrow]] · [[quorum]] · [[dealing]] · [[sovereignty]] · [[karma-flow]] · [[SPEC]] · [[MASTER-DESIGN]]
