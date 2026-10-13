# GUARDRAILS, VOICE_NOWN and README passages, as they stood before 2026-10-13

Kept verbatim under the zero-loss law. On 2026-10-13 [[ARCHITECTURE]] section 0 was amended on Niko's four
clicks to carry his two 2026-10-06 rulings (the record holds only consequences; trust is read from each
reader's own dealings), the pair tag retired, and the genesis open problem retired ([[DECISIONS]], the
2026-10-13 entries). Each passage below stated the model before the amendment as current. It was restated
in place, and its heading says where it stood. The amended text lives in [[GUARDRAILS]], [[VOICE_NOWN]] and
README.md. The section 0 text before the amendment is `legacy/ARCHITECTURE-section0-pre-2026-10-13.md`.

---

## GUARDRAILS section 2, the keys bullet

Restated to section 0's "the anchor of everything the key carries": receipts are carried by the key off the
record, so "the anchor of its record" no longer covers all a key carries. Where it stood: `GUARDRAILS.md`
lines 97 to 101 at commit 9aaed01.

- **Keys, not identity**: a person acts under a keypair. The public half is the visible account others
  know it by and the anchor of its record, not a name and not proof of identity (a name may be appended,
  never by default). The private half proves control. A key is **property** (hold, sell). Unlimited keys
  per person, each its own profile; selective disclosure by signing with the private key. Nown wants
  trust, not identity: usually we do not care who a stranger is, only whether he will deliver.

## GUARDRAILS section 2, the karma bullet with "A mark is a mark" (Niko, 2026-07-29)

Amended 2026-10-13: karma is computed by every reader from his own dealings, the receipts shown to him, and
the record; a credited receipt counts one up and a mark down one down. Marks up left the record. Where it
stood: `GUARDRAILS.md` lines 102 to 109 at commit 9aaed01.

