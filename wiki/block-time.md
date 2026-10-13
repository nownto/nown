> **Reconciled 2026-07-26 to the current protocol.** Block time is **bitcoin's clock, kept by globally
> verified proof of work** (Niko, 2026-07-26, second pass). There is no other block time. Nown's own
> future clock is **pulse time** ([[pulse-clock]]) and is never called block time. The whitepaper cannot
> use the word bitcoin, so it describes the clock functionally.

# Block time

The clock Nown borrows. Karma DOT is measured against block time: a tick that is public, ordered, permanent,
that no participant can stop or wind back, kept by globally verified proof of work. Block time dates every
entry in [[the-record]], and every deadline in the protocol is counted in blocks. A key with no mark down
and no seal has no entry, so how a reader dates it for [[karma-dot]] is open. Finer time is client-side
presentation.

It belongs to a network Nown does not govern, and that is the dependence the design means to remove. The
direction under work is [[pulse-clock]] (pulse time, Niko 2026-07-23): the record's own committed
fingerprints as the tick, a verifiable delay function under each, the tick weighted by the karma of the
keys dealing in it. Since 2026-10-13 karma is read per reader and a ruling for a key leaves no entry, so
what weights a tick is open. **Nown is impartial and is never described as anchored to anything** (Niko,
2026-07-22), so no surface names the network the borrowed clock comes from except this vault and
[[ARCHITECTURE]] §6.7. Candidate classes and their costs are weighed in [[ARTICLE]] §10.

Block time also settles which fingerprint is the record: the canonical one for an interval is the first
committed to block time whose contents are published and check out against it, ties broken by the lower
value ([[ARCHITECTURE]] §6.9b, [[node]]).

OPEN, and the most important dependence to remove ([[ARCHITECTURE]] §6.7). See [[pulse-clock]].

Neighbors: [[the-record]] · [[karma-dot]] · [[quorum]] · [[node]] · [[MASTER-DESIGN]]
