# Pair tag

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
  on one key never matches the mark on the other and the pair stays unlinked.
- **Proven, not chosen.** The proof that makes a mark valid also shows the tag came from the real
  counterparty, so a key cannot write a fresh tag each time.
- **What it costs.** One field on a mark. A reader learns how often a key returned to one counterparty,
  never to whom.
- **What it buys.** An application can count each tag once, or discount a history drawn mostly from one
  source. A key lifted by its owner's other key reads as mono-source.

**Open edge.** Rings of many keys spread their marks across as many tags and read as varied as a real
history. The pair tag stops two keys looping and nothing wider. The wider answer under discussion is
reading trust from the reader's side ([[review-2026-10-05]] §1).

Where it is written: [[ARTICLE]] §6, "Seeing repetition", with its card.

Neighbors: [[mark]] · [[zero-key-rule]] · [[the-record]] · [[karma]] · [[application-layer]] · [[MASTER-DESIGN]]
