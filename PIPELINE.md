# NOWN — PIPELINE

The visible ledger of every idea's state, per the librarian zero-loss law: ideas enter on
conception, nothing leaves, items only change state. Three states: **ACTIVE** (in flight),
**PARKED** (deliberate hold + revival condition), **PAST** (binned/superseded — visible
forever: date, reason, archive path, wikilinks). Governed by [[ARCHITECTURE]] §3.

## DONE (2026-07-30 — v0.1 complete, verify GREEN, payload staged for publish)

- **[[ARTICLE]] rebuilt** to the whitepaper's 13 sections. §8 "The call" dissolved into §8 Quorum (its
  mechanism) and §13 (its delivery, which is application layer); **§11 Randomness** written new. Every
  trace of the band, the rate, the roster, the seal schema and the public-dealing claim removed.
  [[mark]] · [[zero-key-rule]] · [[randomness]] · [[the-record]]
- **The vocabulary question answered** ([[mark]], [[ARCHITECTURE]] §6.13): a **ruling** is correct or
  incorrect, a **mark** is up or down. Two objects, two words, and the protocol names direction because
  direction is all it can compute. Niko asked for this on 2026-07-29.
- **[[OPEN-PROBLEMS]] rebuilt**, fourteen entries, every article card anchor checked (14/14 resolve, no
  orphans). Three retired, three written new.
- **[[ARCHITECTURE]] sections 1, 4, 5 and 6 swept** of the inline SUPERSEDED patches that had the law
  contradicting itself. Removed text whole at `legacy/ARCHITECTURE-body-pre-2026-07-30.md`.
- **Two whitepaper defects fixed**: the verdict is not public on the record (the marks land on the
  verdict, not on the money), and the steward bond forfeit now names its destination.
- **Nine [[wiki]] notes rewritten, three added** ([[mark]], [[zero-key-rule]], [[randomness]]); snapshot
  of the prior nine at `legacy/wiki-pre-2026-07-30/`. `what-is-nown.html`, the figures, [[GUARDRAILS]],
  [[MASTER-DESIGN]], [[VOICE_NOWN]], README and CONTRIBUTING all caught up.
- **Publish payload staged**: 55 files, one commit, verifies GREEN standing alone, carrying
  `wrangler.jsonc` for the first time on main. The pre-reset remote is mirrored whole at
  `archive/2026-07-30-github-history-pre-reset/`. The force-push is Niko's.

## DONE (2026-07-30.c — the social card wired, the article opened with an invitation)

- **The social card lands.** `nown-og-v2.png`, 1200x630 truecolor, replaces the 1956x1016 indexed PNG.
  The new filename is what defeats the scrape caches. Eight missing tags added; `og:url` and
  `rel=canonical` now name the URL Workers Assets actually serves.
- **[[ARTICLE]] opens with an Invitation** rather than an abstract that restated [[WHITEPAPER]]: what the
  research paper is for, the fourteen open problems, and no company to ask.
- **All fourteen card anchors verified against the published `OPEN-PROBLEMS.md` on `main`**, not just the
  local copy.

## PAST — retired 2026-07-30.c (zero-loss)

- **The article's Abstract** — it repeated the whitepaper's. Niko, 2026-07-30. The slot survives as the
  **Invitation**; the text is in git history and in `archive/`.
- **`nown-og.png` (1956x1016, 8-bit colormap)** as the card image — kept in `public/` so any card already
  scraped against it still resolves, superseded by `nown-og-v2.png` on every surface.
- **`og:url` and `rel=canonical` pointing at the `.html` addresses** — those 307-redirect, so the card was
  advertising an address the server does not serve.

## PAST — retired 2026-07-30.b (zero-loss)

- **"Forfeited bonds go to the party who posted the fee"** (2026-07-26) — superseded by Niko's own
  original design, restored 2026-07-30: **a forfeited bond goes to the seats that matched**, because that
  is how a steward gets paid and the only reason he takes the job. The assistant-era argument for it
  (both payees known when the bond is posted, so no covenant) is answered rather than ignored: the payout
  turns on one public number, the count of matching seats, so a steward signs one paying path per possible
  count at seating. [[quorum]] · [[steward]] · [[consent-and-consequence]]
- **CONTRIBUTING.md's CC0 + 0BSD licensing** — the Unlicense is the license everywhere (locked
  2026-07-16). This was the day-one public contract for contributors and it contradicted [[LICENSE]] and
  NOTICE. Struck in `GITHUB-SETUP.md` too.
- **"A peer-to-peer protocol for portable trust and merit-based arbitration"** as the one line
  ([[MASTER-DESIGN]] §1) — arbitration is one use, never the definition. Every public surface says
  portable trust between strangers.
- **[[MASTER-DESIGN]] §3's whitepaper section map** — still listed **§8 The call** and twelve open
  problems. The map is now the live thirteen sections with §11 Randomness, and fourteen problems.

## PAST — retired 2026-07-30 with the article rebuild (zero-loss)

- **The rates** ([[OPEN-PROBLEMS]] section, and the article card) — one rate per kind of dealing, in
  percentages, plus the share of its own karma a failing key was deducted. Dead with the band: a mark is
  a mark. Text whole at `legacy/OPEN-PROBLEMS-retired-2026-07-30.md`. [[karma]] · [[mark]]
