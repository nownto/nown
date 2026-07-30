# Changelog — Nown

Research project: portable reputation for sovereign individuals (dispute resolution is one use). Started 2026-07-14.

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
