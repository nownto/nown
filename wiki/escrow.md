> **Reconciled 2026-07-26 to the current protocol (second pass).** Current shape: the two traders hold the money in a 2-of-2 of their own with every ending fixed at funding, one path per pre-agreed outcome plus the mutual close. **Money follows the verdict only when both traders sign the ruled path** (corrected 2026-10-13, F5): the verdict reaches the parties through the case, signing the ruled path is the last act of the dealing, the timeout path moves the money when either refuses, and a refusal writes no further mark. The quorum signs nothing here and holds nothing. The bonds are a separate output and settle on the panel's own signatures, not on any party's. Nown owns no escrow. Retired 2026-07-26: the adaptor construction, the three verdict outcomes, and the long-stop ladder.

---

# Escrow

The reference construction for a [[dealing]] that carries money. A 2-of-2 output held by the traders
alone: price, both deposits, and the arbitration fee, which the party who opens the dealing **posts at
creation**. Unused the fee returns; used it pays the panel; the ruled path reimburses it from the loser's deposit
once both traders sign that path.

Every ending is fixed at funding, because a funded output cannot gain new spending conditions later. No
ruled path can carry both signatures from funding: a path both traders signed in advance could be
broadcast with no verdict.
There are the mutual close, one path per pre-agreed outcome, and the timeout path, whose split the
parties fixed at funding. A deadline that passes with neither attestation nor verdict closes the dealing
as up for both, and the timeout is not an outcome of its own ([[ARCHITECTURE]] §0). There is no middle
state and no path for a ruling nobody agreed to.

**A verdict names exactly one of those paths, and both traders' signatures complete it.** The
[[quorum]] picks between the outcomes the dealing fixed; it takes no custody, holds no key, and signs
nothing. The verdict reaches the parties through the case, and signing the ruled path is the last act of
the dealing. A party who refuses to sign takes no further [[mark]], since the writing is one touch at
close, and the money waits for the timeout path. That path is fixed at funding and cannot see the
verdict, so whatever split between the two traders it fixes, one of them can gain at least half of what
the ruling moves by refusing to sign a ruled path that goes against him, at the price of a wait both
share (F5, [[redesign-2026-10-06]], corrected 2026-10-13).

**The stewards' bonds are not in this output and never touch it.** Neither escrow needs a custodian
and neither needs a covenant.

The adaptor construction is DROPPED (Niko, 2026-07-26). Its keystone could not be closed: each path was
locked to an adaptor point committed at funding, and at funding the panel does not exist, so no one can
hold the secret behind it. Nown supplies the verdict; a service that wants cryptographic enforcement may
build one on top, and Nown owns no escrow either way ([[ARCHITECTURE]] §4, §5b).

Related: [[quorum]] · [[dealing]] · [[deadline]] · [[exposure-cap]] · [[karma-flow]] · [[SPEC]] · [[MASTER-DESIGN]]

**The quorum is a cooperative** (Niko, 2026-07-28). The oracle is all stewards together, and that one side
makes a dealing with EACH steward separately, so every steward deals with a part of himself, one share in
the total size of the quorum, as a member deals with the cooperative he belongs to. There are as many
dealings as there are seats. In each, the steward signs one paying path per possible count of matching
seats when he accepts, and each dealing resolves on its own against the same verdict. A seat settles in
money alone and yields no receipt ([[ARCHITECTURE]] §0). There is no joint pot, no threshold, and
nothing signed at settlement.
