# ARCHITECTURE.md lines replaced on 2026-10-05 (verbatim, zero-loss)

Aligned to §0 and the 2026-07-29 / 2026-07-30.b rulings. Line numbers as of the pre-edit file.

## §1, lines 139-147
```
**Karma is the product**: proof of conduct you own. It is a **density of good dealing over time**, the
default unit being **Karma DOT** (delta over time). The span of time is real and counts in the figure;
what counts for nothing is seniority by itself. A key that has existed for years and done little is worth
little; a dumb fifty-year-old and a smart twenty-year-old. Conduct over the span is everything. Karma is
**computed by every reader from the record**, not a balance stored on or controlled by the key. It
is **added** to a key by an amount fixed from the counterparty's karma, and it is **minted** for
new legitimate users so the network is not locked to first-movers (see §2, the mint). Impossible to buy
outright, readable by anyone, owned by no platform, held under a key that is yours to keep or sell. You are
judged by your **merits, not your certificates; by peers, not gatekeepers**. NOWN = "known to": what are
```

## §4, lines 362-368
```
quorum size and entropy scale with network size, and a stalled count is answered by a larger quorum ·
**density-of-conduct karma (Karma DOT), computed by each reader from the record, measured against
blocktime**; the base protocol fixes the default DOT metrics and any browser filters as it likes ·
**karma is minted for new legitimate users** (sybil/DDoS-resistant, low inflation) and **flows** from real
dealings; **no vouch object at all** (2026-07-28: karma moves on a ruling between the two keys, and nothing else moves it) ·
**authenticity of a dealing is not policed** (it is subjective); faking is made too expensive, never
detected · **clustering / inside-dealing is natural and allowed**, not an attack · a **trusted or outside
```

## §5b The vote, lines 419-431
```
- **The vote (REVISED 2026-07-23 to the anonymity hard rule; settlement rebuilt 2026-07-26).** A steward
  PUBLISHES NOTHING attributable, ever. He takes a seat by an anonymous registration under a LINKABLE ring
  signature carrying a fresh one-time payout key, with the CASE bound into the linking tag so a second seat
  from one key is refused while nothing links across cases, plus a proof that his verifiable-random-function
  value for this case fell below the threshold. He casts his ballot as a COMMITMENT and opens it after the
  deadline; an opening published before the deadline voids the seat and forfeits the bond, and a seat that
  never opens has stayed silent. The outcome most of the OPENED ballots chose is the verdict; the panel is
  odd, and an even count sets ONE BALLOT ASIDE AT RANDOM, drawn by the same function that chose the panel.
  The steward's CLIENT then reads the verdict as its oracle: it sweeps his bond plus a FIXED bounty from
  the fee if he matched, and otherwise the bond takes its other path to the party who posted the fee. Both
  payees are known when the bond is posted, so no covenant is needed, and NOTHING is signed at settlement:
  each seat's dealing with the panel closes on its own (§0 Quorums (9) and (12)). No share-publishing and
  no attributable act at any step. OPEN: funding the bond without linking its source.
```

## §5b What a verdict writes, lines 473-478
```
- **What a verdict writes (REWRITTEN 2026-07-30).** Parties: **one mark up** on the upheld key and **one
  mark down** on the other, written once, at the close;
  money along the precommitted path. Seals untouched, except an ownership case writes the new ownership
  seal and marks the old superseded. Stewards: the seat IS a dealing (§4) and it settles in money
  alone: bond back plus a fixed bounty for a match, bond to the party who posted the fee for a miss or a silence. Nothing is
  written to the steward's key (2026-07-26).
```
