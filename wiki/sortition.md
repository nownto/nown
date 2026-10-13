# Sortition

How a [[quorum]] is seated. ([[ARCHITECTURE]] §0 and §5; rebuilt 2026-07-30 to the karma-keep model.)

**Eligibility is high karma as both parties read it** ([[ARCHITECTURE]] §0; Niko's click 2026-10-13).
The bar is a share of the live distribution (2026-07-30), so it moves with the network and nobody sets it.
Karma is computed by every reader from his own dealings, the receipts shown to him, and the record, so
each party reads that distribution for himself. No roster is published anywhere, because a published
roster is a list of people worth approaching. Open ([[DECISIONS]] 2026-10-13; [[ARCHITECTURE]] §6.19 and
§6.20; [[OPEN-PROBLEMS]] "The bar and the answer rate"): how a steward proves both parties' readings
without being named and without either party at the call; how many keys qualify once reach is fixed; how
a mark down proves that its panel qualified. *(Until 2026-10-13 every key tested the bar privately against
its own record.)*

**The two parties are kept out of their own case at the call.** [[the-record]] carries nothing about a
[[dealing]], so the protocol cannot learn who the parties are. The parties know, their clients issue the
call ([[application-layer]]), and a client that omits two keys reveals nothing about the ones it kept. The
exclusion costs no anonymity at all, and "a panel of strangers" becomes a fact about how the call was made
rather than a hope about who shows up. *(The old rule assumed the parties' keys were public because they
signed the dealing on the record. They are not. Snapshot: `legacy/wiki-pre-2026-07-30/`.)*

Each eligible key then computes a verifiable random function over the case id, whose output is the key's
case-bound tag, and qualifies when a hash of that tag and the protocol's own randomness for the call falls below a threshold set for the
wanted panel size. **Qualification stays private until it is used**, so no list of the panel exists anywhere,
at any moment, for anyone to buy.

**Signing is seating** (Niko, 2026-07-28). A [[steward]] takes his seat by signing every outcome his own
dealing can have, and the stewards sign the oracle side together. The slot stays open only until the
quorum is full, and a key that has not signed by then is left out of the case. Nothing is signed after the
verdict lands.

**One key, one seat**, enforced by the signature scheme rather than by convention: a seat is taken under a
**linkable ring signature** with the **case bound into the tag**, so two signatures by one key on one case
produce the same tag while two on different cases produce unrelated ones. That tag also decides who
qualifies, so the signature that seats a steward proves he qualified and names no key. The record carries
no seat, so the count is a fact of the call round and the settlement rail; where it is visible, it says how
many strangers read a case and nothing about any of them.

**The panel is called, never drawn**: a called steward may answer or decline, and declining costs him
nothing because he never signed. The panel is odd, and where silence leaves an even count **one seat is
dropped by the protocol's own [[randomness]]**, with that steward's bond returned.

Related: [[quorum]] · [[case-file]] · [[steward]] · [[voting]] · [[deadline]] · [[randomness]] · [[receipt]] · [[mark]] · [[karma-flow]] · [[GUARDRAILS]] · [[SPEC]] · [[MASTER-DESIGN]]
