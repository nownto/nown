# NOWN — MASTER DESIGN
**The operational map for the protocol architecture, the whitepaper, the site, and every standing decision.**
Subordinate to [[ARCHITECTURE]] (the bible, written 2026-07-20 via the architect protocol) — read the bible FIRST, then this file. On conflict the bible wins. Updated with every substantive change; the change log is at the bottom.

**Reputation-first (bible §1, 2026-07-20):** Nown is portable reputation for sovereign individuals — the quintessential bond between strangers, reinvented. Karma is the product; dispute resolution is one example use, never the definition. Judged by merits not certificates, by peers not gatekeepers. The protocol commoditizes trust: every action carries a visible, unavoidable consequence, monetary or reputational, while full anonymity stays possible under separate karma keys. It does not promise truth, only consequence reached from evidence without prejudice or costless corruption (scoped 2026-10-13: a promise to pay the seats that open one outcome if it loses is a possibility of corruption the capture bound does not price, stated open in [[OPEN-PROBLEMS]] "Bribing a panel"); perfect is the enemy of functional.

---

## 1. Identity

- **Name:** Nown. Pun on "known": you are *nown* by your record, not your name. Wordmark **NOWN** (JetBrains Mono ExtraBold, mirrored-reflection motif), prose **Nown**. Never Heliaia, never Resolv, never UAP (all historical).
- **One line:** a peer-to-peer protocol for portable trust between strangers. (Arbitration is one use, never the definition; the old "portable trust and merit-based arbitration" line is retired 2026-07-30 for consistency with every public surface.)
- **Pillars:** [[karma]] · [[quorum]] · [[sovereignty]].
- **Live:** https://nown.to (+ www) ← Git-connected Cloudflare Worker `nown-site` (Konsensus Network account) ← merge to `main` on github.com/nownto/nown. `omnifinn` pushes; Niko merges; **merge = deploy**. **🚀 LAUNCHED 2026-07-18 at whitepaper v0.1** (PR #2 merged). **Publish scope (current, per `public/` and [[DEPLOY-v0.1]]):** the lander, `what-is-nown.html` (HTML + PDF), the whitepaper (HTML + PDF), the Collaborative research paper (HTML + PDF), the figures both papers carry, the OG card and favicons, and the GitHub link. The article SHIPS. The simulations stay local. Rollback: `wrangler rollback` on nown-site.
- **License (locked 2026-07-16):** the **Unlicense**, everything, all through. No CC0 anywhere.
- **Posture:** pseudonymity, not anonymity (paper byline "Anonymous" is authorship convention). ANONYMOUS-PUBLISHING.md is the runbook for a future .onion mirror only.
- **Superseded, kept here (zero-loss):** the Bitcoin triad, "The internet solved information. Bitcoin solved money. Nown solves judgment." It was the site hero until 2026-07-20 (§4 records the cut) and it appears on no surface now. It is not the one line, not a pillar, and not site copy.

## 2. Register (whitepaper + all public text)

- Bitcoin-whitepaper formal: short declarative sentences, a-priori arguments only, never an empirical claim, honest limits stated plainly.
- **Banned in the paper:** em-dashes, en-dashes, the words bitcoin/satoshi/crypto/jury/juror, protocol brand names (describe primitives functionally: "a delay function", "a verifiable function", "a public clock no participant controls").
- Quorum members are **stewards**. The quorum **decides and never holds**; attesting is the parties' verb, and a panel with no power over the event is a witness, not an oracle ([[ARCHITECTURE]] §0). **No appeal**: finality is the value proposition.
- Site may be one register warmer but never salesy; the site names no other network (the Bitcoin triad was cut 2026-07-20, §1).
- **Dead vocabulary (2026-07-26 rulings):** staked standing, standing at risk, staking karma, unresolved, drawn (the panel is **called**), notch. Karma is never staked, escrowed, or transferred; money is what gets escrowed.
- Stylometry hygiene: no catchphrases (no "skin in the game"), no personal tics; PDF builds date-free and toolchain-free.
- **No rhetorical absolutes (Niko, 2026-07-16):** "always/never/every/no one" only when stating an actual mechanical property ("the quorum never holds the funds" is fine; "people always propose" is not). Prefer "commonly raised concerns". Copy everywhere: much simpler, more concise, to the point.
- `verify.sh` mechanically enforces, on WHITEPAPER.md: 0 em-dashes, 0 en-dashes, 0 mentions of bitcoin/satoshi/crypto, 0 uses of honest/honestly/dishonest/virtuous/malicious, the Unlicense line present, no stale CC0. On the site: self-containment, the viewport meta, dark mode, and the Nown/whitepaper/GitHub/what-is-nown references. **jury/juror and true/false are register rules, not machine checks**; the reader enforces them.

## 3. Protocol architecture — the two documents (rebuilt to the first-principles spine 2026-07-22)

**One spine, two depths** (Niko, 2026-07-22): axioms, principles, architecture, the build, the
application layer. WHITEPAPER, ARTICLE, and `what-is-nown.html` present the same concepts in the same
order. The paper is the barebones build spec: a reader must be able to build Nown from it alone, and
nothing else belongs in it. The article carries the reasoning, the implications, the depth, and later
the simulations. Dispute resolution is NOT a section anywhere; it is one use inside the application
layer. "What Nown is for" is not a section either; `what-is-nown.html` is that page.

