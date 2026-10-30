# TODO archive — Nown, October 2026

Moved verbatim out of `TODO.md` by /wrapup on 2026-10-06 (zero-loss; a queue holds only what still needs something).

---

Moved verbatim out of `TODO.md` by /wrapup on 2026-10-13 (superseded by the wrapup START HERE):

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

---

Moved verbatim out of `TODO.md` on 2026-10-13 (superseded by the 2026-10-13.b START HERE):

## ☀️ START HERE — 2026-10-13 (session "NOWN": Juraj pass, then a protocol scan; eight fixes on four clicks written locally; nothing ships)

<summary>
**NEXT ACTION FIRST:** §0 was amended on 2026-10-13 on Niko's four clicks, and the pair tag retired on a fifth
(DECISIONS 2026-10-13). Propagate it to every surface: ARCHITECTURE §1 to §6, GUARDRAILS §2, VOICE_NOWN §6,
MASTER-DESIGN, README, WHITEPAPER, ARTICLE, OPEN-PROBLEMS (genesis and two keys looping retire: seventeen problems),
what-is-nown, wiki, figures, then the renders and `./verify.sh`. Workflow running 2026-10-13; if it died, resume it.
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
3. Rework the local article under the new direction: the receipt becomes the core reading (designated showing and
   the fingerprint id are in since 2026-10-12; the §6 text still calls it a candidate); the closing-rule and
   seat-payout candidates are broken as written (F2–F4, F17–F18) and must not ship.
4. Remaining rulings (redesign §6 items 5–10), one click each: steward anonymity wording under compulsion (erasure);
   escrow options as consented terms (ruling 6, second half); deadlines stay in block
   time (pulse time only a reading); a seal names its issuer and carries its expiry (voiding mark retired); fix live
   text that presents open work as built (WP §8 settlement F16, with the fee's payout to the panel). (The pair tag
   retired on 2026-10-13.)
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

---

Moved verbatim out of `TODO.md` on 2026-10-12 (superseded by the 2026-10-12 START HERE):

## ☀️ START HERE — 2026-10-06 (end of the session "NOWN": protocol worked through; two rulings adopted; nothing ships)

<summary>
**NEXT ACTION FIRST:** draft the new §0 wording for Niko's two adopted rulings (§0 "The Record", "Karma", "The sybil
bound", "The karma entry") and SHOW IT IN CHAT, short, for his edit, before it lands anywhere. That was the last offer
("Go?"), unanswered when he called /wrapup. Then propagate per the single-source rule (ARCHITECTURE §0 → WHITEPAPER
→ ARTICLE → what-is-nown → OPEN-PROBLEMS → wiki → renders). **Nothing ships until Niko says so.**

