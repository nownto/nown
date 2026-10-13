# Nown × Chronicle — meeting one-pager (Luka Dover)

*Prepared 2026-07-23 for Niko. One page; the deep version is ARTICLE §21. Chronicle source: his
whitepaper, `raw/chronicle.pdf` (chronicle-network.org).*

*(Note 2026-10-13: written before the karma-keep model. Under [[ARCHITECTURE]] §0 as amended, the record
holds marks down and seals. Nothing else, ever. A ruling against a key lands as one mark down, and a
ruling for a key leaves it a receipt, which the key carries off the record. Nothing sizes a mark, and
karma is computed by every reader from his own dealings, the receipts shown to him, and the record. Read
the frame and the cost line below as history. [[DECISIONS]] 2026-10-13.)*

## The frame (open with this)

**Chronicle is the impression layer; Nown is the consequence layer.** Chronicle records what people paid
to say about a subject; Nown records what actually happened between two keys, ruled and permanent. One
prices speech, the other prices outcomes. They compose without either bending.

## Main talking points

1. **The consent divergence (the best conversation in the room).** Chronicle permits unilateral
   orientation *away* from any subject: costly negative speech, no consent, no oracle. Nown admits no
   mark without a dealing or a countersignature; negative history enters only through ruled outcomes.
   His defense: sacrifice prices defamation and reputation-weighting discounts bad actors. Ours: it
   cannot happen at the protocol level. Neither is obviously right; both should be able to say why.
2. **Sacrifice vs skin in the game (Niko's position).** Chronicle proves cost by destroying value.
   Nown rejects destruction: skin in the game means punished when ruled wrong, rewarded when ruled
   right, aligned with the market or corrected by it, the age-old equalizer. Burning proves you paid;
   it does not prove you were right, and it aligns you with nothing.
3. **The crossover that needs no engineering: a subject-naming convention.** Nown keys, dealings, and
   verdicts as Chronicle subjects. A key then carries two independent trust axes, read client-side by
   any application, touching neither protocol. This is agreeable in one meeting.

## Where we overlap (he will recognize all of it)

- Append-only public record of signed, costly events; no keeper.
- All trust *computation* outside the protocol (his downstream services = our application layer).
- Nodes: batch → Merkle root → anchor/commit → publish full data; node accountability inside the system.
- Manipulation priced, never detected.

## Where we differ

- **Event**: unilateral signed opinion (his) vs bilateral dealing with pre-agreed polar outcomes and an
  oracle (ours).
- **Cost**: destroyed value (his) vs karma added or deducted on the ruling, sized from the counterparty's karma (ours). Nothing in Nown is staked or put at risk (2026-07-26).
- **Anchoring**: hard-coupled to one chain, treated as a feature (his) vs bootstrap scaffolding being
  shed for **pulse time** (ours; the term was fixed 2026-07-26, and block time stays bitcoin's clock kept
  by globally verified proof of work until pulse time is hard enough to forge). Worth probing his
  long-term view of that dependence.
- **Truth model**: aggregate weighted opinion (his) vs verdicts, no higher court (ours).

## What each takes from the other

- **Nown takes signed acknowledgments** (Chronicle's receipts, renamed 2026-10-13 because "receipt" is now
  the law's word; credited, under work): a node's signed acknowledgement that it has taken
  responsibility for including an event in a later committed batch, whose breach the record itself proves;
  node service becomes one more dealing. (Corrected 2026-07-26: the receipt cannot name the batch, because
  the batch does not exist yet. Our papers said it named a root; they no longer do.)
- **Chronicle could take**: ruled outcomes as ground truth for his reputation algorithms; called panels
  for subjects his map shows contested; bonds for node accountability.

## Offers to make

- Agree the subject-naming convention (his event `kind` for Nown entities).
- Standing cross-citation both papers (ours already cites Chronicle as related work).
- Optional joint note later: "the impression layer and the consequence layer" as a two-protocol stack.

---

*2026-07-26: Chronicle's paper is titled **"Chronicle: Bringing Trust and Accountability to the Web"** (Luka Dover). Our references carried a wrong title taken from the site tagline and are now fixed. Note for the meeting: Chronicle's nodes are paid public services that charge fees, which is a live answer to the node-incentive problem Nown leaves open, and nothing in our constraints forbids a node charging its users.*
