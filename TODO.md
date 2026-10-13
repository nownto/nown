# TODO — Nown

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
- Open protocol items in law: how far reach travels; what a receipt holds; how a mark down proves its panel qualified;
  one close per dealing; how a steward proves both parties' readings unnamed; how many keys qualify once reach is
  fixed; how a reader dates a key with no record entry; how receipts pass with a sold key; what moving the record
  costs a beacon attacker; and the two new seal items. Stated cost: a reader with no dealings reads every key at zero
  apart from its marks down.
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
