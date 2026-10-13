# TODO — Nown

## ☀️ START HERE — 2026-10-13 (session "NOWN": Juraj pass, then a protocol scan; eight fixes on four clicks written locally; nothing ships)

<summary>
**NEXT ACTION FIRST (unchanged since 2026-10-06):** draft the new §0 wording for Niko's two adopted rulings (§0 "The
Record", "Karma", "The sybil bound", "The karma entry") and SHOW IT IN CHAT, short, for his edit, before it lands
anywhere. Then propagate (ARCHITECTURE §0 → WHITEPAPER → ARTICLE → what-is-nown → OPEN-PROBLEMS → wiki → renders).
**Nothing ships until Niko says so.**

**How to talk to Niko (exact):** *"I WILL NOT READ A SINGLE MD FILE EVER. so only use /i-have-adhd and report here in
chat and only actionables"* (2026-10-07) · *"don't ask me to hunt files. just open them in my browser"* · *"KARMA
CANNOT BE FUCKING PUMPED: read the prortocol and stop saying retarded shit like this"* · *"read the fucking protocol
before saying anything more"*. So: ADHD format, very short; decisions as AskUserQuestion clicks with the exact text in
the preview (worked 2026-10-12: three clicks, all accepted); open files in his browser yourself; never put a premise
in a question that contradicts his model; never call repeat dealing "pumping". Fuller notes of 2026-10-06:
`TODO-ARCHIVE-2026-10.md`.

**This session (2026-10-12).** Niko: *"investigate this post and article by juraj and think of ways it cold
complement nown /goal integrate and credit where relevant, suggest before deploying. i confirm all changes. keep it
short"*. Workflow `wf_048217fe-825` (36 agents) left four survivors; he picked all three proposals: designated
showing (receipt candidate), the relayed exhibit (reference client), a who-learns-what table for SPEC.md. Written
locally with references 18 to 23; article rebuilt (26pp); verify GREEN. Record: [[juraj-routstr-2026-10-12]] and
DECISIONS 2026-10-12.

**2026-10-13.** Niko: *"did you add credit for juraj? and made sure we can freely use his stuff? scan through nown
protocol and suggest more additions and fixes. each addition must have a specific issue it fixes"*. Credit and licence
confirmed (MIT); scan `wf_71bcabfd-9cf` (49 agents); he approved all four clicks (money F5, bribery F6, stewards,
signatures, credit and pair tag). Record: [[protocol-scan-2026-10-13]], DECISIONS 2026-10-13.

**Where things stand.** Live: `7b7648e` (2026-10-05). Local commits on top of `366cc97`: `2fa8937` (the 2026-10-06
state), `3d82317` and `13fa3e8` (2026-10-12), then the 2026-10-13 commits; `git log --oneline 366cc97..` lists them;
the vault has no remote. Unshipped: CONTRIBUTING "Who merges", the three 2026-10-06 article candidates (closing rule
and seat payout broken as written), "not zero", the lapsed-call fix, the 2026-10-12 three picks, the 2026-10-13
eight fixes. Git note: three files under `archive/2026-07-30-github-history-pre-reset/nown-mirror.git/` read
as modified only because iCloud evicted them; stage files by name, never `git add -A`.

**Open, in order.**
1. Draft §0 wording for the two adopted rulings; show it in chat; land it only on his edit; then propagate.
2. Confirm with Niko (one click): panel "high karma" = read from both parties' own dealings.
3. Rework the local article under the new direction: the receipt becomes the core reading (designated showing and
   the fingerprint id are in since 2026-10-12; the §6 text still calls it a candidate); the closing-rule and
   seat-payout candidates are broken as written (F2–F4, F17–F18) and must not ship.
4. Remaining rulings (redesign §6 items 5–10), one click each: steward anonymity wording under compulsion (erasure);
   escrow options as consented terms (ruling 6, second half); deadlines stay in block
   time (pulse time only a reading); a seal names its issuer and carries its expiry (voiding mark retired); retire
   the live pair tag (recommended; its text was corrected locally on 2026-10-13); fix live text that presents open work as built (WP §8 settlement F16, with the fee's payout to
   the panel).
5. Seat payout under his verdict rule stays unbuildable on the rail (F16); find a construction that keeps
   "majority of opened ballots", or state it open in the papers.
   Same rework: rogue-key safety for the oracle-side aggregate key (a plain sum lets the last seat pick his key to
   cancel the others; MuSig, ePrint 2018/068; Bednar's "sealed envelope"), and the sealed envelope for seat points.
   Inputs from the 2026-10-13 scan: per-count paths can pay exactly the seats that matched by netting through the
   oracle side's stake, so the open part is selection (a rail cannot read the count); the tie-drop draw's timing
   (fixed early, a silent seat knows it; read late, it can be ground, F26); a seat posting two commitments and
   opening the winner (nothing voids it yet). [[protocol-scan-2026-10-13]]
7. Hand-over plan (2026-10-05 review §6): repo split (merge ≠ deploy), public rationale log, SPEC.md in technical
   register, one GitHub issue per open problem, a small simulator, a public voice file, credit by name.
   SPEC.md gives each flow (dealing, dispute, seat, reading) a table of what each party learns at each step,
   after Juraj Bednar's programmer's guide Fig. 7.10, credited (Niko, 2026-10-12).
   SPEC also fixes (2026-10-13): a kind prefix on every signed message; the ballot commitment as a plain hash over
   fixed-length fields (seat tag, choice, fresh random value), since a homomorphic one lets a copier shift another
   seat's commitment onto his own tag.
8. Close PR #4 and branch `cloudflare/workers-autoconfig` (stale pre-reset branch, 55 files differ; remote write,
   Niko's word first).
9. Optional after Oct 11: resume `wf_d911e2f8-6d3` (the four unrun designs, judges, red team) if Niko wants the
   independent check.
</summary>

### Standing rules

Report solutions, never problems · ADHD format, everything in chat, open files in his browser · the LAN IP for
previews, never localhost · commit before any deploy · `nownto/nown` main is the exact source of nown.to (Cloudflare
Workers Builds deploys on push; verify the served bytes match) · nothing ships without Niko's word.

Local research files written against older models (`ATTACKS.md`, `SPEC.md`, `DEVPLAN.md`, `REVIEW-2026-07-20.md`,
`nown-protocol-overview.md`) ship nowhere. `ARCHITECTURE.md` beats all of them.

Earlier START HERE blocks: `TODO-ARCHIVE-2026-10.md` and `TODO-ARCHIVE-2026-07.md`, verbatim.
