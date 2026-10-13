# ARCHITECTURE body passages moved on 2026-10-13

These passages left [[ARCHITECTURE]] sections 2, 5b and 6 when section 0 was amended on 2026-10-13 to carry Niko's two 2026-10-06 rulings ([[DECISIONS]] 2026-10-13); each stands verbatim under the section it left.

---

## §2 "The sybil bound is the zero rule" (rewritten: the zero rule moved from the record to the reader)

Why it moved: §0 now reads "A reader credits a receipt only if his own dealings reach the key that signed it.
A key his dealings do not reach confers nothing." The record test it states ("can receive a mark from a
counterparty who already carries karma") is gone, and the genesis it leaves open dissolved ([[DECISIONS]]
2026-10-13).

**The sybil bound is the zero rule.** A key at zero **confers nothing**: it can receive a mark from a
counterparty who already carries karma, and it can give none. Two zero keys dealing only with each other
write exactly **nothing** to either, however often they deal, and a thousand of them write a thousand
nothings. A newcomer climbs by dealing with someone who already carries karma. That leaves the **genesis
open (the hardest problem)**: at the network's first block every key is at zero, so nothing can move (§6).

## §2 "The flow" (rewritten: no mark up is written)

Why it moved: under §0 as amended a ruling against a key lands as one mark down and a ruling for a key
leaves it a receipt, so a dealing no longer writes one mark to each key ([[DECISIONS]] 2026-10-13).

**The flow (rewritten 2026-07-29).** A dealing writes **one mark to each key, at the close**: up for both,
or up for one and down for the other, either way round. No third key is touched (2026-07-28: vouching
retired), and there is **no limit in either direction** — a key with more marks down than up carries a
score below zero, and a key that has dealt well for years carries a large one. Nothing is staked by
anyone. Karma handed out for free is worthless (a ring would hand it to itself), so a bare assertion moves
nothing, and an empty key confers nothing.

## §5b "Steward selection", the eligibility sentence (narrowed: high karma as both parties read it)

Why it moved: §0 Quorums now reads "A panel of strangers of high karma as both parties read it", on Niko's
click "Both parties (Recommended)"; this narrows 2026-07-30 (3), and a key no longer tests the bar against
its own record ([[DECISIONS]] 2026-10-13).

- **Steward selection (VRF sortition; REBUILT 2026-07-30 to the karma-keep model).** Eligibility is karma
  above a bar that is a share of the live distribution, and **every key tests it privately against its own
  record**.

## §5b "What a verdict writes" (rewritten: one mark down, and a receipt for the upheld key)

Why it moved: the mark up on the upheld key left the record under §0 as amended, and a seat yields no
receipt ([[DECISIONS]] 2026-10-13).

- **What a verdict writes (REWRITTEN 2026-07-30).** Parties: **one mark up** on the upheld key and **one
  mark down** on the other, written once, at the close;
  money along the ruled path once both traders sign it, else along the timeout path. Seals untouched, except an ownership case writes the new ownership
  seal and marks the old superseded. Stewards: the seat IS a dealing (§4) and it settles in money
  alone: for a match, the bond back, a bounty out of the fee, and a share of the bonds forfeited by the
  seats that missed; for a miss or a silence, the bond forfeited to the seats that matched. Nothing is
  written to the steward's key (2026-07-26).

## §5b "Node receipts" (renamed: node acknowledgments)

Why it moved: "receipt" is a law term since 2026-10-13 (§0: a ruling for a key leaves it a receipt), so the
node's signed acknowledgment, which Chronicle calls a receipt, is renamed to keep the word to one meaning
([[DECISIONS]] 2026-10-13).

- **Node receipts (borrowed from Chronicle, UNDER DISCUSSION; description CORRECTED 2026-07-26).** A node
  accepting an event returns a signed receipt **acknowledging it and taking responsibility for including it
  in a later committed batch**. It cannot name the root: the batch does not exist yet. (The earlier wording,
  "a receipt naming the root it will be committed under," misdescribed Dover's published mechanism and is
  corrected here and in [[ARTICLE]].) A receipt not honored in a later committed batch is proof against the
  node, and the node takes a failed-dealing mark down. Node service becomes one more dealing; suppression
  requires every node at once, each refusal-after-receipt provable. OPEN: receipt spam bounds,
  multi-node submission etiquette.

## §6.1 The genesis (dissolved)

Why it moved: Niko's 2026-10-06 ruling 2, now in §0, makes each reader's own key his genesis, so nothing is
injected at launch; his ruling said "no genesis beacon", on a question that read "Your own key is your
genesis, so no launch beacon is needed" ([[DECISIONS]] 2026-10-13).

