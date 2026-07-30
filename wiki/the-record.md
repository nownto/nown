# The record

One public, append-only, permanent record. Independent nodes hold and verify it. Ordered by [[block-time]],
a public clock no participant controls. Anyone may verify it. ([[ARCHITECTURE]] §0.)

**It holds karma [[mark]]s and [[seal]]s, and it holds nothing else** (Niko, 2026-07-28). A [[dealing]] is
never written to it: not its terms, not the outcomes it fixed, not its oracle, not its deadlines, not its
fee, not the evidence, not the ballots, and not which two keys took part. One mark lands on each key when
the dealing closes, and that is the whole of what the network learns.

Privacy is therefore a property of the design rather than a promise made about it. A reader sees that a
key carries forty marks up and one down; what any of them was for, who stood on the other side, and why
the one went down are facts the record never had, so nobody has to be trusted to withhold them. What can
be inferred from timing and volume is a question for whoever writes the applications: the protocol neither
offers that reading nor prevents it.

Each entry is written once and never unwritten: nothing is edited, deleted, or hidden. Permanence is the
whole of what the record is for, since an account that could be trimmed would be trimmed by exactly the
people whose history matters most. Where two fingerprints compete for one interval, the record is the
first whose contents are published and check out against it, ties broken by the lower value ([[node]]).
The record is never described as anchored to any single network (Niko, 2026-07-22); which clock, and
whether Nown mints its own, is open ([[block-time]]).

Neighbors: [[mark]] · [[seal]] · [[node]] · [[block-time]] · [[karma]] · [[application-layer]]
