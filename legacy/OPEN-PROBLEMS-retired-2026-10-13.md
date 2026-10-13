# Retired open problems (moved out of OPEN-PROBLEMS.md, 2026-10-13)

Zero-loss archive. Two problems left the list on 2026-10-13, when Niko's amendment of [[ARCHITECTURE]] §0 took
marks up off the record and moved the sybil bound to each reader's own dealings. Each is kept verbatim with its
card from [[ARTICLE]] §6 and the reason it went, logged in [[DECISIONS]] (2026-10-13). Seventeen problems remain
in [[OPEN-PROBLEMS]]. Ledger: [[PIPELINE]]. The article passage that left with the pair tag is in
[[ARTICLE-passages-retired-2026-10-13]]; the problems retired earlier are in
[[OPEN-PROBLEMS-retired-2026-07-30]].

---

## Two keys looping (retired 2026-10-13)

**Where it stood.** The first card of the carousel "problems-dealings" in [[ARTICLE]] §6, and the second section
of [[OPEN-PROBLEMS]].

**Why it is gone.** Its candidate, the pair tag, retired on Niko's click: his answer *"Retire it (Recommended)"*
to "The pair tag rides on marks up, which just left the record. A receipt shown to a reader already names who
signed it, so he sees repetition himself. Retire the pair tag?" ([[DECISIONS]], 2026-10-13, "The pair tag
retires"). Repetition stays what it was before the tag: dealing, read by applications, now from the receipts a
key shows. "Rings of keys" gains, under Open, whether a proof that names no counterparty should show how many
different keys signed the receipts it counts. [[pair-tag]]

**The card, verbatim.**

> CARD :: Two keys looping :: Two keys that carry karma can mark each other up as often as they deal, at no cost to either, and the record holds no pair to read. The candidate is a pair tag: each mark carries a tag only its two keys can compute, a different one for each side, proven to come from the real counterparty, so an application sees how much of a history came from one source, and whoever holds a key's private half can list the key's counterparties. Open: whether what the tag reveals costs more privacy than it buys, the exact derivation and the proof it adds to a mark, and rings of many keys, which spread their marks across as many tags. [Work on this problem.](https://github.com/nownto/nown/blob/main/OPEN-PROBLEMS.md#two-keys-looping)

**The section, verbatim.**

> ## Two keys looping
>
> Two keys that both carry karma can deal with each other as often as they like, each dealing writing a mark
> up on each, at no cost to either. The record holds no pair, so the protocol has no rule against it, and an
> application that wants to discount it has nothing to read.
>
> The candidate is a pair tag. Two keys can each compute the same secret from their own private half and the
> other's public half, and nobody else can. Each mark carries a tag derived from that secret, a different
> one for each side of the dealing so the two marks never match, and the proof that makes the mark valid
> shows the tag came from the real counterparty. Every mark from one counterparty then carries one tag, and
> an application can count each tag once or discount a history drawn mostly from one source. Both keys of a
> pair carry the same count under their own tags, apart from dealings closed while either was at zero, so
> where no other key carries that count, the record alone links them. Whoever holds a key's private half (a
> buyer, a borrower, a thief, or a seller who kept a copy) can list the key's counterparties by computing
> the tag with every key that has a history.
>
> **Open:** whether what the tag reveals costs more privacy than it buys; the exact derivation and the proof
> it adds to a mark; and rings of many keys, which spread their marks across as many tags and read as varied
> as a real history.

## The genesis (retired 2026-10-13)

**Where it stood.** The fourth card of the carousel "problems-dealings" in [[ARTICLE]] §6, the example in the
article's Invitation, and the fifth section of [[OPEN-PROBLEMS]].

**Why it is gone.** Retired by alignment with Niko's 2026-10-06 ruling 2, "Trust is read from each reader's own
dealings", given on a question that read "Your own key is your genesis, so no launch beacon is needed". The
amended §0 carries the ruling: a reader credits a receipt only if his own dealings reach the key that signed it,
so nothing has to be injected at launch, and the problem the card states, that nothing can move at the first
block when every key is at zero, no longer arises. The beacon candidate of 2026-07-24 retired with it
([[DECISIONS]], 2026-10-13, "The genesis open problem retires"). [[zero-key-rule]]

**The card, verbatim.**

> CARD :: The genesis :: A key at zero confers nothing, so at the network's first block, when every key is at zero, nothing can move: the problem is how to launch. The candidate is a genesis beacon, declared openly in the record's first entries: a node that grants each new key one small injection and shuts itself down for good once block time and network action pass a stated saturation. Open: the injection's size and schedule, the saturation test, how a per-key injection is rationed when a person may open unlimited keys, and the math that leaves the earliest keys no advantage over those who come after. [Work on this problem.](https://github.com/nownto/nown/blob/main/OPEN-PROBLEMS.md#the-genesis)

**The section, verbatim.**

> ## The genesis
>
> A key at zero confers nothing, so at the network's first block, when every key is at zero, nothing can
> move. The problem is how to launch.
>
> The candidate is a genesis beacon, declared openly in the record's first entries: a node that grants each
> new key one small injection and shuts itself down for good once block time and network action pass a
> stated saturation.
>
> **Open:** the injection's size and schedule; the saturation test; how a per-key injection is rationed when
> a person may open unlimited keys; and the math that leaves the earliest keys no advantage over those who
> come after.

**The Invitation's example, reworded in place the same day, verbatim.**

> A key at zero confers nothing, which is the sybil bound, and it leaves the genesis open: at the first block every key is at zero, so nothing can move.

---

## One close per dealing, as it stood before the amendment (restated in place, not retired)

