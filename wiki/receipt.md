# Receipt

**Status: law since 2026-10-13** ([[ARCHITECTURE]] §0 as amended on Niko's clicks; [[DECISIONS]]
2026-10-13; first logged as a candidate 2026-10-06). "A ruling for a key leaves it a receipt, signed by a
counterparty who is not that key, which the key carries and shows to whom it chooses." Receipts stay off
[[the-record]], which holds marks down and seals. Karma is computed by every reader from his own dealings,
the receipts shown to him, and the record. Every receipt a reader credits counts one up, every mark down
counts one down for every reader, and a key's karma is the sum.

- **The sybil bound.** A reader credits a receipt only if his own dealings reach the key that signed it. A
  key his dealings do not reach confers nothing. Two empty keys dealing only with each other therefore earn
  no credit with any other reader, however often they deal. The same holds for a ring of any size that his
  dealings do not reach. ([[zero-key-rule]] holds the record rule this replaced.)
- **A timeout leaves each key a receipt.** A deadline that passes with neither attestation nor verdict
  closes the [[dealing]] as up for both.
- **A seat settles in money alone and yields no receipt** (Niko, 2026-10-12; law since 2026-10-13): a seat
  is a dealing, and a seat receipt would credit and name the [[steward]] ([[GUARDRAILS]]: "The seat pays
  money, never karma").
- **A seal's karma** reaches a reader as the receipt its dealing leaves, signed by the issuer ([[seal]]).
- **Cost, stated.** A reader who has dealt with no one reads every key at zero apart from its marks down
  ([[ARCHITECTURE]] §6.22).

**Why.** Keys made for the purpose can raise any score that treats every key alike; a score computed by
flow along paths from the reader's own position can be sybilproof (Cheng and Friedman, 2005).

**Candidates, logged outside §0.**
- **What a receipt holds** (2026-10-06, written before §0 was amended): both keys sign the terms the
  dealing was held to, the ruling, and the two keys. [[ARCHITECTURE]] §6.15 and [[ARTICLE]] §6 now state
  what a receipt holds as open.
- **The dealing fingerprint** (2026-10-12): a receipt names its dealing by a fingerprint of fresh values
  both keys give at opening, so two dealings on identical terms leave two different receipts.
- **Designated showing** (2026-10-12): a key shows a receipt through a proof made for one key, so a copy
  the reader passes on proves nothing ([[designated-showing]]).
- **The proof over receipts** (2026-10-12): a proof that so many of a key's receipts came from keys the
  reader's own dealings reach, without saying which, computed together with the reader, each side entering
  its receipts hidden.
- **Showing as a term** (2026-10-06): showing a receipt shows the key that signed it, so whether a receipt
  may be shown can be a term the two keys agree at opening.

**Open** ([[OPEN-PROBLEMS]] "Rings of keys", [[ARCHITECTURE]] §6.15; [[DECISIONS]] 2026-10-13): how far
reach travels; what a receipt holds; a construction for the proof that names no counterparty, and what a
reader learns from it by choosing what he enters; whether a proof that names no counterparty should show
how many different keys signed the receipts it counts; readers whose keys others hold with them; how a
reader dates a key that has no entry on the record (the age [[karma-dot]] divides by; [[ARCHITECTURE]]
§6.21); how a key's receipts pass with its private half on a sale, and what a seller who kept copies can
still show; one close per dealing: a key a ruling went against also showing that dealing's timeout
receipt, and two marks down from one dealing ([[closing-rule]], [[ARCHITECTURE]] §6.16).

Where it is written: [[ARCHITECTURE]] §0 (law); [[WHITEPAPER]] §4 and §5; [[ARTICLE]] §6, "Reading from
the reader's side", with its card.

Neighbors: [[designated-showing]] · [[zero-key-rule]] · [[mark]] · [[karma]] · [[seal]] · [[closing-rule]] ·
[[pair-tag]] (retired) · [[application-layer]] · [[review-2026-10-05]] · [[MASTER-DESIGN]]
