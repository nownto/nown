# Nown — decision log

Every decision gets one entry, the same session it is made: date · who decided · the decision · why ·
source. Newest first. A decision that reverses an earlier one says so and links it.

Entries up to 2026-07-30 live in [[ARCHITECTURE]] §7 (protocol) and [[MASTER-DESIGN]] §6 (site and
ops). They are not copied here. From 2026-10-05 this file is the one log.

---

- **2026-10-13 · assistant · Two scan survivors cut, one finding queued.** Deleting the per-count paying paths
  (a verifier built a netting construction that pays exactly the matching seats; only selection is open) and the
  tie-drop timing fix (opens a cheaper hole, F26) go to TODO item 5 as input, with "two commitments from one seat".
  Niko's rules unchanged. Source: [[protocol-scan-2026-10-13]].
- **2026-10-12 · Niko · A seat settles in money alone and yields no receipt.** A quorum seat is a dealing
  (ARCHITECTURE §4), so the receipt rule would hand every steward a receipt for sitting, which would credit and
  name him. Why: it follows from "The seat pays money, never karma" (GUARDRAILS, 2026-07-26) and "A steward is
  never identifiable, in any context" (§0); found by the final law check of the Juraj pass. Source: his answer
  *"Add it (Recommended)"*. Written: ARTICLE §6 "Reading from the reader's side", OPEN-PROBLEMS "Rings of keys",
  ARCHITECTURE §6.15, [[receipt]].
- **2026-10-12 · Niko · Designated showing joins the receipt candidate.** A key shows a receipt through a proof
  made for one key (a designated verifier proof), so a copy the reader passes on proves nothing; a receipt names
  its dealing by a fingerprint of fresh values both keys give at opening, which replaces "the mark commits to the
  receipt" (void since marks up left the record); the proof over receipts is computed with the reader, each side
  entering its receipts hidden; "pumped" leaves the text. Why: a plain signature lets the first reader
  hand the receipt on, so "shows to whom it chooses" (2026-10-06) held for one showing only. Source: his answer
  *"Add as candidate (Recommended)"* to "Add 'receipts shown to one reader' to the article as a candidate?".
  Written: ARTICLE §6 "Reading from the reader's side" + card, OPEN-PROBLEMS "Rings of keys", ARCHITECTURE §6.15,
  [[receipt]], [[designated-showing]], references 18 to 22. Credit: Juraj Bednar (article 12 Oct 2026; paper,
  commit aeef996), Jakobsson, Sako and Impagliazzo 1996, Steinfeld et al. 2003, Huang, Katz and Evans 2012.
  Extends the 2026-10-06 receipt entry; candidate only. [[juraj-routstr-2026-10-12]]
- **2026-10-12 · Niko · The reference client relays a web page through the counterparty.** Where the fact a
  dealing turns on sits on a web server (a bank transfer), one side fetches the page through the other, who checks
  the server's certificate, signs what passed through him, and reads the page with the key handed over; in a
  dispute it goes in the evidence package. Application layer, an optional exhibit judged like any other (Q10).
  Source: his answer *"Add (Recommended)"*. Written: ARTICLE §13 "Attests" and "Disputes", references 19 and 23,
  [[relayed-exhibit]]. Credit: Dan Smidt (TLSNotary, 2013), Juraj Bednar's paper.
- **2026-10-12 · Niko · SPEC.md gives each flow a table of what each party learns at each step.** After Bednar's
  programmer's guide Fig. 7.10, credited. Source: his answer *"Add to plan (Recommended)"*. Written: TODO open
  item 7.
- **2026-10-12 · assistant · Dropped from the Juraj pass, with reasons.** (1) The use card "A broker, chosen":
  adds nothing, since a client paying bearer ecash with no persistent key has no dealings to credit a receipt
  with. (2) "The posted fee is a reservation": Nown has it since 2026-07-28.b, and crediting Bednar would
  misattribute. (3) Ten red-team kills, each against a named law (zkTLS as an evidence gate, a web server as
  oracle, aborts on the record, 2PC tallies, designated-verifier proofs in record entries, a mint for bonds,
  routstr-confidential to fetch the case file, set-intersection machinery, staking or vouching for a broker, the
  reservation and abandon fee). Deferred to the seat-payout rework (TODO item 5): rogue-key safety for the
  oracle-side aggregate key (MuSig, ePrint 2018/068) and the sealed envelope for seat points. Full list:
  [[juraj-routstr-2026-10-12]].
- **2026-10-12 · assistant (housekeeping) · The 2026-10-06 local state committed as `2fa8937`.** Local
  snapshot only; nothing shipped. A stale `.git/index.lock` from 2026-10-11 (0 bytes, no git process) was
  removed first.

- **2026-10-06 · Niko · The record holds only consequences.** A panel's ruling against a key goes on the record;
  good dealings are receipts the key carries and shows to whom it chooses. Source: his answer "Only consequences"
  to the redesign question. Reverses §0 "every dealing writes one mark" for marks up. Wording of §0 to be drafted
  and shown to him before it lands. [[redesign-2026-10-06]]
- **2026-10-06 · Niko · Trust is read from each reader's own dealings.** A reader credits a receipt only if his own
  dealings reach the key that signed it; the zero rule moves to the reader; no genesis beacon. Source: his answer
  "Reader's own dealings". Reverses 2026-07-29 (3) as a record rule; retires the 2026-07-24 beacon candidate.
