# Changelog — Nown

Research project: portable reputation for sovereign individuals (dispute resolution is one use). Started 2026-07-14.

## [2026-10-30] — 🔎 The MVP audit: nine things gate a buildable spec, nine clicks queued, the time estimated (⏳ LOCAL, NOT DEPLOYED, §0 unchanged)

- **Niko's ask:** read the whole protocol, name the main issues to solve before an MVP protocol, estimate the time,
  "do not guess. know." Every file read in full; then workflow `wf_f5d2a370-5b8` (41 agents, 0 errors, 103 minutes):
  seven finder lenses, 63 raw issues merged to 14, each met two refuters (law, necessity), nine survived; three
  estimators (bottom-up against named artifacts, top-down from DEVPLAN, measured session cadence), a judge and a
  completeness critic. Two panel-fill simulations by the session. Record: `archive/2026-10-30-mvp-audit/`
  (summary, raw JSON, script, simulations). Note: [[mvp-blockers]]. Reported in chat.
- **Result:** the attested and timeout closes are buildable from the law today; the quorum close waits on six
  clicks. Layer 0 (reference constructions, no §0 line): terms, receipt, nullifier on every receipt, one-hop
  reach; a case tag from a secret in the terms with the signet block hash as beacon; the rail as the venue for
  the call, the seats and the openings, which makes "most of the opened ballots" decidable with §0 "The vote"
  unchanged; testnet parameters and scope. Layer 1 (§0 or §5b text): the bar as a term of the dealing read from
  seals on the record (pending ruling 4 extended); pending ruling 10 with a labelled custodial resolver for the
  seat bonds on the testnet. Three pending rulings (5, 6b, 7) stay queued and do not gate.
- **Struck from the judge's draft:** a testnet mark down with a visible verdict certificate (§0 "not its oracle";
  Niko's 2026-10-13 click "a mark down reads the same whoever ruled"), so the mark-down circuit carries both
  branches: 4 to 9 FTE-months. Also fixed: the public case id must not be H(T) (one hash would match every rail
  case to its mark down); one curve for every karma-layer signature; the call as a rail transaction; the
  panel-fill rule under n; the resolver's refund paths.
