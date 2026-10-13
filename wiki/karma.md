> **Brought to [[ARCHITECTURE]] §0 as amended on 2026-10-13** ([[DECISIONS]]): karma is read per reader,
> and how a reader dates a key that has no entry on the record (Karma DOT's age) is open.

# Karma

**A key's score, tied to the key and to no platform, computed by every reader from his own dealings, the
[[receipt]]s shown to him, and [[the-record]].** Every receipt a reader credits counts one up, every
[[mark]] down counts one down for every reader, and a key's karma is the sum. So it differs by reader.
A fresh key is at zero. Only an event moves it; time alone never does.
Idle time thins [[karma-dot]] and leaves the score where it stands. ([[ARCHITECTURE]] §0.)

**A mark is a mark** (Niko, 2026-07-29). Karma is **not fractionable**. No counterparty, no sum at stake,
and no judgment of what a dealing was worth makes one receipt or one mark count for more than another,
because worth is subjective and a protocol that scaled a receipt or a mark by value would be publishing a
number nobody can compute.

**No limit in either direction.** A key whose downward marks outnumber the receipts a reader credits
carries a score below zero for him, and a key with years of receipts he credits carries a large one. No
floor catches a failing key and no ceiling holds a proven one back.

**Minted, never transferred.** A receipt is signed or a mark is written, nothing moves from one key to
another, and karma is never staked, escrowed, or lent. Karma is each reader's own computation, so there
is no balance anywhere for anyone to freeze or seize.

**The sybil bound.** A reader credits a receipt only if his own dealings reach the key that signed it. A
key his dealings do not reach confers nothing. Two empty keys dealing only with each other therefore earn
no credit with any other reader, however often they deal ([[ARCHITECTURE]] §0). It replaced the record's
[[zero-key-rule]] on 2026-10-13. How far reach travels is open ([[OPEN-PROBLEMS]] "Rings of keys"). A
reader who has dealt with no one reads every key at zero apart from its marks down.

A reader sizes his exposure to a key on the karma he computes for it. For tempo the figure is [[karma-dot]].

*(2026-07-22: karma is the SCORE, the density is [[karma-dot]]. 2026-07-29: the band, the rate, the
percentage and the proportional deduction are dead. Snapshot: `legacy/wiki-pre-2026-07-30/`. 2026-10-13:
§0 amended on Niko's clicks; a ruling for a key leaves it a receipt off the record, karma is read per
reader, and the sybil bound moved to the reader ([[DECISIONS]] 2026-10-13).)*

Neighbors: [[mark]] · [[receipt]] · [[designated-showing]] · [[zero-key-rule]] · [[karma-dot]] · [[dealing]] · [[karma-flow]] · [[the-record]] · [[no-endorsement]] · [[MASTER-DESIGN]]
