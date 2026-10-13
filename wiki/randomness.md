# Randomness

**The protocol's own beacon, and a different object from the clock.** Nown needs randomness no participant
can predict or steer: to call a [[quorum]], and to drop a seat where an even count leaves no majority. It
derives that value from **its own activity**. (Niko, 2026-07-28; [[ARCHITECTURE]] §0 and §6.12.)

**Time and randomness are never conflated.** [[block-time]] says *when*, and it is valuable because it is
predictable, since every reader must agree on the order of what happened. A beacon says *which*, and it is
valuable because it is not, since anyone who can predict it can aim it.

**What a beacon has to do:** nobody may know the value before it is fixed, and everybody must agree on it
afterward. A [[steward]] who could compute the next draw would know which cases to be eligible for; a
party who could steer it would pick the panel that judges him, or choose which seat is dropped in a close
case.

**Why native entropy.** An attacker who wants to move a beacon derived from the record's own action has to
move the record. Under [[ARCHITECTURE]] §0 as amended 2026-10-13, only a [[mark]] down or a [[seal]] moves
it, and what writing those entries costs an attacker is open (below).

**Two-phase, like the clock, and separately.** A young network carries too little activity to pay that
price, so Nown begins on an established outside source, runs the native beacon in shadow, and switches
when its own activity carries enough entropy to make forgery impractical. The clock's switchover and the
beacon's are **separate decisions on separate thresholds**: a network can be busy enough to time itself
while still being cheap to grind, or the reverse.

OPEN ([[OPEN-PROBLEMS]] "The native beacon", [[ARCHITECTURE]] §6.12): the extraction function and what it
commits to; the cost of grinding it as a function of network activity; the threshold and span that trigger
the switch; whether the borrowed source stays as a checkpoint the way the clock's does; and the beacon's
behavior in the thin period right after launch.

Neighbors: [[block-time]] · [[pulse-time]] · [[quorum]] · [[sortition]] · [[voting]] · [[the-record]] · [[mark]] · [[seal]] · [[MASTER-DESIGN]]
