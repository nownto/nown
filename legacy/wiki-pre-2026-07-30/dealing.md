> **Reconciled 2026-07-26 to the current protocol.**

# Dealing

A dealing is any interaction requiring an element of trust between strangers. Its possible rulings are
fixed before it begins, and they are polar: both sides correct, or one correct and one incorrect; there is
no ruling where both fail. A correct outcome adds karma to a key, an incorrect one writes a permanent mark
and a karma deduction. Vouching is retired (Niko, 2026-07-28): a ruling moves the two keys' karma and
nothing else.
([[ARCHITECTURE]] §0.)

**There is one kind of dealing and money is voluntary.** A dealing that carries money is the same object
with deposits attached; certifications, [[quorum]] seats, and [[node]] service are not separate species.
The **arbitration fee is posted at creation** by the party who opens the dealing: unused it returns, used
it pays the panel, and where the dealing carries money the loser reimburses it from his deposit. This is
what pays a panel called to ratify a fact no money rides on.

**There is no middle state.** A dealing between two keys has three polar rulings and no fourth: both
correct, or one correct and the other not, either way round. A deadline that passes with no attestation and
no verdict closes it as **both correct**, which is where a dealing that simply went well arrives anyway
(Niko, 2026-07-27: the timeout is not an outcome of its own). Who decides is a separate question: the
parties attesting, or a [[quorum]] ruling.

The [[oracle]] that picks between the outcomes is fixed at creation with them. **Karma is never staked**
(2026-07-26): a correct ruling adds to each key an amount the protocol fixes from the OTHER key's karma
band, so a proven counterparty confers more, a key with no karma confers none, and two empty keys dealing
only with each other add exactly nothing. That is the sybil bound. An incorrect ruling deducts a fixed
share of the failing key's own karma, so the established lose more for a failure and a key with nothing
still carries the permanent mark. The worth of the trade is never read, because worth is subjective.
Remaining open: the genesis, the rates, inflation sims ([[ARCHITECTURE]] §6.1).

Neighbors: [[karma]] · [[karma-flow]] · [[oracle]] · [[quorum]] · [[escrow]] · [[consent-and-consequence]] · [[no-endorsement]]
