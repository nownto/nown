# Article passages retired 2026-10-13

Zero-loss archive. Each passage below stood in [[ARTICLE]] until Niko's amendment of [[ARCHITECTURE]] §0 on
2026-10-13, logged in [[DECISIONS]]: the record holds marks down and seals, a ruling for a key leaves it a
receipt, and each reader computes karma from his own dealings, the receipts shown to him, and the record. Each
is kept verbatim, with where it stood and why it moved. Ledger: [[PIPELINE]]. The cards and open-problem
sections retired the same day are in [[OPEN-PROBLEMS-retired-2026-10-13]].

---

## Seeing repetition (retired 2026-10-13)

**Where it stood.** [[ARTICLE]] §6 "Dealings", the subsection between "Circles, and why the protocol has nothing
to say about them" and "Reading from the reader's side".

**Why it moved.** The pair tag retired on Niko's click ([[DECISIONS]], 2026-10-13, "The pair tag retires"). The
tag rode on marks up, which left the record under the amended §0, and a receipt shown to a reader names the key
that signed it, so the reader sees repetition himself. The subsection was the only place the article cited
reference 15 (Diffie and Hellman, 1976). [[pair-tag]]

**The text, verbatim.**

> ### Seeing repetition
>
> Repetition can be made readable on the record, and the candidate for it is a pair tag. Two keys can each compute the same secret from their own private half and the other's public half, and nobody else can.[cite:15] Each mark carries a tag derived from that secret, so every mark a key takes from one counterparty carries one tag. A reader who sees thirty-eight of a key's forty marks under a single tag learns that most of its history came from one source.
>
> Two details hold it together. The two sides of a dealing get different tags from the same secret, so the mark on one key never matches the mark on the other. The proof that makes a mark valid also shows its tag came from the real counterparty, so a key cannot escape the reading by writing a fresh tag each time.
>
> The tag adds one field to a mark and nothing else to the record. It gives up a count: a reader learns how often a key returned to one counterparty. Both keys of a pair carry the same count under their own tags, apart from dealings closed while either was at zero, so where no other key carries that count, the record alone links them. Whoever holds a key's private half (a buyer, a borrower, a thief, or a seller who kept a copy) can list the key's counterparties by computing the tag with every key that has a history. What the tag gives an application is something to weigh. An application can count each tag once, or discount a history drawn mostly from one source. A key lifted by its owner's other key then reads as the mono-source history it is, and the protocol still rules on none of it.
>
> It reaches two keys and stops there. A ring of many keys spreads its marks across as many tags and reads as varied as a real history.

---

## One close per dealing, as it stood before the amendment (restated in place, not retired)

**Where it stood.** [[ARTICLE]] §6 "Dealings", the subsection after the figure karma-flow-plain, with its card
in the carousel "problems-dealings". Both stay in the article, restated in place.

**Why it changed.** Its candidate answered a race on the record: a key a verdict went against publishing the
timeout, up for both, before the winner wrote the ruling. Under the amended §0 a timeout writes no mark down and
leaves each key a receipt, so the race left the record, and marks up and the test that a counterparty's karma is
not zero left with it. What survives is the nullifier on each mark down. [[closing-rule]]

**The subsection, verbatim.**

> ### One close per dealing
>
> The record holds nothing about a dealing, so it cannot know that a verdict was reached. Read literally, a dealing a quorum ruled against one key can still be closed by that key publishing the timeout, up for both, before the winner writes the ruling. A record can confirm that something was signed. It cannot confirm that something was not, except by a deadline that passed with nothing valid arriving before it.
>
> The candidate makes the close a race the right side always wins. Each mark carries a nullifier, a value derived from the dealing and the key it marks, which reveals neither and matches nothing on the other key's mark. The record accepts one mark per nullifier, and the first valid one stands. A mark from a verdict is valid from the verdict on. A mark from the timeout is valid only once the deadline has passed, and a quorum's ballot deadline falls inside the dealing's own, so the side the verdict favors always has a window in which to write first. The two marks of one dealing go in as two entries, at whatever blocks their writers choose.
>
> The same proof sets what each mark needs. A mark up needs a counterparty whose karma is not zero. A mark down needs the co-signed dealing and the ruling and nothing about the counterparty, so a key dealing with a stranger at zero still carries the full downside of its own failure.
>
> The nullifier rides inside the mark, so the record still holds marks and seals.

**The card, verbatim.**

