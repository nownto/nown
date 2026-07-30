> SUPERSEDED 2026-07-21: the quorum is now a plain majority-vote guessing game (secret unprovable ballots, majority wins), not a sealed homomorphic tally with peer-prediction scoring. This machinery was assistant overcomplication, cut per [[GUARDRAILS]]. Kept as record (zero-loss); see [[quorum]], [[PIPELINE]] PAST.

# Correlated-error slashing

Keeps a [[quorum]] honest: the penalty for a wrong verdict rises with how many erred together, so strangers drawn apart should not fail in unison, and unison is evidence of coordination. Makes bloc collusion negative-EV before a bloc forms and frees the honest dissenter (lone error is cheap, joining a wrong bloc is ruinous). Backstops the [[sealed-tally]]'s stated bound.

Related: [[quorum]] · [[sealed-tally]] · [[steward]] · [[nameless-settlement]] · [[karma-flow]] · [[SPEC]] · [[MASTER-DESIGN]]