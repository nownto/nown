# Paying the seat on the rail

**Status: candidate, not law** (Niko, 2026-10-06). The answer under work to [[OPEN-PROBLEMS]] "Paying the
seat on the rail"; [[ARCHITECTURE]] §6.17.

**The problem.** A rail checks signatures and cannot read a verdict. A paying path locked to a
[[steward]]'s own commitment (a hash lock) opens for a steward who lost as readily as for one who won.

**The candidate.**
- Each ballot is a discreet log contract oracle attestation: a point published at seating, a signature on
  the chosen outcome after the deadline.
- Each paying path of a seat is locked to the sum of the points of a majority that includes the seat, on
  one outcome (the DLC specification's multi-oracle construction). A losing majority does not exist to be
  summed.
- A rail counts openings that exist, never silent seats, so the enforceable rule is a **majority of
  seats**, for the payout and therefore the verdict. An odd panel cannot split; no seat is dropped.
- Forfeits as a **fixed split per seat**: each bond divided at seating into one piece per other seat, a
  piece paying its seat if that seat matched. A count-dependent share lets the first claimant understate
  the count.
- Paths per seat: 163 at nine seats, about 617,000 at twenty-one. Panels past fifteen need another
  construction.

**If adopted** it reverses [[ARCHITECTURE]] 2026-07-27 (1) majority of opened ballots and (2) the random
drop, and 2026-07-30.b one paying path per count. The [[quorum]] stays a cooperative; nothing is signed at
settlement.

Where it is written: [[ARTICLE]] §8, "What the rail can check", with its card.

Neighbors: [[steward]] · [[quorum]] · [[voting]] · [[escrow]] · [[review-2026-10-05]] · [[MASTER-DESIGN]]