- **Karma-looping between willing keys** (card + section) — closed rather than solved. Niko, 2026-07-28:
  *"There is no mechanism to prevent the same keys from dealing and I am not convinced there should be
  one."* The record holds no pair, so reading a pattern is [[application-layer]] work. [[dealing]]
- **The case preview** (card + section) — the quorum call is application layer, so what a client shows a
  prospecting steward is a client's decision. The protocol residue became **Storing the evidence**.
- **The word "slug"** — a seal is short free text, so what a note called a slug is a **label** a reader
  sees in the field. [[seal-slug]] keeps the filename because the graph points at it. [[seal]]
- **"Panel size is public, deliberately"** as a protocol fact — it rested on a public tagged registration
  written to the record, which the karma keep removes. The record carries no seat. [[quorum]]

## DONE (2026-07-29 — the protocol is a karma keep; law and whitepaper rebuilt)

- **[[ARCHITECTURE]] §0 rewritten clean** to the corrected model. It had become a palimpsest of dated
  notes contradicting each other; the prior text is whole at
  `legacy/ARCHITECTURE-section0-pre-2026-07-29.md`. Four rounds of Niko's corrections logged in §7.
- **[[WHITEPAPER]] rewritten**, 3,197 words, 13 sections. New §11 Randomness; §8 "The call" folded into
  the application layer where it belongs. [[the-record]] · [[karma]] · [[dealing]] · [[quorum]] · [[seal]]
- **[[RESEARCH-NOTES]]** opened as the assistant's working model of record, so the final pass is written
  from the protocol rather than from a reconstruction of it.

## PAST — retired 2026-07-29 when the record turned out to hold only karma and seals (zero-loss)

- **The seven record entry types** (dealing, ruling, seat, ballot, root, seal, voiding mark) — invention.
  A ruling is an action, a seat is a call accepted, a ballot is a 1/0 input, a seal is a dealing, a voiding
  mark is a dealing with a timed outcome, and "root" had no referent at all. [[the-record]]
- **The karma band, the rate per kind of dealing, the percentage, and the proportional deduction** —
  karma is not fractionable. Replaced by one mark up or down, with **a key at zero confers nothing** as
  the whole sybil bound. [[karma]]
- **The zero floor on karma** — Niko: no limit in either direction. A key with more marks down than up
  carries a score below zero.
- **The eight-field seal schema** — a seal is a protocol-defined limited free-text field, and what it
  should carry is an open problem. [[seal]]
- **Once-per-pair minting** (Niko's own candidate) and **geometric decay per pair** (the assistant's) —
  both need the protocol to know two keys have dealt before, which it structurally cannot and must not.
- **`ONE-PAGER.md`** — superseded 2026-07-20 text, referenced by nothing, absent from the payload.
  Moved to `legacy/ONE-PAGER-superseded-2026-07-20.md`.

## PAST — dissolved 2026-07-28 when Niko corrected the quorum's shape (zero-loss)

- **"Composing the bonds into the panel's side"** (card + [[OPEN-PROBLEMS]] section, opened 2026-07-27) —
  it existed only because I had read "one side, multiple signatures" as a joint multisig a majority had to
  sign. Niko: the quorum is a **cooperative**, the oracle is all stewards together, and that one side deals
  with each steward SEPARATELY, so every steward deals with a part of himself, one share in the total size
  of the quorum. There is no joint pot to compose into and nothing to sign at settlement, so the problem
  has no referent. [[quorum]] · [[steward]] · [[escrow]]
- **The verdict-versus-settlement collision** ([[ARCHITECTURE]] §6.1a-i, opened and closed the same day) —
  same cause, same dissolution. Kept in §6 as a record of the dead end.
- **"prize"** as the word for what a matching steward is paid — superseded by Niko's own word, **bounty**,
  swept across every surface.

## DONE (2026-07-26.b — the second pass: three more rulings, and the invitations moved into the repo)

- **Panel size is PUBLIC, deliberately, for now** ([[quorum]], [[steward]], [[voting]], [[sortition]]).
  Niko: *"for now we keep quorum size visible public information and later consider if it is a problem to
  be solved."* Seats are taken by a public bond and a public tagged registration, nodes need the tags in
  the open to refuse a second seat from one key, and the panel minimum has to be checkable or the ballot
  clock cannot start. **What stays hidden is WHO holds the seats.** Revisitable in a network that exists.
- **Pulse time is the name** ([[pulse-clock]], [[block-time]]). Block time is bitcoin's clock, kept by
  globally verified proof of work, and there is no other block time; Nown's own future clock is **pulse
  time**, never "the pulse clock". The whitepaper describes the clock functionally, because the register
  bans the word.
- **The steward bond settles on the majority's own signatures** ([[quorum]], [[voting]], [[escrow]]).
  Niko's construction: the panel is ONE side of a dealing, its side is the one-time keys carried in the
  registrations, and that side is spendable by a majority of them, which is the same majority that
  produced the verdict. The matchers sign; a misser forfeits his bond to the parties and his seat closes
  and is never asked. No covenant, no custodian, no verdict-attesting oracle. **CLOSES** what was opened
  as [[ARCHITECTURE]] §6.11 the same day.
- **[[OPEN-PROBLEMS]]** at the repo root: twelve sections, one per article card, and every "Work on this
  problem" link points into it rather than at a GitHub issue tracker. All twelve anchors verified against
  the twelve headings.
