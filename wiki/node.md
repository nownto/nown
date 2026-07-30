> **Reconciled 2026-07-26 to the current protocol.**

# Node

Where the record lives. The clock orders the record but cannot hold it, so the record sits on independent
machines that each keep a copy and serve it, checked against a fingerprint the network commits. That much
is spec: nodes hold and serve the record.

**Which root is the record** was settled 2026-07-26 ([[ARCHITECTURE]] §6.9b). Two nodes may each form a
well-made root for the same interval, one carrying an event the other omits, and until now nothing said
which was the record. The rule: the canonical root for an interval is the one committed to [[block-time]]
first, ties broken by the lower root value, and a joining node follows that chain from genesis. Who pays
to commit a root, how often, and the censorship bound stay OPEN.

**Paying the nodes is a CANDIDATE, never spec** (demoted 2026-07-24, [[ARCHITECTURE]] §6.2; the earlier
"approved 2026-07-21" two-layer design must not be presented as settled). The candidate under discussion:
node service as one more [[dealing]], where a node pledges the whole record, proves on challenge that it
still holds every part against the committed fingerprint, adds karma for faithful service, and takes a
permanent mark and a deduction for going dark; clients may hold shards for breadth. OPEN: the incentive
itself, the proof, its frequency, the shard, the handoff. The bet is unproven: that karma alone can pay
for a storage network.

Receipts (borrowed from [[chronicle]], under discussion): a node accepting an event returns a signed
receipt acknowledging it and taking responsibility for including it in a later committed batch. The
receipt cannot name the root, because the batch does not exist yet. A receipt not honored in a later
committed batch is proof against the node, and the node takes the failed-dealing deduction.

Neighbors: [[the-record]] · [[block-time]] · [[karma]] · [[dealing]] · [[chronicle]]
