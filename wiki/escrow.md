> **Reconciled 2026-07-26 to the current protocol (second pass).** Current shape: the two traders hold the money in a 2-of-2 of their own with every ending pre-signed at funding, one path per pre-agreed outcome plus the mutual close. **The verdict is enforced by consequence, not by cryptography**: the ruling is public on the record, signing the ruled path is the last act of the dealing, and a party who refuses has failed a dealing. The quorum signs nothing here and holds nothing. The bonds are a separate output and settle on the panel's own signatures, not on any party's. Nown owns no escrow. Retired 2026-07-26: the adaptor construction, the three verdict outcomes, and the long-stop ladder.

---

# Escrow

The reference construction for a [[dealing]] that carries money. A 2-of-2 output held by the traders
alone: price, both deposits, and the arbitration fee, which the party who opens the dealing **posts at
creation**. Unused the fee returns; used it pays the panel; where money rides, the loser reimburses it
from his deposit.

Every ending is pre-signed at funding, because a funded output cannot gain new spending conditions later.
There are the mutual close and one path per pre-agreed outcome, one of which is the timeout outcome the
parties fixed at creation. There is no middle state and no path for a ruling nobody agreed to.

**A verdict authorizes exactly one of those paths, and consequence is what makes it stick.** The
[[quorum]] picks between the two outcomes and does nothing else: it takes no custody, holds no key, and
signs nothing. The verdict is public on the record, signing the ruled path is the last act of the
dealing, and a party who refuses to sign has failed a dealing, so he takes the permanent mark and the
deduction against his own karma, readable by everyone he will ever deal with again.

**The stewards' bonds are not in this output and never touch it.Neither escrow needs a custodian
and neither needs a covenant.

The adaptor construction is DROPPED (Niko, 2026-07-26). Its keystone could not be closed: each path was
locked to an adaptor point committed at funding, and at funding the panel does not exist, so no one can
hold the secret behind it. Nown supplies the verdict; a service that wants cryptographic enforcement may
build one on top, and Nown owns no escrow either way ([[ARCHITECTURE]] §4, §5b).

Related: [[quorum]] · [[dealing]] · [[deadline]] · [[exposure-cap]] · [[karma-flow]] · [[SPEC]] · [[MASTER-DESIGN]]

**The quorum is a cooperative** (Niko, 2026-07-28). The oracle is all stewards together, and that one side
makes a dealing with EACH steward separately, so every steward deals with a part of himself, one share in
the total size of the quorum, as a member deals with the cooperative he belongs to. There are as many
dealings as there are seats; each has its two outcomes fixed when its steward bonds, and each resolves on
its own against the same verdict. There is no joint pot, no threshold, and nothing signed at settlement.
