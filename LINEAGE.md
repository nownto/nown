# Lineage — Weconomy (2018) → Resolv (2026)

> **NOTE 2026-07-16: Resolv was renamed Nown (live at https://nown.to). Read "Resolv" below as Nown; the lineage argument is unchanged, though v0.3 renamed jury -> quorum/stewards and replaced drand with protocol-native randomness.**

Resolv is not a 2026 whim. It is the **dispute-resolution core of Weconomy**, the ownerless
peer-to-peer marketplace protocol Niko presented **~2018** (Konsensus Network channel talk,
*"Weconomy: Taking Cryptocurrency Mainstream"*). The same three keywords Niko wrote on the board
that day are still the spine: **Karma · Quorum · Personal Responsibility.**

Weconomy was the *whole marketplace* (an eBay-without-eBay). Resolv **extracts its justice layer
and makes it rigorous** — 8 years of hardening on the one component that was always the hard part.

**Source transcript:** `iCloud~md~obsidian/…/Full-stack publishing/raw-sources/transcripts/English/Konsensus Network (own channel)/Weconomy presentation/Weconomy: Taking Cryptocurrency Mainstream.json`
(distilled: `Full-stack publishing/gold-nuggets/Konsensus Network channel/Weconomy — Taking Cryptocurrency Mainstream.md`)

---

## The three pillars — then and now

| Pillar | Weconomy 2018 | Resolv 2026 |
|---|---|---|
| **Karma** | reputation from settled trades; imagined also to secure crypto loans etc. | identical origin, but **scoped to juror-eligibility ONLY** — reputation keys can be sold, so karma deliberately carries no economic security by itself. |
| **Quorum** | on a disputed trade, ping the **top ~5–10% karma holders**; they read the case and vote; **only majority-voters get paid**. | **random drand sortition** of an anonymous, bonded jury from the high-karma pool; honesty enforced by **BTS "surprisingly-popular" scoring + encrypted aggregate-only tally + DMI batch diligence**, not naive majority-reward. |
| **Personal Responsibility** | "we only provide the technology; if a user breaks the law that's out of our hands"; protocol not company; can't be shut down. | same arms-length, ownerless ethos — now the load-bearing legal + security argument (no single party to bribe, subpoena, or switch off). |

## Carried unchanged
- **No company, a protocol, fully open-source, "can't be shut down"** — the founding commitment.
- **Karma = reputation earned by real trade.**
- **2-of-2 escrow released on mutual consent; the jury fires only on disagreement** (2018: "thumbs
  up/down, escrow releases when both are up" = Resolv's *cooperative close*).
- **No token — use Bitcoin.** (2018: *"95% of the time your own token is just printing money into
  your own pocket."* Resolv holds that line.)

## Weconomy's open problems — now answered by Resolv
Every one of these Niko flagged himself in the 2018 talk or Q&A:
- **"What if the top karma holders collude / dispute among themselves?"** → they're no longer a fixed
  known set; jurors are **randomly sampled and anonymous**, defeating the coordinate/bribe attack.
- **Naive "only-majority-paid" reward** → the exact **bribeable beauty contest** the red-team killed;
  replaced by truth-serum + encrypted tally + multi-task DMI scoring.
- **"A lot of people know your transactions" (privacy)** → **anonymous jury, encrypted ballots,** ZK.
- **Juror compensation — "I don't have an answer for that yet"** → **value-scaled panels + flat
  diligence pay decoupled from coherence + fresh bonds.**
- **Sybil identity via email+device** → **fee-backed, mutually-signed post-trade attestations.**
- **Custody ambiguity of the escrow contract** → **jury is a threshold *oracle*, never a custodian**
  (adaptor-signature / DLC CETs completed by one FROST+ROAST signature).
- **Karma over-loaded (also loans)** → **narrowed to eligibility only** — a deliberate lesson.

## What Weconomy STILL adds to Resolv (open items to carry)
1. **The mainstream thesis (biggest gap).** Weconomy's whole purpose was *"bridge technical people
   and users — take crypto mainstream."* Works like an app anyone can download; **fiat-denominated
   display, Bitcoin abstracted away**; the *1994-internet* framing. Resolv's docs are entirely
   cryptographer-facing with **no adoption or usability story.** → add a reference-client UX track
   (DEVPLAN) and a "legible to non-technical users" design principle (WHITEPAPER). See skill: UX-IT.
2. **An explicit mediation round before the jury.** Weconomy's instinct ("try to agree first")
   plus the disput.io teardown both point here: between *cooperative close* (both already agree) and
   *sortition jury* (full dispute), add an **optional, guide-less, unbonded nostr negotiation stage**
   the two traders must attempt (or time out) — settle → cooperative-close CET, no jury sampled.
   Cuts jury load, bonds, and drand cost.
3. **Standalone vs bundled.** Weconomy bundled marketplace + justice into one app; **Resolv unbundles
   the justice layer.** State it plainly: Resolv is a protocol *any* P2P market can call — and a
   Weconomy-shaped marketplace would be its natural first consumer, not a competitor.
4. **Cold-start without airdrops.** Weconomy bootstrapped network effects with **airdrops from a
   micro-treasury**; Resolv rejects treasury/token by design. Guardian cold-start (ATTACKS) covers
   the *supply* side (initial jurors); the **demand-side network-effect problem** — reaching enough
   traders/karma to make juries meaningful — is still unanswered without an airdrop lever.

## Naming note
**"Weconomy" is not a rename candidate for Resolv** — it named the *economy/marketplace*, not the
court. It is, however, the natural name for the **marketplace layer** that would sit on top. Mental
model: *Resolv is the justice layer of a Weconomy-shaped world.* (Niko's earlier spelling drifted
Weconomy/Weeconomy; it never settled a final form.)

## Voice line worth keeping (2018 close)
> "I reserve the right to change my mind once evidence is presented that there's a better option."

Fits Resolv's honest-limits posture exactly.
