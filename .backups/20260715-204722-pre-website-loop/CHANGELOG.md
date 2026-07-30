# Changelog — Resolv (Universal Arbitration Protocol)

Research project: ownerless P2P dispute resolution (Bitcoin + nostr + sortition juries). Started 2026-07-14.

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
