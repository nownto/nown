# TODO archive — Nown, July 2026

Moved verbatim out of `TODO.md` on 2026-10-05 under the queue rule (a queue holds only what still needs
something; done and superseded rows leave, zero-loss). Everything below was written 2026-07-15 to
2026-07-30 against models since replaced; `ARCHITECTURE.md` §0 and `DECISIONS.md` are current.

---

## ☀️ START HERE — 2026-07-30 (v0.1 IS LIVE — nothing is blocking)

**Live: `ebfc295` on `nownto/nown` main. Rollback: `a595bda`.** nown.to serves v0.1 in full: the lander,
`what-is-nown` (+ PDF), the whitepaper (+ PDF), the collaborative research paper (+ PDF), every figure,
the social card, the OG image and the favicons. `./verify.sh` **GREEN**. Vault and remote agree.

**Nothing awaits a decision and nothing is half-done.** The 2026-07-29 approved list is closed. All four
of Niko's 2026-07-30 rulings are applied on every surface and shipped: forfeited bonds go to the stewards
who matched · the Unlicense is stated everywhere · the social card is wired · the article opens with an
Invitation instead of an abstract.

### If you pick this up cold

Read `RESEARCH-NOTES.md`, then `ARCHITECTURE.md` §0 and its 2026-07-30 / 2026-07-30.b decision-log
entries, then `CHANGELOG.md` 2026-07-30.c. **The one sentence that governs everything:** the record holds
karma marks and seals, and nothing else. A dealing is never visible. Before proposing any rule, check
whether the protocol can *see* the thing the rule depends on.

### Loose ends, none urgent

* **Ask the platforms to re-scrape.** The card is correct and served, and the image URL changed so no
  stale cache can win. If a specific platform still shows nothing, run its own debugger once
  (X card validator, Facebook sharing debugger, LinkedIn post inspector) rather than changing the tags.
* **`cloudflare/workers-autoconfig` branch and PR #4** can be closed: `wrangler.jsonc` ships on main.
  `git push origin --delete cloudflare/workers-autoconfig`.
* **The git history was left alone** on Niko's word (2026-07-30: *"don't worry about the git history"*).
  The full pre-push mirror is at `archive/2026-07-30-github-history-pre-reset/` and `DEPLOY-v0.1.md`
  carries both reset procedures if it is ever wanted.
* **The simulations** stay held back until rebuilt to the current protocol. They are the one thing in
  `public/`'s intended scope that does not ship.
* **`ATTACKS.md`, `SPEC.md`, `DEVPLAN.md`, `REVIEW-2026-07-20.md`, `nown-protocol-overview.md`** are local
  research files written against older models. None ships. `ARCHITECTURE.md` beats all of them.

### The research frontier

`OPEN-PROBLEMS.md` carries fourteen entries and is meant to stay open; all fourteen article card anchors
resolve against the file as published on `main`. The sharpest three are unchanged: **the genesis** (every
key starts at zero, so nothing can move at the first block), **enough voluntary voters** (the quorum's
security rests on the panel filling), and **keeping the record** (no coin pays the nodes).

**Standing rules:** report solutions, never problems · always give the LAN IP for previews, never
localhost · commit before any deploy · merge to `main` is the deploy.


---

## 🔴 DROPPED MECHANISMS TO RESTORE (Niko caught the bond, 2026-07-21) — I over-cut when simplifying the quorum
When Niko said the quorum is "a plain majority-vote guessing game, nothing more" and to cut the sealed-tally
/ peer-prediction / correlated-error MACHINERY, I wrongly cut the ECONOMIC INCENTIVE with it. Restore, in
Niko's register, no meta:
1. ✅ **RESTORED (both papers).** **Steward bond + prize (skin in the game).** Stewards VOLUNTARILY post a
   bond to sit on a panel; correct (with the majority) → bond back + a monetary prize (from the parties'
   pre-posted dispute fee); wrong or silent → forfeit the bond. This is the engine that makes honest reading
   the paying move. Now in WP §8 (dispute resolution) and article §7 (the quorum).
2. **Escrow deposit economics.** Both traders pre-fund the dispute (deposits + fee) into the 2-of-2 escrow;
   deposits scale DOWN with karma, UP with the amount at stake. Currently only "money set aside" is hinted.
3. **Exposure cap / headroom bond (anti-exit-scam).** A key's total open value-at-risk is capped at a
   multiple of a locked bond a verdict can seize; stops a high-standing key from defaulting on many dealings
   at once and walking. Dropped entirely. Fundamental. (legacy/WHITEPAPER-full-v0.4.md §exposure.)
AUDIT VERDICT: those three (all the value-at-risk / skin-in-the-game layer) went out with the machinery.
Everything else (density-flow, oracle, timechain, seals, ZK) is intact.

## 🧨 OPEN PROBLEMS to finish brainstorming before Niko is satisfied (2026-07-21)
Full list + shape in [[ARCHITECTURE]] §6. The ones still to nail down with Niko:
1. **The mint, from zero.** Fresh keys = ZERO; karma minted by dealing, bounded by stake × standing.
   The zero-to-first-karma bootstrap without a sybil hole is unsolved. The bound is the defense.
