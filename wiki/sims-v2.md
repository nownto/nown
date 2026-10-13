# Sims v2: claim, guess, computed outcome

> **Reconciled 2026-07-26 to the current protocol.** This note is a HISTORICAL SNAPSHOT, kept whole under
> the zero-loss law. Figures and simulations were FROZEN 2026-07-20 pending protocol finalization (see
> [[SPEC]]). Every mechanism the list below names is RETIRED and none of it is current protocol:
> burn-conservation karma, the sealed tally, correlated-error slashing, the tenure ceiling, the
> fabrication bounty, the long-stop ladder, panels "drawn" rather than **called**, standing put at
> stake, and the "honest path" framing (the protocol speaks in correct and incorrect). Read it as a
> record of what the site once ran, never as design. The current model is [[karma]], [[receipt]],
> [[karma-dot]], [[dealing]], and [[quorum]].

The site's six attack experiments (2026-07-17), rebuilt after Niko ruled the v1 sims decoration. Design: 12-agent workflow, unanimous judge verdict for the hypothesis-experiment-result lens.

Frame, every tab: a falsifiable **CLAIM** + win condition on screen before anything moves; the attacker's levers; **predict before run** (the guess arms the run and is echoed against the computed result); a ledger whose every number is computed from protocol rules implemented in toy form (hardcoded outcomes banned; toy constants printed with the word toy); one **WHY** sentence anchored to the whitepaper section. Attacks that can mechanically succeed DO succeed on screen and get priced ([[exposure-cap]] exit nets positive, once, bounded).

1. **The lazy steward**: batch scoring ([[karma]], WP §9): a fixed answer earns exactly zero by arithmetic; the shared cue is priced by [[correlated-error-slashing]].
2. **Buy the verdict**: 5 bribery contracts vs the [[sealed-tally]], 500-run Monte Carlo; unverifiable offers are claimed and ignored; unanimity opens the buyer's own record; computed cost-to-flip curve vs stake.
3. **Pack the draw**: real hypergeometric draws; the cluster cap clips one group at 2 seats mechanically; splitting clusters prices in the [[fabrication-bounty]].
4. **Farm a ring**: karma recomputed live by burn-conservation ([[karma]]); a closed ring holds zero by construction; bought burns diminish per source and decay ([[tenure-ceiling]]).
5. **The perfect exit**: kept engine + honest-path column + career ledger + fresh-key restart ([[exposure-cap]]).
6. **Demand an appeal**: counterfactual: the appeal grinder kills fair verdicts by cost; Nown has no second roll (finality, WP §5).

Cut: v1 "Stall the verdict" (scripted, billed steward bonds to the attacker); replaced by the static "Every dispute ends" figure ([[long-stop-ladder]], [[deadline]]). v1 preserved at legacy/nown-site-sims-v1.html. Engines pass a Node acceptance harness run against the page's own code.

Links: [[MASTER-DESIGN]] · [[karma-flow]] · [[SPEC]] · [[karma]] · [[quorum]] · [[sealed-tally]] · [[correlated-error-slashing]] · [[exposure-cap]] · [[fabrication-bounty]] · [[long-stop-ladder]]
