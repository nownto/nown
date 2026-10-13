> **2026-07-28, Niko:** *"Vouch is not a thing at all. We just deduct or add karma."* The vouch object
> is RETIRED along with the word. This note stays as the record of the design that was considered and
> cut; the principle it argued for now holds by construction, since there is nothing to endorse with.

---
considered-and-rejected: 2026-07-17
---
# No endorsement layer

Nown has NO vouching, endorsement, or "like" mechanism. Karma comes only from a real dealing ([[karma-flow]]); a free assertion of trust moves nothing. Standing proves what a key did.

## The decision (Niko, 2026-07-17)
"I still like no layer. I realize vouching for someone you didn't deal with defeats the whole purpose of the protocol that is supposed to prove that you have behaved adequately."

This is the principled cut: secondhand trust ("I vouch for them") is exactly the capturable, gameable signal the protocol exists to replace with firsthand, demonstrated conduct. An endorsement layer reintroduces the thing being removed. In the flow model the point is sharper still: endorsement without a real dealing moves no karma, because standing a key can hand out for free is standing a ring can hand itself ([[karma-flow]] §3).

## What was considered first (so we do not relitigate)
Two full design passes ran before the cut, both preserved for the record:

1. **Costly-endorsement menu** (design artifact endorsement-menu.json): 14 mechanisms across three jobs (who may vouch / ongoing cost / punishment). Nine workable, five broken. Ranked #1 was a dealing-gated perishable vouch. Its own framing surfaced the deciding question: "does a like say something a completed dealing does not?" Niko's answer: no.
2. **ZK staked endorsement** (endorsement-menu + zk-endorsement.json): proved Niko's original "spend 1 to give 2" mints farmable standing (any multiplier above 1 lets a ring print karma). A rescue existed (pooled-stake "early expression": lock 1, display 2 for a window, nothing minted, unlinkable slash-by-silence). Sound, but rejected as unnecessary machinery once the layer itself was cut.

## Consequences in the new model
- The [[karma-flow]] mechanism carries no vouch, stake-to-endorse, or quadratic-budget prose; standing is radiated by a real dealing, not conferred by a statement.
- Ring defense rests on bounded radiation (a ring can radiate only its own bounded standing), reader-side graph discounting, and density decay, not on any endorsement layer ([[karma-flow]] §5).

*(Superseded 2026-10-13: ring defense under [[ARCHITECTURE]] §0 as amended is the sybil bound. A reader credits a [[receipt]] only if his own dealings reach the key that signed it. A key his dealings do not reach confers nothing.)*

Related: [[karma-flow]] · [[SPEC]] · [[karma]] · [[receipt]] · [[nameless-settlement]] · [[MASTER-DESIGN]]
