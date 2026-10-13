# Voice — Nown

**Master dependencies:** `Full-stack publishing/VOICE_NIKO_MASTER.md` · `AI_SLOP_REFERENCE_MASTER.md` ·
`STYLE_GUIDE_GENERIC_MASTER.md`. Derived from the two vault voice files closest to this work,
`VOICE_WOW.md` (deductive spine, scientific register) and `VOICE_WLD.md` (plainness, walking a reader
through a mechanism), plus `STYLE_GUIDE_WOW.md` (mechanics), and narrowed to Nown by Niko's rulings.

This is the vault voice file the masters route to. Read the three masters first, then this file. Where
this file speaks it wins for Nown; where it is silent the masters govern. Read it on every prose task,
including one line. Never write Nown prose from memory of it.

---

## 1. The register

Neutral, mature, scientific. A protocol described by someone who built it and can defend every sentence,
addressed to a reader deciding whether it works.

Not polemic. Not complaining. Not ideological. Nown documents a construction; it does not argue against
the world. The failures of banks, platforms, and courts appear only where a mechanism requires them as
setup, stated once, in a neutral clause, and never revisited. No grievance, no enemy, no cause.

Solutions, not issues. The register presents what Nown does and how it holds. Where something is
unfinished it is named in the one place that carries unfinished work (the article), stated exactly, and
left without apology or lament.

WOW's philosopher's hammer, thunderclaps, and civilizational landings do not apply here. WLD's
micro-actions, contrarian reframes, and esoteric asides do not apply here. Nown carries the clinical
groundwork of both and none of the escalation.

## 2. The three surfaces and their jobs (Niko, 2026-07-22)

- **`what-is-nown.html` is the first touch.** A reader who has never heard of Nown learns what it is
  built from. Eight concepts, plainly. No mechanism a first reader does not need, no forks, no open
  problems, no comparisons, no persuasion.
- **The whitepaper is for the curious reader: how it works.** Facts and solutions only. A developer must
  be able to build Nown from it alone. It carries no open problems, no hedges, no invitations to debate.
- **The article is for the reader who wants to build it or work on what is open.** Reasoning,
  implications, economics, objections, the unsolved parts stated precisely, and the links that let a
  stranger pick one up.

A sentence written for one surface does not belong on another. Nothing on any page refers to the other
pages: each stands alone. **One exception, by Niko's order (2026-07-23): the closing block.** The closing
of the whitepaper and of the article carries the links he specified (the other paper, the repository).
When he says he wants a link, the link goes in; this file never overrules him.

## 3. Source fidelity — the standing law

`ARCHITECTURE.md` §0 is Niko's own definition of the protocol. Where §0 covers something, its wording is
the text. Copy it. Split it into bullets or paragraphs if the surface needs that, and change nothing else.
Do not paraphrase it, tighten it, improve it, or replace it with a sentence of your own that means
roughly the same thing.

Where a surface needs something §0 does not cover, take it from §1 and §2 of the same file, in the same
way. Only where none of them covers it do you write a new sentence, and then it is written to the rules
below and flagged for him.

Never transcribe an instruction into prose. What Niko says to explain a thing to you is scaffolding for
your understanding; the reader sees the thing, never the scaffolding. "An oracle anyone owns belongs to a
fork, never the main network" is an instruction wearing a sentence. Cut it.

## 4. Argument shape

The default move is deductive: state the axiom, deduce, arrive. The reader arrives at the conclusion
alongside the text rather than being told what to conclude.

