# TODO — Nown

## ☀️ START HERE — 2026-10-30 (session "NOWN": the MVP audit; the nine rulings are on paper in Niko's hands, nothing ships)

<summary>
**State 2026-10-30. Nothing deployed. Live is still `7b7648e`. Local main carries `9aaed01` (§0 amended), `85235b4`
(propagation), `ead5169` (wrapup) and this session's audit commit. `./verify.sh` GREEN. §0 unchanged this session.**

**NEXT ACTION FIRST: collect Niko's marks from the printed decision sheet.** On his word ("write out all the clicks
and your report in morning paper two sided format to my printer. i will mark t by hand") the session printed the
report and the nine rulings as a 6-page A4 duplex decision sheet in the newspaper layout (Brother job 488,
2026-10-30 23:57; source, builder and PDF in `archive/2026-10-30-mvp-audit/decision-sheet/`). Each ruling has
boxes A (Recommended), B, C and three ruled lines for his wording; rulings 7, 8 and 9 got exact text for the
first time there. His marks come back as a photo of the sheet or as one chat line ("1A 2A ... 9A"): log each as a
DECISIONS entry with his words, then write the §0 and §5b text his marks name, on every surface. If he replies
"rulings" instead, fire the nine as AskUserQuestion clicks with the sheet's exact text. Six of the nine gate the
spec. Then ask whether the local work ships. **Nothing ships until Niko says so.**

**1. What Niko asked (his words) and what was delivered.**
*"Please read the whole nown protocol through carefully. then figure out what the main issues to solve are before
nown can be turned into an mvp protocol. Esytimate how long would it take. read everytjing, understand the full
protocol. do not guess. know."* Delivered in chat and filed: `archive/2026-10-30-mvp-audit/mvp-audit-2026-10-30.md`
(the record), `wiki/mvp-blockers.md` (the note), DECISIONS 2026-10-30, CHANGELOG 2026-10-30, PIPELINE ACTIVE.
Workflow `wf_f5d2a370-5b8` (41 agents, 0 errors): 63 raw issues, 14 merged, 9 survived two refuters each, three
estimators, a judge, a critic. Two panel-fill simulations in the archive directory. No file of the law changed.

