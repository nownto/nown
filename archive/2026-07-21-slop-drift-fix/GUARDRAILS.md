# NOWN — GUARDRAILS

Standing orders for anyone (esp. Claude) writing or building Nown. Written 2026-07-21 after Niko
caught agenda drift and AI slop in the WP + article. Read this AND [[ARCHITECTURE]] before writing a
word. This does not outrank the bible; it operationalizes it and the Full-stack-publishing voice masters
so the same mistakes stop happening. Keep an open mind: any rule here falls to proof, on Niko's word.

---

## 0. The meta-failure to kill

**Do not weave instruction into prose.** When Niko says "the flow answers who/how-much/from-where/when,"
that is a checklist for me to *understand*, not a sentence to write. Writing "The four questions the flow
answers answer themselves" is lazy transcription. Dissect the idea, ingest the instruction *contextually*,
understand the point, then write it as if it were my own clean thought. The reader never sees the
scaffolding I was handed.

**Symptoms I have shown and must not repeat:**
- Throat-clearing: "What follows builds it in full", "The shape is fixed here." Banned. Just say the thing.
- Cardinal Sin in a title: "Karma is a density, not a hoard." Negation-assertion. Banned everywhere,
  fatal in a heading. The title is "Karma density."
- Empty platitude dressed as insight: "That stake is the source of your gain and the reason it cannot be
  faked." Says nothing. Cut.
- Referring to the other document / other pages ("the whitepaper states", "the companion", "below").
  Banned. Each page stands alone.
- Overcomplication / hallucinated mechanism (the "sealed vote" fiasco). The protocol is simple. If my
  draft is more complicated than Niko's spoken description, I invented something. Delete it.

---

## 1. Voice (load `write-like-a-boss` + read the three masters EVERY prose task)

The masters at `Full-stack publishing/`: VOICE_NIKO_MASTER, AI_SLOP_REFERENCE_MASTER, STYLE_GUIDE_GENERIC_MASTER.
Never write from memory of them. Register for the Nown paper + article: WLD (informal non-fiction, plain,
walks the reader through the work) carrying WOW's deductive spine. Accessible to a layman, precise for an
expert. Hard rules, non-negotiable:

- **David Rule**: cut everything that is not load-bearing. **Salt Rule**: em dashes, triplets, semicolons,
  single-sentence paragraphs, italics, are rationed, earned sentence by sentence.
- **No throat-clearing, no fluff, no meta/fourth-wall, no cross-references between pages.**
- **No Cardinal Sin** ("not X, but Y" / "isn't just X, it's Y" / any negate-then-assert). No false
  profundity, no restatement closers, no engagement bait, no hype, no puffery.
- **No hedging.** Either be sure or do not say it. Naming an open problem precisely is not hedging; a
  weak "somewhat / arguably / it could be argued" is.
- **Plain words.** If a 13-year-old would say it differently, use that. No sounding-smart. Copulative
  "is/has", not "serves as / represents". Kill watch-list buzzwords used as filler.
- **Deductive arc** (WOW): cold axiom open, deduce step by step, land the inevitable conclusion, close
  on forward momentum. No rhetorical questions (convert to statements). Vary rhythm; monotone is death.
  Everyday metaphors are the teaching tool.
- **Debate test**: every claim defensible to an irrefutable axiom against a hostile expert. No absolutes
  a single counterexample breaks.
- **Spelling**: *bitcoin* lowercase. *timechain*, never *blockchain*. American English. En dashes banned;
  em dashes only when nothing else works.
- **New term on first use gets a footnote** (karma, steward, oracle, DOT): a click-popup one-liner in the
  HTML, a real footnote in print. Define once, then use consistently (no elegant variation).

---

## 2. Protocol fidelity — the thing itself (from [[ARCHITECTURE]] + Niko 2026-07-21)

**The protocol is simple. Portray it as simple.** Complexity in my draft that is not in Niko's description
is drift. When unsure whether a mechanism belongs, it does not; ask.

- **Identity**: a person acts under a keypair. Public key = identity, private key = ownership. A key is
  **property** (hold, sell). Unlimited keys per person, each its own profile; selective disclosure by
  signing with the private key.
- **Karma = density over time**, the default unit is **Karma DOT** (Delta Over Time). Measured against
  **blocktime** (timechain), never "wall-clock time" (unscientific, not shared). Age alone is nothing;
  quick to climb, hard to hold; idle standing decays. See §3 for the timechain tether.
