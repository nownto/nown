> SUPERSEDED 2026-07-20 by [[SPEC]] + [[karma-flow]]. Kept for the record (zero-loss). Reason: the verdict-review/overturn bounty was rejected; true finality holds and accountability settles once from the batch with no second look.

# Verdict review — REJECTED approach (kept for the record)

**Status: rejected 2026-07-20. Do not reintroduce.** This documents a design the assistant
constructed and Niko rejected, kept per the zero-loss law so the reasoning is not lost.

## What it was

A bounty-funded retrospective review: within a span after a verdict, anyone could post a
bounty and seed a fresh, larger [[sortition]] panel to re-read the sealed [[case-file]]; a
two-thirds contrary margin "overturned" the verdict, forfeiting the original panel's
still-locked bonds. Funds stayed final; only steward bonds answered. The assistant built it
in response to the [[REVIEW-2026-07-20]] "zero-price court" finding, which argued that every
steward penalty was gated on an overturn event with probability zero.

## Why it was rejected (Niko, 2026-07-20)

Two reasons, both decisive:

1. **It contradicts the bible.** [[ARCHITECTURE]] Q7 chose **true finality everywhere** — no
   appeal on funds AND no retrospective review of the record; correlated-error slashing must
   work **without a second look**. The review mechanism reintroduced exactly the overturn Q7
   cut. The assistant let a review finding override Niko's explicit decision. The bible exists
   to stop this.

2. **It misread the praxeology.** The finding treated the court's Schelling-convergence nature
   as a flaw ("converges to a guesser that ignores evidence"). Niko: *"it is a schelling
   guessing game. what else could it be? the only correct verdict is what most think others
   think the correct verdict is according to the evidence — that is the only constant between
   the human evaluators."* The evidence in the file **is** the shared focal point; converging
   on it is the mechanism, not its failure. A machine reasoning in ones and zeros mistakes the
   tolerated human imperfection for a bug and tries to engineer it away — the road to
   Minority-Report precognition. Theory is Niko's domain; the assistant's job is technical
   realization of the vision. See [[nown_reputation_first]], [[feedback_zero_loss_absolute]].

## What replaced it (the correct, in-vision design)

Accountability without a second look: the reward is **settled once from the batch** at the
close of the [[sealed-tally|settlement span]]. A bond returns only against a clearing
peer-prediction score ([[sealed-tally]], §8); a coincident bloc that fails together forfeits
on the convex σ(k) schedule of [[correlated-error-slashing]] — computed from the opened counts
alone, no truth oracle, no overturn. The one case it cannot reach — a **panel bought whole**,
whose purchased answer becomes the batch's focal point — is named as a **limit** (§13/§16),
defended only by the cost of buying a panel no one can find and the [[social-fork]]. That is
the honest claim: consequence made certain for ordinary corruption, honestly probabilistic for
the fully-bought panel.

Related: [[correlated-error-slashing]] · [[sealed-tally]] · [[social-fork]] · [[ARCHITECTURE]] · [[PIPELINE]]