**2. The nine clicks, in order (exact text: the decision sheet `sheet.md`, which carries the record §2 text for 1 to 6 and
the first exact text for 7 to 9; copy it, never adlib).**
- Layer 0, reference constructions, no §0 line changes (§5b is Niko's construction, so his click):
  - 1. Terms, receipt, nullifier, reach: the receipt is the co-signed terms plus both opening signatures plus the
    close evidence; nf_K = H('nown/nf' || H(T) || K) inside every mark down and checked on every receipt a reader
    credits; reach = one hop; grace G and close windows per branch as terms.
  - 2. Case tag from a secret in the terms (c_r = H('nown/case', s_T, r)); beacon = the signet block hash at a
    height in the terms; the draw = a hash of the seat's tag and the beacon under the threshold (his 2026-10-13
    click); the drop from the first beacon after the reveal window closes, at depth d. Replaces §5b "a block
    after the call".
  - 3. Venue and call on the rail: the call is a tagged rail transaction locking the fee; registration, commitment
    and opening are rail transactions under the seat's one-time key; "full" = the first n confirmed registrations;
    the opened set = openings confirmed by the deadline height; fewer than n fails the round. The mark down keeps
    both close branches in one circuit and proves the verdict against the rail index the nodes build.
  - 4. Testnet parameters and scope: one anchorer (operator's signet UTXO lineage, OP_RETURN roots, I = 10, d = 6);
    permanent attested seals, L = 280 bytes; one curve for every karma-layer signature (karma keys on the proof
    system's curve, rail keys BIP-340); the first testnet proves the quorum's mechanics and not steward anonymity;
    four client MUST lines (Tor circuit per seat act, fresh coins, fresh payout keys, every client fetches every
    package).
- Layer 1, §0 or §5b text on his word:
  - 5. The bar as a term of the dealing: an issuer set I both parties' dealings reach and a count t; a key
    qualifies when the record carries at least t seals on it from I; a seal names its issuer on the record and a
    reader whose dealings reach the issuer counts it for the bar from the record alone (pending ruling 4
    extended). Why: §6.20 has no unnamed construction over receipts; the simulation seats no 9-seat panel under a
    share-of-distribution bar below several thousand keys.
  - 6. Pending ruling 10 with the resolver line: strike the count-path clause of §0 "The vote", keep "Nothing is
    signed afterward", write §6.17 open on every surface (WP l.91, README l.30 "MVP-complete", ARTICLE,
    MASTER-DESIGN, wiki); on the testnet the seat bonds and the fee settle through one escrow service
    implementing the verdict as its resolver (§0 l.135-136), its key a term, labelled custodial, never presented
    as built. Alternative in the same click: wait for a trustless construction (none bounded).
- Not gating, still queued: 7. steward anonymity wording under compulsion (erasure); 8. escrow options as
  consented terms (ruling 6, second half); 9. deadlines stay in block time (pulse time only a reading).

**3. The time, as reported to Niko (bases in the archive record §3).** Design closure 16 to 26 session days =
3 to 20 months at the measured cadences (about one month at July's); 9 to 19 FTE-months. Build 24 to 62
FTE-months; three funded engineers 11 to 28 months from the month they exist, plus 3 to 6 months of grant lead
time; $330k to $1.2M before an audit. As-is: a spec date, not an MVP date (no protocol code, no contributors).
The mark-down circuit is 4 to 9 FTE-months because the oracle stays hidden (the "two visible forms" shortcut was
struck against §0 "not its oracle").

**4. Constraints (verbatim essentials).**
- "NIKO READS ONLY THE CHAT — NEVER A FILE". /i-have-adhd format. Decisions go as AskUserQuestion clicks, Recommended
  first, with the exact text in the preview.
- "DEPLOY ONLY ON MY EXPLICIT COMMAND". "COMMIT LOCALLY BEFORE EVERY DEPLOY". "Push main to GitHub before deploying".
  "Merge = deploy … only Niko merges". "Nothing ships until the protocol is worked through from first principles"
  (2026-10-06).
- §0 is "LAW; changes ONLY on Niko's explicit say-so". "Where ARCHITECTURE.md §0 already says a thing, its wording IS
  the text: copy it, never adlib."
- Never put a premise in a question that contradicts his model. Never call repeat dealing "pumping" ("KARMA CANNOT BE
  FUCKING PUMPED"). Don't re-raise §0 "The vote" without quoting his text (the venue makes it decidable as written).
- Zero-loss. Stage files by name, never `git add -A`. Never publish the archive JSONs that quote Bednar's unlicensed
  blogs: archive/2026-10-12-juraj-routstr/workflow-result.json and archive/2026-10-13-protocol-scan/workflow-result.json
  (the 2026-10-30 JSON has no quotation and is safe).
- PASTE-READY TEXT is plain ASCII in one code block.

**5. Open, in order.**
- 3. Article candidates. The closing rule (nullifier) and the seat payout: both reworked by the audit's clicks 1, 3
  and 6; neither ships until the clicks land and the text is re-checked. [[closing-rule]] · [[seat-payout]]
- 4. The nine clicks above (six gating). After them: SPEC.md sections in order (terms and receipt; record; mark
  down; venue and call; seating and vote; settlement through the resolver; seals; testnet parameters;
  who-learns-what tables; test vectors), the simulator, one outside review, one adversarial pass.
- 5. Seat payout: the trustless construction under "most of the opened ballots" stays §6.17 (first mainnet
  blocker). Related: MuSig rogue-key safety, the sealed envelope, double commitments.
- 7. Hand-over plan: repo split, rationale log, SPEC.md, issues, simulator, voice file.
- 8. Remote: `origin` is `github.com/nownto/nown` again (reconnected 2026-10-30); `origin/main` (`5ca1317`, PR #5
  "interface size controls" + "wide-screen scaling", merged 2026-10-25 on GitHub) and local `main` have no merge
  base. Next publish: carry PR #5's site changes into `nown-site.html` / `public/` first, then DEPLOY-v0.1, then
  Niko's word. Also: close PR #4 and branch `cloudflare/workers-autoconfig` (needs his word).
- 9. Optional: resume `wf_d911e2f8-6d3`.
- 10. **Research brief: Nown-based contracts** (Niko 2026-10-22, his mark on the WOW Part IV proof: *"add more discussion
  about Nown. Also open a research brief on Nown based contracts"*). Brief: `HANDOFF/OPEN/2026-10-22-research-brief-nown-based-contracts.md`.
- Open protocol items in law (unchanged): how far reach travels; what a receipt holds; how a mark down proves its
  panel qualified; one close per dealing; how a steward proves both parties' readings unnamed; how many keys
  qualify once reach is fixed; how a reader dates a key with no record entry; how receipts pass with a sold key;
  what moving the record costs a beacon attacker; and the two seal items.
</summary>

**How to talk to Niko (exact):** *"I WILL NOT READ A SINGLE MD FILE EVER. so only use /i-have-adhd and report here in
chat and only actionables"* (2026-10-07) · *"don't ask me to hunt files. just open them in my browser"*. Git note:
three files under `archive/2026-07-30-github-history-pre-reset/nown-mirror.git/` read as modified only because iCloud
evicted them. Earlier START HERE blocks: `TODO-ARCHIVE-2026-10.md`.

### Standing rules

Report solutions, never problems · ADHD format, everything in chat, open files in his browser · the LAN IP for
previews, never localhost · commit before any deploy · `nownto/nown` main is the exact source of nown.to (Cloudflare
Workers Builds deploys on push; verify the served bytes match) · nothing ships without Niko's word.

Local research files written against older models (`ATTACKS.md`, `SPEC.md`, `DEVPLAN.md`, `REVIEW-2026-07-20.md`,
`nown-protocol-overview.md`) ship nowhere. `ARCHITECTURE.md` beats all of them.

Earlier START HERE blocks: `TODO-ARCHIVE-2026-10.md` and `TODO-ARCHIVE-2026-07.md`, verbatim.