- **2026-10-06 · Niko · NO to drawing stewards by locked money.** His answer, verbatim: *"KARMA CANNOT BE FUCKING
  PUMPED: read the prortocol and stop saying retarded shit like this"*. Per §6.1b every mark comes from a dealing
  the parties fixed and repetition is dealing, read by applications; under his two rulings above, favorable history
  leaves the record and is read from each reader's side, so nothing a ring does reaches a reader. Stewards stay
  "strangers of high karma" (§0), with high karma read from both parties' own dealings. The ticket design is retired.
- **2026-10-06 · Niko · Verdict question withdrawn.** His answer: *"read the fucking protocol before saying anything
  more"*. §0 "The vote" stands (majority of opened ballots, random drop on an even count). Not to be raised again
  without his own text quoted and a fix that keeps his rule.
- **2026-10-06 · Niko · Nothing ships until the protocol is worked through from first principles.** The
  2026-10-06 article candidates (receipts, closing rule, seat payout) and CONTRIBUTING "Who merges" stay local. Source,
  verbatim: *"before we ship anything anymore, i would like you to thoroughly spend time on this and work though the
  protocol. work out the core issue it is solving from first principles, then come up with elegat ways to fix the
  shortcomings."* Result: [[redesign-2026-10-06]], awaiting his rulings.
- **2026-10-06 · assistant (alignment, no new rule) · Article §8 lapsed call aligned to the timeout rule.**
  It said "no one is marked" and the cheater "keeps a clean record"; §0 closes a lapsed dealing up for
  both, so both keys take a mark up. Why: a published sentence contradicted the law.
- **2026-10-06 · Niko · Who merges: Niko, until two outside contributors have had work merged; then it
  passes to them, with the ownerless ethos filter fixed.** Chosen from the recommended option. Written into
  `CONTRIBUTING.md` "Who merges". Source: his answer to *"Who merges protocol pull requests once outside
  people work on it?"* = *"You, then hand over"*.
- **2026-10-06 · Niko · Receipts go into the article as a candidate for rings of keys.** Source: answer
  *"Add as candidate"*. Written: ARTICLE §6 "Reading from the reader's side" + card, OPEN-PROBLEMS
  "Rings of keys", ARCHITECTURE §6.15, [[receipt]]. Revisits 2026-07-22 "no secret-revealing" (made when
  dealings were public) as a candidate only.
- **2026-10-06 · Niko · The closing rule and the seat payout go into the article as candidates.** Source:
  answer *"Add as candidate"*. Written: ARTICLE §6 "One close per dealing" + card, §8 "What the rail can
  check" + card "Paying the seat on the rail", OPEN-PROBLEMS, ARCHITECTURE §6.16–17, [[closing-rule]],
  [[seat-payout]]. The article's hash-lock paragraph claimed a steward who missed "holds an opening that
  fits nothing"; a hash lock on his own commitment fits either way, so that paragraph now states the
  requirement and calls the mechanism open. If adopted, the candidate reverses ARCHITECTURE 2026-07-27
  (1)(2) and 2026-07-30.b.
- **2026-10-06 · Niko · A mark up needs a counterparty whose karma is NOT ZERO (a key below zero can
  confer).** §0 and the whitepaper already said "not zero"; the article §5 and three wiki notes said
  "above zero" and are aligned. Differs from his 2026-07-29 words in [[RESEARCH-NOTES]] §14 ("a key that
  already has positive karma"); this ruling supersedes them. Source: answer *"Not zero"*.
- **2026-10-05 · Niko · The pair tag goes into the article as a candidate answer to two keys looping.**
  Reopens [[ARCHITECTURE]] §6.1b (closed 2026-07-28) as an open problem with a candidate, explored in the
  article before anything reaches the whitepaper. Why: applications cannot read a pattern the record
  hides; a tag only the pair can compute shows repetition without naming the counterparty. Source,
  verbatim: *"yes, add it as a possible solution in the aricle where we explore the open problems and
  suggest solutions before nailing them down and taking to whitepaper"*. Written: ARTICLE §6 "Seeing
  repetition" + card, OPEN-PROBLEMS "Two keys looping", ARCHITECTURE §6.14, [[pair-tag]].
- **2026-10-05 · Niko · Protocol development is outsourced; the website stays with Niko.** Outside
  contributors are to work on the open GitHub repository: the whitepaper, the research paper ("the blog")
  and the short intro (`what-is-nown`). Website development stays with Niko for now. Why: attract people
  to build the protocol. Source, verbatim: *"i want to attract other people to star working on the open
  github version ot the website, or rather the wp, the blog and the short intro. the website development
  should stay with me for now, but the protocol development should be completely outsourced."* The
  mechanics (who merges protocol PRs, repository split) await his ruling: [[review-2026-10-05]] §6–7.
- **2026-10-05 · assistant (alignment, no new rule) · Five stale passages aligned to rulings already
  made.** ARCHITECTURE §1 and §4 carried the pre-2026-07-29 amount rule and "minted for new legitimate
  users"; §5b (twice) and [[steward]] carried the 2026-07-26 "forfeits to the fee poster / the parties",
  which 2026-07-30.b reversed. Replaced with §0 wording. Why: a contradiction between two files is a bug.
  Old text: `legacy/drift-fixes-2026-10-05/`.
