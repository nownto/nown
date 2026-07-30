> SUPERSEDED 2026-07-21: the elaborate nameless claim/settlement machinery (one-of-many claim proofs, batch scoring, forecast ballots, slash-by-silence) is cut as overcomplication ([[GUARDRAILS]]). The simple property survives in [[quorum]] and [[steward]]: votes are secret and unprovable, so no vote can be bought or punished; stewarding pays a fee, not karma. Kept as record (zero-loss); see [[PIPELINE]] PAST.

# Nameless settlement

How a [[quorum]] scores and pays its [[steward]]s without any of them being named, closing the last two identity leaks in the quorum oracle: scoring and getting paid. The tally was already aggregate-only ([[sealed-tally]]); this closes the rest. No act of settlement names a seat.

- **Claim:** each sealed ballot doubles as a binding commitment. A seat's score is a stated function of (hidden vote, open totals). The steward collects from a fresh key via a one-of-many proof over the case's ballots + a spend-once ticket derived from the ballot's secret; the payee key is bound inside the proof. Claims travel the ballot channel, uniform, at client-drawn moments across the whole settlement window (subset claims would shrink the hiding crowd).
- **Pay:** equal shares of a case pool paid to that case's seats whose BATCH score clears the bar, not to a per-case majority; a seat that failed the bar or never came forward leaves its share to roll forward. The reader who dissents and reads is paid exactly as one who agreed.
- **Slash-by-silence:** the seating bond (tier-fixed, uniform) returns only against a proof that agreement clears the batch bar. A seat that erred cannot prove; its bond lapses unattributed. Escaping a slash requires a false proof. Honest cost, stated: a clean seat silent past the deadline loses its bond too.
- **No overturn:** settlement runs once from the batch's opened totals and is never rerun; the account is final over funds and record ([[verdict-review]] keeps the rejected alternative). Nothing shows where any steward stood.
- **Standing:** stewarding is service, not a dealing, so it flows no [[karma-flow|karma]] and grants no standing weight. Stewarding returns a fee (cash) and the seating bond by nameless proof, nothing more. Eligibility persists only by karma's ordinary density decay and renewal from real dealings ([[karma-flow]]); serving on panels neither raises nor holds standing.
- **Forecasts:** forecasts seal and add like ballots; the rule reads two totals; no single answer or forecast ever opens.
- **Residuals kept honest:** counts public; unanimity reveals by subtraction; hiding is panel-wide only; a vote can still be proven to a buyer, but a bought vote fails the batch bar and forfeits its bond ([[correlated-error-slashing]]).

Adversarial review verdict: sound-with-revisions; the three breaks (pool pre-division, subset-claim intersection, claim redirection) are patched in the shipped prose. On PR #2 as `9455db9`.

Related: [[quorum]] · [[sealed-tally]] · [[steward]] · [[correlated-error-slashing]] · [[deadline]] · [[karma-flow]] · [[SPEC]] · [[MASTER-DESIGN]]