> CARD :: One close per dealing :: The record holds nothing about a dealing, so a key a verdict went against could publish the timeout, up for both, before the winner writes the ruling. The candidate is a nullifier on every mark, one per key per dealing and matching nothing on the other key, with the first valid mark standing, the timeout valid only after the deadline, and the ballot deadline inside the dealing's. Open: how the nullifier is derived, the proof each kind of mark carries, and how long the window between a verdict and the deadline has to be. [Work on this problem.](https://github.com/nownto/nown/blob/main/OPEN-PROBLEMS.md#one-close-per-dealing)

---

## Reference 15, Diffie and Hellman (retired 2026-10-13)

**Where it stood.** [[ARTICLE]] "References", entry 15, between reference 14 (FBI IC3, 2024 Internet Crime Report)
and reference 16 (Cheng and Friedman, Sybilproof Reputation Mechanisms).

**Why it moved.** Its only use was `[cite:15]` in "Seeing repetition" (above), which retired with the pair tag
([[DECISIONS]], 2026-10-13, "The pair tag retires"). A reference list carries only works the text cites, so the
entry left the list, references 16 to 27 became 15 to 26, and every `[cite:N]` with N of 16 or more was rewritten
to N-1 by script, with each citation checked to point at the same work before and after. The `[cite:15]` inside
the verbatim "Seeing repetition" text above keeps its old number, since it is history.

**The entry, verbatim.**

> 15. W. Diffie, M. E. Hellman. New Directions in Cryptography. IEEE Transactions on Information Theory, 1976.

---

## What the rail can check, as the 2026-10-06 seat-payout candidate stood (retired 2026-10-13)

**Where it stood.** [[ARTICLE]] §8 "Quorum", the subsection "What the rail can check": the three paragraphs after
its first, which stays. The card "Paying the seat on the rail" stood in the carousel "problems-quorum"; the card
stays, restated.

**Why it moved.** The paragraphs presented the 2026-10-06 seat-payout candidate as live, and the card asked again
whether the verdict moves to a majority of seats. As written the candidate does not hold (findings F17 to F19 of
[[redesign-2026-10-06]]), and Niko withdrew the verdict question on 2026-10-06, so §0 "The vote" stands
([[DECISIONS]], 2026-10-06, "Verdict question withdrawn"). The 2026-10-13 amendment pass ([[DECISIONS]],
2026-10-13) restates only what survives of the 2026-10-06 candidates and keeps them labelled candidate;
[[ARCHITECTURE]] §6.17 and [[seat-payout]] were restated the same day. The article keeps the problem, the
earlier candidate's failures, and the aim, ballots a rail can count.

**The paragraphs, verbatim.**

> The candidate makes each ballot something a rail can count. At seating a steward commits to his choice the way an oracle does in a discreet log contract:[cite:6] he publishes a point, and his opening after the deadline is a signature on the outcome he chose. Every paying path of a seat is locked to the sum of the points of a majority that includes that seat, on one outcome, which is how the contract specification handles several oracles at once.[cite:16] A majority on the losing side does not exist to be summed, so a steward who missed holds an opening that fits no paying path. Nothing is signed at settlement, and each seat stays its own dealing with the panel.
>
> What a rail can count is presence. It counts openings that exist and never seats that stayed silent, and a claimant can leave out the openings that hurt him. So the rule a rail can enforce, for the payout and therefore for the verdict, is a majority of seats: more than half the panel opening on one outcome. Under it an odd panel cannot split, and no seat needs dropping. The forfeits meet the same limit. A share that depends on how many matched lets the first claimant show fewer matchers than there were and take more, while a fixed split checks seat by seat: each bond is divided at seating into one piece per other seat, and a piece pays its seat if that seat matched.
>
> The paths grow with the panel. A seat needs one for each majority it can belong to, a hundred and sixty-three on a panel of nine and about six hundred thousand on a panel of twenty-one, so panels much past fifteen need another construction.

**The card, verbatim.**

> CARD :: Paying the seat on the rail :: A rail checks signatures and cannot read a verdict, so a path locked to a steward's own commitment opens for a steward who lost as readily as for one who won. The candidate makes each ballot an oracle attestation and locks each paying path to a majority of attestations that includes the seat, which makes the rule a rail can enforce a majority of seats and the forfeits a fixed split per seat. Open: whether the verdict moves to a majority of seats with the payout, what silence should cost when no outcome reaches a majority, and a construction for panels past fifteen. [Work on this problem.](https://github.com/nownto/nown/blob/main/OPEN-PROBLEMS.md#paying-the-seat-on-the-rail)