- **Karma is the SCORE** a key carries on the record (corrected 2026-07-26; the older "karma = density over
  time" bullet was superseded when karma and Karma DOT were split apart on 2026-07-22). Time alone never
  moves it. **Karma DOT** is an application-layer metric, the score divided by the key's age plus a small
  settling constant, and it is the density. Measured against **block time**, never wall-clock time. Nothing
  is staked. **A mark is a mark** (Niko, 2026-07-29): a dealing ruled correct writes ONE MARK UP, one ruled
  incorrect writes ONE MARK DOWN, karma is the sum, it is **not fractionable**, and there is **no limit in
  either direction**. *Rate*, *band*, *percentage*, *ladder*, *proportional deduction* and *a share of its
  own karma* are dead words on every surface.

## GUARDRAILS section 2, "THE RECORD HOLDS KARMA MARKS AND SEALS" (Niko, 2026-07-28)

Amended 2026-10-13: the record holds marks down and seals. Where it stood: `GUARDRAILS.md` lines 111 to 115 at
commit 9aaed01.

- **THE RECORD HOLDS KARMA MARKS AND SEALS, AND NOTHING ELSE** (Niko, 2026-07-28). A dealing is **never**
  written to it: not its terms, its outcomes, its oracle, its deadlines, its fee, its evidence, its
  ballots, or which two keys took part. Before writing any sentence that puts something "on the record",
  check it against this. Before proposing any rule, check whether the protocol can **see** the thing the
  rule depends on.

## GUARDRAILS section 2, the zero rule and "nothing else moves it" (Niko, 2026-07-29 and 2026-07-28)

Amended 2026-10-13: the sybil bound is stated from the reader's side in section 0's words, superseding the
2026-10-06 "Not zero" ruling; "nothing else moves it" narrowed to what is written, since a reader's own
dealings change what he credits. Where it stood: `GUARDRAILS.md` lines 117 to 124 at commit 9aaed01.

- **Karma comes from a dealing**, ruled by an **oracle**; a bare assertion moves nothing. **The sybil
  bound is the zero rule** (Niko, 2026-07-29): **a key at zero confers nothing**, so it can receive a mark
  from a counterparty who already carries karma and can give none, and two empty keys write nothing to
  each other however often they deal. A **seal mints** karma from nothing, and nothing bounds its
  issuance. **Vouching is not a thing**
  (Niko, 2026-07-28): there is no voucher, no third key in a ruling, and no endorsement layer. Karma moves
  on a ruling between the two keys of a dealing, and nothing else moves it. A tutor who wants to answer
  for a student issues him a **seal**, which is a dealing with its own outcomes.

## GUARDRAILS section 2, the seat bullet with "Unresolved"

Restated: a seat yields no receipt (Niko, 2026-10-12, in section 0 since 2026-10-13), and a lapsed deadline
closes a dealing as up for both (section 0; the timeout is not an outcome of its own). Where it stood:
`GUARDRAILS.md` lines 129 to 133 at commit 9aaed01.

- **The seat pays money, never karma** (2026-07-26): a karma event crediting a steward would name a panel
  member, and anonymity is the hard rule. The fee is posted at creation, the bounty is a fixed amount, and
  forfeited bonds go to the SEATS THAT MATCHED (Niko, 2026-07-30, restoring his original design; the
  2026-07-26 "forfeits to the parties" is dead). **"Unresolved" is banished**: a dealing resolves to its timeout
  outcome.

## GUARDRAILS section 3, the reader-side graph reading bullet

Restated: reading from the reader's side is now section 0's sybil bound, and how far reach travels is the
logged open question; the flow constants died with the karma-flow model. Where it stood: `GUARDRAILS.md` lines
166 to 167 at commit 9aaed01.

- **Reader-side graph reading** (telling an honest tight community from a farming ring) and **the flow
  constants** remain open (parameter defaults live in the article as v1 proposals).

## GUARDRAILS section 3, where the open problems live

Nineteen became seventeen when "The genesis" and "Two keys looping" retired. Where it stood: `GUARDRAILS.md`
lines 169 to 173 at commit 9aaed01.

**Where the open problems live (corrected 2026-07-26, second pass).** They live in the article, never in
the whitepaper, and each card's "Work on this problem" link points to its own section of
**`OPEN-PROBLEMS.md`** at the repo root, nineteen cards to nineteen sections. It does **not** point at a
GitHub issue tracker; an issues link would have landed a reader on an empty page on day one. If issues
are opened later they are cross-linked from OPEN-PROBLEMS.md and the paper does not change again.

## VOICE_NOWN section 6, the karma bullet

Amended 2026-10-13: karma is computed by every reader, so it differs by reader and is no longer a score on the
record. Where it stood: `VOICE_NOWN.md` lines 112 to 113 at commit 9aaed01.

- **karma** is a key's score on the record. **Karma DOT** is that score divided by the time the key has
  been alive. Never call karma itself a density.

## VOICE_NOWN section 6, the public key bullet

Restated to section 0's "the anchor of everything the key carries". Where it stood: `VOICE_NOWN.md` lines 114
to 115 at commit 9aaed01.

- The public key is **the account others know and the anchor for its record**. It is never "your name,"
  never proof of identity. Nown wants trust, not identity.

## VOICE_NOWN section 6, "A mark is a mark" (Niko, 2026-07-29)

Amended 2026-10-13: a ruling against a key lands as one mark down; a ruling for a key leaves it a receipt; the
zero rule moved to the reader. Where it stood: `VOICE_NOWN.md` lines 130 to 136 at commit 9aaed01.

- **A mark is a mark** (Niko, 2026-07-29). A dealing ruled correct writes a MARK UP, one ruled incorrect
  writes a MARK DOWN, and karma is the sum of a key's marks. Karma is **not fractionable** and has **no
  limit in either direction**, so a key with more marks down than up carries a score below zero. Nothing
  sizes a mark: not the counterparty's karma, not the sum at stake, not a rate or a percentage or a band
  or a ladder. *Rate*, *band*, *percentage*, *proportional deduction* and *a share of its own karma* are
  dead in Nown prose. The sybil bound is the zero rule: **a key at zero confers nothing**, and can only
  receive from a counterparty who already carries karma.

## VOICE_NOWN section 6, "Two words for two objects" (Niko, 2026-07-29)

Amended 2026-10-13: up and down are the two directions of karma, a credited receipt one up and a mark down one
down. Where it stood: `VOICE_NOWN.md` lines 137 to 139 at commit 9aaed01.

- **Two words for two objects** (Niko, 2026-07-29). A RULING is *correct* or *incorrect*, comparing a
  result to terms the parties fixed themselves. A MARK is *up* or *down*, a direction on a line. Never
  call a mark good, bad, positive or negative, and never let a ruling word describe a man.

## VOICE_NOWN section 6, "Unresolved" is banished (Niko, 2026-07-26)

Aligned to section 0: a lapsed deadline closes the dealing as up for both, and there is no fourth state. Where
it stood: `VOICE_NOWN.md` lines 140 to 141 at commit 9aaed01.

- **"Unresolved" is banished** (Niko, 2026-07-26). A dealing between two keys has three polar rulings,
  and a deadline that passes resolves it to the timeout outcome. There is no third state to name.

## VOICE_NOWN section 7, the example of an open problem stated well

The example named the genesis, which retired on 2026-10-13: under section 0 standing enters through each
reader's own dealings. Where it stood: `VOICE_NOWN.md` lines 172 to 174 at commit 9aaed01.

State it directly, once, in the article, and move on. "How the first standing enters a network where
everyone begins at zero is unsolved" is correct. "We hope to address this" is not. Nothing anywhere
apologizes for an open problem, dresses one as finished, or laments that it exists.

## README.md, the opening paragraph

Restated to section 0 as amended 2026-10-13. Where it stood: `README.md` lines 5 to 13 at commit 9aaed01.

A peer-to-peer protocol for trust between strangers with no trusted third party. You act under a key, and
every dealing that key closes writes one mark to a public, permanent record: up where the dealing was
ruled correct, down where it was not. Your **karma** is the sum of those marks. **The record holds karma
marks and seals, and nothing else**, so a reader learns what a key has done without learning anything
about the doing. It is carried wherever Nown is read, held under a key that is yours to keep or to sell.
No platform grants it and none can take it away. Settling a dispute is one use of it, decided by a
**quorum** of high-karma strangers
called at random, anonymous to the traders and to each other, ruling over an escrow held only by the two
traders, never a custodian. No company, no owner.

## README.md, Honest status, the genesis bullet

Removed whole: the genesis open problem retired on 2026-10-13. Where it stood: `README.md` lines 49 to 50 at
commit 9aaed01.

- **The genesis.** A key at zero confers nothing and can only receive, which is the sybil bound. It is
  also the launch problem: at the network's first block every key is at zero, so nothing can move.
