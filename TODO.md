# TODO — Nown

## ☀️ START HERE — 2026-10-13.b (session "NOWN": §0 amended on Niko's clicks and carried to every surface; nothing ships)

<summary>
**NEXT ACTION FIRST:** put the remaining rulings (item 4) to Niko as clicks, one each, the exact text in the preview.
Then ask him whether the local work ships. **Nothing ships until Niko says so.**

**How to talk to Niko (exact):** *"I WILL NOT READ A SINGLE MD FILE EVER. so only use /i-have-adhd and report here in
chat and only actionables"* (2026-10-07) · *"don't ask me to hunt files. just open them in my browser"* · *"KARMA
CANNOT BE FUCKING PUMPED: read the prortocol and stop saying retarded shit like this"* · *"read the fucking protocol
before saying anything more"*. So: ADHD format, very short; decisions as AskUserQuestion clicks with the exact text in
the preview (2026-10-12 and 2026-10-13: every click accepted that way); open files in his browser yourself; never put
a premise in a question that contradicts his model; never call repeat dealing "pumping".

**State.** §0 was amended on 2026-10-13 (commit `9aaed01`): the record holds marks down and seals, receipts are
carried by keys, karma is read by each reader from his own dealings. The pair tag and the genesis retired; seventeen
open problems; tagline "known by your dealings, not your name". Every surface carries it (workflow `wf_0d3c9751-668`;
calls in DECISIONS 2026-10-13); renders rebuilt; `./verify.sh` GREEN. Earlier START HERE blocks are in
`TODO-ARCHIVE-2026-10.md`.

**Where things stand.** Live: `7b7648e` (2026-10-05). Local commits on top of `366cc97`: `git log --oneline 366cc97..`
lists them; the vault has no remote. Unshipped: everything since 2026-10-06, the amended §0 included. Git note: three
files under `archive/2026-07-30-github-history-pre-reset/nown-mirror.git/` read as modified only because iCloud
evicted them; stage files by name, never `git add -A`.

**Open, in order.**
3. The article's candidates: the closing rule is restated as a nullifier on each mark down (one per key per dealing)
   and has not been re-checked since F2 to F4; the seat-payout candidate is broken as written (F17, F18). Neither
   ships until checked.
4. Remaining rulings (redesign §6 items 5 to 8 and 10), one click each: steward anonymity wording under compulsion
   (erasure); escrow options as consented terms (ruling 6, second half); deadlines stay in block time (pulse time only
   a reading); a seal names its issuer and carries its expiry (voiding mark retired); fix live text that presents open
   work as built (WP §8 settlement F16, with the fee's payout to the panel).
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