- **Time:** Niko 9 clicks, about 20 to 30 minutes. Design closure 16 to 26 session days (3 to 20 months at the
  measured cadences, about one at July's; 9 to 19 FTE-months). Build 24 to 62 FTE-months; three funded engineers
  11 to 28 months from the month they exist plus 3 to 6 months of grant lead time; $330k to $1.2M before an
  audit. As-is: a spec date, not an MVP date (no protocol code in 108 days, 0 outside contributors).
- Housekeeping: `origin` reconnected to `nownto/nown` earlier today (handoff note ingested and archived to
  `HANDOFF/ARCHIVE/2026-10-30/`); PR #5's site changes still to be carried into the local master (TODO item 8).
- **The rulings went to paper (Niko: "write out all the clicks and your report in morning paper two sided format to my
  printer. i will mark t by hand").** The report and the nine rulings typeset in the newspaper layout (`newspaper.py`,
  A4, two columns, Pagella): 6 pages, printed two-sided on the Brother (job 488, 23:57). Each ruling carries its
  exact text, boxes A (Recommended), B and C, and three ruled lines for his wording; rulings 7, 8 and 9 (steward
  anonymity wording, escrow options as terms, deadlines in block time) got exact text for the first time. Filed:
  `archive/2026-10-30-mvp-audit/decision-sheet/` (sheet.md, spec-div.lua, build.py, the PDF). Next session collects
  his marks (photo or one chat line) and logs each as a decision.
  START HERE replaced (old block verbatim in `TODO-ARCHIVE-2026-10.md`). `./verify.sh` GREEN. Live is still
  `7b7648e`.

## [2026-10-13.b] — ⚖️ §0 amended on Niko's clicks, carried to every surface (⏳ LOCAL, NOT DEPLOYED)

- **Law (commit `9aaed01`):** §0 carries his two 2026-10-06 rulings, written on four clicks. The record holds marks
  down and seals; a ruling against a key, by any oracle, lands as one mark down; a ruling for a key leaves it a
  receipt the key carries and shows to whom it chooses. Karma is computed by each reader from his own dealings, the
  receipts shown to him, and the record; a reader credits a receipt only if his own dealings reach its signer. Panels
  are strangers of high karma as both parties read it. Old §0 kept whole in `legacy/`.
- **Retired:** the pair tag (his fifth click) and the genesis (dissolved by ruling 2). Seventeen open problems.
- **Propagation** (workflow `wf_0d3c9751-668`, 31 agents, two skeptics per file group, then a mirror check and a
  vault-wide sweep): ARCHITECTURE §1 to §6, GUARDRAILS, VOICE_NOWN, MASTER-DESIGN, README, CONTRIBUTING, DEVPLAN,
  WHITEPAPER and its figures, ARTICLE (reference 15 retired, 16 to 27 renumbered), OPEN-PROBLEMS, what-is-nown, the
  lander, 42 wiki notes, and dated notes on eight history files. Calls logged in DECISIONS 2026-10-13.
- **Tagline:** "known by your dealings, not your name" (was "record"), on his click.
- Renders rebuilt: article 26 pp, whitepaper 9 pp, what-is 3 pp; public/ re-copied; `./verify.sh` GREEN.
  Live is still `7b7648e`.
- Commits `9aaed01` (law) and `85235b4` (propagation), plus the wrapup docs commit. Verified: `./verify.sh` GREEN
  (register, figure twins, captions, site invariants, PDF freshness); 17 cards match 17 OPEN-PROBLEMS sections by
  script. Next: the 5 remaining rulings as clicks, then Niko's ship decision.

## 2026-10-13 — 🔎 Protocol scan: eight fixes on four clicks (local, not deployed)

- Niko asked whether Juraj is credited and free to use (yes: his repo is MIT; Nown takes ideas and short credited
  quotes, no code) and for more additions and fixes, each tied to a specific issue. Workflow `wf_71bcabfd-9cf`
  (49 agents): seven areas, 27 candidates, ten kept by triage and read by three skeptics each (law, technical,
  necessity); none failed on law or technique, and the necessity skeptic refuted three as already queued (per-count
  paths, pair-tag text, Bednar credit); the assistant cut two (DECISIONS 2026-10-13); Niko approved the other eight on four clicks.
- **Money (F5):** the papers stop saying the ruling moves the deposits. They follow the ruled path once both traders
  sign it, and the timeout path otherwise; the what-is-nown Oracles card now carries §0's "Nown owns no escrow" line.
  Both karma-flow-money twins and captions follow.
- **Bribery (F6):** the capture arithmetic is scoped to an attacker who holds keys; a party with no seat who promises
  the seats money if his outcome loses is stated open: article §8 paragraph and card "Bribing a panel",
  OPEN-PROBLEMS, ARCHITECTURE §6.18, reference 27 (Buterin 2015, crediting Andrew Miller). Nineteen open problems.
- **Stewards:** the seat's case-bound tag decides the draw, so seating proves qualification and names no one; the
  reference client reads evidence offline.
- **Signatures:** every signed message carries a prefix naming its kind (references 24, 25); a ballot commitment
  carries its seat's tag (reference 26).
- **Credit and pair tag:** Smidt credited for the counterparty as the relay, Luo et al. for the server-key-only
  disclosure; reference 19 pinned to aeef996; 2.6 bits; the guide placed. The pair-tag text states what the tag
  reveals.
- Record: `archive/2026-10-13-protocol-scan/` ([[protocol-scan-2026-10-13]]). Live is still `7b7648e`.

## 2026-10-12 — 🔐 Juraj Bednar's routstr-confidential: three picks, credited (local, not deployed)

- Niko linked Juraj Bednar's post and article ("Seven magic tricks inside one AI request", 12 Oct 2026) and asked
  for ways it complements Nown, credited, suggested before anything ships. Workflow `wf_048217fe-825` (36 agents)
  read the article, the paper (commit aeef996) and the programmer's guide: 13 ideas, five merged candidates, four
  survived law, crypto, credit and red-team refuters; a critic ranked them. Niko picked all three proposals.
- **Designated showing** (receipt candidate): ARTICLE §6 "Reading from the reader's side" rewritten in seven
  paragraphs with its card; OPEN-PROBLEMS "Rings of keys"; ARCHITECTURE §6.15; `wiki/receipt.md`; new
  `wiki/designated-showing.md`. A copy of a shown receipt proves nothing; a fingerprint of fresh values from both
  keys names the dealing (replacing the mark binding); the proof over receipts is computed with the reader;
  "pumped" is gone.
- **Relayed exhibit** (reference client): ARTICLE §13 "Attests" and "Disputes"; new `wiki/relayed-exhibit.md`.
  `wiki/case-file.md` gains a banner: its record-hosted file is the 2026-07-26 model; §0 "The evidence" rules.
- **Spec note**: TODO item 7, a who-learns-what table per flow, after Bednar's guide Fig. 7.10.
- References 18 to 23: Bednar (article, paper), Jakobsson, Sako and Impagliazzo 1996, Steinfeld et al. 2003,
  Huang, Katz and Evans 2012, Smidt 2013. Article HTML and PDF rebuilt (26pp), `public/` synced, verify GREEN.
- Final check `wf_2c5772f0-7e8` (voice, law, facts): no law breaks; every quote and reference matches its
  source. Eight small fixes applied (a conditional "where only the reader holds that private half"; "each side
  entering its receipts hidden" on every surface; wiki citations and one overclaim on nginx).
- **Seats yield no receipt** (Niko, one click): "A seat settles in money alone and yields no receipt" added to
  ARTICLE §6, OPEN-PROBLEMS, ARCHITECTURE §6.15 and `wiki/receipt.md`. It follows from "the seat pays money,
  never karma" and "a steward is never identifiable".
- Housekeeping: the 2026-10-06 local state committed as `2fa8937` (a stale `.git/index.lock` from 2026-10-11
  removed); the workflow result filed at `archive/2026-10-12-juraj-routstr/`; TODO START HERE replaced, the
  2026-10-06 block moved verbatim to `TODO-ARCHIVE-2026-10.md`; PIPELINE rows updated, drops in PAST.
- Deploy state: live is still `7b7648e`. Everything since `366cc97` is local.

## 2026-10-06.c — 📋 Wrapup (session "NOWN"): two rulings adopted, two proposals rejected, nothing deployed

- Niko adopted **"the record holds only consequences"** and **"trust is read from each reader's own dealings"**;
  rejected the locked-money steward draw (*"KARMA CANNOT BE FUCKING PUMPED"*); withdrew the verdict question
  (*"read the fucking protocol before saying anything more"*). All in DECISIONS.md; redesign doc status updated;
  PIPELINE ACTIVE rebuilt, the two rejected rows moved to PAST.
- TODO START HERE replaced with the session summary; the previous block moved verbatim to `TODO-ARCHIVE-2026-10.md`.
- Deploy state: live is still `7b7648e` (shipped 2026-10-05). ⏳ LOCAL, NOT DEPLOYED: CONTRIBUTING "Who merges",
  the three 2026-10-06 article candidates (two broken as written), "not zero", the lapsed-call fix. Uncommitted
  since `366cc97`.
- verify.sh at wrap: **GREEN**.

## 2026-10-06.b — 🔬 The protocol worked through from first principles (research only, nothing deployed)

Niko held all shipping and ordered a first-principles pass. Stage 1 (65 agents): four independent derivations of the
core problem, eight finders, merge, adversarial verification; 35 shortcomings survived in narrowed form. Two of them
break the 2026-10-06 candidates (closing rule F2-F4, seat payout F17-F18), one the live pair tag (F24), one the live
WP §8 (F16). Stage 2 was cut short by the weekly agent limit after one complete design (the minimal patch); the
orchestrator judged and synthesized the leaner design "consent shows, consequence is written". Everything filed at
`archive/2026-10-06-redesign/`. Awaiting rulings; nothing on the live site changed.

## 2026-10-06 — 📝 Niko's four rulings: three candidates written into the article, the zero rule aligned (local, not deployed)

Asked in chat, answered by Niko (DECISIONS.md, four entries). **Who merges:** Niko until two outside
contributors have had work merged, then them; `CONTRIBUTING.md` gains "Who merges". **Receipts** (rings of
keys), **the closing rule** (one close per dealing) and **the seat payout** (what the rail can check) go
into ARTICLE §6 and §8 as candidates, each with a card and an OPEN-PROBLEMS section, ARCHITECTURE
§6.15–17, and a wiki note (`receipt`, `closing-rule`, `seat-payout`). The article's hash-lock paragraph
claimed a steward who missed "holds an opening that fits nothing", which a hash lock on his own
commitment does not deliver; it now states the requirement and calls the mechanism open. **Zero rule:**
"not zero" (Niko); article §5 and three wiki notes said "above zero" and are aligned. References 16
(Cheng and Friedman, 2005) and 17 (DLC MultiOracle). Eighteen cards, eighteen sections, every anchor
resolves. Also aligned to §0: article §8 said a lapsed call leaves "no one marked" and the cheater "a clean
record"; under the timeout rule both keys take a mark up, and the sentence now says so. Article HTML and
PDF rebuilt (25pp), `public/` synced, verify GREEN.

## 2026-10-05.b — 🚀 DEPLOYED `7b7648e` — the pair tag written into the article as a candidate

Niko asked whether a hash could show that one key does most of its dealing with another, so applications
weigh it lower. A hash of the signature changes every time and a hash of the counterparty's key names
him; a tag derived from the secret the two keys share does the job and names no one. Written as a
candidate, never law: ARTICLE §6 new subsection "Seeing repetition" and card "Two keys looping" (the
section's two cards now a carousel), reference 15 (Diffie and Hellman, 1976, verified), OPEN-PROBLEMS new
section, ARCHITECTURE §6.14, `wiki/pair-tag.md`. Counts fourteen to fifteen in the article, README and
MASTER-DESIGN. Article HTML and PDF rebuilt and copied to `public/`.

**Live: `7b7648e` on `nownto/nown` main. Rollback: `ebfc295`.** Niko: *"ship it"*. Pushed from a fresh clone
carrying exactly seven files (ARTICLE.md, OPEN-PROBLEMS.md, README.md, the article HTML and PDF and their
`public/` copies); the vigilant gate ran on that diff: verify GREEN standing alone, 15 cards to 15
sections with no broken anchor, PDF metadata Title and Anonymous only. Cloudflare Workers Builds served
it about 60 s after the push. Verified on prod: `/`, `/what-is-nown`, `/nown-whitepaper`, `/nown-article`
and all three PDFs return 200; the live article carries "Seeing repetition"; `OPEN-PROBLEMS.md` on main
carries "Two keys looping".

## 2026-10-05 — 📋 Review: the protocol read from its own axioms, and the hand-over planned (docs only, nothing deployed)

Niko asked for a critical read of the whole folder and a plan to outsource protocol work; the site stays
his. Filed at `archive/2026-10-05-review/review-2026-10-05.md`. The governing result: under §0, two keys
that carry karma can mark each other up without limit at no cost, so the tally is set by its holder and
the quorum's karma bar with it. Fixes A–D proposed (receipts read per reader; draw by locked money; a
closing rule with per-key nullifiers; ballots as DLC attestations with a majority of seats). All await his
ruling; none is law.

- **New `DECISIONS.md`**, the one decision log from today (global rule, 2026-10-02). Pointers added to
  ARCHITECTURE §7 and MASTER-DESIGN §6; their entries stay where they are, uncopied.
- **Five stale passages aligned to rulings already made**: ARCHITECTURE §1 and §4 (the dead amount rule),
  §5b twice and `wiki/steward.md` (forfeits to the fee poster, reversed 2026-07-30.b). Old text whole at
  `legacy/drift-fixes-2026-10-05/`.
- **Queues cleaned**: TODO.md's nine dated resume blocks moved verbatim to `TODO-ARCHIVE-2026-07.md`;
  PIPELINE's three stale ACTIVE rows moved to PAST with reasons; five new ACTIVE rows for the proposals.
- GitHub checked: `nownto/nown` public, 0 stars, 0 forks, no outside issues or PRs.
- verify.sh GREEN. Not committed, not pushed.

## 2026-07-30.c — 🚀 DEPLOYED `ebfc295` — the social card lands, and the article opens with an invitation

**Live: `ebfc295`. Rollback: `a595bda`.** Three of Niko's items, shipped together.

**The social card was declared and never landed.** The meta tags, the absolute URL and the file were all
correct, which is why it looked wired. What was wrong sat around them. The image was a **1956x1016
8-bit colormap PNG**, an odd size in an indexed color mode some scrapers render badly; it is now the
**1200x630 truecolor** master from `nown social thumbs/`, which is the size every platform documents.
It ships under a **new filename**, `nown-og-v2.png`, and that is the part that actually fixes a card
nobody could see: Facebook, X and LinkedIn cache a scrape against the image URL, so a card that failed
once keeps failing until the URL changes. Eight tags that were missing entirely are in: `og:image:type`,
`og:image:alt`, `og:site_name`, `og:locale`, `twitter:image`, `twitter:image:alt`, `twitter:title`,
`twitter:description`. And **`og:url` and `rel=canonical` were advertising `…/nown-article.html`, an
address that 307-redirects**, because Workers Assets serves the extensionless path; both now name the URL
the server actually returns. `build-article.py` learned the same rewrites so the article's head cannot
drift from the whitepaper shell it is built from.

**The article's abstract is gone.** Niko: *"no need to repeat what was already explained in the wp."* In
its place, an **Invitation**: what the research paper is for, that every section opens the whitepaper's
corresponding section with the reasoning and the dead ends, that fourteen problems in it are genuinely
unsolved, and that there is no company, no token and nobody to ask, so a contributor just takes one. The
builder's slot, its label and its table-of-contents entry moved from Abstract to Invitation with it.

**The open-problem links check out against the live repository**, not just locally: all fourteen card
anchors in the article were resolved against `OPEN-PROBLEMS.md` as it stands on `main` (14 cards, 14
headings, no broken anchors, no orphan headings).

**Verified on prod after deploy:** `/`, `/what-is-nown`, `/nown-whitepaper`, `/nown-article`,
`/nown-og-v2.png` and all three PDFs return 200. Fetched as `facebookexternalhit` the lander returns the
full card, canonical included. The live article's opening block reads Invitation and carries no abstract.
`./verify.sh` **GREEN** on every gate.

## 2026-07-30.b — 🚀 DEPLOYED `a595bda` — v0.1 IS LIVE ON nown.to

**Live: `a595bda` on `nownto/nown` main. Rollback: `b30d254`.** Cloudflare Workers Builds deployed it
from the push. Verified on prod: `/`, `/what-is-nown`, `/nown-whitepaper`, `/nown-article` all 200 and
all three PDFs serve (89K, 164K, 34K). The live pages carry the new forfeit rule, the Unlicense sentence,
section 11 Randomness and the karma-keep record; a grep for the dead model (karma band, the roster,
merit-based arbitration) returns zero on the live article. `what-is-nown.html`, its PDF and the article
PDF were 404 before this push.

Forfeits go to the stewards who were right, and the licensing says one thing

Niko, on reading the v0.1 build: *"steward bond forfeit goes to the stewards who were right, not return to
the steward who set it. make sure licensing is communicated properly and that there are no longer any
embarrassing incoherent mistakes anywhere on the site. don't worry about the git history, i don't really
care. just make sure everything goes live now."*

**The forfeit rule is his own, restored.** A steward who matches the verdict takes his bond back, a bounty
out of the fee, **and a share of the bonds the seats that missed forfeited**. A miss or a silence forfeits
the bond **to the seats that matched**. `nown-protocol-overview.md`, his own authored source, always said
so: the *"delivery mechanism of forfeited bonds to winning stewards ... that's how they get paid; that's
the only reason they will take the job."* The 2026-07-26 assistant-era rule sent forfeits to the party who
posted the fee, and it had already overwritten a correct 2026-07-24 ruling. Dead now, on every surface.

**The construction that keeps it pre-signable.** The old rule's one merit was that both payees were known
when a bond was posted, so no covenant was needed. That merit survives: the payout turns on exactly one
public number, the count of matching seats, which is fixed the moment the choices open and after the panel
is already a closed set. A steward signs **one paying path per possible count of matching seats** when he
accepts, and the case selects one. A nine-seat panel is nine paths. Nothing is signed at settlement, and
nobody waits on anybody. It also prices the seat in the right direction: a matcher's return rises with the
share of careless seats, so the case that most needs a careful reader pays a careful reader most, while
matching the verdict stays the precondition for being paid at all.

**Licensing now says one thing everywhere: the Unlicense.** `CONTRIBUTING.md` was still binding
contributions to **CC0 for documents and 0BSD for code**, which would have shipped as the day-one public
contract, contradicting `LICENSE` and `NOTICE`. Rewritten, along with its "merit-based arbitration"
framing. `GITHUB-SETUP.md`'s CC0/0BSD instructions are struck and corrected. `what-is-nown.html` states
the license in a sentence instead of only a footer link.

**Incoherences found and killed on the way through:** the whitepaper's `seals` figure caption still named
the retired schema fields (subject, issuer, term, slug) · `README.md`'s open-problems section still
explained the genesis with the dead karma band and listed twelve problems · MASTER-DESIGN §3's whitepaper
section map still listed **§8 The call** and no §11 Randomness, and its one-line description still called
Nown "merit-based arbitration" · the `quorum-draw` figure still paid forfeits to the parties, in both
twins · CHANGELOG's own entries were out of chronological order.

**Build:** `./verify.sh` **GREEN** on every gate. Three PDFs rebuilt (9pp, 23pp, 3pp), `pdfinfo` clean.
All 14 open-problem card anchors resolve against all 14 headings. No unrendered markers in either HTML.
History reset dropped at Niko's word; the payload ships as a normal commit on `main`, which is what
deploys nown.to.

## 2026-07-30 — v0.1 COMPLETE: the corpus rebuilt to the karma keep, verify GREEN, payload staged for publish

The 2026-07-29 rewrite stopped at the whitepaper and left the build RED by design. Everything downstream
caught up today, and Niko gave the word to reset the GitHub history and publish nown.to in its entirety.

**ARTICLE.md rebuilt** to the whitepaper's 13 sections. The old §8 "The call" is gone: its mechanism went
into §8 Quorum (eligibility, seating, the linkable tag, capture arithmetic) and its delivery into §13,
because the call is application layer. New **§11 Randomness** states what a beacon has to do, why native
entropy is paid for by the thing it protects, and why the clock's switchover and the beacon's are separate
decisions. Killed article-wide: the band, the rate, the percentage, the proportional deduction, the
pair-mints-once candidate, the roster, the eight-field seal schema, "a seal adds only what its issuer's
karma says it adds", and every sentence that put a dealing on the record.

**The vocabulary question answered** (Niko asked for a way to name a scale that moves both ways without
emotional charge). Two objects, two words, in §5 and now law in [[ARCHITECTURE]] §6.13: a **ruling** is
*correct* or *incorrect*, comparing a result to terms the parties fixed themselves; a **mark** is *up* or
*down*, a direction on a line. It falls out of the same limit as everything else, that the protocol cannot
measure worth, so it declines to name quality and names direction instead.

**Two defects fixed in the whitepaper itself.** It said the verdict is public on the record, which the
karma-keep model forbids; the marks now land on the verdict rather than on the money, so a stalling loser
has already taken his mark and the escrow timeout handles the funds. And the steward bond forfeit had no
destination: it goes to the party who posted the fee.

**OPEN-PROBLEMS.md** rebuilt, fourteen entries, every card anchor checked against every heading (14/14, no
broken links, no orphans). Retired to `legacy/OPEN-PROBLEMS-retired-2026-07-30.md`: karma-looping (the
protocol has no pair to look at), the rates (a mark is a mark), the case preview (the call is application
layer). Added: reading the tally, storing the evidence, the native beacon. "The bond and the fee" folded
into "enough voluntary voters".

**The law swept.** [[ARCHITECTURE]] §0 was clean but §§1, 4, 5 and 6 still carried inline "SUPERSEDED"
patches and stretches of the dead model, so the law contradicted itself. Removed passages preserved
verbatim in `legacy/ARCHITECTURE-body-pre-2026-07-30.md`. Two new open questions carded: the native beacon
and naming the two directions.

**Everything else caught up:** `what-is-nown.html` (five of eight cards), the figures (roster to
eligibility, the deduction labels, the preview panel), GUARDRAILS, MASTER-DESIGN, VOICE_NOWN (the
mark/ruling vocabulary law), README, CONTRIBUTING (it still licensed contributions CC0/0BSD and called
Nown an arbitration court), nine `wiki/` notes rewritten and three added ([[mark]], [[zero-key-rule]],
[[randomness]]). This changelog's own chronology was out of order and is sorted.

**Build:** `./verify.sh` **GREEN** on every gate. Three PDFs rebuilt (9pp, 23pp, 3pp), `pdfinfo` clean,
Title and Anonymous only. `public/` in sync with its sources.

**Publish, staged and not yet pushed.** The full remote history is archived first, zero-loss, at
`archive/2026-07-30-github-history-pre-reset/nown-mirror.git` (17 commits, every branch, every PR ref).
A 55-file single-commit payload is built and verifies GREEN standing alone. It carries `wrangler.jsonc`,
which lived only on the `cloudflare/workers-autoconfig` branch and never on main, so the Worker config
travels with the code from now on. The force-push itself was blocked by this session's permission layer
and is Niko's to run, which is the standing rule anyway.

## 2026-07-29 — THE PROTOCOL IS A KARMA KEEP: law and whitepaper rebuilt — ⛔ MID-REWRITE, BUILD RED

Four rounds of correction from Niko ended with a protocol much smaller than the one the papers were
written from. **The record holds karma marks and seals. Nothing else, ever.** A dealing is never visible:
not its terms, not its outcomes, not its oracle, not its deadlines, not the evidence, not which two keys
took part. Only the karma result lands. Everything the papers had put on the record beyond that was
invention.

**Rulings folded in (full list in ARCHITECTURE §7, 2026-07-29):** one entry type, a dealing · karma is not
fractionable and has **no limit in either direction**, so a key with more marks down than up carries a
score below zero · the counterparty's karma sets no amount, and **a key at zero confers nothing** is the
whole sybil bound · a karma mark is valid on a **zero-knowledge proof** of a co-signing counterparty who
is not the signer and not at zero, never named · **the quorum is a cooperative** and signing is seating ·
the quorum **call is application layer**, in the reference client · the evidence is an **encrypted package**
opening only for a key called in the round that signed the quorum dealing · **a seal is free text and mints
karma from nothing**, with nothing bounding issuance · **randomness is its own object, never the clock**,
borrowed at launch and native at an unknown threshold · vouching stays retired.

**Retired for one reason, both of them:** Niko's own once-per-pair mint rule and the assistant's geometric
decay per pair. Each needs the protocol to know two keys have dealt before, and it structurally cannot.
*"There is no mechanism to prevent the same keys from dealing and I am not convinced there should be one."*

**Done this session.** `ARCHITECTURE.md` §0 rewritten clean (it had become a palimpsest of dated notes
contradicting each other; the prior text is whole at `legacy/ARCHITECTURE-section0-pre-2026-07-29.md`),
the four rounds logged in §7, and the dead band/rate/percentage model swept from the body ·
**`WHITEPAPER.md` rewritten**, 3,197 words, 13 sections: §4 states what the record holds, §5 is the mark
model with the empty-key bound and the ZK proof, §8 carries the cooperative and the evidence package, §9
makes seals free text that mints, **§11 Randomness is new**, and §8 "The call" folded into §13 where it
belongs · `RESEARCH-NOTES.md` opened as the assistant's working model of record · `ONE-PAGER.md` retired
to `legacy/` (superseded 2026-07-20 text, referenced by nothing, absent from the payload).

**verify.sh: RED, and correctly so.** `compose-article.py` refuses to build because the whitepaper's
sections no longer match the article's, which is the drift guard doing its job. Nothing renders until the
article catches up, so both PDFs are stale. This is expected mid-rewrite, not a fault.

**NOT deployed. NOT rendered. The article is the blocker.**

## 2026-07-28.b — THE SCHEMATIC CLOSES: six mechanisms made constructible

The whitepaper's own bar is that a developer can build the protocol from it. Six mechanisms were named
there without being buildable. Each is now written, and none needed a primitive that does not exist.

1. **The record has seven entry types and no others** — dealing, ruling, seat, ballot, root, seal, voiding
   mark. A dealing entry is written when it opens and carries the two keys, the outcomes, the oracle, the
   quorum's moment, the deadlines, the fee and both signatures, which is what makes the parties public for
   the roster exclusion that keeps them off their own panel.
2. **Registration closes.** Seats open at an unpredictable block, registration runs a fixed span, and the
   panel is whoever holds a seat at that block. There are no late seats, so an even count can only come
   from silence, and the fee can be sized against a number known before the call.
3. **The four spans are terms of the dealing** — the evidence window, the delay before seats open, the
   registration span, and the ballot deadline with its reveal window. They are fixed at creation, carried
   on the entry, and ride in the case preview, so a steward reads them before he bonds and declines a case
   whose windows are too short to read in. The market prices them, rather than a constant nobody has yet
   calibrated.
4. **The tie-break is a beacon.** Rank the opened ballots by the tag each seat registered, take the hash of
   the block that closed the reveal window together with the case, and set aside the ballot at that index.
   No steward chose his own tag, nobody could know the beacon while voting, and every node computes the
   same one. Niko's 2026-07-27 ruling, made computable.
5. **The bond's paths are selected by the verdict with no signer.** The matcher's path opens against the
   opening of a ballot committed to the outcome the verdict named; the fee-poster's path opens after a
   delay. A steward who missed holds an opening that fits nothing and the delay runs out without him. A
   hash lock and a timeout, which every rail already has.
6. **The seal schema is in the paper** — eight fields, with the slug and the payload hash defined and the
   voiding mark named. The figure caption is no longer the only place the fields appear.

**Also this pass:** the negation habit worked down across all three surfaces. Sentences that told the
reader what Nown declines to do were recast to say what it does, and several read better for it: the seal
schema now says a slug carries exactly the weight of the karma behind it rather than that it is not
ownable; the availability clause on the anchoring rule now says what keeps an anchor honest rather than
what would go wrong without it; the DOT pair now says what the two figures read together rather than what
neither reads alone; and key custody now says what a holder does rather than what he must never do.
Sentences carrying three or more negations: whitepaper seven to one, article twenty-two to two.
Whitepaper 3,980 words, 10pp.

## 2026-07-28 — VOUCHING RETIRED, THE QUORUM IS A COOPERATIVE, AND THE LAW FILES CAUGHT UP

Two rulings from Niko, both correcting me, and both of which **delete** machinery rather than add it.

**1. Vouching is not a thing at all.** *"We just deduct or add karma."* No vouch object, no voucher, no
third key drawn into a ruling: a dealing is between its two keys and the ruling moves their karma alone.
The no-endorsement principle of 2026-07-17 now holds by construction, since there is nothing to endorse
with. `wiki/no-endorsement.md` keeps the cut design under a banner. With it went the last open question
about when a voucher's deduction fires, which needed no answer once the object was gone.

**2. The quorum is a cooperative**, which is what his 2026-07-26 construction meant and I had read wrong.
The oracle is all stewards together; that one side makes a dealing with **each steward separately**; every
steward therefore deals with a part of himself, one share in the total size of the quorum, as a member
deals with the cooperative he belongs to. As many dealings as seats, each with two paths fixed when its
steward bonds, each resolving on its own against the same verdict. **There is no joint pot, no threshold,
and nothing signed at settlement.** His construction is carried as a block quote in both papers, on his
instruction; block-quote support was added to both renderers for it.

**What died with the multisig I had invented:** the verdict-versus-settlement collision I had brought him
as a blocker (it had no referent), the majority-of-SEATS verdict, the "composing the bonds into the panel's
side" open problem (card and section deleted, 15 problems to 14), and every "spendable by", "partial
signature" and "majority signs" in the corpus.

**The pre-release scan then found the real damage: the law files, not the papers.** The whitepaper was
clean against all twelve rulings; ARCHITECTURE §0 Quorums contradicted itself inside one numbered item,
§5b carried the reversed verdict rule as its live reference construction, GUARDRAILS carried the dead
multisig as a **standing order telling the next writer to rebuild it**, and MASTER-DESIGN had never been
brought past 2026-07-26. All repaired. The decision log had no entries for 07-27 or 07-28 at all, so a
reader taking it newest-first read the dead rules as current; both days are now logged and the superseded
2026-07-26 sub-rulings carry forward pointers.

**Also:** two published-surface defects (a surviving voucher clause in ARTICLE §7, and the public-panel-size
argument still leaning on the dead multisig) · the quorum-draw figure printed the banned word **prize** in
both SVG and TikZ, so it shipped in the HTML and the PDF; swept to **bounty** everywhere · the whitepaper
gained the **karma deduction rule**, without which karma was not computable from the paper · the roster bar
is now stated as a percentile · seven wiki notes swept and given the cooperative.

Whitepaper 3,426 words, 9pp. Article 21pp. One-pager 3pp. verify GREEN. **NOT deployed.**

## 2026-07-27.c — THREE SURFACES, THREE PRINTS, ONE ENGINE (XeLaTeX)

Niko: *"make all 3 versions printable into nicely xelatex typeset pdf version via the pdf button."*

- **Engine is XeLaTeX.** `nown.latex` gained a fontspec branch under `iftex` (Latin Modern by file name,
  `lmromancaps` for small caps); the pdfTeX branch stays, so the template still builds either way.
- **The one-pager has a print.** `win-to-md.py` extracts what-is-nown.html into markdown at build time, so
  the page stays the single source and its PDF cannot drift from it. New `win` target,
  `public/nown-what-is.pdf`, 3pp. A PDF control was added to its nav, matching the other two surfaces.
- **Metadata still clean and the rebuild byte-identical.** XeLaTeX writes `/Producer` and `/CreationDate`
  after TeX exits, so the build blanks them in place and derives the trailer id from the file's own bytes.
  This is why the PDFs are now version 1.4: under 1.5 the Info dictionary hides inside a compressed object
  stream and cannot be reached without rewriting every xref offset. `pdfinfo` on all three shows Title and
  Author and nothing else.
- **verify.sh gained two sections.** `prints`: all three PDFs exist in root and `public/` and are newer
  than every source they print, and the one-pager's extracted concept count equals the page's. `public
  build`: the three HTML surfaces in `public/` are byte-identical to root and `index.html` matches
  `strip-hold.py` output. That second gate closes a real hole, since nothing but `build-pdf.sh` wrote into
  `public/` and the HTML copies were manual. Both gates were tested RED before being accepted GREEN.
- Whitepaper 10pp, article 22pp, one-pager 3pp. MASTER-DESIGN, DEPLOY-v0.1 and README updated to 13 payload
  files and the new tooling.

## 2026-07-27.b — THE THREE SURFACES GET THEIR LIMITS: whitepaper cut to a schematic

Niko: the one-pager is brass tacks to whet the appetite; the **whitepaper is the technical schematic, facts
and technology and math, no prose, no storytelling, no rhetoric, nothing extra and everything necessary**;
the article is where everything else goes. The roles had blurred and the whitepaper was carrying the
article's job.

**Corrections he flagged.**
- **The timeout is not an outcome of its own.** *"Timeout is not one of the solutions, it is the same
  solution as if the dealing was successful."* A dealing between two keys has THREE polar rulings and no
  fourth: both correct, or one correct and the other not, either way round. A deadline that passes with no
  attestation and no verdict closes it as **both correct**. Who decides is a separate question, and the
  papers no longer run the two together. Swept from every surface.
- **The whitepaper abstract was slop.** Rewritten last, after everything else was settled, in the shape a
  technical abstract takes: the problem, what signatures do and do not answer, the construction, the
  security property, the custody statement.
- **The scope paragraph and the enemies paragraph** were cut from the whitepaper. The scope statement is
  now two clauses instead of three negations in a row; the enemies passage already lived in the article.
- **Saying it three ways.** The record section said "written once and never unwritten", "nothing is edited,
  nothing is deleted, nothing is hidden" and "what a key did is what it did" in six lines. It says it once.

**The whitepaper pass, by the David Rule.** Every sentence that argued rather than specified is gone, and
each one landed in the article, which already carried it or now does: the personal-trust opening, the
worth-is-subjective aside, the how-a-party-played aside, the buyable-authority justification, the
expert-and-marriage worked examples, the wall-clock argument, the DOT commentary, and the closing flourish.
Karma DOT is now stated as arithmetic: k over (a + c). The closing states what the paper described and
stops. 4,231 words to 3,954, and the words that went were the ones doing no work.

**Zero-loss verified:** every passage cut from the whitepaper was checked as present in the article before
the cut was made.

## 2026-07-27 — THIRD PASS: Niko corrects the count, the tie-break goes random, one problem written open

Niko rejected two things I had put in on 2026-07-26.b and named the real open problem behind them.

1. **The verdict is the majority of the BALLOTS OPENED, never of the seats.** *"We cannot compare the vote
   to total seats because that would count empties. We must only consider those who voted."* Reverted on
   every surface.
2. **The panel is ODD, and an even count sets one ballot aside AT RANDOM**, drawn by the same verifiable
   random function that chose the panel. *"It does not matter which one gets dropped. It should be random.
   This is very similar to deciding a tie breaker via coin toss but instead we use the protocol derived
   RNG."* This is better than every named-position rule tried before it, including my own: a named position
   is something a steward can try to land on or avoid, and a draw is nobody's to game.
3. **The frozen-bond case I raised is not a problem.** *"There cannot be a situation where the quorum size
   drops below the minimum threshold."* The second settlement ending I had added is removed, along with the
   no-verdict-returns-every-bond path and the no-growth-after-the-clock rule that hung off it.
4. **What IS open, on his instruction, is guaranteeing enough voluntary voters.** Everything the quorum
   promises rests on the panel never falling below its minimum, seats are voluntary, and nothing makes
   enough competent readers answer. He has no solution and said to write it open. New card in ARTICLE §9
   and a new section in `OPEN-PROBLEMS.md` (fourteen now, fourteen cards, anchors verified both ways).

What survives from the second pass, unchanged: the panel is one side of a dealing and the majority that
produced the verdict signs the settlement; the settlement itself is deterministic, so a conforming client
signs one transaction and no other; forfeits go to the party who posted the fee; panel size is public;
block time is bitcoin's clock and pulse time is Nown's own.

## 2026-07-26.b — 🔬 SECOND PASS: three more rulings, and the vault rebuilt to them — ⛔ LOCAL, NOT DEPLOYED

Niko ruled three more things after the eight below. All three are law in [[ARCHITECTURE]] §0 (Quorums
items 8 and 9) and §6.7, applied to WHITEPAPER.md, ARTICLE.md and ARCHITECTURE.md by one worker and to
everything else by this one.

**A. Panel size is PUBLIC, deliberately, for now.** Niko: *"for now we keep quorum size visible public
information and later consider if it is a problem to be solved."* The count could not be hidden without
machinery the design refuses: a seat is taken by a public bond and a public tagged registration, every
node has to compare those tags to refuse a second seat from one key, and the panel minimum has to be
checkable by everyone or the ballot clock cannot start. It is also load-bearing for ruling C, since the
panel's side of the settlement is a majority of a defined set of keys and there is no defined set without
a number. **What stays hidden is WHO holds the seats**, which is the half that stops coordination and
bribery. The choice is stated as revisitable in a network that exists.

**B. Block time is bitcoin's clock, kept by globally verified proof of work.** There is no other block
time. Nown's own future clock is **PULSE TIME**, never "the pulse clock" and never "block time". The
whitepaper's register bans the word bitcoin, so it describes the clock functionally; the block-time
footnote is back to Niko's verbatim wording.

**C. The steward bond settles on the majority's own signatures.** Niko's construction, and it CLOSES what
§6.11 had logged as open the same day it was opened. The panel is ONE side of a dealing, not a crowd of
separate ones. Every registration carries a one-time key; when the ballot clock starts those keys are the
panel's side of a dealing whose oracle is the verdict the panel itself produces; and that side is
spendable by a MAJORITY of them. Since the verdict is the majority of the opened ballots, the stewards who
produced the verdict are by construction exactly the set that can sign the settlement. They sign it, each
taking his bond and his fixed prize; a misser forfeits his bond to the parties, his seat closes, and he is
never asked, so a missing signature cannot stall anything. No covenant, no custodian, no verdict-attesting
oracle. **Settled. It is never to be presented as open or as a candidate again.**

**The invitations.** `OPEN-PROBLEMS.md` is a root file with twelve sections, one per article problem card,
and every "Work on this problem" link points into it rather than at a GitHub issue tracker (which would
have been empty on day one). All twelve anchors were checked against the twelve headings, both directions,
zero mismatches.

**Files changed this pass** (the papers and the bible belong to the other worker):
- `wiki/pulse-clock.md` → reads **Pulse time**, filename kept so no wikilink breaks; new pointer note
  `wiki/pulse-time.md`. `wiki/block-time.md` rebuilt on ruling B.
- `wiki/quorum.md`, `wiki/steward.md`, `wiki/voting.md`, `wiki/sortition.md`, `wiki/escrow.md` — the
  "does not know how many sit" line is gone from all of them, replaced by the public count with hidden
  holders, and each carries the one-side-of-a-dealing settlement. `wiki/nown.md` relabeled and linked to
  [[OPEN-PROBLEMS]].
- `what-is-nown.html` Quorums card (+ the `public/` copy, synced): the count is public, the holders are
  not, and the panel's own majority signs the settlement.
- `MASTER-DESIGN.md` §3 (the WP footnote note, the card links, the card list, the timekeeping block, two
  new locked calls) + decision log 2026-07-26.b. `GUARDRAILS.md` §3 (where the open problems live, the
  closed bond question, the clocks) and the stale karma-density bullet marked superseded in place.
  `README.md` (the honest-status list, and no more "links a GitHub issue"). `DEPLOY-v0.1.md` (anchor
  check). `TODO.md` ☀️. `PIPELINE.md` (DONE + PAST entries for all four cuts). `MEETING-CHRONICLE.md`.
  `nown-protocol-overview.md` carries a historical banner: it is Niko's authored input, not a live
  surface, and §0 wins.

Nothing deleted anywhere. Not committed, not deployed.

## 2026-07-26.b — SECOND PASS: three rulings, and the settlement written out in full

**Niko's three rulings.** (1) **Panel size is public, deliberately, for now**: *"later consider if it is a
problem to be solved."* (2) **Block time is bitcoin's clock**, kept by globally verified proof of work;
there is no other block time, so his footnote sentence is restored verbatim, and Nown's own future clock is
named **pulse time** on every surface. (3) **The steward bond settles on the majority's own signatures**,
his construction: the panel is ONE side of a dealing, the registered one-time keys are that side, the side
is spendable by a majority of them, and the verdict is what that same majority chose. This CLOSED the
bond-binding problem logged hours earlier.

**Writing it out honestly took five more corrections, four of them found by an adversarial pass over my own
draft.** The construction is sound; my write-up of it was not.
- **The verdict must be a majority of the SEATS, not of the ballots opened.** Otherwise the deciding set
  and the signing set come apart: nine seats, five opened, three agreeing gives a verdict backed by three
  signatures against a side needing five, and the money cannot move at all. Count from the seats and they
  are the same set by definition. Silence therefore withholds from every outcome. **The odd-panel
  machinery is retired entirely** (both versions of it): two outcomes cannot both hold a majority of the
  same seats, so nothing can tie.
- **The panel does not grow once the ballot clock has started.** A seat added after the first ballots
  opened would commit against a readable tally, which is the attack sealing exists to close, and it would
  also change the spending condition of bonds already posted. A case is sized before the call, the
  qualification threshold relaxes until the seats fill, and a call that never fills lapses to the timeout
  outcome.
- **"Exactly the set that can sign" was a false biconditional.** A threshold admits any majority, so on a
  six-to-three verdict the three dissenters plus two defectors also qualify. Corrected to the true claim:
  the verdict majority is always numerous enough to sign. The weight now sits where it belongs, on **what**
  the signature may say: one settlement follows deterministically from the verdict and from figures fixed
  before the clock, every client derives the same transaction, and a conforming client signs that one. A
  majority that signs another is the same majority that could already have ruled the case any way it
  liked, priced by the same capture arithmetic, and for the smaller prize. Said plainly rather than implied
  away.
- **The panel's side needed its own ending.** With no majority, nobody can sign, and every bond would have
  frozen. The side now commits, when it is fixed, to a second path: at a stated block every seat takes its
  own bond back needing nobody else and the fee returns whole. That is what a case with no verdict resolves
  to, and it is what stops one matcher going dark from freezing the money.
- **The forfeits have one payee, named.** A misser's bond goes to the party who posted the fee, so a
  careless panel cheapens the judgment for the man who paid for it rather than enriching the stewards who
  read.
- **What the construction discloses is now stated exactly.** The seat count is public, the ballots are
  public once opened, and the settlement names which seats signed, so how every seat voted is permanent
  public record. None of it is about a person: a seat is a one-time key used once and never again. The
  design protects the identity of the steward completely. It never promised a secret ballot, and the papers
  no longer imply one.

**Also:** every "Work on this problem" card now links to its own section of the new root file
**`OPEN-PROBLEMS.md`** (thirteen sections, thirteen cards, every anchor verified both ways), so a day-one
reader lands on the exact problem instead of an empty issue tracker. One genuinely unspecified step was
added there rather than glossed: composing the bonds into the panel's side, per rail, between registration
and the seats filling. Vault swept: eleven wiki notes, MASTER-DESIGN, README, GUARDRAILS, CLAUDE.md,
what-is-nown and `nown-protocol-overview.md` all reconciled to the three rulings.

**NOT deployed.** Niko's read, then his word.

## 2026-07-26 — 🔬 PRE-PUBLISH REVIEW: eight protocol rulings, both papers rebuilt — ⛔ BUILT, NOT DEPLOYED

A full adversarial read of every surface (110 flagged items, filed in `archive/2026-07-26-review/`) went
to Niko item by item. He answered all of them and approved eight protocol changes. Both papers were
rebuilt to them, not patched.

**The eight rulings.**
1. **No staked standing.** Karma is never staked, escrowed or transferred, and the phrase leaves the
   corpus. A correct ruling **adds an amount fixed from the OTHER key's karma band** (a key with no karma
   confers none, so two empty keys add nothing to each other: the sybil bound survives with nothing
   staked). An incorrect ruling **writes a permanent mark and deducts a fixed share of the failing key's
   OWN karma**, so the established lose more and a newcomer's cost is the mark. Niko kept the name karma
   and rejected "notch" as protocol vocabulary. Sizing the deduction by the failing key rather than the
   counterparty is the form that gives him the raised stakes he asked for without making it costless to
   fail a newcomer.
2. **One dealing type, money voluntary, fee posted at creation.** Certifications, quorum seats and node
   service stop being species. The fee is posted by whoever opens a dealing; unused it returns, used it
   pays the panel, and where money rides the loser reimburses it. This is what pays a panel asked to
   ratify a marriage or a degree, which the old loser's-deposit rule could not: on the affirm path there
   was no loser and no deposit, so every ratification panel worked for a share of zero.
3. **No middle state.** Every dealing ends in one of the two outcomes it fixed, one of which is the
   timeout outcome. **"Unresolved" is banished** from the protocol and from every surface.
4. **The quorum package.** Fixed prize instead of a share of a pool · forfeited bonds to the parties ·
   ballots committed then opened after the deadline · n blocks to answer or forfeit · seats opening at an
   unpredictable block · the roster for a case excludes the parties. Together: every payout path is
   expressible in signatures that exist before the vote (the share-of-pool formula was not, which
   [[EDITORIAL-WP]] Q4 recorded on 2026-07-22 and nobody applied), the copy-the-running-count strategy is
   dead, and "a panel of strangers" is a fact about the roster rather than a hope.
5. **A seat pays money, never karma.** Crediting karma to a steward writes a public event naming a man as
   a member of a panel, which the anonymity hard rule forbids; the two rulings could not both hold. The
   seat now settles in money alone and writes nothing to his key. A key that wants its service known
   affixes a **steward seal**, which names no case. New law with it: **consent and consequence** governs
   everything written to a key (Niko's words).
6. **The verdict is enforced by consequence, not cryptography.** The adaptor-secret escrow is dropped: an
   adaptor point fixed at funding needs someone who knows the value behind it, and at funding the panel
   does not exist. Signing the ruled path is the last act of the dealing, and refusing is a failed dealing.
7. **Capture priced honestly.** The pool is the roster, never "the network". Seats are voluntary, so the
   claim is stated over the **answering** population, and the papers carry the bound
   `n >= ln(1/q) / (2(1/2 - p)^2)` in place of the false "only likely once he owns a majority share".
8. **A denied certification marks the issuer alone** (Niko's call), with the cost stated openly.

**New whitepaper section §8 "The call"** (+ new `quorum-call` figure), because every property the quorum
claims is bought in how the panel assembles: the roster and its bar, the preview, an evidence window that
closes on its own block, seats opening unpredictably, private VRF qualification, and a **linkable** ring
signature so one-seat-per-key is enforced rather than assumed. Papers are now 13 sections.

**Also landed:** the record's **agreement rule** (the fingerprint committed first is the record for its
interval, ties by lower value) — tamper evidence was solved, agreement was never stated · **key loss is
final**, with seed-phrase care, in both papers · a key sale hands over control and cannot remove it ·
**DOT reads score ÷ (age + a settling constant)** at the application layer, with the arithmetic in the
article (plain score ÷ age divides by zero at first appearance and is maximal at birth) · the article
opens on Niko's own paragraph · "drawn" swept from the figures · two em dashes removed from the
whitepaper PDF (they shipped inside a figure that `verify.sh` never scanned).

**Five source corrections.** The FBI IC3 figure was wrong by roughly ten times: Confidence/Romance is
$672,009,052, and the $5.8B in the old reference is Cryptocurrency Investment, a category the report
never calls "relationship investment" · the $152bn fake-review figure is CHEQ's own study with Prof.
Cavazos, not the World Economic Forum's · the CFPB credit-invisibles figures were formally corrected by
the CFPB in June 2025 · the DOJ release carries the 7,600 diplomas but no pass-rate figure, so that
clause is gone · **Chronicle's title was wrong in both papers** (it is *Chronicle: Bringing Trust and
Accountability to the Web*) and its receipt was misdescribed as naming a root it cannot name, since the
batch does not exist yet. All checked against primaries.

**Repo hygiene:** `LICENSE` created at root (the day-one publish would have shipped a public-domain
project with no license file) · dead lander CSS removed · the OG card slimmed · `verify.sh` gained the
gates that would have caught the em dashes, the orphan figure and the banned words · eleven wiki notes,
`README.md`, `MASTER-DESIGN.md` and `CLAUDE.md` reconciled to current law.

**Final adversarial gate (four lenses over the rebuilt papers): 48 findings, all applied.** Four blockers
among them, and two were mine from this same session:
- **Panel size cannot be hidden, and the papers now say so.** Niko asked for it (#19). Seats are taken by
  public bonds and public tagged registrations, every node must see the tags to refuse a second seat from
  one key, and the panel minimum must be publicly evaluable for the ballot clock to start. So the seat
  count is readable as seats fill. What is hidden, and what the security argument actually rests on, is
  WHO holds them. Stated rather than claimed away, and flagged in ARCHITECTURE §0 Quorums (8).
- **A timeout outcome can carry a mark.** The article still said "nobody is marked by default", which was
  true under the old "unresolved" state and is false under ruling 3: the timeout outcome is one of the
  dealing's two polar outcomes, so it can mark a party. Corrected.
- **The seat-open block was predictable.** "Derived from the case itself" is computable by anyone the
  moment the case is public. It is now fixed by the case together with the hash of a block after the call.
- **Registration proved membership, not qualification.** A ring signature over the roster says nothing
  about the private VRF value, so any roster member could sit. The registration now carries a proof that
  the value fell below the threshold.
Also: the **linkable ring signature's tag is scoped to the ring** in the cited scheme, not to a case, so
two seats by one key across two cases on an unchanged roster would link; the case identifier has to be
bound into the tag, and both papers now say so. The **fee must cover the largest panel a case may call**,
or widening a stalled call leaves the extra seats unpaid. The **first-anchored root rule needed an
availability clause**, or anyone who can pay to anchor could win an interval with a fingerprint of bytes
nobody holds. The **CFPB sentence** was still stronger than its corrected source. Five Cardinal Sins, two
fourth-wall breaks and five announcer sentences that crept into the new material, all cut.

## [2026-07-25.b] — Niko's release answers applied 🚧 LOCAL (ready for v0.1, NOT deployed)

Niko approved all 10 fix-list items and all 5 flags. Applied:
- **DOT = score ÷ age is final** ("use the sound math") and confirmed on every surface, incl. the site
  (the lander doesn't discuss it; what-is-nown carries the score/age wording in the application-layer card).
- **Ratification outcomes settled**: a certification fixes two pre-agreed outcomes, affirm and deny, and the
  panel picks one; there is no third "decline" state; a lapse (unanswered call) is separate. The plain
  figure (karma-flow-plain) is redrawn to show affirm / deny / lapse; WP §6 and article §6 rewritten.
- **"Called," not "drawn"** everywhere (Niko: a called steward may decline) — WP, article, footnotes, and
  the quorum-draw figure aria all swept.
- **Inline references**: a `[cite:N]` build feature renders bracketed [N] citation links (distinct from the
  term-note superscripts). WP anchors Sybil/pseudonyms/VRF/DLC at their use points; the article anchors
  FROST, Chronicle, and all five empirical stats (which the register requires sourced).
- verify GREEN, PDFs 8pp/16pp, page→PDF routing intact. Snapshot: archive/2026-07-25-v0.1-payload/.

## [2026-07-25] — Final pre-release scan: 42 defects killed, DOT formula corrected, favicon + OG card 🚧 LOCAL (ready for v0.1, NOT deployed)

A 6-lens adversarial scan (redundancy, logic, missing data, slop, site, cross-surface; 58 raw findings, 42
confirmed after adversarial verification) over every surface, all fixed this session. Full list in
ARCHITECTURE decision log 2026-07-25.
- **Karma DOT formula unified to score ÷ age** (the whitepaper already said so in three places; the article
  and the figure had drifted to area-under-the-curve ÷ span, which is mathematically inconsistent with the
  idle-erodes property). The karma-dot figure is redrawn to the new reading: the slope of the chord from the
  origin to a key's score today, which idle flattens. ARCHITECTURE §2 corrected, AWAITING Niko's veto.
- **Logic/consistency**: gate + DOT bullets moved to the application-layer block on what-is-nown (they sat
  in the Oracles/Karma cards against §0); the quorum's two moments unified (WP §7 had listed three); WP §8
  evidence sequencing aligned to call-then-close; "unresolved mark" → "unresolved" (a lapse writes no mark);
  "Authenticity is why…" → "Judgment is why…"; "startable without a handout" narrowed to the sybil defense;
  the genesis-convention clause cut from the solutions-only WP.
- **Missing data**: a vouch defined on the WP surface; a fingerprint/tamper-evidence sentence added to WP
  §11 (clock-neutral); the voiding-mark expiry mechanism landed in the article §9; adaptor, saturated
  standing, class, and weight band glossed; the quorum-draw figure relabeled "fee from the loser's deposit."
- **Redundancy**: hiring/degree/loan use-cards de-duplicated against their sections; §2 PGT triad and §5/§7
  echoes trimmed.
- **Assets**: new favicon set (favicon.ico/16/32/192 + apple-touch-icon, from nown favicons/) and a
  universal Open Graph card (nown-og.png, 1956x1016) wired into all three shells and copied to public/.
- **PDF routing verified**: the whitepaper page's PDF button serves nown-whitepaper.pdf, the article page's
  serves nown-article.pdf; what-is-nown is a landing page with no PDF button. Both PDFs rebuild flawless
  LaTeX (8pp / 16pp) with the redrawn TikZ figures.
- verify GREEN. public/ synced (the local deployable build). NOT pushed; v0.1 is Niko's word.

## [2026-07-24.c] — Final WP pass: DOT to the app layer, gates are not oracles, dealing modes, clean figures, "Dive deeper" 🚧 LOCAL (NOT deployed)

Niko's final whitepaper corrections, executed across every surface (ARCHITECTURE §0 amended on his say-so,
decision log 2026-07-24.c):
- **No Karma DOT section.** Both papers renumber to 12 sections; DOT is named in the application layer as
  the example of a metric computable from the record, karma-dot figure kept there; cut from the WP abstract.
- **Two oracles only**: attestation (the parties agreeing) and the quorum. Reading karma or any record
  metric is an application-layer GATE, an oracle only figuratively; removed from the abstract, the Oracles
  section, the oracle footnote, the figures, and the what-is-nown card. The article's §12 carries the gate
  contemplation (hiring, access, the rare karma-triggered payout).
- **The quorum's moment is a setup term**: called on dispute, or at creation to ratify. A certification is
  ratified in advance: affirmed = seal affixed, both correct; a lapsed call = unresolved, no seal, no marks
  (a lapse is not a ruling, so the polar law holds). Open, in the article: whether a seated panel may
  DECLINE, and what a decline writes.
- **The two dealing figures now differ**: karma-flow-plain redrawn as the two modes (parties only / quorum
  from the start, with the ratification endings); karma-flow-money keeps the escrow flow.
- **quorum-flow redrawn from scratch** (the crammed version condemned): six numbered stages, block time at
  the START of the axis, close block + deadline ticks, all annotations cut to prose. Old figure →
  legacy/figures-quorum-flow-v1/.
- **Article restructured**: each section = one short content intro (never meta) + a "Dive deeper"
  disclosure; the full WP-text injection dropped (the cutoff was unclear). Named simply the
  **Collaborative research paper** everywhere; the abstract's meta line cut.
- Steward-pay bonus framing (2026-07-24.b) carried through. verify GREEN, public/ synced, PDFs 8pp + 16pp.

## [2026-07-24.b] — Steward-pay wording corrected + figure zoom viewer 🚧 LOCAL (NOT deployed)

Niko's corrections on the first pass, both executed:
- **Forfeited bonds DO pay the matchers** — as a bonus on top of the loser's-stake fee, never the whole
  wage. WP abstract, quorum-draw caption, article §9 arithmetic ("the fee is the wage and the pool is a
  bonus on top"), and ARCHITECTURE §6.6 all aligned; the earlier "paid by the party it rules against"
  over-correction reverted.
- **Figure zoom, industry standard.** Figures stay landscape; the shell's static lightbox replaced with a
  real viewer shared by both papers: tap/click any figure to open it full-screen (solid paper backdrop,
  caption + minus/plus/percent/close pills), drag to pan, pinch to zoom (pointer-event based), scroll-wheel
  zoom at the cursor, double-tap/double-click to toggle 2.6x, Esc or close to exit, 1x-8x range, vector-
  crisp at any depth, body scroll locked while open, "enlarge" affordance always visible on touch. Verified
  in-browser at 390px: open, zoom to 210%, pan, reset, close.

## [2026-07-24] — Article rebuilt: WP-mirrored structure, Niko's 22 flags closed 🚧 LOCAL (NOT deployed)

Niko flagged slop, hallucination, and announcer bias across 22 screenshots and ordered the article rebuilt
section by section against the locked WP and ARCHITECTURE. Full ruling list in ARCHITECTURE decision log
2026-07-24; the full pre-rework article is archived (archive/2026-07-24-article-rework/, zero-loss, PIPELINE
PAST entries per cut).
- **Structure**: the article now mirrors the whitepaper's 13 sections exactly. Each section = the WP text as
  intro + a "Let's explore more" disclosure with that section's reasoning, uses, and problem cards. New
  `compose-article.py` injects the WP text and footnote definitions at build time (both HTML and PDF), so
  the two surfaces cannot drift; section titles are asserted 1:1 or the build fails.
- **WP targeted edits on Niko's orders**: block-time footnote = his sentence verbatim; §12 two-layer node
  scheme cut (not in spec); §8+§13 fork mentions cut (forks live in exactly one place, article §8 explore);
  closer rebuilt ("The whole of the protocol is one exchange, repeated..."); abstract + quorum-draw caption
  aligned to fee-is-the-wage law (forfeits are a windfall, never the wage; logged law-consistency fix).
- **Figures**: karma-flow split into karma-flow-plain (§7) and karma-flow-money (§9; oracle = attestation or
  a quorum, karma-reading fringe case named in article §8 only), both mobile-first (420-wide, legible with
  no zoom), permanence stated once at the top; old figure → legacy/figures-karma-flow-v1/. Font bump across
  the six older SVGs; quorum-flow.tikz print label collision fixed.
- **Renderer bugs fixed**: the duplicate closing block (section regex swallowed ## Closing) and the literal
  &nbsp; in the closing links (now a middot).
- **Content rulings executed**: seal cap abolished on both sides (incentive frame; "a cap would be a policy
  doing an incentive's work"); genesis reframed as a LAUNCH problem (beacon-node candidate + per-key
  injection, open math = no early advantage); node storage stated as an open incentive problem with the
  hybrid demoted to labeled candidate; default-metrics card removed (not a problem); pulse-clock problem
  restated plainly (a native decentralized way to keep time, replacing the timechain dependency).
- **Verification**: 59-agent adversarial workflow (7 finder dimensions + per-finding refuters) confirmed 31
  violations (cardinal-sin scaffolds, announcer bias, empty behavioral absolutes, an arithmetic
  contradiction in steward pay, account/record term drift); all 31 fixed, 21 false positives refuted.
  verify.sh GREEN; mobile check at 390px in a real browser (dropdowns, figures, closer, links).
- Preview: `python3 -m http.server 8750 --directory public` → http://localhost:8750/nown-article.html

## [2026-07-23.d] — Chronicle crossover + reference client; article finalized (24 sections) 🚧 LOCAL (NOT deployed)

- **MEETING-CHRONICLE.md**: one-pager for the Luka meeting (frame, talking points led by the consent
  divergence and sacrifice-vs-skin-in-the-game, overlaps, differences, trades, offers).
- **ARTICLE §21 Nown and Chronicle**: impression/consequence layers, the subject-naming convention,
  ground truth for his algorithms, contested subjects to drawn panels, receipts credited.
- **ARTICLE §22 The reference client**: the minimum useful product, eight capabilities, and a
  non-normative mono-source-discount reference view.
- **Receipts** woven into §16 as design under work + ARCHITECTURE §5b entry.
- **Article-wide sweep to the vocabulary law and deduction mechanics** (49 replacements): no
  honest/dishonest, no karma staking/burning; §9 retitled "Deductions and vouching", §10 "The verdict";
  karma-flow + quorum-flow figures added to §9/§13; engine framing in §20. One law-consistency fix on the
  locked WP (§12 node pledge → deduction), logged.
- verify GREEN. Article 24 sections, ~13k words, 20+pp PDF. **Awaiting Niko's final article pass; then
  GitHub wipe + 0.1 publish on his word only.**

## [2026-07-23.c] — WP reading batch: vocabulary law, deduction mechanics, renderer bug, two figures redrawn 🚧 LOCAL (NOT deployed)

Niko's WP read-through, all fixes in; lander + what-is-nown + WP are LOCKED after this batch.
- **Renderer bug (the §8/§11 garbling)**: the footnote-anchor regex ate up to three words before every
  marker ("a bar. A quorum" → "quorum"; "measured against block time" → "block time"). Fixed in both
  renderers; relative links now render as anchors (the closing's article link was printing as raw markdown).
- **Vocabulary law** (→ §0, VOICE, verify.sh gate): honest/dishonest, good/bad, virtuous/malicious,
  true/false (outside boolean) banned; winners/losers, correct/incorrect everywhere. WP purged.
- **Deduction mechanics** (→ §0, WP, cards): karma is never staked/escrowed/burned; correct adds,
  incorrect writes a permanent mark + deduction; vouchers take the deduction too. Rulings are POLAR
  (both correct, or one correct one incorrect); both-fail cannot exist.
- **karma-flow figure redrawn**: three phases (escrow funding → oracle → the three polar outcomes),
  deposit movement per phase, karma as +/− record events. **quorum-flow figure NEW**: six-stage
  arbitration timeline on the block-time axis (open → disagreement → call → evidence window/close block →
  secret ballots/deadline → settlement).
- WP §5 total/density paragraph made verifiable-only (speculation moved to the article's ledger);
  "There is no banking a key" cut; §1 "extends the personal mechanism of trust to stranger scale";
  §8 oracle paragraphs rewritten coherently; §9 capture logic rewritten (majority share of the pool);
  §9 gains the evidence window; §10 seal expiry = permanent voiding mark (timed dealing signed at
  sealing); §13 applications cut to a blink; block time + all five footnotes rewritten as definitions;
  closing names the article "a collaborative living research paper".
- Mobile nav: smaller no-wrap type on all three shells (the two-line What-is-Nown item).
- verify GREEN (now 4 gates incl. the loaded-word grep). Chronicle read; findings list to Niko, no changes.

## [2026-07-23.b] — seven brainstorm rulings executed across every surface 🚧 LOCAL (NOT deployed)

Niko ruled on the seven brainstorms; plan A-G executed in one session. ARCHITECTURE §0/§2/§5b/§6 updated
with a decision-log entry; both papers, what-is-nown, VOICE, and six wiki notes aligned.
- **Karma never declines with time** — only recorded events move the score; DOT alone carries time. The
  veteran-vs-sprinter two-axis reading added to ARTICLE §6.
- **Asymmetric mint** (karma-flow radiation restored): each side bounded by the OTHER's stake; empty rings
  mint exactly zero; newcomers climb through proven counterparties; t=0 = genesis convention; reputation-
  lending priced as a visible mono-source market, sims open. P01 abstract amended accordingly.
- **Silence in attestation is a context term**, visible per-dealing on the record.
- **Two-phase clock**: native pulse in shadow from genesis, deterministic saturation switchover, one-way
  with checkpoint, community-revisable.
- **Quorum economics reworked**: percentage fee of the stake, carved from the loser's deposit per
  pre-signed outcome; the CALL precedes the dispute (no panel = pre-signed timeout, record unresolved);
  small-stake impunity stated openly; mutual karma-marking after a failed call = under discussion
  (ARTICLE §12 + §21 card).
- **Seal schema**: fixed-shape entry, subject countersigns, payload hash off-record, capped opaque slug;
  semantics application-side (ARTICLE §14 technical passage).
- **Closing links restored** (WP: article + GitHub) and the VOICE exception written: his order outranks
  the cross-reference rule.
- verify GREEN. Local preview only; NO deploy without his word.

## [2026-07-23.a] — rulings folded in: Voting, carousels, pulse clock, slugs; final pass 🚧 LOCAL (NOT deployed)

The ten-question discussion became structure (the answers were NEVER law; ARCHITECTURE §5b holds them as
reference constructions under discussion, §6 holds only the genuinely open).
- **Hard rules into §4** (Niko): the steward is never identifiable in any context; Nown owns no escrow
  (any service implements the verdict; the 2-of-2 is the reference construction); **a quorum seat is a
  dealing** (matching mints bounded by the bond, wrong or silent = failed dealing, bond to the winners,
  the burn is the slash); silence forfeits exactly as error.
- **ARTICLE rebuilt to 22 sections**: new §13 Voting (ring signatures explained, one-time payout keys,
  case-scoped nullifiers, the odd rule: even count drops the first-registered ballot, minimum panel from
  case weight, client-as-oracle settlement); slugs woven into §14 (emergent taxonomy, filters, specialist
  panels as application layer); the pulse clock woven into §15 (record roots as ticks, VDF floor,
  standing-weighted pulse, gaming analysis); §20 Uses = ten-card carousel; §21 Work on these problems =
  twelve-card dissection carousel, each card linking an issue (simulations will use the same format).
- **Carousel machinery**: CAROUSEL/CARD markers in the md; scroll-snap rail with thin scrollbar in HTML;
  framed minipages in the PDF. One source, three renders.
- **WP additions (settled only)**: the two-path escrow reference construction, escrow-agnosticism, the
  one-time steward key + never-identifiable rule, seat-as-a-dealing. 8pp.
- **Wiki**: [[voting]], [[pulse-clock]], [[seal-slug]] + hub links. MASTER-DESIGN §3 map updated.
- verify GREEN. WP 8pp / 13 sections, article 19pp / 22 sections. **Nothing deployed.**

## [2026-07-22.d] — first-principles restructure: one spine, WP as the build spec, PGT, print engine rebuilt 🚧 LOCAL (NOT deployed)

Niko's structural pass. Both papers rebuilt on one spine (axioms, principles, architecture, the build,
the application layer); nothing deleted, everything cut landed in its section the same session.
- **WHITEPAPER rebuilt to 14 sections, 3,336 words** — the barebones build spec: a reader can build the
  protocol from it alone, and nothing else is in it. New order: Trust between strangers · Pretty Good
  Trust · Keys · The record · Karma · Karma DOT · Dealings · Oracles · Quorums · Seals · Block time ·
  Nodes · The application layer · Open problems.
- **ARTICLE rebuilt to 20 sections** on the same spine, carrying the reasoning, the economics, the
  objections, and the depth the paper defers. Simulations stay post-0.1.
- **"The keeper is the flaw" retired** as a title (clumsy, negative). §1 is Trust between strangers in both.
- **Pretty Good Trust is now a section** — tamper-proofing is not a problem Nown claims to solve, and
  every hedge saying it was "not yet fully solved" is gone. Nown supplies the attainable, is impartial,
  and is open to anyone regardless of method or motive.
- **Dispute resolution demoted** out of the protocol body into the application layer (Niko: needing trust
  between strangers does not imply a dispute). No use case is promoted over another anywhere.
- **"What it is for" dissolved** in both papers; what-is-nown.html is that page. Its four vignettes were
  redistributed, not dropped (see [[PIPELINE]] PAST).
- **Karma vs Karma DOT fixed** — karma is the key's score; DOT is that score divided by time alive. The
  article's old trailing-window definition contradicted DOT and is gone. The raw total keeps one stated
  use: sizing exposure.
- **Timekeeping decoupled from any single network** — nothing is "anchored" anywhere; block time gets a
  one-paragraph footnote in both papers; the dependence on an outside clock is now an open problem in
  both, with the candidate classes (proof-of-work chain, threshold beacon, verifiable delay function)
  weighed in ARTICLE §14. [[ARCHITECTURE]] §0 and §6.10 updated to match.
- **Seals became a section in both papers, with a new figure** (`figures/seals.svg` + `.tikz`): an expert
  issuing a certification under his own staked standing, and a quorum ratifying a marriage onto both keys.
- **ARCHITECTURE §0 reordered** on Niko's ruling: the record now precedes karma, because karma is computed
  from the record. what-is-nown.html cards follow the same order.
- **Print engine rebuilt (the PDF had been shipping figure-less).** The `FIGURE <id> :: <caption>` marker
  in the prose is now the only place a figure is declared; inject-figures.py resolves it to
  `figures/<id>.svg` for the page and `figures/<id>.tikz` for the print, and a marker missing a twin
  fails the build. Five TikZ figures authored and compile-verified for the paper, one more for the
  article. `build-pdf.sh [whitepaper|article|all]`; the article gained its own typeset PDF (15pp) and its
  Print button now opens that artifact instead of the browser dialog. Zero cost per reader print.
- **Removed from the whitepaper:** the title-block declaration row (Public domain, Open protocol, No
  token, No company, No owner). The three-word footer carries it.
- **The whitepaper carries solutions only** (Niko, same day): its Open problems section is gone, and so is
  the block-time paragraph that called the external clock unfinished work. WP is 13 sections, facts and
  mechanism, no hedge and no invitation to debate. All nine open problems live in ARTICLE §19, which now
  carries the "Work on this problem" links (the article renderer gained markdown-link support for them).
- **Vault reconciled (Niko opened the graph and found five protocols in it).** `archive/`, `legacy/`,
  `backups/`, `build/`, `raw/`, `public/` are now excluded from the Obsidian index via `.obsidian/app.json`,
  so the duplicate nodes (five `karma.md`, four `MASTER-DESIGN.md`, and the rest of the snapshots) are gone
  from the graph without a single file being deleted. Graph colors group law, papers, wiki, and ledgers.
  Four notes describing cut machinery moved to `legacy/wiki-superseded/`. Twelve notes written to the
  current protocol: `nown` (the hub), `key`, `the-record`, `karma`, `karma-dot`, `dealing`, `oracle`,
  `seal`, `block-time`, `node`, `application-layer`, `pretty-good-trust`. Seven surviving notes carry a
  reconciliation banner stating the current shape.
- **`VOICE_NOWN.md` written** and wired into `CLAUDE.md` step 2 + `GUARDRAILS.md` §1: the vault voice file
  the FSP masters route to, built from `VOICE_WOW` + `VOICE_WLD` + `STYLE_GUIDE_WOW` and narrowed to Nown.
  Register: neutral, mature, scientific, not polemic, not complaining, not ideological, solutions not
  issues. Carries the page roles, the source-fidelity law (§0's wording IS the text), locked vocabulary,
  mechanics, and the wince list.
- **Ten construction questions answered and folded into the law** ([[EDITORIAL-WP]] carries the map).
  Five were undefined and are now decisions: the no-verdict outcome (dealing recorded **unresolved**, all
  bonds returned), the case file's close (Merkle root at the close block), what a verdict writes (including
  that steward karma is for service, never for matching), rail reorganizations (deadlines in confirmed
  blocks at depth d; the record does not fork when the rail does), and steward unlinkability (VRF output as
  a case-scoped nullifier). Three are proposed constructions: adaptor secrets for the settlement path, PVSS
  to the roster for the authorization, and self-funded bonds with precommitted paths.
- **MONEY CORRECTION:** the article's steward payout formula `pay = b + ((n - m) b + f) / m` was not
  implementable. Splitting a pool among a set that does not exist when the paths are precommitted needs
  covenants the rail lacks. Replaced by a fixed prize P per matcher with the residue returning to the
  parties, and the article now explains why the elegant rule fails.
- verify.sh **GREEN**. WP 7pp / 13 sections, article 15pp / 20 sections, public/ synced. **Nothing deployed.**

## [2026-07-22.c] — final correction pass: lander + what-is-nown to spec, footers, new background, WP/article reassessed 🚧 LOCAL (NOT deployed)

Executed Niko's precise correction list (his "last warning"). All local, verify GREEN, nothing deployed. Previewed in-browser (dark + light).
- **Lander (nown-site.html):** hero swapped to "Portable trust between strangers. / A shared trust layer no one owns." ("no one owns" in gold); redundant sub line cut; hero + buttons CENTERED; veil re-centered to match.
- **Animated background replaced** (Niko disliked the old one): the random-quorum-sortition canvas → **"the record"** — a faint, always-visible warm lattice of keys (each with a standing), with block-time sweeping left→right, minting fresh karma on the keys it passes, which decays to a permanent faint mark. Calm, directional, protocol-true; visible on both themes; reduced-motion static.
- **what-is-nown.html rebuilt to SPEC** from `nown-protocol-overview.md` / [[ARCHITECTURE]] §0: all 8 concepts reproduced VERBATIM (Keys/Karma/Dealings/Oracles/Quorums/Seals/The record/The application layer). Fixed the thing Niko was angriest about: the public key is "the account others know and the anchor for its record," NOT "your name." Lede de-jargoned → "Built from eight simple concepts"; the fluff CTA ("That is the whole of it…") deleted.
- **Footers, every page → one centered row where the three declaration words ARE the links:** PUBLIC DOMAIN→unlicense.org, OPEN PROTOCOL→github, NO COMPANY→mailto:hello@nown.to. Applied to nown-site.html, what-is-nown.html, and the whitepaper shell (flows to the article on rebuild). All centered.
- **WP + article reassessed** (Niko: "make sure I won't be disappointed"):
  - ARTICLE §2: "The public half is the name everyone sees" → corrected (not a name, not proof of identity; a name may be appended, never by default; "Nown asks who a stranger is far less than whether he will deliver"). Direct violation of Niko's correction, now fixed.
  - ARTICLE §4: cut a paragraph restating the proven/unknown-stake asymmetry already made one paragraph above.
  - Citations checked vs the earlier source-hunter audit: Dover/Chronicle is REAL (Niko's friend's complementary protocol, his call to keep); PGP/Zimmermann refs source-verified. No cuts.
  - nown-article.html rebuilt (17 §, 15 refs); nown-whitepaper.html footer hand-fixed.
- **Standing orders written — GUARDRAILS §0a** (Niko's "last warning"): write to spec from his source, never adlib/"improve"; load+use the named skills every time; cut all non-load-bearing fluff; TRUST not identity (public key is not a name); do exactly what is asked, as literal spec.
- **Single-source identity reframe:** removed stale "public key = identity" from ARCHITECTURE §key, MASTER-DESIGN (×2), GUARDRAILS §2 — all now "the visible account / record-anchor, not a name or identity." Historical CHANGELOG entries left untouched (zero-loss).
- **public/ rebuilt & synced:** index via strip-hold; whitepaper/article/what-is-nown copied. **verify.sh GREEN.** PDF NOT rebuilt (WHITEPAPER.md unchanged this pass). Nothing deployed — awaits Niko's word.

## [2026-07-22.b] — last pass before publish: ZK removed (was made-up), site rebuilt around the flow 🚧 LOCAL (NOT deployed)

- **ZK "Proving without showing" DELETED from both papers** (Niko: made-up, logic holes). The record is
  PUBLIC and immutable; there is no secret-revealing. You seal what you want to your key; a browser filters
  the view, but nothing filters the record. Ref (Groth-Kohlweiss one-out-of-many) removed. This contradicted
  the canonical §0 (public record) and is now consistent.
- **New article ending §17 "Genuine trust"** (Niko's words, his voice): trust grows not from a perfect key
  but a genuine one, fallible and human; "a record that showed only triumphs would be a brochure, and no one
  trusts a brochure." Article now ends here.
- **"What is Nown?" promoted to a standalone PAGE** (`what-is-nown.html`) — the first click: gold hook
  ("Trust between strangers, kept by no one."), the 8 concepts in a clean grid, invitation to the whitepaper.
  Added to the top nav of every page (NOWN · What is Nown? · Whitepaper · Article · GitHub). Removed from the
  article as a section.
- **Lander simplified** to hero + invitation only (cut why/pillars/principles/related/contribute — Niko: too
  wordy, don't bore them at the front door). Hero line-breaks fixed (deliberate two-line breaks). CTAs now
  lead to What-is-Nown + whitepaper.
- **"Portable trust for sovereign individuals" → "between strangers"** everywhere (less loaded).
- **Standard footer on every page**: PUBLIC DOMAIN · OPEN PROTOCOL · NO COMPANY + links (the unlicense /
  github / hello@nown.to). All other "ownerless/no token/no owner/research draft" variations removed.
- **Article title block cleaned**: no "companion article / full construction" slop; gold liner "How all of
  it actually works"; intro rewritten; messy meta declarations removed.
- **Per-page gold hero liner** (Niko likes it): lander "A verdict no one can buy", what-is-nown "kept by no
  one", whitepaper "no one owns", article "actually works".
- Mobile nav tightened for the added 5th item (43px headroom at 500px, no overlap). verify GREEN. Browser-
  verified the whole flow (lander → what-is-nown → whitepaper → article) on the prod mirror, both themes,
  desktop + mobile. **NOT deployed.**

## [2026-07-22.a] — canonical "What is Nown?" made law; bond restored; 6 whitepaper figures 🚧 LOCAL (NOT deployed)

- **Niko authored `nown-protocol-overview.md`; engrained as LAW** in [[ARCHITECTURE]] §0 (canonical, immutable
  without his say-so). It sharpened three things: quorum chooses ONLY between outcomes agreed before the
  dealing; the escrow commits every settlement path up front (a funded output can't become 3-party at
  dispute); and the **steward bond** (which I had wrongly dropped when simplifying the quorum).
- **Article's last section → "What is Nown?"** (§18): the 8-concept overview (Keys, Karma, Dealings,
  Oracles, Quorums, Seals, The record, Application layer), bullets. build-article now renders `### Title`.
- **Bond + pre-agreed-outcomes + all-paths escrow added to both papers** (§5/§7/§9 article, §5/§9 WP): a
  steward posts a bond to sit, prize for matching the majority, forfeit for a wrong/silent vote; the panel
  picks only among the parties' pre-agreed outcomes; the escrow commits all paths at funding. Protocol holds
  no funds or bonds. Open construction problems (escrow bridge, quorum authorization, bond construction)
  logged in bible §6.
- **WP §11 de-slopped** (Niko flagged it); **lander line restored** to "A reputation you own. A verdict no
  one can buy." (found the original in the archives); WP thesis → "A shared trust layer no one owns", meta →
  Public domain · Open protocol · No token · No company · No owner; §9 → "Dispute resolution".
- **Footnote fixed to spec** (number visible, no underline, tight highlight on hover, popup at the word).
- **Six whitepaper figures** (Niko asked; I had HELD the concept ones pending his confirmation — now made
  and browser-verified): karma-density §3, karma-flow §4, quorum-draw §5, karma-oracle §5, one-record §8,
  quorum-scaling §9. Clean, theme-aware, labels clear of graphics.
- verify GREEN. **NOT deployed** — live still serves the earlier build.

## [2026-07-21.h] — footnote redesign (word-as-link, popup at click), register cleanup, lander nav fixed 🚧 LOCAL (NOT deployed)

Niko previewed live 0.1 and flagged real failures. All fixed locally + browser-verified:
- **Footnote redesigned to the bookmatic/ARC glossary pattern:** the ANCHOR WORD (e.g. "karma") is now the
  link, a dotted-bronze underline that highlights when active; the popup appears **at the click, anchored to
  the word** (JS positions it below/above and clamps to viewport), NOT a bottom sheet. Dropped the tiny
  superscript number entirely. Confirmed in-browser: click "karma" → popup opens right under the word with
  the plain definition. render scripts emit `.fnterm`; shell CSS+JS rewritten.
- **Register cleanup (Niko: "be my research assistant, not a used-car salesman"):** cut the repeated
  apologism "There is no company behind Nown, no owner, and nothing it charges for" (WP abstract; kept once
  on the lander only). Cut throat-clearing "The time is not thrown away, though" / "The years are not thrown
  away, though" (WP+article §3) and the flourishes "the one thing a young key cannot", "the whole point of",
  "stronger for being narrow", "which is exactly why". Reworded the unclear "each owns the reputation it
  keeps" → "each keeps as its own the reputation you accumulate on it... cannot be carried out its doors."
- **Lander nav fixed:** the Article link had a `hide-sm` class hiding it on mobile — that's why it was
  missing on the lander phone view. Removed it; nav is now identical across all pages (NOWN · Whitepaper ·
  Article · GitHub). Browser-verified on mobile. Also converted the lander's 5 breakpoints to width-based
  (consistent with the papers; testable by resizing).
- verify GREEN, PDF rebuilt, public lander re-derived. **NOT deployed** — live still serves .f. Testable at
  http://127.0.0.1:8642/ .

## [2026-07-21.g] — mobile: Article nav fits + width-based breakpoints (browser-previewed) 🚧 LOCAL (NOT deployed; live still .f)

Niko had me preview the LIVE 0.1 in his Chrome (extension connected). Desktop verified perfect: DOT figure +
quorum graph render, footnote bottom-sheet opens/highlights-anchor with plain definitions, reader controls
(Size/Width/Font/Align + theme). Found + fixed one real bug and added one requested feature, both LOCAL:
- **Mobile topbar overflow (bug):** the 4-item nav (NOWN·Whitepaper·Article·GitHub) + 3 controls was 385px
  at 390px viewport (5px headroom) and OVERFLOWED on ≤375px phones. FIX: hide the PDF/Print button on
  mobile (HTML is the mobile read) + tighten the nav at ≤380px. Now fits every phone (390px: 48px headroom;
  360px: 51px; 320px: 11px). Verified by DOM measurement.
- **Width-based mobile layout (Niko's request):** the mobile breakpoints (940/620/520/380px) were gated on
  `and (orientation:portrait)`, so narrowing a desktop window never flipped to mobile. Removed the
  orientation gate on all four → mobile layout now triggers on WIDTH alone, so Niko can test mobile by
  resizing his Chrome. **Browser-previewed on the local build**: at innerWidth 500 the layout collapses to
  one column, the TOC becomes a burger drawer (opens correctly), the nav fits, PDF is hidden.
- Both changes are in the shared shell (nown-whitepaper.html `<style>`), inherited by the article. verify GREEN.
- **NOT deployed** (standing rule: worked locally, awaiting Niko's approval to redeploy). Testable now at
  http://127.0.0.1:8642/ (local server) — resize the window to see mobile.

## [2026-07-21.f] — value-subjectivity, node hybrid, seal dilution; 🚀 v0.1 LIVE at nown.to (clean day-1 history)

**🚀 LIVE.** Niko force-pushed the clean single-commit history to `main` (commit `b30d254`, replacing the
proto history 59e2e1e…); the Cloudflare Worker deployed it in seconds. Verified live: `/`, `/nown-whitepaper`,
`/nown-article`, the PDF all 200; article 19 sections + DOT figure + 10 footnotes + Article nav; whitepaper
quorum graph + Article nav; lander register clean; both figures embedded. `main` = 1 commit (clean day-1).

- **Worth of a dealing is subjective and unmeasurable** (Niko): the mint canNOT be value-proportional.
  Removed all value-quantification ("a thousand dollars…", "value at risk") from BOTH papers; the flow +
  mint now read **standing only**. Value-quantification fleshed out as the **hardest** open problem in
  ARTICLE §17 ("Measuring a dealing"); kept OUT of the WP.
- **Node payment = HYBRID** (approved): ARTICLE §9 rewritten in full — the **swarm** (every client holds a
  redundant shard) + **paid proving nodes** (proof-of-retrievability against the timechain fingerprint →
  earn standing; go dark → lose staked standing). No coin, no money-movement.
- **Seal dilution**: cap the **receiver**, not the granter (a school issues a class at once; a key that
  collects unlimited seals dilutes them). Corrected ARTICLE §16; fleshed as a hard problem in §17.
- Bible §2/§6/decision-log updated. verify GREEN, both figures valid, JS parses, links resolve, register clean.
- **DEPLOY STAGED, BLOCKED on permission:** built a clean single-commit history (orphan, commit `b30d254`,
  local branch `release` in the clone) to replace the proto history and post 0.1 live. The **force-push to
  the live `main` is blocked by the harness** (destructive history-rewrite on a production branch) — Niko
  must run it. Command handed to Niko. The Cloudflare **Worker deploys on push to main**.
- **STANDING RULE from 0.1 on (Niko):** GitHub is the public record; push NOTHING (not even a PR) until it
  is worked through locally AND approved as a standing PR.

## [2026-07-21.e] — idle-erodes-DOT, seal locked, quorum graph (WP), full seals/ownership section 🚧 LOCAL (NOT deployed)

- **Idle time actively erodes DOT** (not neutral): area ÷ growing time falls, so there is no banking a key;
  pre-generation is harmful, not merely useless. Article §3 + bible sharpened.
- **"Seal" CONFIRMED** as the name (Niko) for any permanent/termed key-fixture: credential, badge of honor,
  certification, season ticket, ownership. Provisional hedges removed.
- **Full article section §16 "Seals and ownership"** (rigorous, no slop): what a seal is, how it is made
  (oracle-granted, staked), permanent vs. termed, the **cost + rate limit tied to block time** to curb
  bloat, and ownership as a quorum-ratified seal (company creates a key via an authorized human; transfer =
  hand over key + re-seal; shares = fractional seals; disputes → quorum).
- **Quorum-scaling GRAPH in the WP §9** (`figures/quorum-scaling.svg`): quorum grows with the network, cost
  to swing a verdict climbs out of reach. render-whitepaper-html.py now supports FIGURE markers.
- **DOT figure** (`figures/karma-dot.svg`) from the prior pass confirmed in article §3.
- Bible §2/§6 updated with the brainstorm directions (mint in percentages, fixed per dealing type, bootstrap
  open; paying nodes = karma-as-pay vs. Pied-Piper user-device swarm; seal price/rate open). Decision log.
- verify GREEN, both figures valid + placed, no literal markers. **LOCAL, NOT deployed** — Niko deploys
  only when fully satisfied. Minting, node payment, and seal limits are still open brainstorms, NOT written
  as settled into the papers (they stay in the open-problems sections).

## [2026-07-21.d] — second correction pass: zero keys, truth-is-the-verdict, seals, storage, DOT figure 🚧 LOCAL (NOT deployed)

More protocol corrections from Niko. Bible ([[ARCHITECTURE]] §2) fixed first, then both papers.

- **Fresh keys are ZERO**, not a near-zero seed (worthless like an unused address). Karma is **minted
  through successful dealing** (bounded by stake × standing), which reconciles "minted for newcomers"
  with "no free handout." Cataloging: browsers list only keys with history; unused keys are invisible.
- **Truth is the verdict** (new §5 "What counts as true", replacing the authenticity/faking framing):
  Nown does not police "fakes" (subjective); the oracle (parties or quorum) defines the outcome and that
  is the only truth; users may game by any means; a rigged trade the oracle upholds is true for Nown.
  What is made costly is LOSING. Deleted the "make faking too expensive" open problem (dissolved).
- **DOT math confirmed + a figure** (`figures/karma-dot.svg`, injected via a new FIGURE marker in
  build-article.py): DOT = mean of the karma curve over time alive = area ÷ time-alive. Illustration
  shows two keys at the same karma today with different DOT (steady vs. idle-then-active).
- **Seals** (working name, Niko's call): signed/quorum-ratified marks fixed to a key and carried with it
  (tutor endorsement, certification, company ownership). New [^seal] footnote. Unifies the tutor "badge."
- **Corporate keys corrected**: a firm *creates* a key via an authorized human; the key *is* its
  reputation and travels with control; ownership written on via a quorum-ratified seal.
- **New §9 "Where the record lives"**: the record lives on a network of nodes (replicated, no data loss),
  anchored to the timechain; node incentive with no coin is an open problem. WP known-issues mirror it.
- **Footnotes rewritten as plain encyclopedic definitions** (the oracle one now defines an oracle);
  bubble is a viewport-safe bottom sheet highlighting its anchor word; standing rule in `/frontend-design`.
- Cut the patient/rich line, "closed-ring problem" framing (clustering is natural), the young-network fluff.
- verify GREEN. **LOCAL, NOT deployed.** nown.to still serves the earlier version. Deploy only when Niko
  is satisfied (the Worker auto-deploys on push).

## [2026-07-21.c] — protocol understanding corrected at the root; papers reworked; footnotes + nav rebuilt 🚧 LOCAL (NOT deployed)

Niko caught that several of my errors were about the PROTOCOL, not the prose. Fixed the bible first
([[ARCHITECTURE]] §2 rewritten as the corrected living basis, §6 open questions, decision log), then the papers.

- **Corrected mechanics** (now in ARCHITECTURE §2, both papers): karma IS **minted** for new legit users
  (a fixed supply captures the network for first-movers) — "never minted" was wrong; the mint must resist
  sybil/DDoS + low inflation (OPEN). **Age counts** in Karma DOT (it is the denominator); only seniority-
  by-itself is worthless. **Collusion beaten by cost, not detected** (removed the correlated-error scatter
  smuggling); quorum size+entropy scale with the network, and a **stalled count is answered by a larger
  quorum**. **Clustering/inside-dealing is natural, not an attack** (corporations deal within themselves);
  removed the "closed-ring problem"; added corporate-keys + provable ownership transfer. **Rich/patient
  growing faster is fine** (removed). **Multiple keys** fine, declining marginal utility, costly double
  life, bots filterable. **Trusted/outside oracle → main-net-forbidden, fork only.** **"More than one
  Nown"** corrected to one record, many client-side views; forks are the separate case. **Authenticity of
  a dealing is subjective and unpoliced** — make faking too expensive (mechanism OPEN, to brainstorm).
- **New article section §13 "the killer app: reading people by their record"** (karma-browser filters),
  grounded in sourced research (Operation Nightingale, WEF $152B fake reviews, Imperva 49.6% bots, CFPB
  45M credit-invisible, FBI IC3) with the honest limits (cold-start, farming, privacy). Refs 12-16 added.
- **Slop + hedging cut**: "This is not decoration", "It is one use, not the definition", "not the specific
  thing being certified", the patient/rich line, the young-network fluff. "Nothing should" added.
- **Footnotes rebuilt**: content is now plain encyclopedic definitions (the oracle one actually defines an
  oracle), not talking points. Component is a **viewport-safe bottom sheet** that highlights its anchor
  word, one-at-a-time, can't clip or overlap (standing rule written into `/frontend-design`). **Article
  added to the nav** of both papers (was missing). COULD NOT browser-test (extension not connected).
- verify GREEN. **These changes are LOCAL and NOT deployed**; nown.to still serves the prior (flawed)
  version. Deploying means pushing (the Worker auto-deploys on push) — Niko's call after review.

## [2026-07-21.b] — 🚀 v0.1 LIVE at nown.to (lander + whitepaper + article) — main sync pending

Niko: "do a full final review of the site... then push it to live at nown.to." Site reviewed and 3 bugs
fixed (stale "one thing today: the whitepaper" → "the whitepaper and the article"; dangling "to
capture"; a leftover "before launch" HTML comment). One more caught at the push gate: the whitepaper
title-block still had a "No token" span (crypto-defensive framing) that earlier scans missed, fixed.

- **Deployed to nown.to.** All live: `/` (lander), `/nown-whitepaper`, `/nown-article`, the PDF, all 200;
  register clean, footnotes + reader controls present; live pages byte-identical to the verified clean build.
- **Deploy mechanism learned the hard way:** the repo (nownto/nown) is a Cloudflare **Worker** (`nown-site`)
  that deploys on push, NOT Pages-with-previews. I pushed branch `v0.1-launch` expecting a preview; it
  deployed straight to production. Outcome is correct (the clean build is live), but it was not the
  intended path, and it means **`main` is now stale** (still the old site) while production serves the
  branch build. LESSON: verify the deploy trigger (Worker-on-push vs Pages-preview) BEFORE pushing.
- **PR #3 open** (v0.1-launch → main) to sync main to what is live. Merging redeploys the same content
  (idempotent). Until main is synced, a future push to main would revert production to the old site.
- Brief exposure: the first branch push had the "No token" whitepaper for ~2 min before the clean push
  overwrote it. Live is now clean.

## [2026-07-21.a] — Niko caught AI slop + agenda drift; guardrails written, papers reworked, protocol simplified 🚧 LOCAL

Niko read the rewrite and flagged real problems: throat-clearing ("What follows builds it in full"),
a Cardinal Sin in a heading ("Karma is a density, not a hoard"), empty platitudes, cross-page
references, meta-instruction transcribed into prose ("the four questions answer themselves"), an
overcomplicated hallucinated quorum ("sealed vote"), and wrong framing (PoW called "wasteful").
Fixed at the root, not patched.

- **Read the voice masters properly** (VOICE_NIKO_MASTER, AI_SLOP_REFERENCE_MASTER,
  STYLE_GUIDE_GENERIC_MASTER, VOICE_WOW) and wrote **[[GUARDRAILS]]** — a standing instruction set
  (voice + protocol fidelity + process) wired into [[CLAUDE]] session-start so the slop + drift stop.
  Core rule: dissect ideas, never transcribe instructions into prose; the protocol is simple, portray
  it simply.
- **Bible updated** ([[ARCHITECTURE]] §1, §3, decision log): karma is density-of-conduct that flows
  (Karma DOT, measured against blocktime), never minted; burn-conservation + tenure formally fell to
  Niko's proof. Quorum locked as a plain majority-vote guessing game.
- **Quorum simplified** (the big correction): the sealed-tally / joint-key / re-seal / surprisingly-
  popular / correlated-error machinery was assistant overcomplication and is CUT. It is now what Niko
  described: a panel drawn at random, each steward answers in private, the **majority is the answer**,
  votes secret and unprovable so there is no vote to buy, a deadline default. Nothing more.
- **Timechain tether + Karma DOT** added to the article: the tamper-proof record and the shared clock
  come from bitcoin's timechain (coarse blocks are fine; per-second time is client-side UX). **Karma
  DOT** (delta over time) is the default trust unit. We say timechain, never blockchain.
- **PoW reframed**: not "wasteful" but impractical, because it needs a network of miners paid in a
  coin Nown does not have. Either tether to bitcoin's proof of work or find a standalone incentive.
- **PGT (pretty good trust)** section, by honest analogy to PGP's web of trust (sourced via
  source-hunter: Zimmermann's PGP User's Guide, Beautiful Security ch.7, RFC 4880). The analogy holds
  on decentralization + reader-computed + honestly-imperfect; it breaks where PGP certifies key-identity
  and Nown certifies conduct, and the paper says so. The "Pretty Good" name is from Lake Wobegon, not a
  security thesis, so that myth is not claimed.
- **Three new use cases** in the article: karma-filter hiring (a signature becomes the legal oracle of
  eligibility), credential replacement (a tutor stakes his name on a badge for a student he taught, a
  real dealing, not a free endorsement), and a trustless notary (wedding certificate, translation).
- **Defined "a dealing"** and logged the **bogus-dealing oracle problem** as a known issue in both
  papers (faking a dealing to move karma is its own oracle problem; no general answer yet).
- **Footnotes** for new concepts (karma, steward, quorum, oracle in the WP; plus DOT, timechain, PGP,
  key in the article): click/hover popups in HTML (render scripts extended), real footnotes in the PDF.
- **Article rewritten to a clear story arc** (WOW deductive spine + WLD plain accessibility): the keeper
  is the flaw, the key, karma density, the flow, what a dealing is, the oracle, the quorum, the record
  and clock, key-as-property, proving without showing, more than one Nown, uses, the cost of faking,
  known issues, the end of the keeper. 15 sections, register CLEAN, verify GREEN.
- Reader controls (Size/Width/Font/Align/theme, localStorage-persisted) confirmed present + wired in
  both papers behind the "Aa" button; could not live-click-test (browser extension not connected).

## [2026-07-20.f] — karma-flow mechanism + article & site reworked to the new model, launch-ready as v0.1 🚧 LOCAL

Niko put on the /architect hat and asked for the fundamental building block: how a key attains and
radiates karma, what variables are tracked and ZK-provable, and how karma flows in a transaction (who
gets how much, from where, when). Then: rework BOTH papers + the site to it, launch article WITH the
whitepaper as v0.1, and keep looping till it is defensible against 100 day-1 critics.

- **Karma-flow mechanism designed** ([[karma-flow]]): the unit is an interaction inside a CONTEXT the
  user defines (it fixes the oracle + the karma rule). Karma RADIATES through association: on success it
  flows to a key from the standing the counterparty staked, bounded by stake × counterparty standing,
  once the oracle confirms; on failure the failer is marked permanently and the voucher loses its staked
  standing. Answers who/how-much/from-where/when. Never a free vouch ([[no-endorsement]] holds).
  **Success oracle** = attestation / drawn [[quorum]] (also ratifies contracts) / karma-as-its-own-oracle
  (hiring, access). ZK-provable variables: context id, counterparty standing bucket, stake, outcome, time.
- **WHITEPAPER.md** reworked on the mechanism (1,886 words, MVP-complete, nothing speculative): §4 how
  karma moves, §5 the oracle, §6 "your key is your property" (company-sale example pushed to the article),
  §7 proving-without-showing (ZK), §10 known issues each with a clickable "Work on this problem" GitHub
  PR link (render-whitepaper-html.py now linkifies md links + bare URLs, external → new tab). 0 dashes,
  0 crypto, 0 hedging, 0 Cardinal Sin, 0 meta. verify GREEN. HTML + PDF (4pp, correct title) rebuilt.
- **ARTICLE.md** fully rewritten to the new model (12 sections, 10 refs): the density figure, the flow +
  its four questions, the three oracles, the QUORUM construction in full (draw via VRF+VDF, sealed
  threshold tally via FROST + one-out-of-many, deadline + peer-prediction reward), the cost of faking
  (anti-ring / graph reading), keys-as-property (the company-sale + fast-exit cases), ZK proofs, versions,
  worked uses (arbitration / quorum-ratified contract / karma-as-oracle hire), known issues, conclusion.
  Sims REMOVED (build-article.py + build-pdf.sh freeze them; sources kept in build/). Register CLEAN
  (no bitcoin/crypto/token/burn/mint/tenure/seniority/hedging/meta). Rebuilt, serves.
- **nown-site.html** reworked off the OLD arbitration-first, Bitcoin-analogy framing: cut "Bitcoin solved
  money. Nown solves judgment", cut "no token/no equity" crypto-defensive copy (×8), cut the hedging
  ("does not promise truth", "claims no more than its axioms"), fixed the hero/why/pull/pillars/meta to
  trust-first (arbitration named as ONE use), karma reframed to density + keys-as-property. verify GREEN.
  Public build re-derived (`strip-hold.py nown-site.html public/index.html`), CLEAN.
- **wiki reconciled** to [[SPEC]] + [[karma-flow]]: [[karma]] rewritten to density+flow; superseded
  burn/tenure notes tombstoned to legacy/ (zero-loss); arbitration notes kept as the quorum-oracle
  construction and relinked. Figures + sims notes marked FROZEN.
- **Launch plan (Niko):** ship WP + article + site together as **v0.1**, go live, track history from there.
  On push: remove the old GitHub edits and upload the final as a clean day-1 publish (no proto
  meandering). STRICT ARCHIVING: everything old + new saved to archive/, nothing deleted. Niko pushes.
- **✅ Finishing pass (same session):** wiki fully reconciled ([[karma]] to density+flow; arbitration
  notes recast as the quorum-oracle construction; [[tenure-ceiling]], [[verdict-review]],
  [[fabrication-bounty]] tombstoned to legacy/ with the last two distinguished, bounty = parked
  candidate not rejected; all notes dash-free, no orphans). Caught + fixed old framing the render
  scripts had preserved in the HTML SHELLS (subtitle, footer, og/meta "merit-based arbitration" +
  "no token") on both papers. **README.md** reworked to the new model + the launch-together plan
  (article now public, not local-only). Stale Jul-16 `dist/` build → legacy/ (zero-loss; nothing
  deploys it). PIPELINE ledgered (burn-conservation + tenure → PAST, bounty → PARKED, launch build
  → DONE). MASTER-DESIGN §3/§4 + decision log current. Full new state archived to
  archive/2026-07-20-post-rework/ (both old + new snapshots now on disk). Every GitHub-public file
  CLEAN of bitcoin/token/merit-arbitration/burn/tenure; verify GREEN; all pages serve. Launch-ready;
  awaiting Niko's push.

## [2026-07-20.e] — WP rewritten to Niko's confirmed spec (density karma, keys-as-property) 🚧 LOCAL

Niko ran a 10-statement spec round and corrected the protocol at the root. The earlier burn / mint /
conservation / tenure model was NOT his; it was assistant/prior over-engineering. Confirmed spec in
[[SPEC]]. Key corrections: karma is HELD BY YOU via your keys (public key = identity, sellable
property, private key = ownership); PSEUDONYMOUS not anonymous; one append-only immutable record;
karma = DENSITY of action over time, NOT total and NOT seniority (age counts for nothing; dilutes
unless sustained; fast to climb, hard to hold); NO burn mechanism anywhere; keys sellable and carry
monetary value (a company's key sells with it); transfers opt-in + unenforceable; readers compute
standing, multiple Nown versions can coexist, network effects concentrate; arbitration is ONE use.
- **WHITEPAPER.md fully rewritten** on the spec, in Niko's voice ([[write-like-a-boss]] masters read:
  VOICE_NIKO_MASTER + AI_SLOP_REFERENCE_MASTER). 1.5k words (barebones), 0 dashes, 0 crypto/bitcoin,
  0 hedging, 0 Cardinal Sin ("not X, it Y"), 0 meta-references. New title "A Protocol for Portable
  Trust". New KNOWN ISSUES section (tamper-proofing without energy-burn, ring density inflation,
  personhood, cross-version reading) framed as work to do, not as unsolvable. HTML + PDF (3pp) rebuilt;
  reader controls (the Aa popover) preserved; FIGURES FROZEN out (build-pdf.sh injection commented).
  verify GREEN.
- Tooling: installed **write-like-a-boss** globally; created **raw/** folder (librarian catalogs
  whatever Niko drops there). **1stprinciples** + **librarian** already global.
- **OPEN PROBLEM logged:** tamper-proof record without PoW-style energy burn ([[TODO]]).

**NOT done — the loop continues:** ARTICLE.md + all wiki notes still carry the OLD burn/tenure model
and CONTRADICT the new WP. They need the same rework to [[SPEC]]. Simulations are FROZEN (Niko: leave
them out until the protocol is nailed down) and must come out of the article. This is the next loop work.

## [2026-07-20.d] — lander stripped to essentials, scrutiny-proof, safe to show Luka Dover 🚧 LOCAL

Niko: meeting Luka Dover (his friend, author of Chronicle) this week; wants to send him the nown.to
site in advance to work together. Goal: simple, easy to read, nothing extra, and it must stand for
scrutiny by a sharp protocol designer. Chronicle to be treated as a complementary, related protocol
(acknowledged where it adds, never "we use it"; open to its ideas if they serve better).
- **Lander cut from ~13 sections to 6** (hero, significance, the three pillars, the honest
  "what it stands on" statement, a Related-work note, contribute). Removed: karma-over-time chart,
  who-decides, how-it-works, Alice&Bob case, the 6 simulations, the compare strip, the FAQ — and all
  their now-dead JS (one whole `<script>` block) and CSS. Rich version preserved: legacy/nown-site-rich-2026-07-20.html.
  228k → **73.8k**, no HOLD split remains (dev = public; sims live in the article).
- **Scrutiny pass:** significance trimmed to two rigorous paragraphs + the honest caveat ("does not
  promise truth, does not claim any attack is impossible, names the attacks it prices rather than
  prevents"); pillars already de-overclaimed; footer reads "a design and research draft, not running
  code". No overclaim on the lander survives.
- **Chronicle / Luka Dover:** new Related-work section — "a complementary open graph of costly, signed
  trust; it and Nown pursue the same end by different routes. Nown depends on no other protocol, and
  it is closed to no good idea, wherever it comes from." Cited by real URL. Niko's call whether to
  reframe (prior art / inspiration / sibling).
- Nav trimmed to Whitepaper · Article · GitHub; Article link added (nav + footer). verify GREEN, JS
  parses, all pages serve, internal anchors resolve. NOT deployed — Niko sends/ships.

## [2026-07-20.c] — rigor rebuild: both papers on the derivation spine, from first principles 🚧 LOCAL

Niko: the build had drifted into ad-register and patchwork; the real task is a rigorous academic paper
where every claim is irrefutable from an axiom, provable, or cut (David rule). Root cause named: the
assistant had not read Niko's book *The Way of the World — economics from first principles*, which is
the method + register. Installed the **1stprinciples** skill (global) + filed the axiomatic grounding
([[first-principles-grounding]]). Built [[PAPER-SPINE]] (axioms → numbered propositions with
grounds/proof/limit; a cut-list) as the backbone both papers are written on.
- **Whitepaper rebuilt on the spine:** new cold abstract (cost≠value: the burn makes the record
  unforgeable, acceptance makes standing dear); §1 gap not manifesto; cut every absolute a
  counterexample breaks ("trustless"→"checkable by anyone"; "unavoidable"; "no costless corruption";
  "no one can capture"→"no single party"; "unstoppable" + the Bitcoin-analogy flourish); §3 "worth
  nothing"→"proves nothing"; §4 legal claim→mechanical fact; §5 dropped "coordinate". References
  fixed (fabricated citation → FROST + Gennaro DKG; added homomorphic-tally/one-of-many/Menger/Hoppe;
  Dover→URL, related work). Register clean, verify GREEN, 4.9k words.
- **Article rebuilt into the academic paper:** §1 = Method + the five axioms (self-justified,
  Mises/Hoppe/Menger) + problem-as-gap + the theorem + cost≠value discipline; cut the "trust is the
  oldest technology" manifesto + the "if only a covenant" speculation. Reference list rebuilt (17,
  primary sources; Prelec scoped to forecast-only). **Closed a real PROOF GAP:** the §2.5 anti-farming
  inequality omitted the verdict-steering return → added it, bounded by the correlated penalty +
  escrow-value cap, residual named in §16.1. **Reconciled a design contradiction:** value-scaled-bond
  wording (§11/§2.5) vs §5's UNIFORM bond → reverted to the uniform bond everywhere (kept Niko's
  design). Verified the two load-bearing proofs sound (anti-farming §2.5, peer-prediction §8).
- Fig 1 caption + labels "karma = value burned"→mint relation (cost≠value). Site/wiki swept consistent.
- verify GREEN; both HTML JS parse; all pages + PDF (10pp, metadata-clean) serve; strip-hold valid.
  NOT deployed; stays v0.1. Files: [[PAPER-SPINE]], [[DEBATE-TEST-AUDIT-WP]], [[SOURCES-VERIFIED-2026-07-20]].

## [2026-07-20.b] — publish-ready build: true-finality correction, technical fixes, sims/figures/FAQ/site 🚧 LOCAL, READY FOR REVIEW

Niko's GOAL: weave everything designed into the v0.1 WP + tech article + FAQs on a beautiful
publish-ready site, all at once. **CRITICAL correction first:** Niko rejected the assistant's
bounty-review "fix" of the review's "zero-price court" finding — it broke his Q7 true-finality
decision AND misread the Schelling game as a flaw (the court IS a Schelling convergence on the
shared evidence, by design; theory is Niko's, technical realization is the assistant's job).
Reverted to true finality everywhere; [[verdict-review]] kept as the rejected-record note.
- **Foundation corrected:** WP §5/§7/§11/§13 + ARTICLE §8.3/§8.4/§9.6/§18/§19 restored to true
  finality (funds AND record final; accountability settles once from the batch — clearing score +
  convex σ(k) on coincident blocs, from opened counts, no oracle, no overturn; a panel bought
  whole is a NAMED LIMIT). Schelling convergence framed as the intended mechanism.
- **Technical findings integrated** (content workflow, theory-guard PASSED): computable
  panel-averaged peer-prediction score (ARTICLE §8.2 + §9.5 ZK); backdating-proof record ordering
  P(e) (§14.1); cluster-cap construction (§6.8); concrete taproot+adaptor rail (§4.5);
  steward-pay = fees-not-karma (§13.3/§18.1/wiki); exposure-cap prefix-over-P + honest latency
  budget D_max (§12.3/§4.4/§18.4); for-buyer/for-seller ballot (§7.2); karma adverse-judgment
  debit (§2.6); + 11 consistency items (WP "jurors" banned word, pay-on-batch-bar not
  per-case-majority, wiki stale-ref sweep).
- **Sims rebuilt** (nown-site.html + article): sim4 farm-a-ring FULL burn-conservation rebuild
  (g(x)=M(1−e^(−x/s)) per edge, decay, tenure ceiling; math-verified: ring bench ≥ honest for
  every ring size, so the WIN never lights — computed, not asserted); sim1 ballot labels →
  for-buyer/for-seller; sim5 exposure multiple 3×→1× (bond bounds whole exposure); sim2/sim6
  verified correct; ALL 6 sim anchors remapped off dead v0.4 numbering to current sections.
- **Figures:** Fig 1 karma-conservation redrawn from the abandoned inflow model to burn-conservation
  (both .tikz + .svg); Fig 2 confirmed faithful. WP HTML re-injected + PDF rebuilt (10pp,
  metadata-blank); article rebuilt.
- **FAQ + site:** 12-item reputation-first accurate FAQ (karma-from-burn, no "unbribable"
  overclaim, Schelling game explained honestly, true finality, privacy/keys); hero/pillars/steps
  de-overclaimed + moved to burn-conservation; NEW "Reputation is the product — judgment is only
  the first use" section carrying the four karma surfaces.
- **Build hardening:** relocated the article's sim sources (sim-js.txt/sim-markup.html/sim-css.txt)
  from a stale cross-session temp path INTO the repo `build/`, repointed build-article.py — the
  article is now reproducible and single-source with the site's sims.
- verify.sh GREEN; both HTML JS `node --check` clean; all pages + PDF serve 200 on :8642;
  strip-hold public build (sims-free) valid. **NOT deployed; stays v0.1 until Niko's word.**
  Remaining ~30 moderate/minor review findings queued in [[REVIEW-2026-07-20]].

## [2026-07-20.a] — adversarial review + architect bible + definitive rewrite 🚧 LOCAL

Niko: full adversarial review of the whole protocol + a reframe of what Nown IS. Done:
- **199-agent adversarial review** ([[REVIEW-2026-07-20]], REVIEW-2026-07-20.md): 12 attack
  lenses → dedup → two-sided verify (refute + fix-engineer each) → completeness critic. 97 raw
  → 69 unique → **65 confirmed (3 fatal, 29 serious, 29 moderate, 4 minor), 20 refuted**.
  Burn-conservation karma held (14 of 20 refuted attacks were against it). Verdict: **Nown can
  work IF steward accountability is constructed** — the single fatal "zero-price court" (every
  penalty gated on an overturn event with probability zero). Full findings + engineered fixes
  filed. The 3-panelist formal verdict panel was cut off by the account session limit; verdict
  synthesized from the confirmed findings instead.
- **Architect skill (new, global)** + 21-question protocol run with Niko → **ARCHITECTURE.md**
  bible, now LAW above MASTER-DESIGN.md, wired into CLAUDE.md session-start. **Librarian skill
  (new, global)** generalizes the FSP vault-librarian: zero-loss law + PIPELINE.md ledger.
  Both installed for all sessions. Root cause of this session: the v0.4→v0.5 compression had
  dropped the Chronicle/Dover material from the paper WITHOUT landing it in the article — a
  zero-loss violation Niko caught. Memory [[feedback_zero_loss_absolute]] + [[nown_reputation_first]].
- **Reputation-first reframe locked:** karma is the product; dispute resolution one example use.
  Judged by merits not certificates, peers not gatekeepers; Nown commoditizes trust.
- **Definitive whitepaper rewrite** (WHITEPAPER.md, stays v0.1, ~4.7k words, register clean,
  0 dashes / 0 banned words): reputation-first abstract + §1; **true finality** (funds final,
  no record-overturn) with a CONSTRUCTED bounty-funded steward review that touches only bonds
  ([[verdict-review]], §5/§7); steward pay must clear reading cost (§10); Chronicle reference
  restored (ref 10); "holds no more" conservation fix (§2). HTML re-rendered (14 §, 6 figs) +
  PDF rebuilt (10pp, metadata-clean) from the one source.
- **Article updated** (ARTICLE.md): rousing "commoditizing trust" opening (Niko's Q10 words);
  Chronicle/Dover adoption restored (§17.2 + ref 12, zero-loss); **§9.6 review CONSTRUCTED**
  (bounty + sortition draw + 2/3 overturn + depth cap) closing the fatal gap; §18 + appeal-sim
  note aligned. HTML re-rendered (19 §, 12 refs, sims embedded).
- **PIPELINE.md seeded** (ACTIVE/PARKED/PAST), wiki/verdict-review.md added. verify.sh GREEN.
  Full local site previewable: `python3 -m http.server 8642` (running) → nown-site.html,
  nown-whitepaper.html, nown-article.html, nown-whitepaper.pdf all 200.
- **NOT deployed, NOT versioned public** — stays v0.1 until Niko calls release (bible Q14).
  62 remaining findings queued as the work order in TODO.

## [2026-07-18.b] — 🚀 LAUNCHED v0.1 LIVE (nown.to)

Niko: "version the whitepaper to 0.1... push the latest complete version live as 0.1."
Explicit deploy command. Done:
- Versioned all whitepaper artifacts v0.5 → **v0.1** (WHITEPAPER.md, nown.latex, HTML, PDF,
  article companion). First public release; grows from here after launch.
- Committed (`f0901cd`, rollback point), pushed, then **MERGED PR #2 to main** →
  Git-connected CF Worker auto-deployed. **nown.to is LIVE at v0.1.**
- Verified live: nown.to/nown-whitepaper.html = v0.1, 14 sections, 6 figures, no sims;
  nown.to/ = lander w/ whitepaper + GitHub links, no sims; nown.to/nown-article.html = 404
  (article correctly NOT public). Public = whitepaper + lander + GitHub link, nothing else.
- Rollback if needed: `wrangler rollback` on nown-site, or revert the merge.

## [2026-07-18.a] — publish scope: whitepaper-only public, thesis stays local — ✅ SHIPPED via .b

Niko: live site + public repo host ONLY the latest whitepaper (with figures), the lander,
and the GitHub link. The full academic thesis, case studies, testing, and simulations become
a separate ongoing LOCAL project informing the paper; he publishes only the whitepaper first.
- **PR #2 prepared** (branch review-fixes-1, tip `bf582ca`; NOT merged — Niko deploys):
  public/ = index.html (sims-free lander) + nown-whitepaper.html (v0.5, 6 figures,
  self-contained) + nown-whitepaper.pdf (9pp). WHITEPAPER.md → v0.5. Added figures/ +
  inject-figures.py + render-whitepaper-html.py + updated nown.latex/build-pdf.sh so the
  paper (with graphs) is reproducible from source. README updated. Verified: no article/sim
  files tracked; lander has no sims section; whitepaper has 0 HOLD markers.
- **Dropped stale KARMA.md** from the repo (its vouching + trust-inflow model is superseded
  by burn-conservation, which the paper now carries). Moved to legacy/KARMA-v0.4-vouching.md.
- Whitepaper figures un-HOLD (they are public paper content, "the helpful graphs").
- LOCAL-only project (informs the paper, not published): ARTICLE.md (21,989 words) +
  nown-article.html (6 interactive sims) + the sims + case studies + testing.

## [2026-07-17.d] — protocol deep-review + BTC-length rewrite (Niko: "do better") — 🚧 LOCAL, feeds the thesis

Niko's verdict on the old paper: half-assed, karma farming defense too weak, protocol
specifics + node/network story missing entirely, figures messy + unreadable. Full pass:
- **Karma redesigned to burn-conservation** (deep-review winner): minted only by an
  irreversible burn tied to a settled dealing; any set of accounts holds exactly what it
  burned (wash ring farms nothing); decays; tenure ceiling; anti-farming is now ONE stated
  inequality. Kills the shaky eigenvector "trust inflow" prose. [[karma]].
- **NO endorsement/vouching layer** (Niko: "vouching for someone you didn't deal with
  defeats the whole purpose"). Designed exhaustively first (14-mechanism menu + ZK staked
  variants, all preserved) then cut on principle. [[no-endorsement]].
- **WHITEPAPER.md compressed to bitcoin-paper length**: 9,525 → 3,989 words, 14 sections,
  7-page PDF (was 15). Nothing critical lost (2-draft + audit + synth workflow); the
  farming inequality stated plainly (§11); NEW §12 "Where it runs" answers the missing
  network story; social fork reconciled with burn-conservation. Full v0.4 preserved in
  legacy/. v0.4 → v0.5.
- **Single-source tooling**: `render-whitepaper-html.py` regenerates nown-whitepaper.html
  from the md (14 sections, TOC, v0.5, verified well-formed); `inject-figures.py` +
  `figures/manifest.json` place TikZ→PDF and SVG→HTML from one source; `nown.latex` has
  TikZ. build-pdf.sh injects figures. verify.sh GREEN.
- **Figures DONE:** 6 figures rebuilt to a strict legibility spec (>=12px text, 3 inks,
  austere boxes-and-arrows), each as SVG + TikZ from `figures/manifest.json`. Injected into
  PDF (now **9 pages**, bitcoin length, figures render legibly — verified via pdftoppm) and
  HTML (6 figures, verify GREEN). Fixes Niko's small/messy-figure complaint. [[wp-figures]].
  Fixed along the way: nown.latex missing ink/muted/bronze colors; doubled "Figure N:"
  caption; HTML anchor entity-encoding in inject-figures.py.
- **Long-form companion DONE:** `ARTICLE.md` (21,989 words, 19 sections, 82 subsections,
  register-clean, full math incl. the karma mint g(x)=M(1-e^-x/s), conservation proof, and
  the anti-farming inequality derived). Built `nown-article.html` (via new build-article.py):
  the prose on the whitepaper shell + the **6 interactive simulations embedded at §19** +
  the 6 figures placed by topic. Both inline scripts syntax-clean, structure balanced, 0
  dashes. Serves locally. The sims are the same code browser-verified earlier this session,
  relocated. Nothing ships.
- **Net result of the "do better" pass:** short paper (bitcoin-length, 9pp PDF, 6 legible
  figures) + long companion article (full construction, 6 interactive sims) + burn-
  conservation karma + no-endorsement + the missing network story, all local for Niko's
  review. Tooling makes md the single source for both docs (render-whitepaper-html.py,
  build-article.py, inject-figures.py, figures/manifest.json). verify.sh GREEN.
  ⏳ Pending: browser QA of nown-article.html sims (Chrome extension dropped mid-session).

## [2026-07-17.c] — simulations pulled from the public build (Niko's call) — 🚦 ON PR #2

Niko: sims stay LOCAL-ONLY while we build them out in peace; prod/GitHub carry only the
polished lander + full whitepaper + FAQ + GitHub link. Done:
- PR #2 tip is now `0f414dd` "Hold the simulations out of the public build": public
  index.html has NO sims (section, nav entry, CSS, JS, ends-figure all removed;
  729 lines deleted). Merge now ships the sims-free page.
- Vault `nown-site.html` stays the DEV MASTER with sims v2, wrapped in HOLD markers;
  new `./strip-hold.py IN OUT` mechanically derives the public build (asserts no sims
  leak). Sims v2 also tagged `local-sims-v2` in the clone.
- ✅ History scrubbed (Niko's order, 2026-07-17 late): force-pushed clean branch
  `826868c` (identical tree, no sims-v2 commit in history). PR #2 = 6 commits ending
  `9455db9` → `826868c`. Sims v2 survives locally as tag `local-sims-v2` in the clone
  and in the vault dev master.
- **Figures placed in the LOCAL whitepaper** (Niko preview): all 9 injected into vault
  `nown-whitepaper.html` after their anchor paragraphs, HOLD-wrapped + theme-remap CSS
  (hardcoded inks → tokens; both themes checked in Chrome). strip-hold.py confirmed the
  public build stays figure-free. verify.sh GREEN. Note: new Figure 3 (escrow exits) is
  a candidate REPLACEMENT for the existing Figure 1; renumber on adoption.
- **Whitepaper diagrams DELIVERED (local):** 12-agent workflow (2 mappers → planner →
  9 SVG builders). NINE figures in bitcoin-paper style (ink/bronze, boxes+arrows,
  register-clean), each with caption + verbatim placement anchor verified against
  WHITEPAPER.md: §2 karma inflow, §4 tenure ceiling, §5 escrow exits, §7 seal/unveil,
  §8 dispute order timeline, §9 sealed tally, §10 four exits, §12 exposure cap,
  §13 sybil decay. All XML-valid, Chrome-rendered and eyeballed.
  → **`diagrams/preview.html` — LOCAL ONLY, awaiting Niko's review**; integration into
  md/HTML/PDF only on his word. Known nit: fig 2 has one slightly crowded annotation.

## [2026-07-17.b] — simulations v2: claim → guess → computed outcome — 🚦 was on PR #2, now LOCAL-ONLY

Niko's brief: sims were "confusing, not intuitive, unclear what they prove — useless,
otherwise decoration, may as well remove them." Ran a 12-agent workflow (4 sim audits +
threat model → 3 competing programs → 3 judges, unanimous for hypothesis-first → spec),
then built it. Commit `f739228` pushed to PR #2.
- **Frame (all 6 tabs):** CLAIM + win condition stated before anything moves; levers;
  **predict-before-run** (prediction arms the run); ledger where EVERY number is computed
  from implemented toy rules (zero hardcoded outcomes — old sims had `led.set(c,0,...)`
  literals); WHY sentence linking the whitepaper section. Attacks that can succeed DO
  (exit nets +370; appeal grinder kills fair verdicts; route-4 bribery flips at 42× the
  prize). No idle animation; reduced-motion = instant final states.
- **Sims:** 01 lazy steward (NEW; fixed answer = exactly 0 by arithmetic, on screen),
  02 buy the verdict (NEW; 5 contracts, 500-run MC, cost-to-flip curve), 03 pack the
  draw (REBUILT; real hypergeometric draws, cap → 0 majorities mechanically), 04 farm a
  ring (REBUILT; live inflow-rule karma, closed ring = 0 by construction), 05 perfect
  exit (kept engine + comparison column + career + fresh-account restart), 06 demand an
  appeal (NEW counterfactual). **CUT:** old sim 3 stall (scripted, billed bonds to the
  wrong side) → static "Every dispute ends" 4-exit figure in the #case section.
- **Verified:** Node acceptance harness on the page's own engine code (reader dominance
  97.6%, no positive bribery net anywhere, cap-ON 0 majorities in 300 draws, ring zero,
  exact-zero identity, honest bench 26 weeks/164 units); full Chrome click-through of
  all 6 sims incl. light theme; verify.sh GREEN. Old sims preserved:
  legacy/nown-site-sims-v1.html. File 2155 → ~2860 lines.

## [2026-07-17.a] — nameless settlement (ZK scoring) + caption caveat — 🚦 ON PR #2

Recovered the 2026-07-16 late session that died on the usage limit mid-workflow (its ZK
run produced nothing; its caveat edit sat uncommitted in the clone). Re-ran the
zk-scoring-design workflow (design → adversarial attack → integrate; verdict
sound-with-revisions; three breaks patched: per-case equal-share pay, claims range over
the whole settlement window, payee key bound inside the proof).
- **WHITEPAPER:** 8 edits, +438 words (~9,525), md+HTML+PDF (15pp, metadata-free) in sync.
  Both ex-post-linkage concessions REMOVED, replaced by mechanism: one-of-many ballot
  claims from fresh keys with spend-once tickets; slash-by-silence bonds; overturns
  restate totals and settle by the same proofs; standing converts by epoch proofs in
  coarse steps; §15 forecasts settle totals-only (no single answer ever opens); §16 a
  bought vote fails the batch bar and forfeits its bond. Open calls 1+2 ANSWERED.
- **Site:** all 6 sim captions now end "No simulation can predict human action."
  (Niko's approved caveat, rescued from the dead session).
- Commits `ef62be8` (caveat) + `9455db9` (settlement) pushed to PR #2. verify.sh GREEN.
  Vault == clone.
- **In flight:** sim-redesign workflow (4 sim audits + threat model → 3 competing
  programs → 3 judges → spec) per Niko's brief: each sim must prove a stated claim
  mechanically or be cut.

## [2026-07-16.d] — conciseness pass + exit-scam sim — 🚦 ON PR #2

Niko's copy rule instituted (no rhetorical absolutes; simpler, more concise, everywhere —
saved to memory + MASTER-DESIGN §2). WHITEPAPER line-edited by 4 editors + 4 mechanism-loss
auditors (6 caught losses restored): ~9,100 words, PDF 14pp. Site copy tightened (12 edits:
sims intro per Niko's screenshot, pillars, FAQ, ledger strings). **Sim tab 04 "Cash out and
vanish"** (exit scam vs exposure cap; Niko's request): open thin-deposit trades, cap refusal,
lock-more-bond, exit ledger. Fixed sim4 id mismatch (dead-code bug caught in my review).
All JS node-checked; verify GREEN. Commit `a34379d` pushed to PR #2.

## [2026-07-16.c] — v0.4 + site v2 + NOWN rename — 🚦 PR #2 UPDATED, AWAITING MERGE

Commit `c3adfce` on `review-fixes-1` → PR #2 (merge = deploy). verify.sh GREEN.

- **WHITEPAPER v0.4** (17 §§, ~9,700 words, md+HTML+15pp PDF in sync): every researched
  mechanism now IN the paper per Niko's order. NEW §7 The case file (seal-first/unveil-second,
  blinded case-bound fingerprints, all-or-nothing, silence defaults, draw-after-file-close).
  NEW §10 The deadline (hybrid clock+VDF deadline, quorate thresholds + oversample, tie =
  unresolvable, identifiable-abort naming + graduated slashing, ONE refill along seed-fixed
  order, pre-signed long-stop ladder ordered by record-committed milestones). Panel-self-tally
  (joint per-case key never whole; homomorphic counts; ZK proofs; silent re-vote; stated
  bounds incl. unanimity-reveals). Sortition: commit-first ordering, entropy after file close,
  no redraws, transport anonymity (publish-to-all + cover traffic). Economics: deposit floor,
  aggregate exposure cap (headroom bond, karma never raises it), unresolvable pays from fees,
  verdict moves karma. Karma canonical computation (bonded summaries + fraud proofs). Sybil:
  distinct-counterparty decay + fabrication bounty. Sovereignty: key rotation/recovery.
  Young-network disclosed degradation. Limits: social fork. References: 15 real entries.
  NO placeholders, no "Draft", version v0.4.
- **License = the Unlicense all through** (Niko's call): paper, site, PDF byline, NOTICE,
  repo README; verify.sh enforces (CC0 now fails the build). PDF metadata fully stripped
  (no dates, empty creator/producer; pdfinfo clean).
- **SITE v2**: #case Alice&Bob 6-step SVG explainer (reduced-motion storyboard, aria-live);
  #simulations 3 gamified attack tabs w/ cost-vs-gain ledgers (capture quorum / poison vouch
  graph / stall verdict); #karma-time interactive seniority chart (Niko's two-operators spec);
  #compare strip; #faq 8 objections; nav +SIMULATIONS +FAQ; new brand favicon (bronze n +
  mirror, path-drawn). All fragments adversarially reviewed (3 by agents, case+sims by me:
  truthfulness fixes applied — refill-not-redraw wording, sentence-dash cleanup). Page
  self-contained, 159KB, all JS node-checked. NOT browser-QA'd (extension offline): view
  the PR preview before merge.
- **Ops**: MASTER-DESIGN.md created (read FIRST every session — CLAUDE.md enforces);
  wiki/ vault (16 concept nodes, FSP librarian pattern); README rewritten; legacy/ sweep
  (Heliaia pages, nightlog, repo-staging moved); **dir renamed UAP → NOWN**; memory migrated.
- **Open calls for Niko** (also MASTER-DESIGN §3): §15 forecast-ballot wording vs never-open
  promise; ex-post steward-case linkage from batch scoring; parameter calibration (cap
  multiple, windows, margins, ladder delay). SP tribunal + design-fleet answers in TODO.

## [2026-07-16.b] — Full review + SP-layer cut + editorial pass — 🚦 PR #2 AWAITING NIKO'S MERGE

**46-agent review** (5 lenses, each finding adversarially verified) + **5-agent SP tribunal**
(3 advocates + Monte Carlo statistician + judge). Everything below is committed on branch
`review-fixes-1` → **github.com/nownto/nown PR #2**. Local UAP dir synced to the branch.
MERGE = DEPLOY (Git-connected Worker). Nothing merged; live site untouched.

- **Protocol: surprisingly-popular layer CUT from §8 The verdict** (Niko flagged it; tribunal
  verdict "cut"). SP criterion SE ±0.21 at n=5 vs true signal 0.05-0.15; overturns a clean 80/20
  majority 40-48% of the time on noise; 1 steward = 20% of forecast at n=5; literature only
  validates n≥25 aggregated. Anti-herding now rides on: batch scoring stated as agreement-above-
  coincidence-baseline, correlated-error slashing (+ explicit honest-dissenter corollary),
  retrospective review, + new honest residual paragraph (evidence that fools everyone sincerely).
  **§13 keeps the forecast ballot** (no batch/no later test there) + wide-panel requirement.
  KARMA.md R17 + prose synced: coherent = lands with sealed majority.
- **Structure:** Sovereignty §5→§9 so section order = pillar order (Karma·Quorum·Sovereignty);
  5-9 renumbered in md + HTML ids/TOC; PDF regenerated (8pp).
- **Editorial (verified findings):** dup Chronicle sentence deleted (was in shipped PDF);
  epigraph folded into body; grave-case round own paragraph; §10 deposit non-sequitur fixed;
  timechain→public clock; leaned on→coerced; bank a fortune→hoard; thesis de-superlatived
  ("The first way"→"A way"); HTML got back the dropped §14 hedge paragraph; "nown to all" pun
  removed from paper (site keeps it); 2 &mdash; + "Cryptographic sortition" fixed; Hughes cited
  fully. Site: "skin in the game" + "got it wrong/right" → mechanism language.
- **Meta/ops:** og/canonical/twitter + data-URI favicon both pages (self-contained kept;
  verify.sh link-check refined to allow canonical); build-pdf.sh + nown.latex now strip
  dates/trailer ID (PDF had leaked +01:00 build timestamps).
- **Local docs:** README.md rewritten for Nown v0.3; SUPERSEDED/historical stamps on NAMING,
  DEVPLAN, GITHUB-SETUP, ANONYMOUS-PUBLISHING (posture = pseudonymity, not anonymity), ATTACKS
  (term map), LINEAGE. verify.sh GREEN.
- **Not done (awaiting Niko):** 6 protocol "must" gaps from the review (deadlock default,
  unresolvable steward pay, evidence commit-reveal, sealed-tally opener, case-commit-before-
  entropy, aggregate exposure cap) — paper additions, per-item approval; website additions
  (Alice&Bob explainer animation, FAQ, comparison strip, sortition demo, karma chart).

## [2026-07-16.a] — 🚀 LAUNCHED at nown.to + GitHub Git-integrated auto-deploy — ✅ LIVE

**Nown is live at https://nown.to + www.nown.to** (HTTPS valid, cert CN=nown.to). Verified 200 on the apex
via public resolvers (Google/Cloudflare/Quad9) — note a local negative-DNS cache made it look down on the
dev machine; flush is `dscacheutil -flushcache; killall -HUP mDNSResponder`.

**Delivery stack:**
- Project pushed to **`github.com/nownto/nown`** (public, Unlicense). Site in `public/`, sources at root,
  `wrangler.jsonc` = assets-only Worker (`./public`). `omnifinn` granted push access (Claude pushes/PRs).
- Cloudflare Worker **`nown-site`** (Konsensus Network account), **connected to Git** — merge to `main`
  auto-deploys, PR previews included. First deploy `nown-site.konsensus-network.workers.dev` verified, then
  `nown.to`/`www.nown.to` custom domains attached. Old direct-upload `nown` (nown-8gd) superseded.
- Interim step before Git wiring: direct-upload deploys to nown-8gd.pages.dev (`f27cb325`); now superseded.
- Karma additions went into BOTH `WHITEPAPER.md`/PDF and interactive `nown-whitepaper.html`
  (the HTML was initially missed and fixed in a corrective deploy). Pre-deploy backups in `backups/`.


- **Unified constant header** on both `nown-site.html` and `nown-whitepaper.html`:
  LEFT = NOWN (→lander) · WHITEPAPER (→whitepaper) · GITHUB (→repo);
  RIGHT = LIGHT (theme) always, PDF only on the whitepaper page. Active page emphasized.
  Mobile (≤620 portrait): right-cluster buttons collapse to icon-only, brand tightened, no overflow.
- **Typeset PDF pipeline** `build-pdf.sh` + `nown.latex` template, adapted from the **Bitcoin
  whitepaper LaTeX source** (github.com/qwinsi/bitcoin-whitepaper-latex): article class, Computer
  Modern (lmodern), run-in bold "Abstract:", `\maketitle` author block. Output `nown-whitepaper.pdf`
  (8pp, letter): title, author **Anonymous**, clickable `nown.to` + `github.com/nown-protocol/nown`,
  CC0 line, `Nown · n · nown.to` footer. Sections carry their own "1." numbers (secnumdepth 0 +
  shift-heading-level). PDF button opens it in a new tab (was `window.print()`).
- **Karma research integrated into WHITEPAPER.md** (per all-must-be-in). Six mechanics from KARMA.md
  that were missing, folded into the existing sections in-register (no crypto words, 0 em-dashes):
  §2 five-factor magnitude model (value / concave / tenure / diversity / trust-flow); §3 quadratic
  vouch budget + fraud charge-back along endorsing edges; §8 freeze-at-draw + trust-cluster share cap;
  §9 correlated-fault slashing (collusion signature); §13 self-funding non-trade quorums via
  peer-prediction + one portable reputation across trade/moderation/governance. 4258→4725 words.
- `verify.sh` GREEN (0 em-dash, 0 bitcoin/satoshi/crypto). Browser-verified desktop (both headers,
  PDF button opens the PDF).

## [2026-07-15.c] — 🌐 WEBSITE + whitepaper HTML v0.3 + anonymous-publishing runbooks (/loop, 5 beats)

Autonomous `/loop` run, logged in `NIGHTLOG-2026-07-15.md`, 5 beats, `verify.sh` green throughout.
All LOCAL ONLY, awaiting Niko's review + anonymous launch. Nothing deployed or pushed (night-shift
marker enforced it).
- **`resolv-site.html`** — the showcase site (frontend-design + UX-IT). Ink-&-bronze identity shared
  with the whitepaper. Signature: an animated canvas **sortition draw** (a field of many dots, a quorum
  of ~7 drawn in bronze, redrawn every ~4s; static + fully lit under reduced-motion). Sections: hero ·
  significance ("Money no longer needs a banker. Judgment still needs a judge.") · three pillars
  (Karma/Quorum/Sovereignty) · how-it-works 5-step + escrow diagram · honest section · contribute CTA
  (genesis framing, four ways in, GitHub, "no token/no sale/no equity") · footer. Self-contained,
  light/dark, mobile-safe. Browser-verified desktop + mobile + light + dark. Fixed a reveal bug (content
  no longer gated behind `opacity:0` + observer).
- **`resolv-whitepaper.html`** — regenerated from `WHITEPAPER.md` v0.3 (was stale v0.2): new sections,
  stewards, WOW epigraph, de-crypto'd diagram + meta chips, CC0. 0 stale/crypto/jury terms, self-contained.
- **`ANONYMOUS-PUBLISHING.md`** — the foolproof launch path: Tails + cash→Monero + Tor .onion + optional
  Njalla clearnet mirror; metadata + stylometry hygiene; honest limits. Niko executes it.
- **`GITHUB-SETUP.md`** — anonymous repo (Codeberg/Gitea recommended over GitHub for anonymity),
  git-identity hygiene, initial layout (whitepaper first; CC0 docs / 0BSD code), and the PR
  triage/approval workflow: public opens PRs → Claude drafts a rubric'd triage → Niko approves every merge.
- **`verify.sh`** — new mechanical verifier (whitepaper / site / runbook invariants); green.
Name reverted to **resolv** (Troth/Credence/etc. rejected; naming still open). Site's GitHub URL is a
placeholder to swap at launch. Backup at `.backups/20260715-204722-pre-website-loop`.

**Post-loop (same day):** night-shift marker deleted + `/loop` skill fixed (behavioral deploy guard, no
marker/hook). **Cloudflare Pages preview deployed** (Niko's command, his Konsensus account — NOT the
anonymous launch): **https://resolv-1em.pages.dev** (site + whitepaper). Added the **landscape → full
desktop** rule (mobile layout gated to portrait, both pages). **Whitepaper substance completed** ("all
must be in"): §9 sealed totals-only ballots + silent re-vote (vote-buying defense), value-scaled panels,
batch scoring, and the no-moderator question-ranking mechanism; §12 names Chronicle / **Luka Dover** as
the companion reputation graph + cold-start source. Redeployed. Still clean (0 em-dashes, 0 crypto words),
verify green. WHITEPAPER.md now ~4225 words. Next: the anonymous launch (per `ANONYMOUS-PUBLISHING.md`).

## [2026-07-15.b] — 🧭 WHITEPAPER v0.3 — ground-up rewrite (bitcoin-paper register)

Deep-research round (Weconomy corpus, WOW human-action, Chronicle Network, RNG/sybil/license/anon-publish
mechanisms) → protocol corrections → full rewrite of WHITEPAPER.md from scratch. Axiomatic (a-priori human
action, NEVER empirical; correlation ≠ causation), bitcoin-whitepaper pacing, **zero em-dashes**, no-slop
protocol run + mechanically verified, **zero "bitcoin/satoshi/crypto" mentions** (#23 — not a crypto
project; the clock is "the timechain"). 3,959 words (was ~5,000).

Substance corrected: KARMA = universal **portable reputation** (the product; the degree-replacement), not
juror-eligibility. QUORUM (never "jury"), verdict oracle, holds ALL power per case, **NO appeal / NO higher
authority** (deliberate; finality is a value prop vs. fiat litigation). SOVEREIGNTY = third pillar (personal
responsibility; own/sell/selectively-reveal your karma; behavior-change flag = evolution not suspicion).
Costly signal grounded in demonstrated preference; **TIME the equalizer** (tenure ceiling money cannot
exceed). Endogenous per-account entropy + **VDF seal + VRF sortition** (Niko's RNG idea, completed). Correct-
only reward + surprisingly-popular ("no truth, only incentives"). Sybil: proof-of-burn identity, concave
accrual, decay, no "karma millionaires"; personhood-without-ID named as the open hard problem. Cold-start
via existing platforms + Chronicle graph (credit Luka Dover / Cartographers Guild). End-game: general
impartial-verdict / anti-capture voting.

Decisions: LICENSE = maximally permissive — **whitepaper CC0 1.0** (public domain; forecloses a Craig-Wright
copyright attack), **code 0BSD / MIT-0** (Niko: "everyone has the secret sauce"). NAME: Resolv AND Troth both
rejected — OPEN. Pillar-3 = Sovereignty (provisional). Quorum-member term: "peer" rejected — OPEN. Diagrams
(sybil, quorum blind-vote, escrow→outcomes, WoT hops) deferred to HTML regen once name locks. Whitepaper
written clean/neutral (stylometry-safe), NOT in the identifiable WOW register. WOW chapter idea "arbitration
of merit" noted in the WOW vault (`Editorial/CHAPTER_IDEAS_WOW.md`).

## [2026-07-15] — ✏️ RENAMED Heliaia → Resolv · disput.io teardown · ideology pass

Session 2. Niko renamed the project to **Resolv** (working name → `openresolv.com`), dropping the
Greek shortlist. Research + rename executed.

**Rename.** `Heliaia → Resolv` across source `.md` (README, WHITEPAPER, ATTACKS, DEVPLAN, NAMING,
TODO, this file). RESEARCH.md left as the 2026-07-14 snapshot; the ancient-Athenian "Heliaia"
prior-art reference intentionally preserved. The 3 `.html` artifacts still say "Heliaia" —
re-publish under "Resolv" pending Niko's go (outward re-deploy).

**Name research (3-agent workflow, whois-verified 2026-07-15).** `openresolv.com` FREE. Same-name
projects logged, accepted, non-blocking: the **Resolv** DeFi stablecoin (RESOLV/USR, resolv.xyz) and
**openresolv**, the resolvconf tool on Arch/Alpine/Gentoo. Non-Greek alternatives
(Parley/Evenhand/Redress/Truce) all have prime domains taken → none beats Resolv + openresolv.com.
Full detail in NAMING.md.

**disput.io teardown.** NOT a crypto arbitration protocol — a centralized human-mediation ODR
startup (Catallaxy s.r.o., Prague; no chain/token/jurors). Still yields 3 integrable patterns:
(1) a **mediation-first tier** before the bonded jury (cuts jury load/bonds/drand cost); (2) a
**structured nostr evidence schema** for legible, BTS-scorable juror packets; (3) an arms-length
**"software decides nothing" disclaimer** posture. Reject: central Guide assignment, curated
marketplace, non-binding outcomes. Carried in TODO item 3.

**Ideology / "full-stack publishing vault."** Read as Konsensus full-stack publishing + Steph Ango's
"File over app" / Obsidian-vault permanence: own the whole stack, the substrate outlives the tool,
no intermediary can gate/lock/delete. Adopted positioning line: *"Justice as a protocol, not a
platform — nobody to bribe, subpoena, or switch off."*

**Provenance found → new `LINEAGE.md`.** Read Niko's ~2018 **Weconomy** talk ("Taking Cryptocurrency
Mainstream", transcript in the Full-stack-publishing vault). Resolv IS Weconomy's justice layer,
matured: same pillars **Karma · Quorum · Personal Responsibility**. Every open problem Niko flagged
in 2018 (top-karma collusion, naive majority-reward, juror privacy, juror pay, sybil, custody) is
now answered in the current design. Four things Weconomy STILL adds and Resolv lacks: (1) the
**mainstream-UX thesis** (biggest gap — Resolv has no adoption story), (2) an **explicit pre-jury
mediation round** (double-confirms the disput.io finding), (3) **standalone-vs-bundled** framing
(Weconomy-the-marketplace = Resolv's first consumer), (4) **cold-start without airdrops** (open).
Carried into TODO.

**Interactive whitepaper BUILT + published (private).** New self-contained, host-ready file
`resolv-whitepaper.html` — the full whitepaper as an interactive page for the website. Written to
Niko's voice system (VOICE_NIKO_MASTER + WOW/WLD registers + AI-slop guide + write-like-a-boss),
including the new **Origins** section woven into WHITEPAPER.md (Weconomy provenance, in-voice).
Design (per /frontend-design + /UX-IT + /artifact-design; serious-protocol canon — bitcoin.pdf / RFC
/ nostr): book-serif body + monospace furniture (publisher meets protocol), "ink & minted bronze on
laid paper" palette, living marginal TOC (arcreader book-fold + scroll-spy), numbered sections, one
restrained escrow-flow diagram, a sortition-mark signature, light/dark, print, glossary tooltips. No
marketing jargon, no flashiness. Browser-verified desktop/light/dark/mobile + anchor-scroll + figure.
Preview: https://claude.ai/code/artifact/e5f9114e-e7ce-44c7-8e08-5f565d0b765a — the 3 OLD `.html`
artifacts still say "Heliaia" (this supersedes the whitepaper one; republish research/attacks on go).

## [2026-07-14.a] — 📋 DOCS + 🌐 3 ARTIFACTS PUBLISHED (private) — full research → design → whitepaper

Session 1. From a one-paragraph idea to a complete, adversarially-hardened document set.

**Method.** 16-agent Workflow (ultracode): 11 parallel prior-art researchers + 5 red-team
lenses attacking a v0 design sketch. Result found EVERY v0 mechanism fatally/seriously flawed;
the whitepaper was rewritten v0.1 → v0.2 around the fixes.

**Keystone correction:** jury = verdict **oracle**, never a fund custodian. Escrow stays 2-of-2
between traders (Bisq-style); jury outputs one FROST+ROAST threshold sig completing a pre-signed
DLC/adaptor CET. This one change fixes crypto feasibility + money-transmitter law + guardian
cold-start together.

**Markdown deliverables (source of record):**
- `README.md` — index + honest-status statement.
- `WHITEPAPER.md` v0.2 — 14 sections. Karma (eligibility only, not security) · oracle escrow ·
  drand sortition + self-selection + ZK · verdict game (encrypted aggregate tally + surprisingly-
  popular BTS + batch DMI + no "split" + Invalid) · attacker-taxing appeals · sortition backstop ·
  no-token economics · §12 honest limits.
- `RESEARCH.md` — 11 areas, ~90 sources (Kleros/Aragon, Bisq/Mostro/OpenBazaar, nostr NIPs,
  Schelling oracles/UMA, Cheng-Friedman sybil impossibility, P+ε/Dark-DAO/MACI, BTS/DMI/Condorcet,
  FROST/ROAST/MuSig2/DLC/drand, OpenSats funding, FinCEN/MiCA legal, name check).
- `ATTACKS.md` — threat model, 30 findings (12 fatal / 14 serious / 4 moderate), each → its fix.
- `DEVPLAN.md` — 4 phases, ~30 mo, ~$1.9–2.3M, grant-funded. **No earning model, by design.**
- `NAMING.md` — **Heliaia** (recommended, domains free) · Dikasteria (backup) · Psephos (verify).

**Web artifacts (published PRIVATE; share from each page's menu to make public):**
- Whitepaper — https://claude.ai/code/artifact/cc9b9b44-87f5-4493-a3d8-a91905cdb1eb (`whitepaper.html`)
- Research Digest — https://claude.ai/code/artifact/97b9481d-40f4-4310-8bcf-02584e040b87 (`research.html`)
- Threat Model — https://claude.ai/code/artifact/530de0db-833a-4191-874e-89eb9f04c926 (`attacks.html`)
- One visual system (verdigris/limestone, serif+mono, psephos motif); cross-linked doc-set nav;
  light/dark + print. Re-deploy: republish same file path → same URL.

**Verify:** no `verify.sh` (docs/research project). Content self-consistent across md ↔ html.
DEVPLAN + WHITEPAPER still carry `⟨NAME⟩`/Heliaia-provisional framing — name not finalized.