- **Open cold.** State the core truth of the section in one clean sentence, then build.
- **Close on the mechanism**, not on a summary and not on a flourish. A restatement closer is a failure.
- **Every claim survives the debate test.** Could a hostile expert dismantle it in a live exchange? If
  there is any chance, narrow it to exactly what the axioms support, or cut it. Absolutes break first:
  reserve *always*, *never*, *no one* for actual mechanical properties ("the quorum never takes custody
  of the funds"), never for behavior or history.
- **Separate deduction from evidence.** A claim derived from the design is stated flatly. A claim about
  the world outside carries its source, or it does not ship.
- **Objections** are handled by building the mechanism that answers them, not by naming the objection.
  No defensive framing, no "unlike X," no anticipating critics.

## 5. Sentences

- Short declaratives dominate. Vary the rhythm deliberately; a monotone paragraph is a defect.
- One idea per paragraph, medium length, broken at the argumentative joint.
- Plain words. If a thirteen-year-old would say it differently, use that. Copulative *is* and *has*, never
  *serves as*, *represents*, *stands as*.
- No rhetorical questions. Convert every one to a statement.
- No hedging. Either state it or cut it. Naming an open problem precisely is not hedging.
- No throat-clearing, no meta, no fourth wall, no "this paper."
- No Cardinal Sin: no negate-then-assert, no "not X, it is Y," no "more than just."
- Cut everything that is not load-bearing. Never add a word to fill a shape, balance a column, or reach a
  length. Fluff added for symmetry is the same failure as fluff added for flourish.

### Punctuation

- Em dashes and en dashes are **banned in the whitepaper and enforced by `verify.sh`**. Elsewhere an em
  dash appears only where nothing else does the job.
- Semicolons rarer still. Colons where they are genuinely the best construction.
- *Italics* for emphasis; **bold** only where italics are insufficient; never both.
- American English.

### Pronouns

*He* for any individuated singular actor, including a generic role (a steward, a buyer, a man who keeps
his word). *They* for genuinely plural or aggregate agents. *She* for a decidedly female referent.
*You* is the whitepaper's address to the reader who holds a key, used consistently once adopted. A
pronoun tracks its real antecedent, and no agent changes pronoun mid-passage.

## 6. Vocabulary

**Locked terms, used consistently, defined once on first use:** key, the record, karma, Karma DOT,
dealing, oracle, quorum, steward, seal, block time, the application layer. No elegant variation: karma is
karma on every page.

- **karma** is a key's score, computed by every reader from his own dealings, the receipts shown to him,
  and the record, so it differs by reader. **Karma DOT** is a key's score over its age plus a settling
  constant; how a reader dates a key that has no entry on the record is open. Never call karma itself a
  density.
- The public key is **the account others know and the anchor of everything the key carries**. It is
  never "your name," never proof of identity. Nown wants trust, not identity.
- **receipt** is a law term (§0, 2026-10-13): a ruling for a key leaves it a receipt, signed by a
  counterparty who is not that key, which the key carries and shows to whom it chooses. A receipt stays
  off the record. The word names that object alone; any other acknowledgment takes another word.
- **stewards**, never jurors. The quorum **decides and never holds**.
- **block time** is the clock. Nown is never described as *anchored* to any network, and no single network
  is named as the source of its time. *timechain*, never *blockchain*, wherever the word is used at all.
- The words **bitcoin, satoshi, crypto, jury, juror** are banned in the whitepaper (`verify.sh` fails on
  them). Describe primitives functionally: "a public clock no participant controls."
- Watch and cut when filler: leverage, robust, seamless, unlock, empower, landscape, tapestry, delve,
  crucial, pivotal, and the rest of the master watch list.
- **Emotionally loaded words are banned in protocol prose (Niko, 2026-07-23):** honest/dishonest,
  good/bad, virtuous/malicious, true/false (outside boolean algebra). The protocol speaks in
  winners/losers and correct/incorrect. verify.sh enforces this on the whitepaper.
- **Karma is never staked, escrowed, transferred, or burned, and nothing is ever "put at risk"**
  (Niko, 2026-07-26). The phrases *staked standing*, *standing at risk* and *stake* are dead in karma
  prose. Money (deposits, bonds, the fee) is the only thing that gets escrowed. Never mix the two
  vocabularies.
- **A mark is a mark** (Niko, 2026-07-29; amended 2026-10-13, §0). A ruling against a key lands as one
  MARK DOWN. Every receipt a reader credits counts one up, every mark down counts one down for every
  reader, and a key's karma is the sum. Karma is **not fractionable** and has **no limit in either
  direction**, so a key whose marks down outnumber the receipts a reader credits carries a score below
  zero for him. Nothing sizes a mark or a receipt: not the counterparty's karma, not the sum at stake, not
  a rate or a percentage or a band or a ladder. *Rate*, *band*, *percentage*, *proportional deduction* and
  *a share of its own karma* are dead in Nown prose, and *mark up* is dead outside quotes and history.
  The sybil bound: a reader credits a receipt only if his own dealings reach the key that signed it, and
  **a key his dealings do not reach confers nothing**.
- **Two words for two objects** (Niko, 2026-07-29; amended 2026-10-13). A RULING is *correct* or
  *incorrect*, comparing a result to terms the parties fixed themselves. *Up* and *down* are the two
  directions of karma: a credited receipt counts one up, a mark down counts one down. Never call a
  direction, a mark or a receipt good, bad, positive or negative, and never let a ruling word describe a
  man.
- **Repetition is dealing** (Niko, 2026-07-28), and reading it is the application's job. *Pump*,
  *pumped* and *pumping* are dead for repeat dealing (Niko, 2026-10-06, [[DECISIONS]]).
- **"Unresolved" is banished** (Niko, 2026-07-26). A dealing between two keys has three polar rulings,
  and a deadline that passes with neither attestation nor verdict closes it as up for both. There is no
  fourth state to name.
- **No empty absolutes** ("there is no banking a key"): if a sentence asserts a universal about behavior
  rather than a mechanical property, cut it.
- The article is the **"Collaborative research paper"** (Niko, 2026-07-24: keep it simple), never
  "a collaborative living research paper" and never "the full construction".
- **Karma DOT is an application-layer metric** and **a gate is not an oracle** except figuratively
  (Niko, 2026-07-24): never give DOT its own section, never list a record-reading beside attestation
  and the quorum.

## 6a. Mechanics (inherited from `STYLE_GUIDE_WOW`, narrowed to Nown)

- **Define once, at first use, in print order.** A term gets its footnote the first time it appears on a
  surface and never again. Later uses carry the term alone. In the HTML the footnote is a click popup; in
  the print it is a real footnote; they are the same text.
- **A footnote defines, it never sells.** It explains what the term is, the way an encyclopedia entry
  does. A footnote that restates a talking point is a defect.
- **Footnotes run as numbers**, in body order, never semantic labels. Markers sit outside emphasis.
- **No internal cross-references.** Nothing points to another section, another page, or a future part.
  Each passage carries what it needs.
- **Separate deduction from interpretation from evidence.** A claim derived from the design is stated
  flatly. A claim about the world carries a primary source (`source-hunter`, verbatim, with author,
  title, year). Never present an empirical claim as a deduction, and never claim a mechanism is proven
  by a citation.
- **The word "bulletproof" is banned**, along with any self-congratulation about robustness. State the
  property; let the reader judge.
- **Figures earn their place**: used where the concept is inherently spatial (a flow, a draw, a curve,
  a threshold) or where a dense passage needs a breath. Every figure is declared once by a `FIGURE`
  marker and carries a caption that states what the reader is looking at.

## 7. Uncertainty and open work

State it directly, once, in the article, and move on. "How a reader dates a key that has no entry on the
record is unsolved" is correct. "We hope to address this" is not. Nothing anywhere apologizes for an open
problem, dresses one as finished, or laments that it exists.

## 8. Wince triggers (what bad Nown prose looks like)

Every one of these has actually shipped and been caught. They are the failure list, in Niko's order of
irritation.

1. **Adlibbing over his text.** Rewriting §0 into your own words, on any surface, for any reason.
2. **Smuggling instruction into prose.** Writing back the explanation he gave you.
3. **Padding for length or symmetry.** Adding a bullet so a column matches.
4. **Leaking a page's job into another page.** Forks or open problems on the first-touch page; hedges in
   the whitepaper; a build spec in the article's place.
5. **Front end mixed with protocol.** What a browser shows is not what the record holds.
6. **Sounding smart.** Complicating what a plain sentence carries.
7. **Preaching, complaining, or campaigning.** Any sentence that argues rather than describes.
8. **Ragged lines.** Orphans, dangling words, a caption that wraps to one word. Line discipline is part
   of the prose, not a separate concern.

## 9. Quality target

The work reads like a specification a competent stranger can implement and a hostile reviewer cannot
puncture. It favors mechanism over rhetoric. A reader should finish the whitepaper able to build it, and
finish the article able to argue with it.

What a reviewer should say: "unusually clear for a protocol paper," "every claim is either derived or
sourced," "I know exactly what is built and what is not."

---

*Living document. Every ruling Niko makes about Nown prose lands here in the same session, with the date.*

**2026-07-29, the largest correction to date.** The record holds **karma marks and seals, and nothing
else**. A dealing is never visible: not its terms, its outcomes, its oracle, its deadlines, its fee, its
evidence, its ballots, or which two keys took part. Every sentence that puts a dealing "on the record" is
wrong on every surface. A seal **mints** karma from nothing and is a short free-text field; the eight-field
schema is retired. The quorum call is **application layer**, in the reference client. See
[[ARCHITECTURE]] section 0 and [[RESEARCH-NOTES]].

**2026-10-13, §0 amended on Niko's four clicks** ([[DECISIONS]]). The record holds **marks down and
seals. Nothing else, ever.** A ruling against a key lands as one mark down. A ruling for a key leaves it
a receipt, signed by a counterparty who is not that key, which the key carries and shows to whom it
chooses. Karma is computed by every reader from
his own dealings, the receipts shown to him, and the record, so it differs by reader. A sentence that
puts a key's karma in the record, or makes it one score for all readers, is wrong on every surface. The
pair tag and the genesis open problem retired, leaving seventeen open problems. The wording this
replaced: `legacy/GUARDRAILS-VOICE-passages-pre-2026-10-13.md`.

## Rulings log

- **2026-07-22** — File created after repeated drift. Register fixed as neutral, mature, scientific, not
  polemic, not complaining, not ideological, solutions rather than issues. Page roles fixed (first touch /
  how it works / build and solve). Source fidelity made law: §0's wording is the text.
- **2026-07-22** — Karma is the score, Karma DOT is the density.
- **2026-07-22** — No "anchored" to any network; block time is the clock and its independence is open work.
- **2026-07-22** — The whitepaper carries solutions only; open problems live in the article alone.
- **2026-07-26** — Karma is never staked and nothing is ever "put at risk": *staked standing*, *standing
  at risk* and *stake* leave karma prose entirely. ~~A correct ruling adds an amount fixed from the other
  key's karma; an incorrect one writes a mark and deducts a share of the failing key's own karma.~~
  **SUPERSEDED 2026-07-29: a mark is a mark. See §6.**
  **"Unresolved" is banished**: a dealing resolves to the timeout outcome it fixed. *(Superseded
  2026-07-27, and in §0 as amended 2026-10-13: a deadline that passes with neither attestation nor
  verdict closes the dealing as up for both. See §6.)* The panel is called,
  never drawn. There are two oracles; a record reading is a gate, and a panel with no power over an event
  is a witness. Everything written to a key comes from **consent and consequence**.
