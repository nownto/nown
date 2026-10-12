> **Reconciled 2026-07-26 to the current protocol.**
>
> **Superseded in part (noted 2026-10-12).** [[ARCHITECTURE]] §0 "The evidence": the quorum receives an
> encrypted package that "opens only for a key that both was included in the call round and signed the
> quorum dealing"; where it is stored is open (§6.9). The record holds marks and seals only, so the record-hosted
> file and Merkle root below are the 2026-07-26 model.

# Case file

The evidence a [[quorum]] reads. The **evidence window runs a fixed span from the call and closes on its
own tick** ([[ARCHITECTURE]] §5b, 2026-07-26), so no party and no registrant can time the close against
anyone. Exhibits publish until the close tick, and admissible means committed AND readable before close: a
hash whose bytes are not on the record is not evidence.

At close the file's Merkle root is written, and stewards read by that root, so every one of them reads
identical bytes. Seats open only after the file has closed, at a block no one can predict ([[sortition]]),
so no panel exists to tailor a packet to and nothing can be added after seeing which way the case is
going. Silence past the window carries the outcome the dealing fixed for it.

Simplified 2026-07-21 (the old blinded-fingerprint commit-reveal choreography was overcomplication, [[GUARDRAILS]]). Related: [[relayed-exhibit]] · [[quorum]] · [[sortition]] · [[steward]] · [[voting]] · [[karma-flow]] · [[GUARDRAILS]] · [[SPEC]] · [[MASTER-DESIGN]]
