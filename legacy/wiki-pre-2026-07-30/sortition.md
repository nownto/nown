> **Reconciled 2026-07-26 to the current protocol (second pass).** Current shape: the roster for a case is every key above the standing bar at the opening block, **less the two parties**. Seats open at a block no one can predict, each roster member checks privately whether he qualifies, and the seat lasts one case. Members are pseudonymous to the parties and to each other; **the number of seats is public**, because a seat is taken in the open. The graph-distance exclusion ("several steps removed on the record") is CUT machinery. See [[quorum]] · [[steward]].

---

# Sortition

How a [[quorum]] is seated. The **roster** for a case is every key above the standing bar at the opening
block, less the two parties. Their keys are public, so every verifier removes them and no identity test
touches a steward: this is what makes "strangers" a fact rather than a claim.

Each roster member computes a verifiable random function over the case id and the opening tick and
qualifies below a threshold set for the wanted panel size. Qualification stays private until it is used,
so **membership** stays hidden, including from the stewards. The VRF output is the nullifier: one seat per
key per case, enforced by a **linkable ring signature** rather than by an unenforceable convention.

**The count is public and only the count** (Niko, 2026-07-26, second pass). A seat is taken by a public
bond and a public tagged registration, so the seats are visible as they fill; every node needs those tags
in the open to refuse a second seat from one key, and the panel minimum has to be checkable by everyone or
the ballot clock cannot start. The count also has work to do: the settlement is signed by a majority of a
defined set of one-time keys, and a hidden size would leave nobody able to say what a majority was
([[quorum]], [[voting]]). What no one can read off the record is which key sits in which seat.

**Seats open at a block no one can predict**, derived from the case and a block after the call, so a call
cannot be front-run and no one can learn the panel in advance to bribe it. The panel is **called**, never
drawn: a called steward may answer or decline, and declining costs him nothing because he never posted a
bond.

The panel is guaranteed odd, so the verdict always resolves one of two ways.If the count is even, ONE BALLOT IS SET ASIDE AT RANDOM, drawn by the same function that chose the panel, and that steward’s bond returns. Supersedes the old entropy-seed / delay-function / no-redraw construction (trimmed 2026-07-21 as overcomplication, [[GUARDRAILS]]). Related: [[quorum]] · [[case-file]] · [[steward]] · [[voting]] · [[deadline]] · [[karma-flow]] · [[GUARDRAILS]] · [[SPEC]] · [[MASTER-DESIGN]]
