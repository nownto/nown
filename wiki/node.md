> **Reconciled 2026-07-26 to the current protocol.**

# Node

Where the record lives. The clock orders the record but cannot hold it, so the record sits on independent
machines that each keep a copy and serve it, checked against a fingerprint the network commits. That much
is spec: nodes hold and serve the record.

**Which root is the record** was settled 2026-07-26 ([[ARCHITECTURE]] §6.9b). Two nodes may each form a
well-made root for the same interval, one carrying an event the other omits, and until now nothing said
which was the record. The rule: the canonical root for an interval is the first committed root whose
contents are published and check out against it, ties broken by the lower root value, and a joining node
follows that chain from the beginning, passing over any root it cannot expand. Who pays to commit a root
to [[block-time]], how often, and the censorship bound stay OPEN.

**Paying the nodes is a CANDIDATE, never spec** (demoted 2026-07-24, [[ARCHITECTURE]] §6.2; the earlier
"approved 2026-07-21" two-layer design must not be presented as settled). The candidate under discussion:
node service as one more [[dealing]], where a node pledges the whole record and proves on challenge that
it still holds every part against the committed fingerprint; clients may hold shards for breadth. Under
[[ARCHITECTURE]] §0 as amended 2026-10-13, faithful service can leave a node only a [[receipt]], signed by
a counterparty who is not that node, and a ruling that it went dark lands as one [[mark]] down. OPEN: the
incentive itself, who signs a node's receipt, the proof, its frequency, the shard, the handoff. The bet is
unproven: that karma alone can pay for a storage network.

Acknowledgments (borrowed from [[chronicle]], where they are called receipts; under discussion): a node
accepting an event returns a signed acknowledgment, taking responsibility for including it in a later
committed batch. The acknowledgment cannot name the root, because the batch does not exist yet. An
acknowledgment not honored in a later committed batch is proof against the node, and a ruling against the
node on that proof lands as one mark down. (Renamed 2026-10-13: "receipt" is now the law's word for what a
ruling for a key leaves it.)

Neighbors: [[the-record]] · [[block-time]] · [[karma]] · [[receipt]] · [[mark]] · [[dealing]] · [[chronicle]] · [[MASTER-DESIGN]]