**How to talk to Niko (his corrections this session, exact):** *"i also told you to use /i-have-adhd because i don't
have time for long messages so i didnt read anything else"* · *"don't ask me to hunt files. just open them in my
browser"* · *"what review? i told you not to hide homework in random files. talk to me using /i-have-adhd or not at
all"* · *"KARMA CANNOT BE FUCKING PUMPED: read the prortocol and stop saying retarded shit like this"* · *"read the
fucking protocol before saying anything more"*. So: ADHD format always, very short; everything he must read goes in
chat, never "see file X"; decisions go to him as AskUserQuestion clicks; open files in his browser yourself
(`open -a "Google Chrome" "<file-uri>#:~:text=<heading>"` worked, and Chrome expands the collapsed "Dive deeper"
panel); never put a premise in a question that contradicts his model or a ruling made in the same batch; never call
repeat dealing "pumping" (per §6.1b every mark comes from a dealing the parties fixed, repetition is dealing, reading
patterns is the application's job).

**Session story.**
1. 2026-10-05 Niko: *"Please read through the whole nown folder and critically assess teh whole protocol. itäs a
   concept so lots of tings not yet figured out. the goal is to have a brainstorm session with you to help me move
   forward with the protocol and solve some of the issues. i want to attract other people to star working on the
   open github version ot the website, or rather the wp, the blog and the short intro. the website development
   should stay with me for now, but the protocol development should be completely outsourced."* Logged in
   DECISIONS.md. "The blog" was read as the research paper (never confirmed).
2. A first review was filed (`archive/2026-10-05-review/review-2026-10-05.md`); Niko rejected the long report.
   Housekeeping that landed: DECISIONS.md created (the one decision log from 2026-10-05; pointers in ARCHITECTURE §7
   and MASTER-DESIGN §6), five stale law passages aligned to his own rulings (old text in
   `legacy/drift-fixes-2026-10-05/`), TODO's nine July blocks moved to `TODO-ARCHIVE-2026-07.md`, PIPELINE's stale
   ACTIVE rows moved to PAST.
3. Niko: *"i believe we have addressed the issue of two keys dealing with each other"*, then *"so we could use the
   hash of the signature to see if the same key has been making most of the tx with another and weight them lower on
   the application side?"* Answer: a hash of the signature changes every time; a per-pair tag from the two keys'
   shared (Diffie-Hellman) secret, one per side, proven inside the mark, shows repetition without naming anyone;
   rings of many keys stay open. Niko: *"yes, add it as a possible solution in the aricle where we explore the open
   problems and suggest solutions before nailing them down and taking to whitepaper"*. Written (ARTICLE §6 "Seeing
   repetition" + card "Two keys looping", OPEN-PROBLEMS section, ARCHITECTURE §6.14, `wiki/pair-tag.md`, reference 15
   Diffie and Hellman 1976). Niko: *"yes thatäs perfect, ship it"*. **SHIPPED `7b7648e`** on `nownto/nown` main
   (rollback `ebfc295`); Cloudflare Workers Builds served it ~60 s after the push. Niko: *"did you push through
   github? need to have that one be the exact source of the site"* → verified: all 9 served files are byte-identical
   to GitHub main's `public/`. Vault snapshot commit `366cc97` (the vault has no remote).
4. Round-1 rulings (AskUserQuestion, 2026-10-06): **who merges** = Niko until two outside contributors have had work
   merged, then them, ethos filter fixed (`CONTRIBUTING.md` "Who merges", LOCAL); **receipts** = article candidate;
   **closing rule + seat payout** = article candidates; **zero rule = "Not zero"** (a key below zero can confer;
   supersedes his 2026-07-29 "positive karma" words; article §5 and three wiki notes aligned). Written LOCALLY into
   ARTICLE §6 "One close per dealing", "Reading from the reader's side", §8 "What the rail can check", three cards,
   three OPEN-PROBLEMS sections (18 cards = 18 sections), ARCHITECTURE §6.15–17, `wiki/receipt.md`,
   `closing-rule.md`, `seat-payout.md`, refs 16 (Cheng and Friedman 2005) and 17 (DLC MultiOracle); article §8
   lapsed-call sentence aligned (both keys take a mark up). Renders rebuilt (25pp). **NOT SHIPPED.**
