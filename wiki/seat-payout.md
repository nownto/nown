# Paying the seat on the rail

**Status: candidate, not law** (Niko, 2026-10-06). The answer under work to [[OPEN-PROBLEMS]] "Paying the
seat on the rail"; [[ARCHITECTURE]] §6.17; TODO item 5. As written on 2026-10-06 it does not hold (findings
F17 to F19 of [[redesign-2026-10-06]]). What survives is the problem and the aim, ballots a rail can count.
§0 "The vote" stands: the verdict is the outcome most of the opened ballots chose, and where silence leaves
an even count one seat is dropped at random by the protocol's own [[randomness]] (Niko withdrew the verdict
question on 2026-10-06, [[DECISIONS]]). A seat settles in money alone and yields no receipt (law since
2026-10-13).

**The problem.** A rail checks signatures and cannot read a verdict. A paying path locked to a
[[steward]]'s own commitment (a hash lock) opens for a steward who lost as readily as for one who won.

**Where the 2026-10-06 construction fails.**
- A ballot's published point fixes a nonce and leaves the choice open, so a seat that missed or stayed
  silent can sign the winning outcome itself, and no bond forfeits (F17).
- Paths keyed to a majority of seats replace "most of the opened ballots", and one member of a bare
  majority can then withhold his opening and leave the parties no ruling (F18).
- A fixed split per seat lets every seat claim as a matcher once an outcome holds a majority (F17), and it
  puts outputs quadratic in the panel on the rail (F19).

**Input to the rework** (TODO item 5; [[protocol-scan-2026-10-13]]): per-count paths can pay exactly the
seats that matched by netting through the oracle aggregate, so the open part is selection (a rail cannot
read the count); rogue-key safety for the oracle-side aggregate key (MuSig); the sealed envelope for
seat points; when the tie-drop draw is read (F26); a seat posting two commitments and opening the winner.

**Open.** A construction that pays the seat on a rail under "most of the opened ballots"; until one exists
the papers state it open.

---

*History: the candidate as written on 2026-10-06.*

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

Neighbors: [[steward]] · [[quorum]] · [[voting]] · [[randomness]] · [[escrow]] · [[review-2026-10-05]] · [[redesign-2026-10-06]] · [[MASTER-DESIGN]]
