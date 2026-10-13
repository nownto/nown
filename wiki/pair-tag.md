# Pair tag

**Status: retired 2026-10-13 on Niko's click** ([[DECISIONS]] 2026-10-13). The tag rode on marks up, and
marks up left [[the-record]] when [[ARCHITECTURE]] §0 was amended the same day. A [[receipt]] shown to a
reader names the key that signed it, so the reader sees repetition himself. Repetition is dealing, and
reading it is the application's job. His answer: *"Retire it (Recommended)"*. "Two keys looping" retired
with it: the article section "Seeing repetition" moved whole to
`legacy/ARTICLE-passages-retired-2026-10-13.md`, its card and [[OPEN-PROBLEMS]] section to
`legacy/OPEN-PROBLEMS-retired-2026-10-13.md`, and [[ARCHITECTURE]] §6.14 to
`legacy/ARCHITECTURE-body-pre-2026-10-13.md`. "Rings of keys" gained under Open: whether a proof that
names no counterparty should show how many different keys signed the receipts it counts. The candidate
below stands as it was on 2026-10-13, kept as history.

---

*History: the candidate, 2026-10-05 to 2026-10-13.*

**Status: candidate, not law** (Niko, 2026-10-05: explore it in the article before it goes near the
whitepaper). The answer under work to [[OPEN-PROBLEMS]] "Two keys looping".

**The problem.** Two keys that carry [[karma]] can mark each other up as often as they deal, at no cost to
either. [[the-record]] holds no pair, so an application that wants to discount repetition has nothing to
read. [[ARCHITECTURE]] §6.1b closed this on 2026-07-28 as a pattern for applications to read; §6.14
reopens it, because the pattern is not on the record to be read.

**The candidate.** Two keys can each compute the same secret from their own private half and the other's
public half, and nobody else can (Diffie and Hellman, 1976). Each [[mark]] carries a tag derived from that
secret, so every mark a key takes from one counterparty carries one tag.

- **One tag per side.** The two sides of a [[dealing]] get different tags from the same secret, so the mark
  on one key never matches the mark on the other.
- **Proven, not chosen.** The proof that makes a mark valid also shows the tag came from the real
  counterparty, so a key cannot write a fresh tag each time.
- **What it costs.** One field on a mark. A reader learns how often a key returned to one counterparty.
  Both keys of a pair carry the same count under their own tags, apart from dealings closed while either
  was at zero, so where no other key carries that count, the record alone links them. Whoever holds a
  key's private half (a buyer, a borrower, a thief, or a seller who kept a copy) can list the key's
  counterparties, with counts and blocks, by computing the tag with every key that has a history, a leak
  the tag alone creates. Where both marks land at the close, two or three shared closes pair the two at
  block resolution. Found by the 2026-10-06 redesign (F23, F24), which recommends retiring the tag
  ([[redesign-2026-10-06]] ruling 9).
- **What it buys.** An application can count each tag once, or discount a history drawn mostly from one
  source. A key lifted by its owner's other key reads as mono-source.

**Open edge.** Rings of many keys spread their marks across as many tags and read as varied as a real
history. The pair tag stops two keys looping and nothing wider. The wider answer under discussion is
reading trust from the reader's side ([[review-2026-10-05]] §1).

Where it is written: [[ARTICLE]] §6, "Seeing repetition", with its card.

Neighbors: [[receipt]] · [[mark]] · [[zero-key-rule]] · [[the-record]] · [[karma]] · [[application-layer]] · [[MASTER-DESIGN]]
