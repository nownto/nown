# NOWN — GUARDRAILS

Standing orders for anyone (esp. Claude) writing or building Nown. Written 2026-07-21 after Niko
caught agenda drift and AI slop in the WP + article. Read this AND [[ARCHITECTURE]] before writing a
word. This does not outrank the bible; it operationalizes it and the Full-stack-publishing voice masters
so the same mistakes stop happening. Keep an open mind: any rule here falls to proof, on Niko's word.

---

## 0aa. SOLUTIONS ONLY (Niko, 2026-07-28)

Do not report problems. Report solutions that improve the design, and only those. Finding a defect is not
a deliverable; fixing it is. Where something truly needs his ruling, that is one line with a
recommendation attached, never a catalogue.

## 0a. NON-NEGOTIABLE STANDING ORDERS (Niko's "last warning", 2026-07-22)

Niko should never again have to remind me of these. Violating them is the failure, not the work.

1. **Write to SPEC, from the source Niko gave. Never adlib, paraphrase, or "improve" his words.**
   When a fact comes from [[ARCHITECTURE]] / `nown-protocol-overview.md`, reproduce it in his exact
   wording. He wrote the architecture the way he wants it. I do not know better. "Taking liberties over
   the idea" is how I butcher it. Copy the spec; do not rewrite it into something looser.
2. **Load and USE the skills/resources Niko names, every time.** `write-like-a-boss` (+ the three FSP
   masters) for ANY prose, `frontend-design` for ANY UI, `source-hunter` for ANY fact/quote,
   `1stprinciples` for design, `i-have-adhd` for my own output shape, the architecture doc as the basis
   for all things Nown. Reading them is not optional and not "already in context."
3. **Cut EVERYTHING strictly unnecessary. Fluff = anything that does not need to be there.** "That is the
   whole of it. The rest is how, and why it holds." → delete. "Here it is in eight pieces." → delete.
   We build strictly necessary things. If a sentence, section, animation, or decoration is not load-bearing,
   it is out. When in doubt, cut.
4. **Nown is about TRUST, not identity. Identity is worthless.** The public key is NOT "your name." It is
   the publicly visible part of your key, to which you MAY append what you like (a name too, but never by
   default, and it is never equated with a name). We do not care who a stranger is; we care whether they
   will deliver, and we need a satisfactory level of trust to commit. Never frame Nown as proving identity.
5. **Do exactly what Niko asked. Read it as a literal, precise spec, not a vibe to riff on.** If he lists
   three links mapped to three words, that is one row of three links, not two rows. Re-read his message
   and check each instruction off before claiming done.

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

## 1. Voice (load `write-like-a-boss`, read the three masters, then [[VOICE_NOWN]], EVERY prose task)