- **Karma flows from a real dealing**, confirmed by an **oracle**; it is never minted from nothing and
  never granted by a free assertion. On success it flows from the standing the counterparty staked; on
  failure the failer is marked and the voucher loses its stake. Staking your reputation on someone you
  **actually dealt with** (e.g. a tutor signing a badge for a student he taught) is the flow, not a
  banned "free endorsement."
- **The oracle** decides success: parties attest / a quorum rules / karma itself is the oracle / an
  outside system a UX plugs in. The context's creator picks it.
- **The quorum is a majority-vote guessing game. Nothing more.** Each steward privately answers "what do I
  think most others, reading the same evidence, will call the honest answer." The protocol takes the
  answers and the correct answer is the **majority**. That is all. BANNED here: sealed/homomorphic
  tallies, surprisingly-popular scoring, correlated-error slashing, vote-changing, re-seal, delay-function
  choreography, any corner-case machinery. We hide everything except each ballot's yes/no, and that hidden
  data must be unrecoverable. Judgment happens in the steward's mind; the protocol does not reach into it.
- **True finality**: no appeal on funds, no overturn of the record.
- **Quorum never custodies funds** (2-of-2 escrow between the traders). **No token, no company, no earning
  model.** Everything public domain (Unlicense).
- **Never frame Nown around crypto/bitcoin defensively** ("no token", "unlike X"). bitcoin is referenced
  only where it is the correct technical answer (the timechain as time oracle; the only decentralized
  settlement rail). Nown can also ride centralized rails as an adopted conflict-resolution oracle; then it
  is not trustless but still automates hard trust/bureaucracy.

---

## 3. Open problems — state them honestly, solve only for real (no half-assed guesses)

- **Tamper-proof record without a mining network.** PoW is not "wasteful"; requiring a network of miners
  to provide security is simply **impractical**, and what made PoW work is the **monetary token** paid for
  the energy. Nown has no such token, so either (a) **tether to a sufficiently robust PoW network (only
  bitcoin qualifies)** and borrow its permanence, or (b) build something that stands alone on the
  incentives behind money and trust. Fiat needs trust; bitcoin does not. Human action still needs
  **"pretty good trust" (PGT)**, by analogy to PGP's "pretty good privacy": usable, decentralized,
  good-enough, not perfect. Explore PGT in the article (source PGP via `source-hunter`).
- **The timechain tether (explore, may be the answer).** Bitcoin's timechain is the only decentralized
  timekeeping oracle. Coarse but permanent. Pin a key's genesis to a block and read the latest block; the
  span is the denominator for Karma DOT. Granular per-second timestamps are a **client-side UX** concern
  (timechain browsers already localize time from a third-party oracle), not a protocol concern.
- **What is "a dealing," and how is a bogus dealing caught?** If an app with Nown lets me fabricate
  dealings, the system must know a dealing is real. **This is another oracle problem.** Write it into the
  unanswered questions. Only propose a solution if it is real, not to fill a deliverable.
- **Reader-side graph reading** (telling an honest tight community from a farming ring) and **the flow
  constants** remain open (parameter defaults live in the article as v1 proposals).

Each open problem in the paper links a GitHub issue: "Work on this problem."

---

## 4. Process discipline

- **Drop nothing.** Turn Niko's message into a checklist; tick every item; report what is done and what is
  not. Half the fights come from dropped instructions.
- **Single source of truth**: WHITEPAPER.md, ARTICLE.md, site, and their HTML/PDF renders are renderings
  of one text. Change one, change all in the same session. Grep the changed term across every file before
  claiming done. Update [[ARCHITECTURE]] when a decision changes, same session.
- **Zero-loss**: nothing deleted; superseded → legacy/ + a [[PIPELINE]] entry.
- **Reader controls (bookmatic)**: the whitepaper and article HTML carry the reader-preferences control
  (font size, width, serif/sans, theme). Verify it is actually present, do not claim it without checking.
- **Keep an open mind.** New ideas are welcome; a default here falls to proof. If something cannot work,
  say so and pivot; do not defend a sunk design.
- Use `1stprinciples` for design, `source-hunter` for every fact/quote, `write-like-a-boss` for every word.