- **WHITEPAPER.md** = the build spec (v0.1). Renders to `nown-whitepaper.html`
  (render-whitepaper-html.py) + `nown-whitepaper.pdf` (build-pdf.sh, TikZ figures).
  **Sections (re-derived from WHITEPAPER.md, 2026-07-30):** Abstract · 1 Trust between strangers ·
  2 Pretty Good Trust · 3 Keys · 4 The record · 5 Karma · 6 Dealings · 7 Oracles · 8 Quorum · 9 Seals ·
  10 Block time · **11 Randomness** · 12 Nodes · 13 The application layer · Closing · References.
  The old **§8 The call is gone** (2026-07-30): the call is application layer, so its mechanism folded
  into 8 Quorum and its delivery into 13. **§11 Randomness is new** and states the beacon as an object
  separate from the clock. There is **no Karma DOT section** (abolished 2026-07-24; DOT belongs to the
  application layer).
  **Figure anchors (whitepaper):** karma-flow-plain (§6) · quorum-flow + quorum-draw + karma-flow-money +
  quorum-scaling (§8) · seals (§9) · karma-dot + one-record (§13). The article additionally carries
  quorum-call in its §8. The map is derived from
  the FIGURE markers in the file, never kept by hand: `grep '^## \|^FIGURE' WHITEPAPER.md` is the check,
  and it is re-run whenever a section moves.
  **The paper carries SOLUTIONS ONLY (Niko, 2026-07-22): facts, no open problems, no hedges, no
  invitations to debate.** Every unfinished thing lives in the article. No fork mentions; the closer is
  rebuilt. **2026-07-26, two changes to note:** the block-time footnote is Niko's sentence verbatim and
  reads **"globally verified proof of work"**, restored on his second-pass ruling: block time is bitcoin's
  clock, kept by that work, and there is no other block time. Nown's own future clock is **pulse time**,
  which is never called block time and never "the pulse clock"; the register bans the word bitcoin from
  the paper, so the footnote describes the clock functionally. And §12 Nodes now carries the record's **agreement rule** (the fingerprint committed
  first is the record for its interval, ties by the lower value), where it previously stopped at nodes
  holding and serving. Both are flagged for him.
