> **Reconciled 2026-07-26 to the current protocol.**

# Oracle

An oracle supplies the fact an interaction depends on. The parties may settle by mutual agreement; if they
disagree, a [[quorum]] may decide between the outcomes agreed before the dealing. ([[ARCHITECTURE]] §0.)

**Those two are the only oracles.** Reading a key's karma and acting on it is an [[application-layer]]
gate: it rules nothing and writes nothing, so it is an oracle only in a figurative sense and never sits in
the same category as attestation or the quorum (Niko, 2026-07-24). A panel with no power over the event is a
witness (2026-07-26): an oracle picks between outcomes a dealing fixed, and a panel asked about a fact
that fixed no outcomes moves nothing. That is why a [[seal]] is a dealing like any other, with its two
outcomes and its oracle fixed at issuance, and why a challenge calls a panel that has something to pick
between.

A ruling against a key lands as one [[mark]] down whichever oracle made it, the parties attesting or a
quorum (Niko's click, 2026-10-13). A mark down therefore reads the same whoever ruled, and the oracle stays
off the record with every other fact of the dealing. A ruling for a key leaves it a [[receipt]]
([[ARCHITECTURE]] §0).

Whatever the oracle rules is the outcome, and Nown claims no truth beyond it. It does not ask how a party
won or whether he was fair; a deal one side rigged stands if the oracle says so. What the design makes
costly is losing. An outside or changeable oracle is forbidden on the main network and belongs to a
separate network with its own rules ([[social-fork]]).

Neighbors: [[dealing]] · [[quorum]] · [[karma]] · [[mark]] · [[receipt]] · [[case-file]] · [[application-layer]] · [[MASTER-DESIGN]]
