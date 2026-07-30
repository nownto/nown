> **Reconciled 2026-07-26 to the current protocol.**

# Karma DOT

Delta over time. A key's [[karma]] score divided by the blocks the key has been alive. It is an
[[application-layer]] metric, not a protocol object: the record holds events, and every reader computes
the same figure from them under the same rules.

*(The earlier reading, the area under a key's karma curve divided by that span, is RETIRED. Under it an
idle block at a positive score adds area, so for any climbing key idling raised the figure, the opposite
of the erosion the design wants. Score over age is the one formulation under which every stated
consequence holds.)*

Consequences that follow from dividing by time: seniority by itself counts for nothing, since the blocks
sit in the denominator and add nothing to the numerator; a burst of dealing lifts a young key fast, since
the denominator is small; holding is hard, since the denominator never stops growing; idle time erodes
the figure, since a fixed score over a growing age falls.

**DOT needs a prior** (Niko, 2026-07-26). Score over age divides by zero at a key's first appearance and
is maximal at birth, so a key one block old with a single dealing would outrank every veteran. The
reading applications use is **score / (age + a settling constant)**, the ordinary correction for an
average over a short life. It changes no protocol object, because DOT is not one. [[ARTICLE]] carries the
arithmetic.

The base metric set is ordinary design work and is not an open problem ([[ARCHITECTURE]] §6.5).

Neighbors: [[karma]] · [[block-time]] · [[dealing]] · [[application-layer]]