**Why it changed.** Its candidate answered a race on the record: a key a verdict went against publishing the
timeout, up for both, before the winner wrote the ruling. Under the amended §0 a timeout writes no mark down and
leaves each key a receipt, so the race left the record, and marks up and the test that a counterparty's karma is
not zero left with it. What survives is the nullifier on each mark down; the open parts are logged in
[[DECISIONS]] (2026-10-13). The section stays in [[OPEN-PROBLEMS]], restated. [[closing-rule]]

**The section, verbatim.**

> ## One close per dealing
>
> The record holds nothing about a dealing, so it cannot know that a verdict was reached, and a key the
> verdict went against could publish the timeout, up for both, before the winner writes the ruling.
>
> The candidate is a nullifier on every mark, derived from the dealing and the key it marks, revealing
> neither and matching nothing on the other key's mark. The record accepts one mark per nullifier and the
> first valid one stands. A verdict mark is valid from the verdict on, a timeout mark only after the
> deadline, and the ballot deadline falls inside the dealing's, so the winner always has a window to write
> first. A mark up needs a counterparty whose karma is not zero; a mark down needs the co-signed dealing and
> the ruling.
>
> **Open:** how the nullifier is derived; the proof each kind of mark carries; and how long the window
> between a verdict and the deadline has to be.

## Rings of keys, as it stood before the amendment (restated in place, not retired)

**Why it changed.** The receipt was a candidate here; the amended §0 makes its core law (a ruling for a key
leaves it a receipt, signed by a counterparty who is not that key, which the key carries and shows to whom it
chooses), and "what a receipt holds" is open, so the first candidate's contents (both keys signing the terms, the
ruling and the two keys) leave the live text and stay here. Designated showing, the fingerprint and the joint
proof stay candidates. The section gained two items under Open: how many different keys signed the receipts a
no-name proof counts, and how a key's receipts pass on a sale ([[DECISIONS]], 2026-10-13). [[receipt]] ·
[[designated-showing]]

**The section, verbatim.**

> ## Rings of keys
>
> Many keys can deal among themselves and hold receipts from one another. Every score the record supports
> reads the same for every reader, and keys made for the purpose can raise any score that treats every key
> alike; a score computed by flow along paths from the reader's own position can be sybilproof (Cheng and
> Friedman, 2005). A reader credits a receipt only if his own dealings reach the key that signed it.
>
> The candidate is a receipt. When a dealing closes, both keys sign the terms it was held to, the ruling,
> and the two keys; each side keeps a copy and neither is published. A seat settles in money alone and
> yields no receipt. A receipt names its dealing by a fingerprint of fresh values both keys give at
> opening, so two dealings on identical terms leave two different receipts. Anyone can check a signature,
> so a reader handed a receipt can hand it on. A key
> therefore shows a receipt through a proof made for one key (a designated verifier proof; Jakobsson, Sako
> and Impagliazzo, 1996): after the reader signs a fresh challenge with his key, the holder proves he has
> the counterparty's signature, or knows the private half of the reader's key. The reader knows the holder
> has the signature, and a copy he passes on proves nothing, since he could have made it himself. Every
> message a key signs begins with a prefix naming its kind, so the reader's signature on the challenge
> cannot count as one on a receipt, a dealing or a seal (Anderson and Needham, 1995; Kelsey, Schneier
> and Wagner, 1997). Any
> holder of a signature can make such a proof without the signer (Steinfeld, Bull, Wang and Pieprzyk,
> 2003). In Juraj Bednar's confidential mode for Routstr, a receipt is the node's signed statement, and the
> proofs convince only the other party to the session (Bednar, 2026).
>
> A key can also show a proof that so many of its receipts came from keys the reader's own dealings reach,
> without saying which. That proof needs both sides' counterparties, so the two compute it together, each
> entering its receipts hidden. The same receipts go into every reading, so the computation must keep both
> inputs hidden through an abort and after it ends (Huang, Katz and Evans, 2012; Bednar, 2026). Whether a
> receipt may be shown is a term the two keys agree at opening.
>
> **Open:** what a receipt holds; a construction for the proof that names no counterparty, and what a reader
> learns from it by choosing what he enters; readers whose keys others hold with them, jointly or in hardware
> they trust; and how far a reader's trust should travel along paths.

## Paying the seat on the rail, as the 2026-10-06 candidate stood (restated in place, not retired)

**Where it stood.** [[OPEN-PROBLEMS]] "Paying the seat on the rail": the paragraph after the problem statement,
and the Open line. The section stays, restated.

**Why it changed.** The paragraph presented the 2026-10-06 seat-payout candidate as live, and the Open line asked
again whether the verdict moves to a majority of seats. As written the candidate does not hold (findings F17 to
F19 of [[redesign-2026-10-06]]), and Niko withdrew the verdict question on 2026-10-06, so §0 "The vote" stands
([[DECISIONS]], 2026-10-06, "Verdict question withdrawn"). The 2026-10-13 amendment pass ([[DECISIONS]],
2026-10-13) restates only what survives and keeps it labelled candidate, as [[ARCHITECTURE]] §6.17 and
[[seat-payout]] do. The article's paragraphs and card are kept in [[ARTICLE-passages-retired-2026-10-13]].

**The paragraph and the Open line, verbatim.**

> The candidate makes each ballot an oracle attestation, as in a discreet log contract: a point published at
> seating, a signature on the chosen outcome after the deadline. Each paying path of a seat is locked to the
> sum of the points of a majority that includes that seat, on one outcome, the way the contract
> specification handles several oracles. A rail counts openings that exist and never seats that stayed
> silent, so the rule it can enforce is a majority of seats, and the forfeits a fixed split per seat rather
> than a share that depends on how many matched.
>
> **Open:** whether the verdict moves to a majority of seats with the payout; what silence should cost when
> no outcome reaches a majority; and a construction for panels past fifteen, where the paths per seat run to
> the hundreds of thousands.