- New pointer note [[pulse-time]]; `wiki/pulse-clock.md` keeps its filename so no wikilink breaks.

## PAST — superseded on the 2026-07-26 second pass (zero-loss, nothing deleted)

- **"A steward does not know how many sit"** — carried on [[quorum]], [[steward]], [[voting]],
  [[sortition]] and the `what-is-nown.html` Quorums card. Superseded by ruling A: the count is public,
  only the holders are hidden. The reasoning for hiding it is kept in [[ARTICLE]] §9, which states why it
  was considered and set aside.
- **"The pulse clock"** as a term — superseded by **pulse time** on ruling B. The note keeps its filename
  and its history; [[pulse-time]] points at it.
- **Binding the bond to the ballot as an open problem** ([[ARCHITECTURE]] §6.11) — opened and closed the
  same day by ruling C. Kept in §6 rather than deleted, because the dead end it replaced (a two-way
  condition nobody could express on a covenant-less rail) is worth not rediscovering.
- **"Work on this problem" pointing at `github.com/nownto/nown/issues`** — it would have landed a day-one
  reader on an empty tracker. Replaced by section links into `OPEN-PROBLEMS.md`.

## DONE (2026-07-26 — the pre-publish review: 110 items flagged, 8 protocol rulings, both papers rebuilt)

- **Full adversarial read of every surface** (logic, distributed systems, economics, cross-surface drift,
  prose, sources). 110 items went to Niko; he answered every one. Report + the papers as they stood:
  `archive/2026-07-26-review/`. Rulings in [[ARCHITECTURE]] §0 and its 2026-07-26 decision-log entry.
- **No staked standing** ([[karma]], [[dealing]]): a correct ruling adds from the OTHER key's karma band,
  an incorrect one deducts a share of the failing key's OWN karma. The sybil bound survives with nothing
  staked.
- **One dealing type, fee posted at creation** ([[dealing]], [[escrow]]) · **no middle state** (the
  timeout outcome replaces "unresolved") · **the quorum package** ([[quorum]], [[steward]], [[voting]]) ·
  **a seat pays money, never karma** · **the verdict is enforced by consequence** · **capture priced over
  the answering population** · **a denied certification marks the issuer alone** ([[seal]]).
- **New whitepaper section §8 "The call"** + new `quorum-call` figure; papers now 13 sections.
- **The record's agreement rule** ([[node]], [[the-record]]): the fingerprint committed first is the
  record for its interval. Tamper evidence was solved; agreement had never been stated.
- New note [[consent-and-consequence]]. Five source corrections, all checked against primaries.

## PAST — cut on the 2026-07-26 rulings (zero-loss; `archive/2026-07-26-review/` holds the prior papers)

- **The adaptor-secret escrow construction** (WP §8, ARTICLE §8 card) — its keystone could not be closed:
  an adaptor point fixed at funding needs someone who knows the value behind it, and at funding the panel
  does not exist. Replaced by enforcement through consequence. The reasoning is kept in ARTICLE §9 so the
  dead end is not rediscovered. [[escrow]]
- **"Unresolved" as a record state** — Niko: *"every dealing has exactly one of two outcomes: 1 or 0 and
  nothing else."* Replaced by the timeout outcome, which is one of the two and is fixed at creation.
- **The share-of-pool steward settlement** (`bond + (fee + forfeits)/m`) — not expressible in signatures
  that exist before the vote, which [[EDITORIAL-WP]] Q4 recorded on 2026-07-22 and which never landed.
  Replaced by a fixed prize and forfeits to the parties. This also supersedes the 2026-07-24 ruling that
  forfeited bonds are a bonus to the matchers.
- **Karma credited to a steward for matching the majority** (approved 2026-07-23) — it cannot be written
  without naming a panel member, and anonymity is the hard rule. The seat settles in money alone; the
  optional [[seal|steward seal]] is what a steward may show instead.
- **"The careless pay the careful"** (WP §9 + the quorum-draw figure) — Niko: *"corny anyway"*, and it
  assumed the conclusion it was used to prove.
- **The briber/thug sentence** in ARTICLE §9 — Niko: not his, and the settlement sweep gave a briber the
  proof it claimed did not exist.
- **`figures/karma-oracle.svg`** — orphan of the third oracle abolished on 2026-07-24; no marker, no tikz
  twin. Moved to `legacy/figures-karma-oracle-superseded/`.
