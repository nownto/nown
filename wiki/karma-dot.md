> **Reconciled 2026-07-26 to the current protocol; brought to [[ARCHITECTURE]] §0 as amended on
> 2026-10-13.** Karma is read per reader, so DOT is too. How a reader dates a key that has no entry on the
> record is open ([[DECISIONS]] 2026-10-13).

# Karma DOT

Delta over time. A key's [[karma]] score, as a reader computes it, divided by the blocks the key has been
alive. It is an [[application-layer]] metric, the example §0 names: "a key's score over its age plus a
settling constant". Every conforming application computes the same karma for the same reader from the
same record and receipts ([[ARCHITECTURE]] §0). Two readers can read different figures for one key.

Block time dates every entry in [[the-record]]. A key with no mark down and no seal has no entry, so how a
reader dates it is open ([[ARCHITECTURE]] §6.21).

*(The earlier reading, the area under a key's karma curve divided by that span, is RETIRED. Under it an
idle block at a positive score adds area, so for any climbing key idling raised the figure, the opposite
of the erosion the design wants. Score over age is the one formulation under which every stated
consequence holds.)*

Consequences that follow from dividing by time: seniority by itself counts for nothing, since the blocks
sit in the denominator and add nothing to the numerator; a burst of dealing lifts a young key fast, since
the denominator is small; holding is hard, since the denominator never stops growing; idle time erodes
the figure, since a fixed score over a growing age falls.

**DOT needs a prior** (Niko, 2026-07-26). Score over age divides by zero at a key's birth and peaks just
after it, so a key one block old with a single dealing would outrank every veteran. The
reading applications use is **score / (age + a settling constant)**, the ordinary correction for an
average over a short life. It changes no protocol object, because DOT is not one. [[ARTICLE]] carries the
arithmetic.

The base metric set is ordinary design work and is not an open problem ([[ARCHITECTURE]] §6.5).

Neighbors: [[karma]] · [[receipt]] · [[block-time]] · [[dealing]] · [[application-layer]] · [[MASTER-DESIGN]]