5. Niko (with /effort max, ultracode on): *"before we ship anything anymore, i would like you to thoroughly spend
   time on this and work though the protocol. work out the core issue it is solving from first principles, then come
   up with elegat ways to fix the shortcomings."* Stage 1 workflow `wf_1ba23bfe-a79` (65 agents): four independent
   first-principles derivations (praxeology, information economics, security theory, working institutions), eight
   finders, merge, adversarial verification → **35 shortcomings survived in narrowed form, 0 refuted**. All four
   lenses converged: *keep the facts global, compute the trust locally* (Niko's own 2026-07-23 line: Nown "EXTENDS
   the personal mechanism of trust to stranger scale"). Findings that matter for what exists: F2–F4 break the local
   closing-rule candidate; F17–F18 break the local seat-payout (DLC) candidate; **F24: the LIVE pair tag lets anyone
   who ever holds a key's private half list its counterparties** (retire it); **F16: LIVE WP §8 presents the steward
   settlement ("one paying path per count", "nobody signs anything afterward") as built, and it cannot be built on a
   rail without covenants**; F5: money does not follow a verdict when every escrow path pays only the two traders
   (proved); F6: conditional (P+ε) bribery is priced, never prevented. Stage 2 `wf_d911e2f8-6d3` hit the weekly agent
   limit (*"resets Oct 11 at 7am (Atlantic/Madeira)"*): only the minimal-patch design came back (18 objects added).
   The orchestrator synthesized **"consent shows, consequence is written"**. Everything is filed in
   `archive/2026-10-06-redesign/` (redesign-2026-10-06.md, stage1 digests and JSON, the minimal-patch JSON).
6. Round-2 rulings (2026-10-06):
   - **ADOPTED: the record holds only consequences.** A panel's ruling against a key (a mark down) goes on the
     record; good dealings are receipts the key carries and shows to whom it chooses. Seals were not in the question:
     they stay on the record as now.
   - **ADOPTED: trust is read from each reader's own dealings.** A reader credits a receipt only if his own dealings
     reach the key that signed it; the zero rule moves from the record to the reader; no genesis beacon.
   - **REJECTED: stewards drawn by locked money (tickets).** *"KARMA CANNOT BE FUCKING PUMPED"*. Stewards stay
     "strangers of high karma" (§0). My stated consequence, NOT yet confirmed by Niko: high karma is read from both
     parties' own dealings.
   - **WITHDRAWN: the verdict question** (majority of all seats). *"read the fucking protocol before saying anything
     more"*. §0 "The vote" stands: majority of opened ballots, random drop on an even count. Raise it again only with
     his own text quoted and a fix that keeps his rule.
   All logged in DECISIONS.md; the redesign doc carries the status.

**Where things stand.** Live: `7b7648e` (v0.1 + pair-tag candidate). Local and unshipped: CONTRIBUTING "Who
merges", the three 2026-10-06 article candidates (two of them known broken: rework before any ship), "not zero",
the lapsed-call fix, eighteen cards. `./verify.sh` **GREEN** (2026-10-06 wrapup). Local edits after `366cc97` are
uncommitted. Git note: three files under `archive/2026-07-30-github-history-pre-reset/nown-mirror.git/` read as
modified only because iCloud evicted them; stage files by name, never `git add -A`.

**Open, in order.**
1. Draft §0 wording for the two adopted rulings; show it in chat; land it only on his edit; then propagate.
2. Confirm with Niko (one click): panel "high karma" = read from both parties' own dealings.
3. Rework the local article under the new direction: the receipt becomes the core reading; the closing-rule and
   seat-payout candidates are broken as written (F2–F4, F17–F18) and must not ship.
4. Remaining rulings (redesign §6 items 5–10), one click each: steward anonymity wording under compulsion (erasure);
   the papers stop saying money follows the ruled path (escrow options as consented terms); deadlines stay in block
   time (pulse time only a reading); a seal names its issuer and carries its expiry (voiding mark retired); retire
   the live pair tag; fix live text that presents open work as built (WP §8 settlement F16, "the cost rises without
   limit" F6, "enforced by consequence" F5).
5. Seat payout under his verdict rule stays unbuildable on the rail (F16); find a construction that keeps
   "majority of opened ballots", or state it open in the papers.
6. Add the "Bribing a panel" card (P+ε, Buterin 2015) to OPEN-PROBLEMS and article §8.
7. Hand-over plan (2026-10-05 review §6): repo split (merge ≠ deploy), public rationale log, SPEC.md in technical
   register, one GitHub issue per open problem, a small simulator, a public voice file, credit by name.
8. Close PR #4 and branch `cloudflare/workers-autoconfig` (stale pre-reset branch, 55 files differ; remote write,
   Niko's word first).
9. Optional after Oct 11: resume `wf_d911e2f8-6d3` (the four unrun designs, judges, red team) if Niko wants the
   independent check.
</summary>

---

## ☀️ START HERE — 2026-10-05 (brainstorm open: the protocol reviewed, the hand-over planned)

**Live: `7b7648e` on `nownto/nown` main (2026-10-05, the pair tag in the article). Rollback: `ebfc295`.**
`./verify.sh` **GREEN** (2026-10-05). Session files committed locally as `366cc97` (the vault has no remote).

**Where we are.** Niko asked for a critical read of the whole protocol and a plan to outsource protocol
work, keeping the site himself. The read is filed: [[review-2026-10-05]]
(`archive/2026-10-05-review/review-2026-10-05.md`). His direction is logged in [[DECISIONS]], which is the
one decision log from today on.

**The governing finding:** under §0 as written, two keys that carry karma can mark each other up without
limit at no cost, so the public tally is set by its holder, and the quorum's karma bar with it. Fixes A–D
in the review keep the record at marks and seals.

**Next action (Niko):** rule on the redesign ([[redesign-2026-10-06]], asked in chat). Nothing ships until then
(his order, 2026-10-06). The 2026-10-06 article candidates stay local and will be superseded if the redesign is adopted.

### Open items

1. **Ship the 2026-10-06 article candidates** (receipts, closing rule, seat payout) and `CONTRIBUTING.md`
   "Who merges" on Niko's word.
2. **After the rulings:** propagate to §0, both papers, `what-is-nown`, OPEN-PROBLEMS, wiki, per the single
   source of truth rule. Then the hand-over steps in review §6 (spec, issues, simulator, public voice file,
   rationale log, repo split).
3. **Add the "Bribing a panel" card** to OPEN-PROBLEMS and article §8 (review §4). Needs no ruling beyond
   wording; do it with item 2.
4. **Close PR #4 and its branch** `cloudflare/workers-autoconfig`: `wrangler.jsonc` ships on main.
   `git push origin --delete cloudflare/workers-autoconfig` (remote write: Niko's word first).
5. **The simulations** stay held back. The small simulator in review §6.5 replaces them as the next build.

---

Moved verbatim out of `TODO.md` by the 2026-10-30 MVP-audit session (superseded by the 2026-10-30 START HERE):

## ☀️ START HERE — 2026-10-13.b wrapup (session "NOWN": §0 amended on Niko's clicks and carried to every surface; nothing ships)

<summary>
**Wrapup 2026-10-13.b, session "NOWN" (707648c7). Nothing deployed. Live is still `7b7648e`. `./verify.sh` GREEN.**

**NEXT ACTION FIRST:** put the 5 remaining rulings (open item 4 below) to Niko as AskUserQuestion clicks, one each,
with the exact text in the preview. His last message from me: reply **"rulings"** to start (about 5 minutes). Then
ask him whether the local work ships. **Nothing ships until Niko says so.**

**1. What Niko asked and ruled (his words).**
- Earlier this session: *"did you add credit for juraj? and made sure we can freely use his stuff? scan through nown
  protocol and suggest more additions and fixes. each addition must have a specific issue it fixes, otherwise we
  donät add it"*. Done in commits `0a454c4` and `bdba813`: 8 fixes on 4 clicks. The record is at
  `archive/2026-10-13-protocol-scan/`.
- **"§0"**: draft the §0 wording for his two 2026-10-06 rulings and show it as clicks with the exact text. Land it
  only on his click, then carry it to every surface.
  - Ruling 1: "The record holds only consequences. A panel's ruling against a key goes on the record; good dealings
    are receipts the key carries and shows to whom it chooses." ("Seals were not in the question: they stay on the
    record as now.")
  - Ruling 2: "Trust is read from each reader's own dealings. A reader credits a receipt only if his own dealings
    reach the key that signed it; the zero rule moves to the reader; no genesis beacon."
- **His clicks, all Recommended:**
  - "Land as shown"
  - "Fix as shown"
  - "Yes, any ruling" (a mark down follows any ruling against a key, attested or by a panel)
  - "Both parties" (the panel bar is high karma as both parties read it)
  - Pair tag: "Retire it"
  - Tagline: "Swap to dealings"

**2. Where things stand: done and committed locally.**
- **`9aaed01`: §0 amended.** The text now says:
  - The record holds marks down and seals. A ruling against a key, by any oracle, lands as one mark down.
  - A ruling for a key leaves it a receipt, signed by a counterparty who is not that key, which the key carries and
    shows to whom it chooses.
  - Karma is computed by every reader from his own dealings, the receipts shown to him, and the record. Each credited
    receipt counts one up. Each mark down counts one down for every reader.
  - Sybil bound: "A reader credits a receipt only if his own dealings reach the key that signed it. A key his dealings
    do not reach confers nothing."
  - Dealings close "up for both" on timeout.
  - Quorums: "strangers of high karma as both parties read it"; "A seat settles in money alone and yields no receipt."
  - Seals: "Its karma reaches a reader as the receipt its dealing leaves, signed by the issuer."
  - Application layer: "same karma for the same reader from the same record and receipts".
  - The old §0 is kept whole at `legacy/ARCHITECTURE-section0-pre-2026-10-13.md`.
  - Retired: the pair tag and the genesis. Open problems go from 19 to 17.
- **`85235b4`: propagation, 97 files.**
  - Workflow `wf_0d3c9751-668` (31 agents, 0 errors, about 86 minutes, two skeptics per file group, then a mirror
    check and a vault-wide sweep) covered:
    - ARCHITECTURE §1–6
    - GUARDRAILS, VOICE_NOWN, MASTER-DESIGN, README, CONTRIBUTING, DEVPLAN
    - WHITEPAPER and its figures
    - ARTICLE: reference 15 (Diffie and Hellman) moved to legacy; references 16–27 became 15–26
    - OPEN-PROBLEMS (17 sections match 17 cards)
    - what-is-nown and the lander
    - all 42 wiki notes
    - dated notes on 8 history files: nown-protocol-overview, SPEC, RESEARCH-NOTES, ATTACKS, DEPLOY-v0.1,
      build/FAQ, MEETING-CHRONICLE, wiki/wp-figures
  - New legacy files: ARCHITECTURE-body-pre-2026-10-13, ARTICLE-passages-retired-2026-10-13,
    OPEN-PROBLEMS-retired-2026-10-13, GUARDRAILS-VOICE-passages-pre-2026-10-13.
  - After the workflow I made these edits myself:
    - Cut the article's Randomness line "moving the record means dealing". It now reads "The record holds marks down
      and seals, so what moving it costs him is open."
    - Fixed the reference numbers in wiki/designated-showing to 17–21, 23 and 24.
    - Added two open items under "Reading the seals", in OP, the card, ARCH §6.4 and wiki/seal:
      - who signs the receipt a seal leaves where a quorum ratified it;
      - whether a denied seal leaves its subject a receipt, since a denial marks the issuer alone (2026-07-26 (8)
        against §0's polar rulings).
    - Swapped the tagline to "known by your dealings, not your name" in the hero line, og:title and twitter:title,
      the MASTER-DESIGN quote and a NAMING.md note. The OG card image carries no tagline.
  - Rebuilt the renders: article 26pp, whitepaper 9pp, what-is 3pp. Copied them to public/ and ran strip-hold.
  - Wrote DECISIONS 2026-10-13: the tagline (Niko), and the assistant's propagation calls (1)–(12). CHANGELOG
    2026-10-13.b. PIPELINE: the propagation row is closed; DONE and PAST rows are added. Memory is updated.

**3. Difficulties and how they were handled.**
- iCloud makes the shell slow. Broad greps and git sometimes return empty silently or run in the background, so I use
  per-file loops and capture output to scratch files.
- `timeout` does not exist in this shell.
- zsh treats unquoted `echo ======` and `--include=*.svg` as globs or expansions. Quote them.
- Handoffs between subagents were resolved: captions are byte-identical, article Karma DOT carries "How a reader dates
  a key that has no entry on the record is open", and ARCH §5b lapsed call and the even-count drop were fixed.
- The site agent's should-fix "a bar that moves with the network" was applied: the intro page drops the bar's detail.
  The papers keep "a share of the live distribution, read by each party for himself" (2026-07-30 (3) narrowed); which
  share it is stays open.
- Set aside on purpose:
  - Restoring "The ballot deadline falls inside the dealing's". It was dropped from ARCH §6.16, OP and
    wiki/closing-rule, and is kept at `legacy/ARCHITECTURE-body-pre-2026-10-13.md` l.142. Restore it in all three
    together, or not at all.
  - §0's "A dealing ... is the only kind of entry there is". It is §0 wording, older than the amendment, so it was
    not raised.
  - ARTICLE "A mark is a mark" stays as Niko's law, updated to cover receipts.

**4. Constraints (verbatim essentials).**
- "NIKO READS ONLY THE CHAT — NEVER A FILE". /i-have-adhd format. Decisions go as AskUserQuestion clicks, Recommended
  first, with the exact text in the preview. Every click in this session was accepted that way.
- "DEPLOY ONLY ON MY EXPLICIT COMMAND". "COMMIT LOCALLY BEFORE EVERY DEPLOY". "Push main to GitHub before deploying".
  "Merge = deploy … only Niko merges". "Nothing ships until the protocol is worked through from first principles"
  (2026-10-06).
- §0 is "LAW; changes ONLY on Niko's explicit say-so". "Where ARCHITECTURE.md §0 already says a thing, its wording IS
  the text: copy it, never adlib."
- Never put a premise in a question that contradicts his model. Never call repeat dealing "pumping" ("KARMA CANNOT BE
  FUCKING PUMPED"). Don't re-raise §0 "The vote" without quoting his text.
- Zero-loss. Stage files by name, never `git add -A`. Never publish the archive JSONs that quote Bednar's unlicensed
  blogs: archive/2026-10-12-juraj-routstr/workflow-result.json and archive/2026-10-13-protocol-scan/workflow-result.json.
- PASTE-READY TEXT is plain ASCII in one code block.

**5. Open, in order.**
- 3. Article candidates. The closing rule is restated as a nullifier on each mark down, one per key per dealing, and
  has not been re-checked since F2–F4. The seat payout is broken as written (F17, F18). Neither ships until checked.
- 4. **The 5 remaining rulings, one click each:**
  - steward anonymity wording under compulsion (erasure);
  - escrow options as consented terms (ruling 6, second half);
  - deadlines stay in block time (pulse time only a reading);
  - a seal names its issuer and carries its expiry (voiding mark retired);
  - fix live text that presents open work as built (WP §8 settlement F16, with the fee's payout to the panel).
- 5. Seat payout under "majority of opened ballots" is unbuildable on the rail (F16). Related: MuSig rogue-key safety,
  the sealed envelope, per-count path selection, the timing of the tie-drop draw, double commitments.
- 7. Hand-over plan: repo split, rationale log, SPEC.md with who-learns-what tables, a kind prefix, a plain-hash
  ballot commitment, issues, simulator, voice file.
- 8. Close PR #4 and branch `cloudflare/workers-autoconfig`. Needs Niko's word.
- 9. Optional: resume `wf_d911e2f8-6d3`.
- 10. **Research brief: Nown-based contracts** (Niko 2026-10-22, his mark on the WOW Part IV proof: *"add more discussion
  about Nown. Also open a research brief on Nown based contracts"*). Brief: `HANDOFF/OPEN/2026-10-22-research-brief-nown-based-contracts.md`.
- Open protocol items in law: how far reach travels; what a receipt holds; how a mark down proves its panel qualified;
  one close per dealing; how a steward proves both parties' readings unnamed; how many keys qualify once reach is
  fixed; how a reader dates a key with no record entry; how receipts pass with a sold key; what moving the record
  costs a beacon attacker; and the two new seal items. Stated cost: a reader with no dealings reads every key at zero
  apart from its marks down.
</summary>