1. **The genesis (REFRAMED 2026-07-24 as a LAUNCH problem; rebuilt 2026-07-30 on the zero rule).**
   Worth is SUBJECTIVE and unmeasurable, so nothing sizes a mark: a mark is a mark. The sybil bound is the
   **zero rule** — a key at zero confers nothing and can only receive from a key that already carries
   karma, so two empty keys mint exactly zero and a newcomer climbs by dealing with proven counterparties.
   This solves the steady state; the genesis is the question of how to LAUNCH. Niko's candidate
   (2026-07-24): a **genesis beacon**, a node declared openly in the record's first entries that grants
   each new key one small karma injection and shuts itself down for good once block time / network action
   reach a stated saturation. OPEN: (a) the injection's size and schedule + the saturation test + the math
   that leaves the earliest keys NO unfair advantage; (b) reputation-lending (a proven key lifting its own
   fresh keys produces a mono-source history the reader prices; bounds to verify in sims). NO fraud
   detector. (The mint-rate question died with the rates: see
   `legacy/OPEN-PROBLEMS-retired-2026-07-30.md`.)

## §6.14 Two keys looping, the pair tag (retired)

Why it moved: retired on Niko's click "Retire it (Recommended)". The tag rode on marks up, which left the
record under §0 as amended, and a receipt shown to a reader names the key that signed it, so the reader sees
repetition himself ([[DECISIONS]] 2026-10-13).

14. **Two keys looping (REOPENED 2026-10-05 as an article candidate, on Niko's word; §6.1b closed it
   on 2026-07-28).** Two keys that carry karma can mark each other up without limit at no cost, and the
   record holds no pair. Candidate, not law: a **pair tag** on each mark, derived from the secret the two
   keys share (Diffie-Hellman), a different tag per side so the two marks never match, proven by the
   mark's own proof to come from the real counterparty. Applications then see repetition and weigh it.
   What the tag reveals (corrected 2026-10-13, redesign F23 and F24): both keys of a pair carry the same
   count under their own tags, apart from dealings closed while either was at zero, so where no other key
   carries that count the record alone links them; whoever holds a key's private half (a buyer, a
   borrower, a thief, or a seller who kept a copy) lists the key's counterparties, with counts and
   blocks, by computing the tag with every key that has a history, a leak the tag alone creates; and
   where both marks land at the close (§2 "The flow"), two or three shared closes pair the two at block
   resolution (without the tag, F23's simulated pair at forty dealings a year surfaces in one to three
   months). Adopting the tag would bend two §0 lines: "not who dealt with whom", and the pairing by
   patterns and timing the protocol "neither offers nor prevents". This holds while marks up are on the
   record; the 2026-10-06 ruling "the record holds only consequences" takes them off. Retirement
   recommended (redesign ruling 9, TODO item 4). It adds one field to a mark. OPEN: the privacy cost of
   what the tag reveals, the derivation and proof, and rings of many keys (one tag per member, so they
   read as varied). [[OPEN-PROBLEMS]] "Two keys looping" · [[pair-tag]] · [[review-2026-10-05]] ·
   [[redesign-2026-10-06]].

## §6.15 Rings of keys (restated: the receipt is law)

Why it moved: the receipt's core entered §0 on 2026-10-13 (a ruling for a key leaves it a receipt, signed by
a counterparty who is not that key, which the key carries and shows to whom it chooses), so the item now
states that part as law and keeps designated showing, the dealing fingerprint and the joint proof over
receipts as candidates ([[DECISIONS]] 2026-10-13).

15. **Rings of keys (NEW 2026-10-06, article candidate on Niko's word; designated showing added 2026-10-12).**
   Keys made for the purpose can raise any score that treats every key alike (Cheng and Friedman, 2005).
   Candidate, not law: a **receipt** both sides sign at close and keep, never published, named by a
   fingerprint of fresh values both keys give at opening. A key shows it through a proof made for one key
   (a designated verifier proof: Jakobsson, Sako, Impagliazzo 1996; Steinfeld et al. 2003), so a copy the
   reader passes on proves nothing, or shows a proof over its receipts computed with the reader, each side
   entering its receipts hidden. A reader credits a receipt only if his own dealings reach the key
   that signed it (Niko, 2026-10-06). A seat settles in money alone and yields no receipt (Niko, 2026-10-12;
   a seat is a dealing, and "the seat pays money, never karma"). OPEN: receipt contents, the no-name proof's
   construction and what a reader learns by choosing his inputs, reader keys that others co-hold, path length. Credit: Juraj Bednar
   (receipt versus proof, the two-sided session id, no reuse of inputs). [[receipt]] · [[designated-showing]].

## §6.16 One close per dealing (restated under §0 as amended)

Why it moved: no mark up is written and a timeout writes nothing to the record under §0 as amended, so the
race the candidate answered is now only over marks down, and its "not at zero" test left with the zero rule
([[DECISIONS]] 2026-10-13).

16. **One close per dealing (NEW 2026-10-06, article candidate).** The record cannot know a verdict
   exists, so a loser could publish the timeout first. Candidate: a **nullifier** per key per dealing
   inside each mark; first valid mark stands; timeout valid only after the deadline; ballot deadline
   inside the dealing's. A mark up needs a counterparty not at zero; a mark down needs only the dealing
   and the ruling. OPEN: derivation, proofs, window length. [[closing-rule]].