2. **Where the record lives + node incentive.** Record on a network of nodes (replicated), anchored to
   the timechain. What makes a node store/serve with no coin is open (a PGT problem).
3. **Quorum size from network size.** Function + limit so collusion is priced out and a stall grows the panel.
4. **Corporate keys + seals.** Firm creates a key via an authorized human; ownership on the key via a
   quorum-ratified **seal**; binding + ownership-dispute resolution to design. NAME for "seal" is Niko's call.
5. **Default Karma-DOT metrics.** The base constant set (decay, success weight, how the mean is taken).
6. **PoW framing settled:** impractical (needs miners paid in a coin Nown lacks), not "wasteful." Tether to
   the timechain today; standalone PGT incentive is the research path. We say timechain, never blockchain.

## 🚀 LAUNCH GOAL (Niko, 2026-07-20) — WP + ARTICLE + site, defensible vs 100 critics, launch tomorrow
Niko decided: launch the whitepaper AND the full article together as v0.1, go live, track history
from there. On push: remove old GitHub edits, upload the final as a clean day-1 publish (no proto
meandering visible). STRICT ARCHIVING: save everything old + new to archive/, NEVER delete (done:
archive/2026-07-20-2340-pre-karmaflow-rework/). raw/ folder created (librarian catalogs drops).

**✅ DONE THIS PASS (WP + article + site all on the new model, verify GREEN):**
- **Karma-flow mechanism designed** ([[karma-flow]]): interaction-in-a-context; success oracle
  (attestation / quorum / karma-as-oracle); karma RADIATES from associating keys' standing, bounded
  by stake × their standing, oracle-confirmed; on failure the vouching key loses its stake; density
  over time; ZK-provable balance/association/outcome. Answers who/how-much/from-where/when.
- **WHITEPAPER.md** reworked (1886 words, MVP-complete): §4 how karma moves, §5 oracle, §6 key-as-property,
  §7 ZK, §10 known issues each with a clickable "Work on this problem" GitHub PR link (new tab; render
  script now linkifies). 0 dashes/crypto/hedging/Cardinal-Sin/meta. verify GREEN, HTML+PDF (4pp) rebuilt.
- **ARTICLE.md** fully rewritten to the new model (12 sections, 10 refs): density figure, the flow + four
  questions, the three oracles, the QUORUM construction in full (VRF+VDF draw, FROST + one-out-of-many
  sealed tally, deadline + peer-prediction reward), anti-ring, keys-as-property (company sale + fast exit),
  ZK, versions, worked uses, known issues. Sims REMOVED. Register CLEAN. Rebuilt, serves.
- **nown-site.html** reworked off the old arbitration-first / Bitcoin-analogy / "no token" / hedging copy →
  trust-first (arbitration = one use), karma = density + keys-as-property. verify GREEN, public build
  re-derived (`strip-hold.py nown-site.html public/index.html`), CLEAN.
- **wiki** reconciling: [[karma]] rewritten to density+flow; subagent tombstoning superseded burn/tenure
  notes to legacy/ and relinking the arbitration notes as the quorum-oracle construction.
- Sims frozen in build-article.py + build-pdf.sh (sources kept in build/).

## ✅ 2026-07-21 — SLOP + DRIFT FIX (Niko caught it; fixed at the root, see CHANGELOG 2026-07-21.a)
- **[[GUARDRAILS]] written + wired into [[CLAUDE]]** so the AI slop + agenda drift stop. Read the FSP
  voice masters properly (VOICE_NIKO_MASTER, AI_SLOP_REFERENCE_MASTER, STYLE_GUIDE, VOICE_WOW).
- **Both papers reworked to the guardrails**: throat-clearing, a Cardinal Sin heading, platitudes,
  cross-page refs, meta-transcription removed. Register CLEAN, verify GREEN, footnotes as click-popups.
- **Quorum simplified** to a plain majority-vote guessing game (sealed-tally machinery cut → [[PIPELINE]]
  PAST; [[quorum]] rewritten, [[sealed-tally]]/[[correlated-error-slashing]] bannered superseded).
- **Timechain tether + Karma DOT + PGT** (sourced PGP) added to the article; PoW reframed as impractical.
- **Use cases added** (karma-filter hiring / tutor-badge credential / trustless notary); "a dealing"
  defined; the bogus-dealing oracle problem logged as a known issue. [[ARCHITECTURE]] updated.

**⏳ REMAINING:**
1. ✅ DONE — wiki quorum-cluster reconciled to the majority-vote model: [[steward]], [[sortition]],
   [[deadline]], [[case-file]] rewritten simple; [[quorum]]/[[karma]] done; [[sealed-tally]],
   [[correlated-error-slashing]], [[nameless-settlement]] bannered superseded (zero-loss). No orphans,
   links resolve, dash-clean.
2. Reader controls (Size/Width/Font/Align/theme) are present + wired in both papers behind the "Aa"
   button, but could NOT be live-click-tested (browser extension not connected). Niko: verify in-browser.
   If bookmatic has controls this lacks, name them and I port them.
3. ✅ DONE — 2026-07-21 state archived (archive/2026-07-21-slop-drift-fix/, zero-loss).