- **Two uncited references** (RFC 4880; Hughes, *A Cypherpunk's Manifesto*) — leftovers from cut passages.
  Every reference in both papers now has an anchor in the text.

## DONE (2026-07-25 — final pre-release scan, 42 defects killed, ready for v0.1)

- **6-lens adversarial scan** (redundancy/logic/missing/slop/site/cross) → 42 confirmed defects, all fixed.
  Full list in [[ARCHITECTURE]] decision log 2026-07-25.
- **Karma DOT unified to score ÷ age** (area/mean retired as mathematically inconsistent); karma-dot figure
  redrawn (chord-slope). Old figure → archive/2026-07-25-v0.1-payload not needed; figure history in
  archive/2026-07-24-article-rework/karma-dot.{svg,tikz}. §2 corrected, AWAITING Niko's veto.
- **quorum-flow** got its exits (mutual-close, timeout-unresolved); **quorum-draw** relabeled "fee from the
  loser's deposit". Pass-2 sources archived (archive/2026-07-24-article-rework/*-pass2.md).
- **Favicon set + OG card** wired in; **DEPLOY-v0.1.md** written (procedure for the clean day-1 publish).
- v0.1 payload snapshot: archive/2026-07-25-v0.1-payload/ (rollback reference). verify GREEN, NOT pushed.

## DONE (2026-07-24 — the article rework: WP-mirrored structure, Niko's 22 flags closed)

- **Article rebuilt to mirror the whitepaper's 13 sections** — WP text injected per section as the intro
  (compose-article.py, drift-proof), research part under a "Let's explore more" disclosure, open-problem
  cards distributed to their sections. Footnotes single-sourced from the WP. [[ARCHITECTURE]] decision log
  2026-07-24 carries the full ruling list.
- **karma-flow figure split** into karma-flow-plain (§7) + karma-flow-money (§9), both mobile-first;
  permanence stated once; money oracle = attestation or a quorum (karma-reading = rare, article-only).
- **Duplicate closer + literal &nbsp; renderer bugs fixed**; both closers rewritten.
- **Font bump** across the six older figure SVGs for mobile.

## PAST — cut on Niko's 2026-07-24 flags (zero-loss; archive/2026-07-24-article-rework/ holds the full pre-rework article)

- **Market-in-keys / goodwill / "Nown carries monetary value" + patient-vs-scam-buyer passage** (art §4) —
  hallucination, not spec. Archived: archive/2026-07-24-article-rework/ARTICLE.md §4. [[karma]]
- **"Independent machines hold the record and check each other... cheap to verify, expensive to corrupt"**
  (art §5) — boast, not spec. Same archive, §5.
- **WP §12 two-layer swarm/pledge scheme + the "node, paid in standing" uses card** — not in spec; storage
  reframed as an open INCENTIVE problem, the node design demoted to a labeled candidate (article §12
  explore). Archived: same archive, WHITEPAPER.md §12 + ARTICLE.md §16/§20. [[ARCHITECTURE]] §6.2.
- **Mono-source reference view ("One reading ships with it") + "buildable from the whitepaper alone"**
  (art §22) — not spec + self-praise. Archived: same archive, §22.
- **"The default metrics" problem card** (art §23) — Niko: not a problem, the DOT calculation is
  straightforward. Archived: same archive, §23. [[ARCHITECTURE]] §6.5.
- **"Seal dilution and slugs" card + receiver-side cap framing** (art §14/§23) — superseded by the
  incentive frame: no cap on either side, granting priced by risk, receiving priced by issuer weight.
  Archived: same archive. [[ARCHITECTURE]] §6.4.
- **WP §13 fork line + WP §8 fork sentence** — forks now appear in exactly one place (article §8 explore,
  corner case). Archived: same archive, WHITEPAPER.md.
- **Art §24 "Genuine trust" as a section** — dissolved: genuine-not-perfect into §2's explore, no-secrets
  into §4's explore, the landing into the article closer. Same archive, §24.
- **Old karma-flow figure** — superseded by the plain/money pair. Archived: legacy/figures-karma-flow-v1/.
- **Sections 21-23 as standalone sections** (Chronicle, reference client, problems carousel) — dissolved
  into §13's explore and the per-section problem cards; nothing lost. Same archive.

## DONE (2026-07-22 — the first-principles restructure, both papers rebuilt)

- **One spine for every surface** — axioms, principles, architecture, the build, the application layer.
  WP (13 sections, the build spec, solutions only), ARTICLE (20 sections, the construction), what-is-nown cards, all in
  the same order. [[MASTER-DESIGN]] §3 carries the section map.
- **"Pretty Good Trust" promoted to a named section** in both papers; every "not yet fully solved"
  hedge about tamper-proofing removed. Nown supplies the attainable, is impartial, and is open to
  anyone, enemies included.
- **Karma vs Karma DOT split** — karma is the key's score, DOT is score over time alive. The trailing
  window formulation is dead; the raw total keeps one use (exposure sizing).
- **Timekeeping decoupled** — no "anchored to bitcoin's timechain" anywhere; block time is defined in a
  footnote in both papers; the dependence on an external clock is an open problem ([[ARCHITECTURE]] §6.10).
- **Seals section + figure** in both papers (expert-issued certification, quorum-ratified marriage).
- **Print engine rebuilt** — FIGURE markers are the single declaration, `.svg` for page and `.tikz` for
  print, `build-pdf.sh [whitepaper|article|all]` builds both at content-change time. Article gained its
  own typeset PDF (15pp) and its Print button now links that artifact rather than the browser dialog.

## PAST — dissolved into their homes (2026-07-22, zero-loss)

- **Four wiki notes describing cut machinery** (`sealed-tally`, `correlated-error-slashing`,
  `nameless-settlement`, `long-stop-ladder`) → `legacy/wiki-superseded/`. They documented the sealed-tally
  quorum and the no-signer ladder, both superseded by the plain majority vote and by growing the panel.

- **WP "Open problems" (§14) + its "Work on this problem" links** → dissolved into ARTICLE §19, which
  already carried all nine problems and now carries the developer links. Reason (Niko): the whitepaper
  is facts and solutions only; the article is where issues are discussed and developers are engaged.
  The WP's block-time paragraph about the external-clock dependence went with it.

- **WP "Dispute resolution" as a section** → dissolved. Settlement now sits inside the quorum section of
  the article and inside the application layer of the paper. Reason (Niko): needing trust between
  strangers does not imply a dispute, and no use case is promoted over another.
- **ARTICLE "What it is for" (four vignettes)** → dissolved into their sections, none lost: the dispute
  vignette into §12 The quorum; the hiring vignette into §18 Reading people by their record; the degree
  and the notary vignettes into §13 Seals, credentials, and ownership. Reason (Niko): what-is-nown.html
  is that page now.
- **The manifest-anchor figure scheme** (`figures/manifest.json` + six pre-karmaflow figures) →
  `legacy/figures-pre-karmaflow/`. Superseded by marker-driven injection.
- **The whitepaper title-block declaration row** ("Public domain, Open protocol, No token, No company,
  No owner") → removed on Niko's word; the three-word footer carries it.

## ACTIVE

- **The MVP audit: nine clicks, six gating** (2026-10-30 →) — what stands between §0 as amended and a spec a builder
  can implement, with the time (design closure 16 to 26 session days; build 24 to 62 FTE-months). Layer 0: terms,
  receipt, nullifier, reach; case tag, beacon, draw, drop; venue and call on the rail; testnet parameters and scope.
  Layer 1: the bar as a term of the dealing (pending ruling 4 extended); pending ruling 10 with the resolver line.
  Then SPEC.md in order, the simulator, one outside review, one adversarial pass. [[mvp-blockers]] ·
  [[mvp-audit-2026-10-30]] · [[DECISIONS]]
- **The closing rule and the seat payout** (2026-10-05 →) — local article candidates, now routed through the audit:
  the closing rule becomes the nullifier inside every mark down, checked on every receipt (click 1); the seat payout
  on the testnet becomes the labelled resolver on pending ruling 10 (click 6), with the trustless construction under
  §0 "The vote" (majority of opened ballots stands) kept open as §6.17. Same rework: rogue-key safety for the
  oracle-side aggregate key (MuSig) and the sealed envelope for seat points, from the Juraj pass. [[closing-rule]] ·
  [[seat-payout]] · [[juraj-routstr-2026-10-12]]
- **Handing the protocol over** (2026-10-05 →) — Niko's direction, logged in [[DECISIONS]]; merging rule decided
  2026-10-06. Still to build: repo split, public rationale log, SPEC.md (sections in the order the audit fixes, with a
  who-learns-what table per flow, after Bednar, 2026-10-12), issues, simulator, public voice file.
  [[review-2026-10-05]] §6 · [[mvp-blockers]]

## DONE (2026-10-13.b — §0 amended on Niko's four clicks, written locally, not shipped)

- **The two 2026-10-06 rulings are law** (2026-10-06 → 2026-10-13) — the record holds marks down and seals; a ruling
  for a key leaves it a receipt; karma is read by each reader from his own dealings, the receipts shown to him, and
  the record; a key his dealings do not reach confers nothing. Commit `9aaed01`; old §0 at
  `legacy/ARCHITECTURE-section0-pre-2026-10-13.md`. [[redesign-2026-10-06]] · [[DECISIONS]]
- **Receipts as the core reading** (2026-10-05 → 2026-10-13) — its core is in §0; designated showing, the
  fingerprint and the joint proof stay candidates under "Rings of keys". [[receipt]] · [[designated-showing]]
- **Panel "high karma" as both parties read it** (2026-10-06 → 2026-10-13) — Niko confirmed it on a click; how a
  steward proves it without being named stays open. [[quorum]] · [[steward]]
- **Every surface carries §0 as amended** (2026-10-13) — workflow `wf_0d3c9751-668` (31 agents, two skeptics per
  file group, a mirror check, a vault-wide sweep): law §1 to §6, GUARDRAILS, VOICE_NOWN, MASTER-DESIGN, README,
  CONTRIBUTING, DEVPLAN, both papers and their figures, OPEN-PROBLEMS, the site, 42 wiki notes, dated notes on eight
  history files. Renders rebuilt, `./verify.sh` GREEN. Calls logged in [[DECISIONS]] 2026-10-13.
- **Tagline "known by your dealings, not your name"** (2026-10-13) — on Niko's click; lander, MASTER-DESIGN, NAMING.

## PAST — retired 2026-10-13.b (zero-loss; reasons in [[DECISIONS]])

- **Pair tag** (2026-10-05 → 2026-10-13) — retired on Niko's click: it rode on marks up, which left the record, and a
  receipt shown to a reader names the key that signed it. ARTICLE "Seeing repetition", the card "Two keys looping",
  its OPEN-PROBLEMS section and ARCHITECTURE §6.14 moved whole to legacy (files dated 2026-10-13). [[pair-tag]]
- **"The genesis" open problem and the genesis beacon** (2026-07-24 → 2026-10-13) — dissolved by Niko's 2026-10-06
  ruling 2, now in §0: each reader's own key is his genesis, so nothing is injected at launch. Card, OPEN-PROBLEMS
  section and ARCHITECTURE §6.1 moved whole to legacy. Open problems: nineteen to seventeen. [[zero-key-rule]]
- **Tagline "known by your record, not your name"** (2026-07-15 → 2026-10-13) — the record now holds only marks down
  and seals; swapped for "dealings" on Niko's click. The old line stays in NAMING.md as the naming rationale.
- **ARTICLE reference 15, Diffie and Hellman** (2026-10-05 → 2026-10-13) — cited only in "Seeing repetition"; kept
  verbatim in `legacy/ARTICLE-passages-retired-2026-10-13.md`; references renumbered.

## DONE (2026-10-13 — the protocol scan: eight fixes on four clicks, written locally, not shipped)

- **Money follows the ruling only when both sign** (F5) — papers, captions, figure twins, law §2, §5b, §6.6, notes.
  [[escrow]] · [[consent-and-consequence]]
- **"Bribing a panel"** (F6) — article §8 paragraph and card, OPEN-PROBLEMS, ARCHITECTURE §6.18, ref 27; capture
  scoped to holding keys. Closes the 2026-10-05 row. [[quorum]] · [[review-2026-10-05]]
- **The seat's tag decides the draw; evidence read offline** — ARTICLE §8, §13, §5b. [[sortition]] · [[case-file]]
- **A kind prefix on every signed message; a commitment carries its seat's tag** — ARTICLE §6, §8, §13, refs 24 to
  26. [[designated-showing]] · [[quorum]]
- **Credit corrected (Smidt, Luo et al.); pair-tag text states what it reveals** — [[relayed-exhibit]] ·
  [[pair-tag]] · [[protocol-scan-2026-10-13]]

## PAST — retired 2026-10-13 (zero-loss; reasons in [[DECISIONS]])

- **"The verdict is enforced by consequence"** (2026-07-26 → 2026-10-13) — retired by finding F5: a refusal to sign
  the ruled path writes no further mark, since the writing is one touch at close, and whatever split the timeout
  fixes, one trader can gain at least half of what the ruling moves by refusing. Old text: commit 0a454c4.
  [[escrow]] · [[redesign-2026-10-06]]
- **"ARTICLE 2.md"** (2026-10-05 → 2026-10-13) — untracked iCloud copy of the article as shipped in 366cc97
  (byte-identical); moved to `legacy/ARTICLE-366cc97-icloud-copy.md`, every claim in it superseded. [[ARTICLE]]
- **Deleting the per-count paying paths; the tie-drop timing fix** (2026-10-13) — cut by the assistant after the
  technical verifier; both feed the seat-payout rework (TODO item 5). [[protocol-scan-2026-10-13]]

## DONE (2026-10-12 — the Juraj pass: three picks written locally, not shipped)

- **Designated showing** — a receipt is shown through a proof made for one key; a copy proves nothing. ARTICLE §6,
  card, OPEN-PROBLEMS, ARCHITECTURE §6.15, refs 18 to 22. [[designated-showing]] · [[receipt]]
- **Relayed exhibit** — the reference client fetches a web page through the counterparty, who signs what passed
  through him. ARTICLE §13, refs 19 and 23. [[relayed-exhibit]] · [[case-file]]
- **Who-learns-what table** — planned for SPEC.md (TODO item 7). [[juraj-routstr-2026-10-12]]

## PAST — retired 2026-10-12 (zero-loss; reasons in [[DECISIONS]], full list in [[juraj-routstr-2026-10-12]])

- **Use card "A broker, chosen"** (2026-10-12) — dropped: adds nothing; a client with no persistent key credits no
  receipt.
- **"The posted fee is a reservation"** (2026-10-12) — killed: Nown has the shape since 2026-07-28.b; credit would
  misattribute.
- **Ten red-team kills** (2026-10-12) — zkTLS gate, server oracle, aborts on the record, 2PC tallies, designated
  proofs in record entries, a mint for bonds, routstr-confidential for the case file, set-intersection machinery,
  broker staking or vouching, the reservation and abandon fee.

## PAST — retired 2026-10-06 (zero-loss)

- **Draw stewards by money locked before the call / tickets** (2026-10-05 → 2026-10-06) — REJECTED by Niko:
  *"KARMA CANNOT BE FUCKING PUMPED: read the prortocol and stop saying retarded shit like this"*. Stewards stay
  "strangers of high karma". Design kept in `archive/2026-10-06-redesign/stage2-minimal-patch-design.json`.
- **Verdict = more than half of all seats** (2026-10-06) — WITHDRAWN on Niko's *"read the fucking protocol before
  saying anything more"*. §0 "The vote" stands. [[DECISIONS]]
- **Redesign rows as first written** (2026-10-06) — "panels drawn from locked money; verdict = majority of seats"
  superseded by the rulings above.

## PAST — retired 2026-10-05 (zero-loss: stale ACTIVE rows, each superseded)

Moved from ACTIVE verbatim. Reasons: the launch push shipped (v0.1 live, `ebfc295`, 2026-07-30); the
2026-07-20 review findings were written against the burn-conservation and karma-flow models, both retired;
the parameter list names mechanisms that no longer exist (decay constant, exposure-cap multiple, ladder
delays) after 2026-07-29 "a mark is a mark".

- **Niko review + push of the launch build** (2026-07-20 →) — WP + article + site ALL reworked to
  the new karma-flow model, register clean, verify GREEN ([[CHANGELOG]] 2026-07-20.f). Launch = WP +
  article + site together as **v0.1**. Awaiting Niko: eyeball + push (remove the old GitHub edits,
  clean day-1 upload). Merge = deploy; only Niko pushes. Sims + figures frozen out of this build.
- **Remaining ~30 moderate/minor review findings** (2026-07-20 →) — the fatal + serious
  technical fixes are done; the rest are queued in [[REVIEW-2026-07-20]] as follow-up.
- **Parameter calibration** (2026-07-16 →) — decay constant, exposure-cap multiple,
  window spans, opening margin, ladder delays, degradation schedule. Article now derives
  first-profile defaults (§18, D_max latency budget); still open for tuning ([[ARCHITECTURE]] Q20).

## DONE (2026-07-21 — slop + drift fix)

- **[[GUARDRAILS]] written + wired into [[CLAUDE]]** — voice + protocol-fidelity + process, after Niko
  caught AI slop and agenda drift in the rewrite. Read the FSP voice masters properly this time.
- **Both papers reworked to the guardrails** — throat-clearing, a Cardinal Sin heading, platitudes,
  cross-page refs, and meta-instruction transcribed into prose all removed. Register CLEAN, verify GREEN.
- **Quorum simplified** to a plain majority-vote guessing game (the sealed-tally machinery cut, see PAST).
- **Timechain tether + Karma DOT + PGT** added to the article; PoW reframed as impractical, not wasteful.
- **Three use cases added** (karma-filter hiring / tutor-badge credential / trustless notary); "a
  dealing" defined; the bogus-dealing oracle problem logged as a known issue in both papers.
- **Footnotes** for new concepts: click-popups in HTML, real footnotes in the PDF.
- **[[ARCHITECTURE]] updated** to density-flow + majority-vote + timechain (it still said burn-conservation).

## DONE (2026-07-20 — karma-flow rework, the launch build)

- **Karma-flow mechanism** — the fundamental building block Niko asked for: interaction-in-a-context;
  three-way success oracle (attestation / quorum / karma-as-oracle); karma radiates from the
  counterparty's staked standing, bounded by stake times standing, oracle-confirmed; density over time.
  [[karma-flow]].
- **Whitepaper reworked to it** — density karma, keys-as-property, known-issues each linking a "Work
  on this problem" GitHub PR (render script now linkifies). MVP-complete, register clean, verify GREEN.
  md + HTML + PDF (4pp).
- **Article fully rewritten** — the deep construction on the new model (12 sections: the quorum in
  full, anti-ring, keys-as-property, ZK, worked uses); sims removed.
- **Site reworked** — trust-first; cut the Bitcoin analogy, the "no token" framing, the hedging;
  arbitration named as one use. Public build re-derived, clean.
- **Wiki reconciled** — [[karma]] to density+flow; arbitration notes recast as the quorum-oracle
  construction; superseded notes tombstoned to legacy/ (zero-loss).

## DONE (2026-07-20 — earlier build, burn-conservation model, SINCE SUPERSEDED)

- **Definitive whitepaper rewrite** — reputation-first, TRUE FINALITY (not the rejected
  bounty-review), technical fixes integrated, Chronicle restored, register clean, stays v0.1.
  md + HTML + PDF (10pp) synced.
- **Article update** — rousing "commoditizing trust" opening, Chronicle/Dover restored (§17.2),
  computable score + backdating rule + cluster cap + rail concreteness + latency budget, §9.6 =
  settle-once-from-batch. Rebuilt from repo build sources.
- **Sims rebuilt** — sim4 burn-conservation (math-verified), sim1/sim5 corrected, anchors remapped,
  sim2/sim6 verified. In site + article.
- **Figures** — Fig 1 redrawn to burn-conservation (.tikz + .svg); Fig 2 confirmed faithful.
- **Build hardening** — sim sources relocated from a stale temp path into repo build/;
  build-article.py reproducible + single-source.

## PARKED

- **Seal price + rate limit** (parked 2026-07-21; **rate-cap half SUPERSEDED 2026-07-24** — Niko: no cap
  can be instituted on seals, it is an incentive problem; see [[ARCHITECTURE]] §6.4. What survives parked:
  the cost of a seal is the standing staked, percentages only.)
- **Minting mechanics** (brainstorm, active 2026-07-21) — mint amount fixed in-protocol per dealing type,
  in percentages; how-much/from-where/proportion (leading: value at risk); the zero-to-first-karma bootstrap
  is the crux. [[ARCHITECTURE]] §6.1. NOT written as settled into the papers.
- **Paying the nodes** (brainstorm, active 2026-07-21, MAJOR) — no coin, no money-movement. Karma-as-pay
  (proof-of-retrievability → standing) vs. user-device swarm (Pied Piper). [[ARCHITECTURE]] §6.2.
- **Fabrication bounty / paid Sybil-hunting market** (parked 2026-07-20) — a candidate ACTIVE remedy
  for the open ring-reading problem ([[karma-flow]] §5): bond an accusation of coordinated fabrication
  to a quorum, the ring's best-paid witness is its own member. The MVP defends rings passively (bounded
  radiation + reader-side graph discounting), so it is not needed to launch. NOT rejected (unlike
  [[verdict-review]]); revive if the passive defense proves insufficient. Archived: legacy/fabrication-bounty.md.
- **Karma unit rename** (parked 2026-07-20) — candidates **renown** / **nown-the-unit**;
  revives if "karma" proves polarizing in the wild. [[ARCHITECTURE]] Q5.
- **Interactive sims on the public site** (parked 2026-07-17) — sims v2 live in dev
  master `nown-site.html` under HOLD markers; revive on Niko's release call after the
  rebuild. [[sims-v2]]
- **Public version history** (parked 2026-07-20) — GitHub editing history goes public
  only when Niko declares release; until then the paper stays v0.1. [[ARCHITECTURE]] Q14.
- **.onion mirror** (parked 2026-07-15) — ANONYMOUS-PUBLISHING.md is the runbook; revives
  if the posture ever needs it.
- **More article figures** (parked 2026-07-18) — article proposes ~19, 6 built; revive on
  Niko's want. [[wp-figures]]

## PAST

- **"Authenticity / make-faking-too-expensive" framing** (dissolved 2026-07-21) — was framed as an oracle
  problem: telling a real dealing from a staged one. Niko: a "fake" is subjective and not Nown's to judge;
  the oracle (parties or quorum) DEFINES truth, and a rigged deal the oracle upholds is true. Replaced by
  [[ARTICLE]] §5 "What counts as true" + the zero-key/bounded-mint sybil defense. Not an open problem.
- **Sealed-tally / peer-prediction quorum machinery** (superseded 2026-07-21) — the homomorphic sealed
  tally, joint per-case key, silent re-vote, surprisingly-popular scoring, and correlated-error slashing
  were assistant overcomplication, not Niko's design. The quorum is a plain majority-vote guessing game:
  a drawn panel, each answers in private, the majority is the answer, votes secret and unprovable so
  there is nothing to buy, a deadline default. Wiki notes kept as record. [[quorum]] [[sealed-tally]]
  [[correlated-error-slashing]] [[GUARDRAILS]]
- **Burn-conservation karma model** (superseded 2026-07-20) — mint-only-by-irreversible-burn plus one
  conservation identity was NOT Niko's design; it was prior over-engineering. Replaced by density-of-
  conduct + karma-flow radiation ([[karma-flow]], [[karma]], [[SPEC]]). Karma is never minted; it flows
  from a real dealing. Old paper snapshots archived in legacy/. [[karma]]
- **Tenure ceiling / price of time** (superseded 2026-07-20) — the seniority cap belonged to the burn
  model; in the density model age counts for nothing and sustained density is the signal (quick to
  climb, hard to hold). Archived: legacy/tenure-ceiling.md. [[karma]] [[karma-flow]]
- **Bounty-funded verdict-review mechanism** (rejected 2026-07-20) — the assistant's
  over-reach: built a retrospective review/overturn to answer the review's "zero-price court"
  finding, which BOTH contradicted [[ARCHITECTURE]] Q7 (true finality, no second look) AND
  misread the Schelling game as a flaw. Niko rejected it: theory is his; the court IS a
  Schelling convergence on the evidence, by design. Replaced by settle-once-from-the-batch
  correlated-error slashing (no overturn). Documented: [[verdict-review]] (rejected-record note).
- **Retrospective review / overturn layer** (cut 2026-07-20) — Niko Q7: true finality
  everywhere; correlated-error slashing must work without a second look. Was: original WP §7
  "verdict stays open to review", nameless-settlement overturn machinery. Archived in:
  legacy/WHITEPAPER-full-v0.4.md §9. [[nameless-settlement]] [[correlated-error-slashing]]
- **Endorsement/vouching layer** (cut 2026-07-17) — "vouching for someone you didn't deal
  with defeats the whole purpose." Designed exhaustively (14-mechanism menu + ZK staked
  variants), then cut on principle; research preserved. Archived: legacy/KARMA-v0.4-vouching.md.
  [[no-endorsement]] [[karma]]