The masters at `Full-stack publishing/`: VOICE_NIKO_MASTER, AI_SLOP_REFERENCE_MASTER, STYLE_GUIDE_GENERIC_MASTER.
They route to a vault voice file; for this project that file is **[[VOICE_NOWN]]** at the root of this vault
(written 2026-07-22 from VOICE_WOW + VOICE_WLD + STYLE_GUIDE_WOW, narrowed to Nown). VOICE_NOWN wins where it
speaks. It carries the register (neutral, mature, scientific), the page roles, the source-fidelity law, the
locked vocabulary, and the wince list. Never write from memory of any of them. Register for the Nown paper + article: WLD (informal non-fiction, plain,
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

- **Keys, not identity**: a person acts under a keypair. The public half is the visible account others
  know it by and the anchor of everything the key carries, not a name and not proof of identity (a name
  may be appended, never by default). The private half proves control. A key is **property** (hold,
  sell). Unlimited keys per person, each its own profile; selective disclosure by signing with the private
  key. Nown wants trust, not identity: usually we do not care who a stranger is, only whether he will
  deliver.
- **Karma is the SCORE** of a key, computed by every reader from his own dealings, the receipts shown to
  him, and the record, so it differs by reader (corrected 2026-07-26; amended 2026-10-13, §0; the older
  "karma = density over time" bullet was superseded when karma and Karma DOT were split apart on
  2026-07-22). Time alone never moves it. **Karma DOT** is an application-layer metric, the score divided
  by the key's age plus a small settling constant, and it is the density; how a reader dates a key that
  has no entry on the record is open (2026-10-13). Measured against **block time**, never wall-clock time.
  Nothing is staked. **A mark is a mark** (Niko, 2026-07-29; amended 2026-10-13, §0): every receipt a
  reader credits counts one up, every mark down counts one down for every reader, and a key's karma is the
  sum. Nothing sizes a receipt or a mark. Karma is **not fractionable**, and there is **no limit in either
  direction**. *Rate*, *band*, *percentage*, *ladder*, *proportional deduction* and *a share of its own
  karma* are dead words on every surface.

- **THE RECORD HOLDS MARKS DOWN AND SEALS. NOTHING ELSE, EVER.** (Niko, 2026-07-28; amended 2026-10-13, §0).
  A dealing is **never** written to it: not its terms, its outcomes, its oracle, its deadlines, its fee,
  its evidence, its ballots, or which two keys took part. A ruling against a key lands as one mark down. A
  ruling for a key leaves it a receipt, signed by a counterparty who is not that key, which the key
  carries and shows to whom it chooses. A receipt stays off the record. Before writing any sentence that
  puts something "on the record", check it against this. Before proposing any rule, check whether the
  protocol can **see** the thing the rule depends on.

- **Karma comes from a dealing**, ruled by an **oracle**; a bare assertion moves nothing. **The sybil
  bound** (Niko, 2026-07-29; amended 2026-10-13, §0, carrying his 2026-10-06 ruling: reach replaces the
  zero test): a reader credits a receipt only if his own dealings reach the key that signed it. A key
  his dealings do not reach **confers nothing**. Two empty keys dealing only with each other therefore
  earn no credit with any other reader, however often they deal. A **seal mints** karma from nothing, and
  nothing bounds its issuance; its karma reaches a reader as the receipt its dealing leaves, signed by the
  issuer. **Vouching is not a thing** (Niko, 2026-07-28): there is no voucher, no third key in a ruling,
  and no endorsement layer. A mark down or a receipt comes from a ruling between the two keys of a
  dealing and from nothing else (narrowed 2026-10-13 to what is written, since a reader's own dealings
  change what he credits). A tutor who wants to answer for a student issues him a **seal**, which is a
  dealing with its own outcomes.
- **The oracle** decides success: the parties attest, or a quorum rules, called on dispute or at creation
  to ratify (the moment is a setup term). Those two are the ONLY oracles (Niko, 2026-07-24). Reading karma
  or any record metric is an application-layer GATE, an oracle only figuratively; never put a gate in the
  oracle category. An outside oracle lives only in a fork.
- **The seat pays money, never karma** (2026-07-26): a karma event crediting a steward would name a panel
  member, and anonymity is the hard rule. A seat settles in money alone and yields no receipt (Niko,
  2026-10-12; §0 since 2026-10-13). The fee is posted at creation, the bounty is a fixed amount, and
  forfeited bonds go to the SEATS THAT MATCHED (Niko, 2026-07-30, restoring his original design; the
  2026-07-26 "forfeits to the parties" is dead). **"Unresolved" is banished**: a deadline that passes with
  neither attestation nor verdict closes the dealing as up for both.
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
  (timechain browsers already localize time from a third-party oracle), not a protocol concern. (Note
  2026-10-13: a key that carries only receipts has no entry on the record to pin, so how a reader dates
  it is open.)
- **What is "a dealing," and how is a bogus dealing caught?** If an app with Nown lets me fabricate
  dealings, the system must know a dealing is real. **This is another oracle problem.** Write it into the
  unanswered questions. Only propose a solution if it is real, not to fill a deliverable.
- **How far reach travels** (a reader credits a receipt only if his own dealings reach the key that
  signed it) and **the parameter defaults** remain open; the defaults live in the article as v1 proposals.

**Where the open problems live (corrected 2026-07-26, second pass).** They live in the article, never in
the whitepaper, and each card's "Work on this problem" link points to its own section of
**`OPEN-PROBLEMS.md`** at the repo root, seventeen cards to seventeen sections ("The genesis" and "Two
keys looping" retired on 2026-10-13, [[DECISIONS]]). It does **not** point at a GitHub issue tracker; an
issues link would have landed a reader on an empty page on day one. If issues are opened later they are
cross-linked from OPEN-PROBLEMS.md and the paper does not change again.

**Closed on 2026-07-28, never to be reopened as a candidate: the quorum is a COOPERATIVE.** The oracle is
all stewards together, and that one side makes a dealing with EACH steward separately, so every steward
deals with a part of himself, one share in the total size of the quorum, as a member deals with the
cooperative he belongs to. There are as many dealings as there are seats; each has its two outcomes fixed
when its steward bonds, and each resolves on its own against the same verdict. **There is no joint pot, no
threshold, and nothing signed at settlement.** Do not write "spendable by", "partial signature", "a
majority signs", or a share of a pool; do not describe the bond as needing a steward's cooperation; and do
not reach for how another protocol does it. The multisig reading was an invention on top of Niko's words
and it is dead. See [[ARCHITECTURE]] §0 Quorums (9) and (12).

**Vouching is not a thing** (Niko, 2026-07-28): *"we just deduct or add karma."* No vouch object, no
voucher, no third key in a ruling. A dealing is between its two keys, and its ruling lands on those two
keys alone. Never reintroduce it, in any surface, under any name.

**The count and the tie:** the verdict is the majority of the BALLOTS OPENED, never of the seats, because
empty seats are not votes. The panel is ODD, and an even count sets ONE BALLOT ASIDE AT RANDOM, drawn by
the same function that chose the panel. Every named-position rule (first registered, highest tag) is dead:
a named position is something a steward can aim at or avoid.

**The timeout is not an outcome of its own:** a deadline that passes with neither attestation nor
verdict closes the dealing as UP FOR BOTH, which leaves each key a receipt. Who decides, attestation or
quorum, is a separate question.

**Panel size is PUBLIC, deliberately, for now** (Niko, same pass): *"for now we keep quorum size visible
public information and later consider if it is a problem to be solved."* Who holds the seats is what stays
hidden. No surface says a steward does not know how many sit.

**The clocks:** block time is bitcoin's, kept by globally verified proof of work, and there is no other
block time. Nown's own future clock is **pulse time**, never "the pulse clock" and never "block time".
The whitepaper cannot use the word bitcoin, so it describes the clock functionally.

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