- **ARTICLE.md** = the **Collaborative research paper** (v0.1), **mirrored 1:1 to the whitepaper's
  sections** (Niko, 2026-07-24). Each section opens with a short hand-written intro and expands into a
  **"Dive deeper"** disclosure (EXPLORE marker) carrying that section's reasoning, uses, and
  open-problem cards; the cards live with their sections rather than in a section of their own.
  **A card's "Work on this problem" link goes to its own section of [[OPEN-PROBLEMS]]** at the repo root
  (`blob/main/OPEN-PROBLEMS.md#reading-the-tally` and so on, seventeen cards, seventeen sections as of
  2026-10-13), never to a GitHub issue tracker (changed 2026-07-26: an issues link pointed at an empty
  tracker on day one, and the file ships with the payload, so the links resolve with nothing else done).
  If issues are opened later they are cross-linked from OPEN-PROBLEMS.md and the paper does not change
  again.
  **What the build actually guarantees (since 2026-07-24, state it plainly):** `compose-article.py`
  injects the **Abstract alone** (the single WP-INTRO marker) and checks that the numbered section
  TITLES match the whitepaper one to one. Nothing else is injected and nothing else is compared, so
  **every section intro is hand-written prose that can drift from the paper without failing any build.
  Both surfaces are read side by side, by hand, whenever either one moves.**
  Footnote definitions are single-sourced from the WP; ARTICLE.md adds only ids the WP lacks (key, ring,
  vdf, pgp, web). Renders to `nown-article.html` (build-article.py: composes, then renders; footnotes as
  click-popups, CAROUSEL/CARD as scroll-snap carousels, EXPLORE as a details disclosure) +
  `nown-article.pdf` (build-pdf.sh composes first; EXPLORE strips; PDF title "Nown: Collaborative
  Research Paper").
  **Its section list is the whitepaper's, one to one**, so it is read off WHITEPAPER.md and never kept
  separately here; `compose-article.py` fails the build the moment the titles diverge. Beyond the intro,
  each section carries its own reasoning, its uses, and its open-problem cards, and the cards are the
  open questions of [[ARCHITECTURE]] §6, one to one with the seventeen sections of [[OPEN-PROBLEMS]]:
  reading the tally, rings of keys, one close per dealing, enough voluntary voters, the panel size
  function, the bar and the answer rate, storing the evidence, murky evidence, bribing a panel, funding a
  bond unlinkably, paying the seat on the rail, what a seal carries, sealing a company, reading the seals,
  **pulse time**, the native beacon, and keeping the record. "The genesis" and "two keys looping" retired
  on 2026-10-13, and article §6 "Seeing repetition" went to legacy with the pair tag ([[DECISIONS]]). The
  application-layer section also carries the DOT arithmetic, the uses carousel, Chronicle, and the
  reference client.

- **what-is-nown.html** = the one-pager, the eight concepts in cards, hand-authored HTML with no
  markdown behind it. It is the SOURCE of its own text: `win-to-md.py` reads the page (title, hook,
  lede, then each `.c` card as a numbered section with its bullets) and emits the markdown that
  `build-pdf.sh win` typesets into **`nown-what-is.pdf`** (PDF title "Nown: What is Nown?"), through the
  same `nown.latex` template and the same metadata discipline as the other two. A second copy of the
  text is never written. `verify.sh` holds the extractor's section count equal to the page's card count,
  so a ninth concept cannot appear on the page and be missing from the print. The page carries the same
  PDF control the whitepaper and the article carry (2026-07-27).

**Karma vs Karma DOT (Niko, 2026-07-22; DOT corrected 2026-07-26; karma amended 2026-10-13).** Karma is
the key's SCORE, computed by every reader from his own dealings, the receipts shown to him, and the
record (§0), and karma is never called a density. **Karma DOT is an application-layer metric, not a
protocol object** (2026-07-24): no DOT section anywhere, and the papers name it in the application layer
as the example of a metric a reader computes on top of karma. Its reading is **score ÷ (age + a settling
constant)**: plain score ÷ age divides by zero at a key's first appearance and is maximal at birth, so a
key one block old with one dealing would outrank every veteran. How a reader dates a key that has no
entry on the record is open (2026-10-13). The article carries the arithmetic. The trailing-window
formulation is DEAD (it contradicted DOT).

**Timekeeping (Niko, 2026-07-22; the two clocks named 2026-07-26, second pass).** Karma is measured
against **block time**, defined in a footnote in both papers. **Block time is bitcoin's clock, kept by
globally verified proof of work. There is no other block time.** Nown's own future clock is **PULSE
TIME**, and it is never called "the pulse clock" and never "block time". The whitepaper cannot use the
word bitcoin (register rule, `verify.sh`), so it describes the clock functionally. Nown is never
described as "anchored" to any network; the coupling to a borrowed clock is an open problem carried by
the ARTICLE and [[OPEN-PROBLEMS]] alone (the WP is solutions-only). See [[ARCHITECTURE]] §6.7,
[[block-time]], [[pulse-clock]].

**Figures + print, one engine (2026-07-22).** A `FIGURE <id> :: <caption>` marker in the prose is the
only declaration of a figure. `figures/<id>.svg` renders in the HTML, `figures/<id>.tikz` in the print,
resolved by inject-figures.py; a marker missing a twin fails the build instead of shipping a
figure-less paper. `build-pdf.sh [whitepaper|article|win|all]` runs at content-change time, and the site
buttons link the built artifact, so a reader's print costs nothing. The manifest-anchor scheme is
SUPERSEDED (legacy/figures-pre-karmaflow/).

**Three surfaces, three prints, one engine: XeLaTeX (2026-07-27).** Each of the three public documents
has a typeset PDF and a control that opens it: `nown-whitepaper.pdf`, `nown-article.pdf`, and
`nown-what-is.pdf` (from `what-is-nown.html` via `win-to-md.py`). The engine is **xelatex**, and the
template loads Latin Modern through fontspec, which is Computer Modern's Unicode descendant, so the
typeset result is the one pdflatex produced (same page counts: 10, 22, 3). XeLaTeX's output driver signs
its work after TeX has finished, so `build-pdf.sh` runs it with `-V 4` (the Info dictionary stays a
plain object) and then blanks `/Producer` and `/CreationDate` in the finished file, padding with spaces
so every cross-reference offset still holds. The trailer id is rewritten as a hash of the file's own
bytes, so a rebuild of unchanged text is byte-identical. **Title and Author are the only fields
`pdfinfo` reports.** `verify.sh` fails if any of the three prints is older than a source it prints.

Locked protocol calls (rebuilt 2026-07-30 to the karma-keep model, amended 2026-10-13; [[ARCHITECTURE]]
§0 is the wording):
**THE RECORD HOLDS MARKS DOWN AND SEALS. NOTHING ELSE, EVER.** (Niko, 2026-07-28; amended 2026-10-13). A
dealing is never written to it: not its terms, its outcomes, its oracle, its deadlines, its fee, its
evidence, its ballots, or which two keys took part. Check every "on the record" sentence against this
line. A ruling against a key lands as one mark down. A ruling for a key leaves it a receipt, signed by a
counterparty who is not that key, which the key carries and shows to whom it chooses.
**A mark is a mark** (Niko, 2026-07-29; amended 2026-10-13): karma is computed by every reader from his
own dealings, the receipts shown to him, and the record. Every receipt a reader credits counts one up,
every mark down counts one down for every reader, and a key's karma is the sum, so it differs by reader.
It is **not fractionable**, and there is **no limit in either direction**. Nothing sizes a mark or a
receipt, and *rate*, *band*, *percentage*, *ladder* and *proportional deduction* are dead words. **The
sybil bound**: a reader credits a receipt only if his own dealings reach the key that signed it. A key
his dealings do not reach confers nothing, so two empty keys dealing only with each other earn no credit
with any other reader, however often they deal. Karma is **minted, never transferred**, and never
staked, escrowed, or lent. Vouching is retired entirely (Niko, 2026-07-28): no voucher, no third key in a
ruling. A fresh key is at zero, and time alone never moves a score.
**Two words for two objects**: a RULING is *correct* or *incorrect*, comparing a result to terms the
parties fixed themselves; *up* and *down* are the two directions of karma, a credited receipt one up and
a mark down one down. Never *good*, *bad*, *positive* or *negative*.
**One dealing type, money voluntary**: certifications, quorum seats, and node service are the same
object with different attachments; a dealing that carries money is that object with deposits attached.
**The arbitration fee is posted at creation** by whoever opens the dealing: unused it returns, used it
pays the panel, and in the reference two-of-two escrow the ruled path reimburses it from the loser's
deposit once both traders sign that path (F5).
**No middle state**: three polar rulings between two keys. A deadline that passes with neither
attestation nor verdict closes the dealing as up for both, which leaves each key a receipt; the timeout
is not an outcome of its own.
**Keys are property** (public = the visible account and the anchor of everything the key carries, not a
name or identity; private = control/ownership; sellable; how a key's receipts pass with its private half
on a sale is open, 2026-10-13). **Key loss is final**, with no recourse and no authority to restore.
**Exactly TWO oracles**: the parties attesting, and the [[quorum]] deciding between the outcomes fixed
before the dealing. Reading karma is an **application-layer gate**, an oracle only figuratively; a panel
with no power over the event is a **witness**, not an oracle. An outside oracle lives only in a fork.
**The [[quorum]] is a plain majority guessing game**: the panel is **called**, **eligibility is karma
above a bar as both parties read it** (§0, 2026-10-13; no roster is published, and the two parties are
excluded **at the call**, which the parties' own clients issue, because the record carries nothing about
a dealing), **signing is seating** (a steward signs every outcome his seat can have when he accepts, the
stewards sign the oracle side together, and the slot closes when the quorum is full), one seat per key
is enforced by a **linkable ring signature with the case bound into the tag**, choices are
**committed then opened** after the deadline, and on an even count ONE SEAT IS DROPPED AT RANDOM by the
protocol's own beacon, with that steward's bond returned. The verdict is the outcome most of the OPENED
choices carry, it is final within a block-time deadline, and the quorum never custodies funds. How a
steward proves both readings without being named and without either party at the call is open
(2026-10-13).
**A seat pays money, never karma**: for a match, bond back plus a **bounty** out of the fee plus **a share
of the bonds the missing seats forfeited**; for a miss or a silence, the bond goes **to the seats that
matched** (Niko, 2026-07-30, restoring his original design). The payout turns on one public number, the
count of matching seats, so a steward signs one paying path per possible count when he accepts. Nothing
is written to a steward's key, because crediting karma would name him as a panel member. A seat settles
in money alone and yields no receipt (Niko, 2026-10-12; §0 since 2026-10-13). A key that wants its
stewarding known affixes a **steward seal**, which names no case.
**The record carries no seat** (corrected 2026-07-30). The count of seats is a fact of the call round and
the settlement rail rather than of the record, and where it is visible it says how many strangers read a
case and nothing about any of them. **What stays hidden is WHO holds the seats.** The earlier "panel size
is public, deliberately" framing rested on a public tagged registration written to the record, which the
karma-keep model removes; the article states what a count does and does not reveal.
**THE PANEL IS ONE SIDE OF A DEALING, AND THAT SETTLES THE BOND** (Niko, 2026-07-26, second pass, his
construction; [[ARCHITECTURE]] §0 Quorums (9), which CLOSES §6.11 the same day it opened). Every
registration carries a one-time key; when the ballot clock starts those keys are the panel's side of a
dealing made SEPARATELY with each steward, so every steward deals with a part of himself, one share in
the total size of the quorum, as a member deals with the cooperative he belongs to. As many dealings as
seats, each with two paths fixed when its steward bonds, each resolving on its own against the same
verdict. **There is no joint pot, no threshold, and nothing signed at settlement** (Niko, 2026-07-28;
the multisig reading was superseded).

The pre-compression v0.4 index (SUPERSEDED, kept for reference only; 17 sections, ~9,525 words):

1. **The problem** — trust before a trade, judgment after; every third party is a point of capture.
2. **Karma** — portable reputation computed from a public signed log; five-factor magnitude (risk-scaled, per-source diminishing, tenure ceiling, diversity, trust-flow weighting); **canonical computation**: fixed weights per protocol version, bonded summary publishers, fraud proofs from the log.
3. **The costly signal** — karma moves only on paid-for acts; vouching stakes the voucher (quadratic budget, fraud chargeback).
4. **The price of time** — tenure ceiling no money lifts; capital buys a fast start, never a commanding position.
5. **Escrow** — 2-of-2, all outcomes pre-signed; cooperative close stays open to the last moment; dispute opening consumes the escrow inside a fixed margin before timeout; **late settlement after panel draw pays the pre-posted fee** (parties buy back their dispute, never the stewards' time).
6. **The quorum** — odd panel of anonymous stewards above karma threshold, graph-distance from parties, cluster-capped; **young-network degradation is disclosed on a pre-published schedule** (distance relaxes, escrow bound tightens).
7. **The case file** (NEW v0.4) — seal-first/unveil-second evidence: blinded fingerprints bound to case+side, all-or-nothing reveal, one public immutable record, size caps, silence defaults; draw opens only after the file closes; per-steward private exhibit ordering.
8. **Sortition** — per-account endogenous entropy seeds; **commit-first ordering** (eligibility frozen at opening record; entropy window opens at file close; public-clock mark joins the input; delay function outruns the window); **transport anonymity** (nothing addressed, everyone fetches everything, uniform cover traffic); **no redraws** — one seed-fixed order, no-show shifts one seat to the pre-set successor; opening margin; cluster caps.
9. **The verdict** — sealed ternary ballot (guilty / not guilty / unresolvable); majority pay; batch scoring above coincidence baseline (SP layer CUT 2026-07-16 — statistically void at n=5-25; forecast ballot lives ONLY in §15); correlated-error slashing with honest-dissenter corollary; **panel-self-tally**: joint per-case key born split (no whole key ever exists), homomorphic sealed counts, ZK validity + fragment proofs, silent re-vote as uniform traffic, stated bounds (majority could open a ballot = the same coalition that writes the verdict; unanimity reveals by subtraction); grave-case question round (budgeted, no moderator); retrospective review; **nameless settlement (2026-07-17)**: scoring opens nothing further — score is a function of (hidden vote, open totals); pay claimed from a fresh key via one-of-many ballot proof + spend-once ticket, payee key bound in-proof, claims uniform over the whole settlement window; bonds return only against a clean-score proof (slash-by-silence, lapses unattributed); overturns restate totals, settle by the same proofs; standing converts by epoch proofs in coarse steps; NO ex-post steward-to-case linkage anywhere.
10. **The deadline** (NEW v0.4) — hybrid deadline (public clock AND delay function); quorate threshold per tier, oversampled seats; top-tie reads unresolvable → refund; identifiable-abort signing (withholding is the one attributed act, penalties rise with simultaneous withholders); one refill along the same fixed order; then the **pre-signed long-stop ladder ordered by objectively committed milestones** (bare refund would pay the deadlock-loving party), stake bound covers the best rung; long-stop fees burn.
11. **Sovereignty** — rules on the trade, never the person; accounts sellable (transfer markers); **key rotation/recovery**: successor signing with public delay, committed recovery key beats working key, recovery lineage = true ownership; lost keys = fresh start, no authority can restore.
12. **Economics** — deposits pre-fund disputes; deposits scale down with karma **to a floor** (decision-time security: fresh capital secures, karma only discounts); **aggregate exposure cap**: sum of open value-at-risk ≤ fixed multiple of a locked headroom bond (deposits don't count; karma never raises it; self-enforcing via client checks on the public record); verdict moves karma both ways; **unresolvable pays stewards from pre-posted fees** (below decided-verdict pay); protocol takes nothing, no earning model by design.
13. **Sybil resistance** — uniform creation sacrifice; decay unless renewed with distinct counterparties; **fabrication bounty** (bonded accusation to a quorum; ring's best-paid witness is its own member).
14. **Adoption** — network good, no lab proof possible; read existing costly graphs; Chronicle Network (Luka Dover) interop.
15. **Beyond disputes** — bounty-funded outcomeless questions; forecast ballot survives HERE only (wide panels required); forecasts seal and add like ballots, the rule reads two totals, no single answer or forecast ever opens (2026-07-17).
16. **Limits** — bought signing keys (a bought vote now fails the batch bar and forfeits its bond, 2026-07-17), off-protocol collusion, personhood-without-ID, graph purchase; **social fork as final backstop** (recompute standing under new fixed weights from the same log; attacker keeps entries, loses audience).
17. **Conclusion** + numbered **References** (15 entries, real).

**Open calls (Niko):** (a) RESOLVED 2026-07-17 — forecasts settle totals-only, no single answer opens ([[nameless-settlement]]); (b) RESOLVED 2026-07-17 — heavier machinery bought: nameless settlement removes ex-post linkage by mechanism; (c) parameter calibration: cap multiple, window spans, opening margin, ladder delay, degradation schedule — still open.

## 4. The website (public/index.html = nown-site.html)

Identity: ink & minted bronze on laid paper; serif body (Iowan stack) + mono furniture; canvas sortition-draw hero; light/dark via tokens; fully self-contained (fonts/icons inline); favicon = ink rounded square, extrabold bronze "n" + fading mirror (paths, not text).
Page order (current, simplified 2026-07-22 to a front door): **hero** (the NOWN wordmark, "known by your
dealings, not your name" (was "record", swapped on Niko's click 2026-10-13), "Portable trust between strangers. A shared trust layer no one owns", the
record canvas behind it) → **two buttons**, the "What is Nown?" invitation and "Read the whitepaper" →
**footer** (PUBLIC DOMAIN · OPEN PROTOCOL · NO COMPANY). That is the whole lander. The five-section
page is gone: why-it-matters, pillars, principles, related work, and contribute moved off the front
door, and the rich v2 (karma-over-time interactive, #case step-through, #simulations, #compare, #faq)
is preserved in legacy/ and git history. Cut from the old v2 and still cut: the Bitcoin-analogy hero
("Nown solves judgment"), the "no token / no equity" crypto-defensive copy, the hedging ("does not
promise truth").
Nav: NOWN · Whitepaper · Article · GitHub · What is Nown? + the theme toggle.
`what-is-nown.html` is the first-touch page (the eight concepts, plainly); the lander invites into it.
Its nav also carries the PDF control (`nown-what-is.pdf`), as the whitepaper and the article do; all
three drop it below 620px, where the HTML is the read.
Hard rules: animate transform/opacity only, NEVER gate content behind opacity:0; reduced-motion = static legible fallback; honesty captions on all simulations ("illustration of the incentive design, not a measurement"); no invented numbers.

## 5. Ops

- **Source of record:** this directory (NOWN/). The repo carries: WHITEPAPER.md, ARTICLE.md, the build tooling at root (compose-article.py, build-article.py, render-whitepaper-html.py, inject-figures.py, win-to-md.py, build-pdf.sh, strip-hold.py, verify.sh, nown.latex), `figures/`, `public/`, README.md, LICENSE. **Stays LOCAL:** ARCHITECTURE.md, MASTER-DESIGN.md, GUARDRAILS.md, VOICE_NOWN.md, CLAUDE.md, wiki/, CHANGELOG/TODO/PIPELINE, ATTACKS/RESEARCH/LINEAGE, archive/, legacy/, and `nown-site.html` (the dev master). KARMA.md is superseded and lives in legacy/ ([[DEPLOY-v0.1]] holds the payload list).
- **Public build (2026-07-17):** `nown-site.html` is the DEV master and carries local-only content inside HOLD markers. The repo's `public/index.html` = `./strip-hold.py nown-site.html OUT` (mechanically removes every HOLD region and asserts nothing held leaks). Never copy the dev master to the repo directly. **Prod carries (v0.1):** the lander, `what-is-nown.html` (HTML + PDF), the whitepaper (HTML + PDF), the Collaborative research paper (HTML + PDF), the OG card and favicons. The simulations stay local until Niko releases them.
- **Workflow:** local edit → sync to repo clone → verify.sh + structural checks → commit branch → PR → Niko merges (= deploys). Never merge, never deploy directly.
- **PDF:** `./build-pdf.sh all` (pandoc + **xelatex**, Bitcoin-paper template `nown.latex`, Latin Modern via fontspec) builds all three prints: `nown-whitepaper.pdf`, `nown-article.pdf`, `nown-what-is.pdf`. Metadata-free by construction (SOURCE_DATE_EPOCH; the driver's `/Producer` and `/CreationDate` blanked in place; content-derived trailer id, so a rebuild of unchanged text is byte-identical). Check `pdfinfo` after every rebuild: Title and Author, nothing else.
- **verify.sh** must be GREEN before any commit.
- **Vault:** this directory doubles as the Obsidian vault (open folder as vault). Conventions per FSP vault-librarian: wikilinks everywhere, one node per concept in `wiki/`, CHANGELOG = ship log, TODO ☀️ START HERE = session state, zero-loss (nothing deleted; superseded → `legacy/`).

## 6. Decision log (newest first)

**From 2026-10-05 new decisions are logged in [[DECISIONS]] at the repository root.** The entries below
stay here as the record up to 2026-07-30.

- **2026-10-30 (pointer; the entries are in [[DECISIONS]]):** the MVP audit: nine clicks gate a buildable
  spec, six of them the quorum close; the time estimated with bases; §0 unchanged. [[mvp-blockers]] ·
  [[mvp-audit-2026-10-30]].

- **2026-10-13 (pointer; the entries are in [[DECISIONS]]):** §0 amended on Niko's four clicks to carry
  his two 2026-10-06 rulings; the pair tag and the genesis open problem retired, leaving seventeen open
  problems. The rule files' old wording: [[GUARDRAILS-VOICE-passages-pre-2026-10-13]].

- **2026-07-30 (the corpus rebuilt to the karma-keep model):** §0 of the law was rewritten on 2026-07-29;
  everything downstream caught up today. [[ARTICLE]] rebuilt to the whitepaper's 13 sections (the old §8
  "The call" folded into Quorum and the application layer, a new §11 "Randomness" added), the band / rate
  / percentage / proportional-deduction model removed everywhere, the eight-field seal schema retired for
  short free text that **mints**, the roster replaced by privately tested eligibility with the parties
  excluded at the call, and "the verdict is public on the record" corrected. [[OPEN-PROBLEMS]] went from
  fourteen entries to fourteen different ones: three retired (karma-looping, the rates, the case preview)
  and three added (reading the tally, storing the evidence, the native beacon), with "the bond and the
  fee" folded into "enough voluntary voters". `what-is-nown.html` corrected on five of its eight cards.
  [[ARCHITECTURE]] sections 1, 4, 5 and 6 swept of the inline SUPERSEDED patches that had made the law
  contradict itself, with two new open questions carded (the native beacon; naming the two directions).
  [[VOICE_NOWN]] given the mark/ruling vocabulary law. Nine `wiki/` notes rewritten and three added
  ([[mark]], [[zero-key-rule]], [[randomness]]). Every removed passage is preserved under `legacy/`.

- **2026-07-26.b (second pass: three more rulings, and the invitations moved into the repo):** Niko ruled
  three things after the eight above, all now law in [[ARCHITECTURE]] §0 (Quorums items 8 and 9) and §6.7.
  **(A) Panel size is PUBLIC, deliberately, for now.** *"For now we keep quorum size visible public
  information and later consider if it is a problem to be solved."* It could not be hidden without
  machinery the design refuses (public bonds, public tags every node compares, a checkable panel
  minimum), and it is load-bearing for (C). What stays hidden is WHO holds the seats. Every surface that
  said a steward does not know how many sit is corrected.
  **(B) Block time is bitcoin's clock, kept by globally verified proof of work.** There is no other block
  time. Nown's own future clock is **PULSE TIME**, never "the pulse clock" and never "block time". The
  whitepaper's footnote is back to Niko's verbatim wording; the register still bans the word bitcoin from
  the paper, so it describes the clock functionally.
  **(C) The steward bond settles on the majority's own signatures.** Niko's construction, and it CLOSES
  what §6.11 had logged as open the same day. The panel is ONE side of a dealing, not a crowd of separate
  ones: each registration carries a one-time key, those keys are the panel's side once the ballot clock
  **SUPERSEDED 2026-07-28:** the multisig reading was mine; the quorum is a cooperative and nothing is
  signed at settlement. See ARCHITECTURE 2026-07-28.


- **2026-07-26 (the pre-publish review: eight protocol rulings, and the corpus rebuilt to them):** A full
  adversarial read of every surface returned 110 flagged items; Niko answered them and approved eight
  changes, all now law in [[ARCHITECTURE]] §0.
  **(1) No staked standing.** Karma is never staked, escrowed, or transferred. A correct ruling adds an
  amount fixed from the OTHER key's karma band, so a key with no karma confers none and two empty keys
  add nothing to each other: the sybil bound with no stake in it. An incorrect ruling writes a permanent
  mark and deducts a fixed share of the failing key's OWN karma. The name karma stays; "notch" is not
  protocol vocabulary. *(Superseded: 2026-07-29 replaced the amounts with one mark per dealing, and on
  2026-10-13 §0 moved the zero rule to the reader, who credits a receipt only if his own dealings reach
  the key that signed it.)*
  **(2) One dealing type, money voluntary.** Certifications, quorum seats, and node service are the same
  object. The arbitration fee is posted at creation by whoever opens the dealing; unused it returns,
  used it pays the panel, and where money rides the loser reimburses it from his deposit. This is what
  pays a panel called to ratify a fact no money rides on.
  **(3) No middle state.** *(Refined 2026-07-27: three polar rulings, and a timeout closes as both correct.)* Every dealing ends in one of its outcomes, one of which was called the timeout
  outcome. "Unresolved" is banished.
  **(4) The quorum package.** A fixed bounty per matcher instead of a share of a pool, forfeited bonds to
  the parties, ballots committed then revealed, n blocks to answer or forfeit, seats opening at a block
  no one can predict, the parties removed from their own case's roster, a linkable ring signature for
  registration, and (superseded 2026-07-27) a named-position drop on an even count, now a random set-aside.
  **(5) A seat pays money, never karma.** Crediting karma to a steward would name him as a panel member.
  A key that wants its stewarding known affixes a steward seal, which names no case. New law with it:
  **consent and consequence** governs everything written to a key.
  **(6) The verdict is enforced by consequence, not cryptography.** The adaptor-secret escrow
  construction is dropped everywhere; signing the ruled path is the last act of the dealing, and
  refusing is a failed dealing. *(Narrowed 2026-10-13, [[DECISIONS]], with (2): the ruling leaves the
  receipts and any mark down. In the reference two-of-two escrow the deposits and the loser's
  reimbursement of the fee follow the ruled path once both traders sign it, and the timeout path when
  either does not. A refusal writes no further mark.)*
  **(7) Capture priced honestly.** The pool is the ROSTER, never "the network", and because seats are
  voluntary the bound is stated over the answering population: n >= ln(1/e)/(2(1/2-p)^2).
  **(8) A denied certification marks the ISSUER alone.** The subject countersigns to consent and is not
  a party to the ruling.
  Also adopted: the canonical root for an interval is the one committed to block time FIRST (ties, the
  lower root value); DOT reads score ÷ (age + a settling constant) at the application layer; key loss is
  final; the panel is CALLED, never drawn; there are exactly two oracles and reading karma is a gate; a
  panel with no power over an event is a witness. This file rebuilt to all of it: §1 publish scope and
  the superseded triad, §2 register and dead vocabulary, §3 section map, article name, and the locked
  calls, §4 the lander as it is, §5 the repo/local split, §7 the standing set.

- **2026-07-22 (public key is NOT a name/identity; site final-correction pass):** Niko: "the public half is
  most certainly not your name... this is not about proving identity. identity is worthless. trust is what
  we want." LOCKED: the public half is the visible account others know a key by and the anchor of its
  record; a name MAY be appended but never by default and is never equated with the key. Nown is about
  trust, not identity. Reframed everywhere (ARCHITECTURE §key, GUARDRAILS §2, MASTER-DESIGN, article §2,
  what-is-nown). Same pass: lander hero → "Portable trust between strangers / A shared trust layer no one
  owns"; animated background changed from the random-quorum canvas to "the record" (block-time sweeping a
  key-lattice, minting-then-decaying karma); footers standardized to one centered row of three linked
  declaration words; GUARDRAILS §0a standing orders written. All local, verify GREEN, not deployed.
  *(2026-10-13: §0 reads "the anchor of everything the key carries", and a key now carries receipts off
  the record, so GUARDRAILS §2 and [[VOICE_NOWN]] §6 use §0's words.)*

- **2026-07-20 (karma-flow mechanism + full rework to the new model, launch-ready v0.1):** Niko ran a
  10-statement spec round then an architect round that produced the fundamental building block,
  [[karma-flow]]: karma changes only through an interaction inside a user-defined CONTEXT (which fixes
  the success oracle + the karma rule); on success karma RADIATES to a key from the standing its
  counterparty staked, bounded by stake times counterparty standing, once the oracle confirms; on
  failure the failer is permanently marked. *(Superseded 2026-07-28: vouching retired.)* Who/how-much/
  from-where/when all answered; never a free vouch ([[no-endorsement]]). **Success oracle** = attestation
  / drawn [[quorum]] (also ratifies contracts) / karma-as-its-own-oracle (hiring, access). Karma is the key's SCORE, and
  **Karma DOT** is that score over the time the key has been alive (age counts for nothing; quick to
  climb, hard to hold; idle time divides the density down); constants still open. *(The trailing-window
  wording here was superseded 2026-07-22 by the DOT definition; see §3. The staked-standing and
  drawn-quorum wording in this entry was superseded 2026-07-26: karma is never staked, the amount added
  is fixed from the other key's karma band, a failure deducts a share of the failing key's own karma, and
  the panel is CALLED. See the 2026-07-26 entry and §3.)* The old burn / conservation / [[tenure-ceiling|tenure]] model is
  formally dead (superseded, tombstoned to legacy/, not deleted). Keys are PROPERTY (public = visible account/record-anchor,
  not a name or identity; private = control/ownership; sellable; a company sells with its key). **WHITEPAPER.md** reworked to this
  (MVP-complete, known issues each linking a "Work on this problem" GitHub PR). **ARTICLE.md** fully
  rewritten as the deep construction (density math, the three oracles, the quorum in full, anti-ring,
  keys-as-property, ZK, versions, worked uses) with the sims removed. **Site** reworked off the old
  arbitration-first / Bitcoin-analogy / "no token" / hedging copy to trust-first (arbitration named as
  one use). **Launch:** WP + article + site ship together as **v0.1**; on Niko's word the old GitHub
  edits are removed and the final is uploaded as a clean day-1 publish. STRICT ARCHIVING (zero-loss).
  Merge = deploy; only Niko pushes.
- **2026-07-20 (architect protocol + definitive rewrite + adversarial review):** 199-agent
  adversarial review run ([[REVIEW-2026-07-20]]): 65 confirmed findings, 3 fatal, 20 refuted
  (14 of them attacks on burn-conservation, which held). Architect 21-question protocol run
  with Niko → [[ARCHITECTURE]] bible written, now LAW above this file; [[librarian]] +
  architect skills installed globally, wired into CLAUDE.md. Reputation-first reframe locked
  (karma the product, disputes one use). **True finality (Q7):** funds final AND record final,
  no appeal and no overturn. Steward accountability settles ONCE from the batch at the close of
  the settlement span (clearing peer-prediction score + convex correlated-error σ(k) on
  coincident blocs, from the opened counts, no truth oracle, no second look); a panel bought
  whole is a NAMED LIMIT. The Schelling convergence on the shared evidence IS the mechanism, by
  design (Niko's praxeology), not a flaw. Note: mid-session the assistant wrongly "fixed" the
  review's "zero-price court" finding by constructing a bounty review; Niko rejected it (breaks
  Q7 + misreads the game) and it was reverted — [[verdict-review]] is the rejected-record note.
  Whitepaper rewritten (v0.1 stays, register clean, Chronicle reference restored, steward pay
  must clear reading cost); HTML+PDF re-rendered from source. ARTICLE.md: rousing "commoditizing
  trust" opening, Chronicle/Dover adoption restored (§17.2 + ref 12, zero-loss), §9.6 = settle
  once from the batch (true finality). [[PIPELINE]] seeded. Stays v0.1 until Niko calls release
  (Q14); article publishes when hardened (Q15). **Publish-ready build COMPLETED 2026-07-20**
  ([[CHANGELOG]] 2026-07-20.b): 7 technical fixes + 11 consistency items integrated; sim4 rebuilt
  to burn-conservation (math-verified) + sims 1/5 corrected + all anchors remapped; Fig 1 redrawn;
  12-item reputation-first FAQ + #uses section + de-overclaimed copy; article sim sources relocated
  into repo build/ (reproducible). verify GREEN, all pages serve, strip-hold valid. READY FOR REVIEW.

- **2026-07-18 (publish scope):** Niko: the LIVE SITE and public repo host ONLY the latest whitepaper (with figures), the lander, and the GitHub link. The full academic thesis (ARTICLE.md + nown-article.html), case studies, testing, and interactive simulations become a SEPARATE ongoing LOCAL project that informs the published paper; he publishes only the whitepaper at first. Prepared PR #2 (tip `bf582ca`, review-fixes-1) to carry v0.5 whitepaper + 6 figures + sims-free lander; dropped stale KARMA.md (vouching model, superseded, moved to legacy); added figures/ + tooling for reproducibility. Whitepaper figures un-HOLD (public paper content). NOT deployed (Niko merges). public/ = index.html + nown-whitepaper.html + nown-whitepaper.pdf only.

- **2026-07-17 (restructure):** Niko: compress WHITEPAPER to bitcoin-paper length (nothing critical lost); move full scope to a SEPARATE long-form academic article with interactive simulations. Two protocol calls locked: burn-conservation karma ([[karma]]) and NO endorsement layer ([[no-endorsement]], "vouching for someone you didn't deal with defeats the whole purpose"). Endorsement designed exhaustively (14-mechanism menu + ZK staked variants) then cut on principle; research preserved. Deep-review also produced: new architecture ("The record") + deployment sections, §5 rail paragraph, figure plan (9→7), and a farming red-team. PDF pipeline rebuilt (TikZ figures from figures/manifest.json via inject-figures.py; build-pdf.sh injects them). Single-source-of-truth standing rule added to CLAUDE.md.

- **2026-07-17 (hold):** Niko: simulations are LOCAL-ONLY until built out in peace; prod/GitHub = lander + whitepaper + FAQ + GitHub link. PR #2 tip `0f414dd` removes all sims from the public build; strip-hold.py instituted. Whitepaper diagrams (bitcoin-paper style) commissioned, to be reviewed LOCALLY before anything ships.

- **2026-07-17 (sims v2):** simulations rebuilt from first principles on Niko's brief ("prove something or be cut"): hypothesis-experiment-result frame (claim, win condition, predict, run, computed ledger, WHY anchors); stall sim cut to a static four-exits figure (WP §10's milestone-ordered ladder already answers the forced-default worry; the old sim failed to model the ladder, the paper did not); lazy-steward, bribery (5 routes incl. buy-unanimity), and appeal-counterfactual added; exact-zero coincidence scoring; all outcomes computed, winnable-but-ruinous replaces rigged-unwinnable; section headline replaced (the old one was falsified by the exit sim's own arithmetic). On PR #2 (`f739228`).

- **2026-07-17:** nameless settlement shipped to PR #2 (design → adversarial attack → integrate; sound-with-revisions): both ex-post-linkage concessions in the paper replaced by mechanism; open calls (a)+(b) closed; sim captions carry the human-action caveat (Niko-approved). Niko ordered the simulations rethought from first principles ("prove something or be cut") — redesign workflow in flight.

- **2026-07-16 (late):** copy rule locked (no rhetorical absolutes, concise everywhere); whitepaper line-edited with mechanism-loss audits (~9,100 words); sim 04 exit-scam-vs-exposure-cap added; site copy tightened.

- **2026-07-16 (v0.4):** SP layer cut from §9 (tribunal: SE ±0.21 at n=5, flips 80/20 majorities 40-48%); two new sections (case file, deadline); panel-self-tally; no-redraw sortition; exposure cap; deposit floor; fabrication bounty; key recovery; social fork; young-network disclosure; canonical karma computation. License → Unlicense everywhere. v0.3 "Draft/working name" markers removed. References written (15). PDF 15pp metadata-free. Favicon designed. Site v2 features commissioned. UAP dir → NOWN.
- **2026-07-16 (launch):** live at nown.to; Git-connected auto-deploy; repo nownto/nown.
- **2026-07-15:** name = Nown; wordmark + mirror; site + interactive whitepaper built; anonymous-publishing runbook (now historical); whitepaper v0.3 (karma integrated, 0 crypto words).
- **2026-07-14:** project born (Heliaia); 16-agent red-team broke v0; v0.2 hardened design; provenance = Niko's ~2018 Weconomy (LINEAGE.md).

## 7. Standing constraints (never violate without Niko's word)

No token, no company, no earning model, **true finality** (no appeal, no retrospective review, no overturn; funds AND record final), quorum never custodies funds, **the quorum is a plain majority-vote guessing game**: called at random, ballots committed then revealed, majority wins, and **no sealed-tally, peer-prediction, correlated-error, or vote-changing machinery** ([[ARCHITECTURE]] §4 bans it; [[correlated-error-slashing]] is the superseded note, kept per zero-loss). Collusion is made infeasible by cost, never detected. That prices collusion by holding keys; a promise to pay the seats that open one outcome if it loses needs no seat and is stated open ([[OPEN-PROBLEMS]] "Bribing a panel", 2026-10-13). Karma is never staked, escrowed, or transferred. A seat writes nothing to a steward's key and yields no receipt, and **the steward is never identifiable, in any context**. Whitepaper claims stay a-priori, everything public-domain (Unlicense), stewards hold all per-case power, "no truth, only consequence." Full standing set in [[ARCHITECTURE]] §4.