## 🚀 v0.1 IS LIVE at nown.to (2026-07-21) — clean day-1 history, all changes now public
- Deployed via clean single-commit force-push to `main` (`b30d254`); Cloudflare Worker auto-deploys on push.
  Live + verified: lander, whitepaper (+ quorum graph), article (+ DOT figure, 18 sections, footnotes, nav),
  PDF — all 200, register clean. `main` = 1 commit.
- **STANDING RULE from now on (Niko, LAW):** GitHub is the public record. Push NOTHING — not even a PR —
  until it is worked through locally AND Niko approves it as a standing PR. Merge = deploy; only Niko pushes.
- **Optional cleanup (Niko's call, a push op):** stale branches `v0.1-launch`, `review-fixes-1` can be
  deleted (`git push origin --delete v0.1-launch review-fixes-1`). Leave `cloudflare/workers-autoconfig`
  (Cloudflare's own PR #4).
- **Still worth Niko's eyes in-browser** (I can't click-test, extension not connected): DOT figure + quorum
  graph render, footnote bottom-sheet, mobile Article nav. Reading controls are light/dark; full bookmatic
  signature (paper/sepia/ink) is an available upgrade.

## OPEN PROBLEMS to brainstorm next (unchanged; [[ARCHITECTURE]] §6) — hardest first
1. **Measuring a dealing** (HARDEST): worth is subjective, so mint can't be value-proportional → the
   zero-standing genesis bootstrap is unsolved. 2. **Mint rates** (%, per dealing type). 3. **Paying nodes**
   (hybrid: swarm + karma-paid proving nodes; calibrate the challenge/reward). 4. **Seal dilution** (cap the
   receiver). 5. **Default DOT metrics.** 6. **Quorum-size function.** 7. **Company→key binding + disputes.**

## ✅ WP prior-rewrite note (superseded by the spec+karma-flow rewrite above)
WHITEPAPER.md fully rewritten to [[SPEC]] in Niko's voice (write-like-a-boss): density karma,
keys-as-property, pseudonyms, immutable record, known-issues, arbitration-as-one-use. 1.5k words,
0 dashes/crypto/hedging/meta/Cardinal-Sin, verify GREEN, HTML+PDF rebuilt, figures+sims frozen out.
**REMAINING LOOP WORK (do next, /loop till done):**
1. ARTICLE.md — full rework to [[SPEC]]. It still carries the OLD burn/mint/conservation/tenure model
   and CONTRADICTS the WP. All deep theory of the NEW model goes here: density-karma math, the
   ring-density-inflation problem, key-as-property + market, versions/forks, the arbitration mechanism.
   REMOVE the 6 simulations (frozen — Niko: leave them out); edit build-article.py to stop embedding them.
2. wiki/*.md — reconcile to [[SPEC]]: karma.md (density not burn), kill/rewrite tenure-ceiling,
   correlated-error-slashing, sealed-tally, nameless-settlement, verdict-review etc. as the model moved.
   Superseded notes → legacy/ with a tombstone. Rebuild the graph so it reads clean.
3. Verify article↔WP↔SPEC consistency; strip-hold; final check.
DO NOT ship a contradictory article to Luka. Foundation (WP) done; verify it before reworking the article on it.

## ⚠️ WP prior-rewrite note (superseded by the spec rewrite above)
Niko: the current WP is off — crypto-biased, hedging/apologetic, invented a "burn value" mechanism
not from his pen, said "karma is the product" and "held by no one" (both wrong). The protocol is
FUNDAMENTALLY portable trust; arbitration is one use. Corrections he gave (capture into the rewrite):
karma is HELD BY YOU via your keys (public key = your identity, like bitcoin keys); PSEUDONYMOUS not
anonymous (trust needs a persistent identity); the record is APPEND-ONLY + immutable (flags, strikes,
ups/downs, branding you append — never amended); keys are SELLABLE property (a company's key sells
with it), so Nown carries monetary value; transfers are OPT-IN + unenforceable ("sneaker net" is
fine); no gray market, just THE market; does NOT claim to solve human action, only "civilizational
arbitration at its highest through empowering the individual." NEXT: 10 yes/no spec statements → Niko
confirms → full rewrite. Do NOT touch the WP text until the spec is confirmed. ChatGPT's one-liner
he liked (candidate front page): "Nown is an open protocol that lets strangers trade using portable
reputation and decentralized arbitration, without trusting a platform, a company, or an intermediary."

## 🔁 ACTIVE LOOP — 2026-07-20 (Niko: /loop until done, do not bother me)
**Goal: the whitepaper AND article are rigorous academic papers on [[PAPER-SPINE]] — every claim
derived from an axiom, proven, cited to a primary source, or a stated limit; everything else cut
(David rule); no ad, no absolutes a counterexample breaks, no speculation, no "if only", cost≠value.**
Method = [[1stprinciples]]. Register = VOICE_WOW ([[reference_wow_book]]). Sources = [[SOURCES-VERIFIED-2026-07-20]].
Surface ONLY when the whole thing is done. Nothing deploys.

**DONE:**
- Whitepaper REBUILT on the spine: new abstract (cost≠value), §1 gap-not-hammer, §3 "proves nothing",
  §4 mechanical-not-legal, §5 dropped "coordinate", §11 "any budget"→proven regime, §14 dropped
  "unstoppable/no one can capture/Bitcoin analogy", references fixed (fabricated #6 → FROST+Gennaro,
  +homomorphic-tally/one-of-many/Menger/Hoppe, Dover→URL). Fig 1 "karma=value burned"→mint relation.
  Register clean, verify GREEN, HTML+PDF re-rendered.
- Article FOUNDATION rebuilt: §1 = Method + the 5 axioms (Mises/Hoppe/Menger, self-justified) +
  problem-as-gap + the theorem + cost≠value discipline. Cut the "trust is the oldest technology"
  manifesto + the redundant a-priori ¶. §4.5 covenant "if only" cut. §2 confirmed already rigorous.
  Article reference list rebuilt (17 refs: added Menger/Hoppe/Gennaro-DKG/Cramer-Gennaro-Schoenmakers/
  Aumayr; Prelec scoped to forecast-only; Dover→URL). verify GREEN, 17 refs, all pages serve.

**RIGOR PASS DONE (2026-07-20, max effort):** article swept clean of absolutes-that-break,
cost/value conflation, speculation, promotional fluff (all confirmed absent). **Closed a real
PROOF GAP:** §2.5 anti-farming inequality omitted the verdict-steering return (the biggest reason
to hold a threshold key) → added it as the third source, bounded by the correlated penalty +
escrow-value cap, residual named in §16.1. **Reconciled a design contradiction:** §11/§2.5 had
implied a value-scaled seat bond, contradicting §5's UNIFORM bond (Niko's design) — reverted to
uniform bond + escrow-cap bound everywhere (kept his design, no invented mechanism). §16.1 confirmed
to name the residual. Cross-checked finality (no overturn), pay (batch-bar), bond (uniform) consistent
across both papers. verify GREEN, all serve, strip-hold valid, PDF metadata-clean.

**REMAINING (loop continues):** deep-verify the other load-bearing proofs for gaps like the §2.5 one
(§8 CA-score incentive claim, §7 sealed tally feasibility, §9 nameless settlement, §6 sortition bias
pricing) — a fresh debate-test read of each construction. Then a final David-rule line pass. Original queue: debate-test + David-rule + propositional
pass on ARTICLE §2–§19 to the spine. Known targets: §2 cost≠value + conservation as a stated proof;
§4.5 CUT "a covenant, should the rail ever gain one" (an "if only"); every absolute/"works well but"/
expository padding; each mechanism framed as its spine proposition (grounds/proof/limit). THEN rebuild
the article reference list (add Menger, Hoppe, Gennaro DKG, Cramer-Gennaro-Schoenmakers, Aumayr; scope
Prelec to surprisingly-popular only; Dover→URL). THEN propagate consistency to site/wiki; final verify;
strip-hold; only then surface. Trim the leftover §1 ¶ (a-priori/structure/substrate notes) that now
overlaps the new foundation.

## 🛑 RECALIBRATION — 2026-07-20 (Niko: I took liberties, lacked depth)
Niko stopped his review: the build drifted into ad-like copy and put the SIMULATIONS at the
centre. Corrections + captured requirements (do NOT lose these; verify against [[reference_wow_book]]
+ VOICE_WOW + AI_SLOP_REFERENCE before any Nown prose; apply the [[1stprinciples]] method):
- **DONE:** reverted hero to "Portable trust for sovereign individuals" / "An ownerless trust
  protocol with no company, no token, and no one to capture." Removed the unrequested #uses section.
- **LANDER = ONE SCREEN, ESSENTIALS ONLY.** Not an ad, not a crypto grift. It currently has ~13
  sections; that is wrong. Strip to the essentials on Niko's direction (do NOT rebuild unbidden).
- **Simulations are NOT the focus.** They are one demonstration, not the centre of gravity.
- **Academic paper (ARTICLE):** lives in the header menu; must read the SAME as the whitepaper,
  with the SAME controls (print/PDF). The reader must have the SAME main readability features as
  the **bookmatic CLASSIC template** (find it in Full-stack publishing / starfishbook). Not an ad.
- **RIGOR (debate test):** every statement in the WP + article must be irrefutable from axioms, or
  provable mathematically/theoretically, or it is CUT. No speculation, no "works well but", no "if
  only we had X" (audit the rail §4.5 "a covenant, should the rail ever gain one" line), no
  absolutes a counterexample breaks. Use **/source-hunter** to get primary sources for every claim;
  sources verify axioms/facts, never predict the future (the past cannot predict what will be).
- **Nown is portable, self-owned reputation** grounded in praxeology (WOW): demonstrated preference
  (costly irreversible burn), time-as-equalizer (Ch3), the one right / fruits of your labor (Ch21),
  exit / social fork (Ch20). Arbitration is the first demonstration, not the definition.

## ☀️ START HERE — 2026-07-20 (build done but RECALIBRATING per above — not final)
**The publish-ready build is DONE.** Everything woven into the v0.1 WP + tech article + FAQs on the
site; verify GREEN; both HTML JS parse; all pages + PDF serve 200 on :8642; strip-hold public build
valid. NOT deployed, stays v0.1. **Niko's review is the next step** — esp. eyeball the 6 sims in a
browser (extension was down, so they were verified by node --check + model math, not visually), and
decide the public SHIP SCOPE (dev master = full reviewable artifact; strip-hold = sims-free public).
Serve locally: `cd NOWN && python3 -m http.server 8642` → /nown-site.html, /nown-whitepaper.html,
/nown-article.html, /nown-whitepaper.pdf. Details: [[CHANGELOG]] 2026-07-20.b, [[REVIEW-2026-07-20]]
(~30 moderate/minor findings still queued). Corrected foundation (true finality, Schelling game is
intended, [[verdict-review]] rejected) is LAW — never re-add review/overturn.

### 🎯 ORIGINAL GOAL (Niko, 2026-07-20) — DONE
Weave everything designed into the v0.1 whitepaper + technical article + FAQs, on a beautiful
publish-ready site, all at once. Publish-readiness = assistant's judgment. Nothing deploys — build,
Niko reviews, Niko ships. Stays v0.1. ✅ Delivered; awaiting review.

**THEORY BOUNDARY (Niko, hard rule):** the court IS a Schelling guessing game — the evidence is
the only shared reference among anonymous stewards, so converging on the answer it best supports
IS the mechanism. TRUE FINALITY: no appeal, no review, no overturn; accountability settles once
from the batch (score + σ(k), from opened counts, no oracle); a panel bought whole is a NAMED
LIMIT. **Leave praxeology to Niko. Apply ONLY the TECHNICAL findings from REVIEW-2026-07-20.md;
never "fix" the theory.** (The assistant already erred here once — see [[verdict-review]].)

### BUILD PLAN (phases; track in BUILD LOG below)
- **A. Technical findings → article + WP.** Panel-averaged COMPUTABLE score (§8.2, realizes the
  Schelling score under anonymity — not a theory change); backdating P(e) ordering rule (§14.1);
  cluster-cap canonical definition; rail concreteness (taproot+adaptor, article §4.5/§12);
  steward-credit consistency; exposure-cap clock-mark race; latency budget; register/absolutes;
  consistency sweep. SKIP the praxeological findings (majority-bribe "flaw", sign-inversion,
  zero-price court, honest-EV — resolved by true-finality settle-once or named as limits).
- **B. Sims rebuild to burn-conservation spec** (all 6): farm-a-ring → real burn-conservation
  ledger; perfect-exit → spec exposure multiple; live section anchors; claims = what each toy
  proves; honesty captions. Ship in the article + site.
- **C. Figures.** Rebuild Fig 1 (drawn from dead inflow model) + Fig 2 (signature gate); add
  figures the article proposes where they earn their place.
- **D. FAQ.** Rewrite accurate + reputation-first (karma from the burn; drop "unbribable"
  overclaim; explain the Schelling game honestly; the four karma surfaces).
- **E. Beautiful publish-ready site.** Weave WP (interactive) + article + FAQ + sims + the
  reputation-first vision into one industry-standard site (frontend-design + RDF). Self-contained,
  responsive, light/dark, honest captions. verify.sh + structural checks GREEN.
- **F. Final:** full local preview, publish-readiness judgment, THEN alert Niko.

### BUILD LOG
- 2026-07-20: Foundation corrected — reverted the bounty-review over-reach, restored true finality
  across WP §5/§7/§11/§13 + ARTICLE §8.3/§8.4/§9.6/§18/§19; both re-rendered; verify GREEN.
  [[verdict-review]] archived as rejected-record.
- 2026-07-20: **Phase A DONE** (technical findings). Content workflow wf_9eccdc14-848 (15 agents,
  theory-guard PASSED) produced 7 fix-texts + FAQ + 6 sim specs. Integrated: panel-averaged
  COMPUTABLE score (ARTICLE §8.2 + §9.4/§9.5 ZK); backdating P(e) ordering (§14.1); cluster-cap
  §6.8; rail concreteness / taproot+adaptor (§4.5); steward-credit = fees-not-karma (§13.3, §18.1,
  wiki); exposure-cap prefix-over-P + latency budget D_max (§12.3, §4.4, §18.4); ballot relabel
  for-buyer/for-seller (§7.2); karma adverse-judgment debit (§2.6); + 11 consistency items incl.
  WP "jurors" banned word, pay-on-batch-bar not per-case-majority (§9.3), wiki stale refs. Both
  re-rendered (WP 10pp, article 19§/295k), verify GREEN, register clean. FAQ (12 items) + sim
  specs persisted to build/FAQ.md + build/SIM-SPECS.md.
- 2026-07-20: **Phase D DONE + Phase B/E in progress** (all in nown-site.html, verify GREEN, JS parses):
  FAQ replaced with the 12-item reputation-first accurate set (karma-from-burn, no "unbribable"
  overclaim, Schelling game explained honestly, true finality, privacy/keys, karma's other uses).
  Hero de-overclaimed ("a verdict no one can buy" → "a reputation you own, and carry anywhere") +
  reputation-first sub. Pillar "verdict no one can buy" → "owned by no one". "How" step 01 →
  burn-conservation (no vouch), step 05 → batch-bar pay (not per-case-majority). NEW #uses section
  ("Reputation is the product. Judgment is only the first use.") carrying the 4 karma surfaces +
  merits-not-certificates. ALL 6 sim whyline/claim anchors remapped v0.4→current (verdict §9→§7,
  sortition §8→§6, economics §12→§10, quorum §6→§5, deadline §10→§8, sybil §13→§11, limits §16→§13).
  sim5 perfect-exit exposure multiple 3x→1x (bond bounds whole exposure). sim1 ballot labels
  guilty/not-guilty → for-buyer/for-seller. sim2 buy-the-verdict verified correct (models P+ε).
  sim6 demand-appeal verified correct (true finality, no second roll). No guilty/jury/majority-pay
  left. **PENDING:** sim4 farm-a-ring FULL burn-conservation rebuild (agent running, replaces the
  abandoned eigenvector/inflow model); Phase C figures (Fig 1+2); Phase F strip-hold + full preview
  + publish-readiness judgment; then update docs + alert Niko. Prebuild backup in scratchpad.

---

## ☀️ START HERE — 2026-07-20

**Read ARCHITECTURE.md FIRST — it is LAW now (CLAUDE.md updated), then MASTER-DESIGN.md, then this.**

**What changed this session:** full 199-agent adversarial review + a reframe of what Nown IS.
- **Nown is portable reputation for sovereign individuals** — karma is the product, dispute
  resolution is ONE example use. (Bible §1. Never frame Nown as a dispute platform again.)
- **ARCHITECTURE.md** (the 21-answer bible) is law above MASTER-DESIGN. **librarian + architect**
  skills installed globally; zero-loss is absolute (nothing deleted; cuts land same session;
  PIPELINE.md is the visible ledger).
- **Definitive whitepaper rewritten** (still v0.1, register-clean, HTML+PDF re-rendered). Article
  updated (rousing opening, Chronicle restored, review constructed). verify.sh GREEN.
- **Review filed: REVIEW-2026-07-20.md** — 65 confirmed findings + fixes. READ IT; it is the work order.

**Verdict — can Nown work? YES, IF steward accountability is constructed** (it now is, see below).
The core idea + burn-conservation karma are strong (survived the review). The one fatal was the
"zero-price court": every steward penalty was gated on an overturn event with probability zero.
**Fixed this session** ([[verdict-review]], WP §5/§7 + ARTICLE §9.6): funds stay final, a
bounty-funded larger review panel re-reads the sealed file, 2/3 overturn forfeits the erring
panel's still-locked bonds, funds never move. Depth-capped.

**🚀 LIVE (unchanged): nown.to at v0.1** — the rewrite is NOT deployed and NOT versioned public.
**Stays v0.1 until Niko says release** (bible Q14); only then does GitHub edit-history go public.

**Local preview is RUNNING:** `python3 -m http.server 8642` in NOWN/ →
http://127.0.0.1:8642/nown-site.html (full dev site + sims), /nown-whitepaper.html,
/nown-article.html, /nown-whitepaper.pdf. (Browser extension was down this session — Niko opens
the URLs himself. Restart Chrome + the Claude extension to let me drive it next time.)

### ⏳ WORK ORDER — remaining review findings (full detail + fixes in REVIEW-2026-07-20.md)
Applied this session: finality/review construction, Chronicle restore, conservation wording,
reputation reframe, steward-pay-clears-reading-cost wording. **Still queued (62), by priority:**

**FATAL/crypto (do before any deploy):**
1. **Batch score is incomputable under anonymity** — swap ARTICLE §8.2 to the panel-averaged
   correlated-agreement form S_i(c)=q_c(r_ic)−Σf_i(a)ḡ(a) (computable from public counts + own
   vote; CA cancellation survives averaging). WP §7 wording already softened; formula + ZK proof
   statement not yet swapped. Ternary → two binary layers.
2. **Pending-commitment backdating** (record) — ARTICLE §14.1 needs the full P(e)="first mark
   content is OPEN" ordering rule + effective-deadline cap K. WP §6 got the one-sentence version.
3. **Sign inversion** — sever [[nameless-settlement]] §9.5 bond return from per-case majority
   membership; make it depend on the batch bar alone (else the only live penalty taxes honest
   dissenters). ATTACKS.md D1 already ordered this.

**SERIOUS (mechanism):** cluster cap undefined/unenforceable on anonymous panel · no live rail
(pin §4/§12 to concrete taproot+adaptor reality in the article) · cover traffic unfunded
(anonymity set collapses to volunteers) · steward service credit minted 3 incompatible ways ·
verdict-steering term missing from the anti-farming inequality return side (value-scaled seat
bond fix) · per-seat bond posting writes the panel roster onto the rail · late void opening
weaponizes the ladder · unresolvable = bare symmetric refund the ladder condemns · no latency
budget (FAQ "final in days" unsupportable) · exposure-cap self-enforcement races the clock mark.

**SERIOUS (document integrity — do WITH the sims/figures rebuild):**
- **Sims rebuild to post-rewrite spec** (bible Q16): farm-a-ring implements ABANDONED vouch-inflow
  karma (not burn-conservation); perfect-exit shows 3x vs spec's 1x exposure multiple; ALL 6 sims
  link to dead v0.4 section numbers; buy-the-verdict doesn't model P+ε pay-iff-target-loses.
- **Figures:** Fig 1 (karma-conservation) drawn from the dead inflow model; Fig 2 canonizes a
  signature gate the rail can't express. Rebuild from figures/manifest.json.
- **FAQ/site copy:** mints karma without the burn; still promises an "unbribable/unfindable"
  quorum the corpus retracts. Fix nown-site.html (dev master) → derive public via strip-hold.py.

**MODERATE/MINOR:** ~33 more in REVIEW-2026-07-20.md (ballot "guilty/not guilty" vs "rules on the
trade not the person"; dispute-open margin oversized; genesis has no sunset + self-crossable
trigger; fabrication bounty orphaned; rhetorical absolutes §13 retracts; karma debit rule
unspecified; etc.).

**Optional:** re-run the 3-panelist formal verdict panel (steelman / economist / implementer) —
it was cut off by the session limit. Resume: Workflow({scriptPath:
"…/workflows/scripts/nown-adversarial-review-wf_4bfca6bc-fc4.js", resumeFromRunId:
"wf_4bfca6bc-fc4"}) — cached agents replay free, only the 3 panelists re-run.

---
## 📓 Prior START HERE — 2026-07-18 (superseded, kept per zero-loss)

**🚀 LAUNCHED: nown.to is LIVE at whitepaper v0.1** (PR #2 merged 2026-07-18, CF Worker
auto-deployed). Public = whitepaper (v0.1, 6 figures) + lander + GitHub link, NO sims.
Verified live. Rollback: `wrangler rollback` on nown-site. CHANGELOG [2026-07-18.b].

**The live paper grows from v0.1** — Niko: "after launch we can start adding to it."
The full construction is ready to draw from: the **local academic thesis** ARTICLE.md
(21,989 words) + nown-article.html (6 interactive sims) + case studies + testing. This
LOCAL project informs the published paper; nothing there is public. Serve locally:
`python3 -m http.server 8642` then open nown-article.html.

**Next when Niko wants:**
- Fold pieces of the thesis into the live whitepaper as it grows (re-version, re-deploy on his word).
- Browser-QA nown-article.html sims (Chrome extension dropped 2026-07-18; sims are the same
  code browser-verified earlier, relocated, all 83 DOM anchors confirmed present).
- Build more figures (article proposes ~19; 6 built).
- Old dev-master lander (nown-site.html) still holds sims v2 under HOLD markers for the day
  they ship; `strip-hold.py` keeps them out of the public build.
Before merge: eyeball the PR preview (case step-through, karma chart, compare, faq).

**Open calls:** 1 and 2 (forecast ballots / batch-scoring linkage) ANSWERED 2026-07-17 by
the nameless-settlement design — CHANGELOG [2026-07-17.a], wiki/nameless-settlement.
Remaining: **parameter calibration** (exposure-cap multiple, window spans, dispute-opening
margin, long-stop ladder delay, degradation schedule).

**✅ 2026-07-18 — big restructure DONE (Niko's "do better" pass), ALL LOCAL:**
- **Short WHITEPAPER.md** v0.5, 3,989 words, bitcoin-length. → nown-whitepaper.pdf (9pp, 6
  legible figures, metadata-clean) + nown-whitepaper.html. Burn-conservation karma, no
  vouching, §12 "where it runs". Full v0.4 in legacy/.
- **Long companion ARTICLE.md** 21,989 words, 19 sections, full math. → nown-article.html
  with the **6 interactive sims embedded at §19** + 6 figures. (No PDF: sims are web-only.)
- **6 figures** rebuilt to legibility spec, SVG+TikZ from figures/manifest.json.
- Single-source tooling: render-whitepaper-html.py, build-article.py, inject-figures.py.
  verify.sh GREEN. Docs/wiki synced ([[karma]], [[no-endorsement]], [[wp-figures]]).

**⏳ NEXT (Niko's review + remaining):**
1. **Browser-QA nown-article.html sims** (Chrome extension dropped mid-session 2026-07-18;
   sims are the same code browser-verified earlier, relocated). Load http://127.0.0.1:8642/nown-article.html.
2. Niko reviews short paper (PDF) + article (HTML) locally; iterate on his notes.
3. The article proposes ~19 figure ideas; only 6 built. Build more if Niko wants them.
4. On his word: decide what (if anything) of this goes to prod/PR (currently PR #2 =
   sims-free lander + old paper; the v0.5 rewrite is NOT on any branch yet).

**🎨 NIKO REVIEW QUEUE (local, nothing ships):**
1. **`diagrams/preview.html`** — 9 whitepaper figures, bitcoin-paper style, with captions
   + placement anchors. On approval: integrate into WHITEPAPER md/HTML/PDF (PDF needs
   SVG→PDF conversion + metadata check) and push to PR #2.
2. **Sims v2** — live in dev master `nown-site.html` (open locally); build out in peace,
   release is Niko's call. Optional: scrub `f739228` from PR history (needs his force-push).

**DONE 2026-07-17:** sims v2 designed (12-agent workflow), built, QA'd — CHANGELOG
[2026-07-17.b]; then pulled from the public build per Niko [2026-07-17.c]. Old sims in
legacy/nown-site-sims-v1.html.

**Next actions:** email routing for nown.to (hello@ → niko.vk@icloud.com, CF "Onboard Domain");
delete old Pages project `nown` (nown-8gd); consider Force-HTTPS + workers_dev:false.

**Live stack:** nown.to = Git-connected CF Worker `nown-site` ← github.com/nownto/nown
(`omnifinn` pushes, Niko merges). **Project dir renamed: `CloudDocs/NOWN/` (was UAP/).**
Licensing: the Unlicense everywhere. Posture: pseudonymity.

---

## Earlier state — 2026-07-15 (superseded by the website loop above)

Project renamed **Heliaia → Resolv** (working name; Niko's call, Greek names dropped).
Source `.md` docs updated. The 3 published artifacts still say "Heliaia" — not yet re-published.

**Single highest-impact next action:** register **`openresolv.com`** (whois-verified free today,
≈ $10–15/yr). Optionally `openresolv.org`/`.net` + a matching GitHub org & nostr handle to lock
the software namespace. Naming is settled — see NAMING.md.

**Open loops / next items:**
1. **Register the domain** (above). Then find/replace is done in `.md`; RESEARCH.md left as the
   2026-07-14 research snapshot (its "name it Heliaia" line is historical, superseded by NAMING.md).
2. **Interactive whitepaper — BUILT + published (private).** `resolv-whitepaper.html` (self-contained,
   host-ready for the website). Voice = VOICE_NIKO + WOW/WLD registers + anti-slop; design = serif
   body + mono furniture, ink-&-bronze on laid paper, living TOC, escrow diagram, sortition mark,
   light/dark/print. Preview: https://claude.ai/code/artifact/e5f9114e-e7ce-44c7-8e08-5f565d0b765a
   **Next:** host `resolv-whitepaper.html` on the site; decide public/private (Share on the artifact).
   The 3 OLD artifacts (whitepaper/research/attacks.html) still say "Heliaia" — this supersedes the
   whitepaper one; republish research + attacks under "Resolv" on Niko's go.
3. **Fold in the disput.io ideas** (researched 2026-07-15; it's a centralized mediation startup,
   not a protocol, but 3 patterns are worth adding to WHITEPAPER when pursuing):
   - **Mediation-first tier** before the bonded jury — a guide-less nostr "talk-it-out" room the
     two traders must attempt (or time out) before sortition; agreement → cooperative-close CET,
     no jury sampled. Biggest win: cuts jury load, bonds, drand cost.
   - **Structured nostr evidence schema** (claim / requested CET outcome / itemized issues /
     attachment hash) so anonymous jurors get a legible, BTS-scorable packet.
   - **Arms-length disclaimer posture** — "the software decides nothing; jurors are anonymous
     peers, not employees." Strengthens the no-one-to-subpoena narrative.
   Do NOT copy their central Guide assignment, curated marketplace, or non-binding outcomes.
4. **Weconomy lineage — fold 4 things into the design** (full mapping in `LINEAGE.md`; Resolv is the
   hardened justice layer of Niko's ~2018 Weconomy protocol — same Karma/Quorum/Personal-Responsibility):
   - **Mainstream-UX thesis (biggest gap).** Resolv is 100% cryptographer-facing; Weconomy's whole
     point was "take crypto mainstream — works like an app anyone downloads, fiat-denominated, Bitcoin
     hidden." Add a reference-client UX track to DEVPLAN + a "legible to non-technical users"
     principle to WHITEPAPER. (Use the UX-IT skill.)
   - **Explicit pre-jury mediation round** — same as disput.io item 3 above, now double-confirmed by
     Niko's own 2018 design. Build it once.
   - **Standalone-vs-bundled** — state plainly Resolv is a protocol any P2P market can call;
     Weconomy-the-marketplace would be its first consumer, not a rival.
   - **Cold-start without airdrops** — Weconomy used treasury airdrops; Resolv rejects treasury/token.
     Guardian cold-start (ATTACKS) covers supply-side jurors; the demand-side network-effect problem
     is unanswered. Add to open problems.
6. **Publish decision** — artifacts are private. Going public = Niko clicks Share per page.
   Decide whether the Threat Model goes public (it lists live attacks) or stays internal.
7. **Whitepaper polish** — optional diagrams (escrow CET flow; sortition/verdict lifecycle).
8. **If pursuing:** Phase 0 of DEVPLAN = spec + agent-based simulator (proves the voting game
   before any users). ~$180k, 2 people, 6 months.
9. **Funding path** (if real): OpenSats Nostr Fund / Brink / HRF — "ship a working prototype
   first." No entity, no treasury, no token.

**Positioning line adopted (from the ideology pass):** *"Justice as a protocol, not a platform —
nobody to bribe, subpoena, or switch off. You hold the escrow, verdicts are drawn by lot,
permanence comes from the protocol, not anyone's promise."*

**Nothing is blocked on Claude.** Remaining decisions are Niko's (register, publish, pursue).

---

## Reference
- Name rationale + alternatives + same-name projects: `NAMING.md`.
- disput.io teardown + ideology (full-stack-publishing-vault / "file over app"): CHANGELOG `[2026-07-15]`.
- Artifact URLs + file map: CHANGELOG `[2026-07-14.a]`.
- Design rationale + fixes: `ATTACKS.md` (30 findings) and `WHITEPAPER.md` §12 (honest limits).
- Memory: `project_heliaia_arbitration.md`.

