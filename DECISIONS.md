# Nown — decision log

Every decision gets one entry, the same session it is made: date · who decided · the decision · why ·
source. Newest first. A decision that reverses an earlier one says so and links it.

Entries up to 2026-07-30 live in [[ARCHITECTURE]] §7 (protocol) and [[MASTER-DESIGN]] §6 (site and
ops). They are not copied here. From 2026-10-05 this file is the one log.

---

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
