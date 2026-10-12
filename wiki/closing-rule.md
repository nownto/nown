# The closing rule

**Status: candidate, not law** (Niko, 2026-10-06). The answer under work to [[OPEN-PROBLEMS]] "One close
per dealing"; [[ARCHITECTURE]] §6.16.

**The problem.** [[the-record]] holds nothing about a [[dealing]], so it cannot know a verdict was
reached. A key the verdict went against could publish the timeout, up for both, before the winner writes
the ruling. A record confirms what was signed; it confirms what was not only through a passed deadline.

**The candidate.**
- Each [[mark]] carries a **nullifier** derived from the dealing and the key it marks, revealing neither
  and matching nothing on the other key's mark.
- One mark per nullifier; the first valid one stands.
- A verdict mark is valid from the verdict on; a timeout mark only after the [[deadline]]. The ballot
  deadline falls inside the dealing's, so the winner always has a window to write first.
- A mark up needs a counterparty whose karma is not zero ([[zero-key-rule]]). A mark down needs the
  co-signed dealing and the ruling.
- The two marks go in as separate entries at blocks their writers choose, so the pair never shows.

**Open.** The derivation, the proof each kind of mark carries, the window length.

Where it is written: [[ARTICLE]] §6, "One close per dealing", with its card.

Neighbors: [[mark]] · [[dealing]] · [[deadline]] · [[quorum]] · [[review-2026-10-05]] · [[MASTER-DESIGN]]