- **SP (surprisingly-popular) scoring layer in the verdict** (cut 2026-07-16) —
  statistically void at n=5–25 (SE ±0.21 at n=5, flips 80/20 majorities 40–48%); forecast
  ballot survives only in wide-panel outcomeless questions. Archived:
  legacy/WHITEPAPER-full-v0.4.md §9/§15. [[sealed-tally]]
- **Stall-the-verdict sim** (cut 2026-07-17) — its worry is answered by the milestone
  long-stop ladder; replaced by the static four-exits figure. Archived:
  legacy/nown-site-sims-v1.html. [[long-stop-ladder]] [[sims-v2]]
- **Chronicle adoption section of the paper** (cut 2026-07-17, **restoration ordered
  2026-07-20**) — dropped in the bitcoin-length compression WITHOUT landing in the
  article (zero-loss violation, caught by Niko 2026-07-19). Restoring: full treatment →
  ARTICLE.md, Chronicle reference → whitepaper. Archived: legacy/WHITEPAPER-full-v0.4.md
  §14 + ref 15. [[ARCHITECTURE]] Q12.
- **Vouch-inflow karma model (KARMA.md)** (superseded 2026-07-17) — replaced by
  burn-conservation. Archived: legacy/KARMA-v0.4-vouching.md. [[karma]]
- **Sims v1** (superseded 2026-07-17) — rebuilt as sims v2 on the
  hypothesis-experiment-result frame. Archived: legacy/nown-site-sims-v1.html. [[sims-v2]]
- **Whitepaper v0.4 long form** (superseded 2026-07-17) — compressed to bitcoin length;
  full text preserved. Archived: legacy/WHITEPAPER-full-v0.4.md + legacy/nown-whitepaper-full-v0.4.html.
- **Names Heliaia / Resolv / UAP** (superseded 2026-07-15) — project is Nown. Archived:
  LINEAGE.md, legacy/resolv-1em-pages-dev/. [[NAMING]]
