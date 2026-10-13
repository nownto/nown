> **Reconciled 2026-07-26 to the current protocol.**
>
> **Superseded in part (noted 2026-10-12).** [[ARCHITECTURE]] §0 "The evidence": the quorum receives an
> encrypted package that "opens only for a key that both was included in the call round and signed the
> quorum dealing"; where it is stored is open (§6.9). The record holds marks down and seals only (§0 as
> amended 2026-10-13), so the record-hosted file and Merkle root below are the 2026-07-26 model.

# Case file

The evidence a [[quorum]] reads. The **evidence window runs a fixed span from the call and closes on its
own tick** ([[ARCHITECTURE]] §5b, 2026-07-26), so no party and no registrant can time the close against
anyone. Exhibits publish until the close tick, and admissible means committed AND readable before close: a
hash whose bytes are not on the record is not evidence.

At close the file's Merkle root is written, and stewards read by that root, so every one of them reads
identical bytes. Seats open only after the file has closed, at a block no one can predict ([[sortition]]),
so no panel exists to tailor a packet to and nothing can be added after seeing which way the case is
going. A deadline that passes with neither attestation nor verdict closes the dealing as up for both
([[ARCHITECTURE]] §0), which leaves each key a [[receipt]].

**Reading the package** (reference client, application layer). A steward's client shows the package in a
viewer with no network access. It follows no link and loads no resource the package names. The Tor
Project warns that a document can contain internet resources that the application opening it downloads
outside Tor, and that this "will reveal your non-Tor IP address." The Tor Project's first remedy is
"using a disconnected computer" ("Tor Browser best practices", support.torproject.org, fetched
2026-10-13; the warning stood word for word on its download page in the Wayback snapshot of 2018-01-02).
The package opens only for seated keys, so when a party's exhibit names a resource on his own server, a
fetch he did not make himself points to a steward. The rule binds the client alone: a file a steward
saves out of it and opens online can still trigger the fetch.

Simplified 2026-07-21 (the old blinded-fingerprint commit-reveal choreography was overcomplication, [[GUARDRAILS]]). Related: [[relayed-exhibit]] · [[quorum]] · [[sortition]] · [[steward]] · [[voting]] · [[receipt]] · [[karma-flow]] · [[GUARDRAILS]] · [[SPEC]] · [[MASTER-DESIGN]]
