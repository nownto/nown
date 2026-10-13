# The closing rule

**Status: candidate, not law** (Niko, 2026-10-06). Restated on 2026-10-13 for marks down: under
[[ARCHITECTURE]] §0 as amended a timeout writes no mark down, so the rule keeps one job, one mark down per
key per dealing ([[DECISIONS]] 2026-10-13). The answer under work to [[OPEN-PROBLEMS]] "One close per
dealing"; [[ARCHITECTURE]] §6.16.

**The problem.** [[the-record]] holds nothing about a [[dealing]], so it cannot know how one closed. A
ruling against a key lands as one [[mark]] down, and a ruling for a key leaves it a [[receipt]]. A
deadline that passes with neither attestation nor verdict closes the dealing as up for both, so a timeout
leaves each key a receipt ([[ARCHITECTURE]] §0). The rulings are polar, so a dealing has at most one mark
down to write. Two failures would close it twice: the key a ruling went against also shows that dealing's
timeout receipt, or one dealing writes two marks down.

**The candidate.**
- Each mark down carries a **nullifier** derived from the dealing and the key it marks, revealing
  neither.
- The record accepts one mark down per nullifier, and the first valid one stands, so one dealing writes at
  most one mark down on any one key.

What a mark down proves is law: a mark is valid on a zero-knowledge proof that a valid counterparty, who
is not the marked key, co-signed the dealing. A mark down also proves that the dealing was ruled against
that key. The counterparty is never named ([[ARCHITECTURE]] §0).

**What changed on 2026-10-13.** The race the candidate was first built for, a key publishing the timeout
ahead of the verdict, is gone, since a timeout writes no mark down. The rule it set for marks up went
when marks up left the record. As written the candidate was broken (F2 to F4, [[redesign-2026-10-06]]).

**Open.** How the nullifier is derived; the proof a mark down carries, and how it proves its panel
qualified ([[ARCHITECTURE]] §6.19); a key a ruling went against also showing that dealing's timeout
receipt; two marks down from one dealing, one against each key, since the two carry different
nullifiers.

Where it is written: [[ARTICLE]] §6, "One close per dealing", with its card.

Neighbors: [[mark]] · [[receipt]] · [[dealing]] · [[deadline]] · [[quorum]] · [[review-2026-10-05]] · [[redesign-2026-10-06]] · [[MASTER-DESIGN]]
