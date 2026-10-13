# Protocol scan, 2026-10-13 (issue-bound additions and fixes)

Niko asked: *"did you add credit for juraj? and made sure we can freely use his stuff? scan through nown protocol and
suggest more additions and fixes. each addition must have a specific issue it fixes, otherwise we donät add it"*.
Workflow `wf_71bcabfd-9cf` (49 agents): seven areas scanned, 27 candidates, triage kept 10, three skeptics each
(law, technical, necessity), 10 survived and were drafted. Full result: `workflow-result.json` (every drafted
edit's old_text matched its file exactly once on 2026-10-13). NOTHING WRITTEN TO THE PAPERS YET; awaiting his clicks.

**Outcome (2026-10-13, after his clicks).** Niko approved all four clicks ("Recommended" each); the eight fixes are
written locally and not shipped (DECISIONS 2026-10-13, CHANGELOG 2026-10-13). Item 4's commitment landed as a hash of
the seat's own tag, the choice and a fresh random value (reference 26), not a binding to the one-time payout key.
Final check `wf_0ecf45c9-b4a` (voice, law, consistency, sources): sources all verified; fixed the article's second
statement of the draw test, a colon negation in OPEN-PROBLEMS, the DECISIONS source lines, four stale counts and
lists, the seals figure and wiki/voting ("forfeits pay the parties", dead since 2026-07-30), the build script that
left cites raw inside list items (since 2026-10-12), and restored "genuinely" in the Invitation (Niko never saw it
dropped). Left as approved: the 45-word bribery sentence (his previewed text) and "Nothing here says a minority
cannot win a case" (live since 7b7648e, outside this change).

**Credit and licence (answered in chat 2026-10-12).** Bednar's repo is MIT ("Copyright (c) 2026 Juraj Bednar and
routstr-confidential contributors"), covering his paper and docs; Nown copies no code and no long text. His blogs and
guide PDF carry no licence: cite and quote briefly only. `archive/2026-10-12-juraj-routstr/workflow-result.json`
and this folder's JSON hold long verbatim quotes of them as reading notes: never publish either file.

## Ready for Niko's clicks (present as AskUserQuestion, exact text in previews)
1. Money (F5, queued rulings 6 and 10): WP:99 caption, what-is-nown:160, ARTICLE:115, :201, :279 say the ruling moves
   the deposits. Since the one-touch close the loser's mark is written at close, so refusing to sign costs nothing
   more, and the timeout split pays one side at least half the swing. Quote his 2026-07-26 (6) "refusing is a failed
   dealing" (ARCHITECTURE §7) in the question. Survivor: "The papers say the ruling moves the money; it moves only when the losing side signs".
2. Bribery (F6, TODO 6): WP:101, ARTICLE:291, :293 "all an attacker can do is hold keys", "the cost rises without
   limit". A public conditional bribe (P+epsilon, Buterin 2015) needs no seat.
3. Steward found before the vote: §5b VRF proof verifies against the seat's own key (ARTICLE:221 "no list of the panel
   exists"); fix = the case-bound ring-signature tag decides the draw. Exhibits read in a no-network viewer (ARTICLE:429).
4. Copies: every signed message carries a prefix naming its kind (ARTICLE:169 challenge, :450 hiring "a fresh message",
   both forge consent); each ballot commitment bound to its seat's one-time payout key (ARTICLE:265). Refs 24, 25.
5. Wording, no ruling: credit fixes (Smidt 2013 for the counterparty as relay, where the wiki said "Nown's own step";
   Luo et al. for the sibling-key disclosure; 2.6 bits since his commit 4650083; guide is a PDF on his site; ref 19
   permalink) and the pair-tag privacy overclaims (ARTICLE:151, :153, :155).

## Cut by the assistant (decisions, logged in DECISIONS 2026-10-13)
- Deleting the per-count paying paths (survivor 2): the technical verifier built a netting construction that pays
  exactly the seats that matched with one path per count; only SELECTION (a rail cannot read the count) is open. Input
  for TODO 5; Niko's rule stays.
- Tie-drop timing (survivor 7): the technical verifier showed the fix opens a cheaper hole (F26). Input for TODO 5.
- Found, not drafted: a seat could post two commitments and open the winner; no text voids it, and ballots live off the
  record. Input for TODO 5.

Neighbors: [[juraj-routstr-2026-10-12]] · [[DECISIONS]] · [[PIPELINE]] · [[MASTER-DESIGN]]
