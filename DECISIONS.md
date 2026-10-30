# Nown — decision log

Every decision gets one entry, the same session it is made: date · who decided · the decision · why ·
source. Newest first. A decision that reverses an earlier one says so and links it.

Entries up to 2026-07-30 live in [[ARCHITECTURE]] §7 (protocol) and [[MASTER-DESIGN]] §6 (site and
ops). They are not copied here. From 2026-10-05 this file is the one log.

---

- **2026-10-30 · Niko · The nine rulings are made on paper, by hand.** His words: *"write out all the clicks and your
  report in morning paper two sided format to my printer. i will mark t by hand"*. The session printed the audit report
  and the nine rulings as a decision sheet in the newspaper layout (6 pages, two-sided, Brother job 488); each ruling
  carries its exact text and boxes A (Recommended), B, C plus ruled lines for his wording. His marks, when they come
  back, are logged here one entry each, in his words. Rulings 7 to 9 (steward anonymity wording, escrow options as
  terms, deadlines in block time) received exact text for the first time on the sheet; the text is the assistant's
  proposal, not law. Source: his chat line; `archive/2026-10-30-mvp-audit/decision-sheet/`.
- **2026-10-30 · assistant (audit, no new rule; workflow `wf_f5d2a370-5b8`, 41 agents, two refuters per issue) · What
  gates an MVP spec, and the calls made in scoping it.** (1) The MVP audited is the reference client plus nodes on
  signet with all three closes, bonds settled on the rail, seals; borrowed time and randomness as §0 allows. (2) A
  testnet mark down with a visible verdict certificate is refused as a shortcut: §0 "not its oracle" and his
  2026-10-13 click ("a mark down reads the same whoever ruled") forbid it, so the circuit hides the branch at 4 to 9
  FTE-months. (3) The candidate public case tag is derived from a secret in the terms (stage-2 `c_r = H('nown/case',
  s_T, r)`) and the nullifier from H(T), because a case id equal to H(T) would let one hash match every rail case to
  its mark down. (4) The rail is the candidate venue for the call, the registrations, the commitments and the
  openings, which makes "most of the opened ballots" a set every node computes alike; §0 "The vote" is not re-opened.
  (5) The seat bonds settle on the testnet through a labelled custodial resolver only on his click (pending ruling
  10); the trustless construction stays §6.17. (6) One curve for every karma-layer signature is queued as a decision
  inside click 4. (7) The as-is calendar is reported as a spec date, never as an MVP date, since no protocol code
  exists and no contributor has appeared. Nothing in §0 changed. Source: [[mvp-audit-2026-10-30]] · [[mvp-blockers]].
- **2026-10-30 · assistant (housekeeping) · Remote reconnected, PR #5 carry-in queued.** `origin` is
  `https://github.com/nownto/nown.git` again after the iCloud move; `origin/main` (`5ca1317`, PR #5 site changes
  merged on GitHub 2026-10-25) and local `main` have no merge base by design (DEPLOY-v0.1). Carrying PR #5 into the
  local master is TODO item 8 and precedes the next publish. Nothing pushed. Source: the 2026-10-30 handoff note,
  archived at `HANDOFF/ARCHIVE/2026-10-30/`.

- **2026-10-13 · Niko · The tagline reads "known by your dealings, not your name".** It read "known by your record, not
  your name" since the name was chosen (2026-07-15, NAMING.md). Under §0 as amended the record holds only marks down
  and seals, so the old line read as "known by your marks down"; "dealings" keeps the nown/known pun. Changed in the
  hero line, og:title and twitter:title of nown-site.html (and so public/index.html), the MASTER-DESIGN §4 quote, and
  a dated note in NAMING.md. The OG card image carries no tagline. Source: his answer *"Swap to dealings
  (Recommended)"*, with the old and new lines shown. Not deployed.
- **2026-10-13 · assistant (alignment, carrying §0 as amended to every surface; workflow `wf_0d3c9751-668`, 31
  agents, two skeptics per file group) · Calls made in propagation.** None changes §0.
  (1) "Mark up" is dead vocabulary on every live surface; "up for both" and "receipt" carry it; dated history keeps it,
  labelled. (2) ARTICLE reference 15 (Diffie and Hellman, cited only in "Seeing repetition") moves to
  `legacy/ARTICLE-passages-retired-2026-10-13.md`; references 16 to 27 become 15 to 26 by an asserted script.
  (3) "The proven side gets nothing" is renamed "What the proven side gets": under reach the proven key gets a receipt,
  credited by readers whose dealings reach the beginner. (4) "Two marks down from one dealing" is the cross-key case;
  the surviving nullifier candidate is one per key per dealing. (5) The first receipt-contents candidate (both keys
  sign the terms, the ruling and the two keys) leaves the live text for legacy, since what a receipt holds is open.
  (6) A node's "receipts" are renamed "signed acknowledgments" (ARTICLE §12, MEETING-CHRONICLE), so "receipt" means
  only the law term. (7) The panel bar stays a share of the live distribution (2026-07-30 (3)), read by each party
  for himself; which share, and how it behaves where a party's reading is thin, are open; the intro page drops the
  bar's detail. (8) New open items: how a reader dates a key with no entry on the record (ARCHITECTURE §6.21, article
  Karma DOT); who signs the receipt a seal leaves where a quorum ratified it, and whether a denied seal leaves its
  subject a receipt (2026-07-26 (8) against §0's polar rulings), both under "Reading the seals"; what moving the
  record costs an attacker of the native beacon. (9) The article's Randomness line "moving the record means dealing"
  is cut: a dealing closed up for both writes nothing. (10) ARCHITECTURE §6.17 stops asking what silence should cost
  when no outcome reaches a majority of seats (the verdict question was withdrawn 2026-10-06; §0 makes a silent seat
  forfeit). (11) Four article cards now match their OPEN-PROBLEMS sections word for word; "Rings of keys" names the
  joint proof as its second candidate. (12) The DEPLOY-v0.1 checklist counts seventeen cards and anchors
  `#reading-the-tally`. Text replaced whole sits in `legacy/` (ARCHITECTURE body, ARTICLE passages, OPEN-PROBLEMS
  sections, GUARDRAILS and VOICE_NOWN passages, each dated 2026-10-13).
- **2026-10-13 · Niko · The pair tag retires.** It rode on marks up, which left the record under §0 as amended the
  same day, and a receipt shown to a reader names the key that signed it, so the reader sees repetition himself.
  ARTICLE "Seeing repetition" and the card "Two keys looping" (with its OPEN-PROBLEMS section and ARCHITECTURE §6.14)
  move whole to legacy. "Rings of keys" gains, under Open: whether a proof that names no counterparty should show how
  many different keys signed the receipts it counts. "Circles" keeps his rule: repetition is dealing, and reading it
  is the application's job. Source: his answer *"Retire it (Recommended)"* to "The pair tag rides on marks up, which
  just left the record. A receipt shown to a reader already names who signed it, so he sees repetition himself.
  Retire the pair tag?". Reverses 2026-10-05 "The pair tag goes into the article as a candidate answer to two keys
  looping" (below); closes redesign item 9 (the pair-tag part of TODO item 4). [[pair-tag]]
- **2026-10-13 · assistant (alignment, following Niko's 2026-10-06 ruling 2) · The genesis open problem retires.**
  His ruling 2 says "no genesis beacon", on a question that read "Your own key is your genesis, so no launch beacon is
  needed". The zero rule left the record and reach starts from each reader's own dealings, so nothing has to be
  injected at launch and the problem the card states ("at the network's first block, when every key is at zero,
  nothing can move") no longer arises. The card, its OPEN-PROBLEMS section and ARCHITECTURE §6.1 move whole to legacy.
  With the pair tag, the open problems go from nineteen to seventeen. Niko was told in the pair-tag click: "the
  genesis also retires under your Oct 6 ruling".
- **2026-10-13 · Niko · §0 now carries the two 2026-10-06 rulings, written on four clicks.** The record holds marks
  down and seals; a ruling against a key lands as one mark down; a ruling for a key leaves it a receipt, signed by a
  counterparty who is not that key, which the key carries and shows to whom it chooses. Karma is computed by every
  reader from his own dealings, the receipts shown to him, and the record: every receipt a reader credits counts one
  up, every mark down counts one down for every reader. The sybil bound: a reader credits a receipt only if his own
  dealings reach the key that signed it, and a key his dealings do not reach confers nothing. Five lines that the
  rulings made untrue were fixed: the karma entry (the counterparty is not the marked key; a mark down also proves
  the dealing was ruled against that key), Dealings ("up for both"), Quorums (his 2026-10-12 sentence "A seat settles
  in money alone and yields no receipt" is now law), Seals (a seal's karma reaches a reader as the receipt its
  dealing leaves, signed by the issuer), Application layer (the same karma for the same reader from the same record
  and receipts). Source, his four answers: *"Land as shown (Recommended)"* (Record, Karma, Sybil bound); *"Fix as
  shown (Recommended)"* (the five lines); *"Yes, any ruling (Recommended)"* to "Does a loss both sides attest write
  a mark down too?", so a mark down reads the same whoever ruled and "not its oracle" stays true; *"Both parties
  (Recommended)"* to "Whose reading sets the panel bar?", so Quorums reads "strangers of high karma as both parties
  read it".
  - Reverses §0 "a dealing writes one mark" for marks up, and 2026-07-29 (3) as a record rule; retires the
    2026-07-24 beacon candidate. Supersedes 2026-10-06 "Not zero" (below): marks up left the record, and reach
    replaces the zero test. Narrows 2026-07-28 "karma moves on a ruling between the two keys, and nothing else moves
    it" to what is written, since a reader's own dealings change what he credits. Narrows 2026-07-30 (3): a key no
    longer tests the panel bar against its own record. Reads his logged words "A panel's ruling against a key" as any
    ruling against a key, on his click. The voiding mark of a timed seal (2026-07-23 (4)) is read as part of its seal
    until seal expiry is ruled (redesign item 8).
  - Open, carried to §6 and OPEN-PROBLEMS: how far reach travels; how a mark down proves its panel qualified; one
    close per dealing (a key a ruling went against also showing that dealing's timeout receipt; two marks down from
    one dealing); how a steward proves both parties' readings without being named and without either party at the
    call; how many keys qualify once reach is fixed.
  - Assistant edit before the click: "A key they do not reach" became "A key his dealings do not reach" (the pronoun
    was ambiguous). Drafted by workflow `wf_1c250222-7c4` (three drafters, three judges, a synthesis, three
    refuters). Old text whole at `legacy/ARCHITECTURE-section0-pre-2026-10-13.md`. Closes TODO items 1 and 2.
    [[redesign-2026-10-06]]
- **2026-10-13 · Niko · The papers stop saying the ruling moves the money.** The ruling writes the marks. In the
  reference two-of-two escrow the deposits, and the loser's reimbursement of the fee, follow the ruled path once
  both traders sign it, and the timeout path when either does not; a refusal writes no further mark, because the
  writing is one touch at close. Why: finding F5 of [[redesign-2026-10-06]], proved: whatever split between the two
  traders the timeout fixes, one of them can gain at least half of what the ruling moves by refusing to sign. This is
  the first half of redesign ruling 6 and the F5 part of ruling 10; escrow options as consented terms stay open
  (TODO item 4). Narrows [[ARCHITECTURE]] §7 2026-07-26 (6) ("The verdict is enforced by consequence ... refusing
  is a failed dealing") and 2026-07-26 (2) with §6.6's "loser-pays survives economically"; both stay in §7 as
  history. The fee's own payout to the panel ("Used, it pays the panel") is left to the F16 fix. Source: his click "Correct both (Recommended)" ("The papers say what actually holds. Your rules stay as they are."), on a
  question that told him "refusing to sign afterwards costs him nothing more" under his one-touch close. The
  preview quoted the caption, article §7 and §8 and the one-pager line; the fee lines and the narrowing of
  2026-07-26 (6) and (2) follow from it and were not shown, so the chat report names the narrowing. Written:
  what-is-nown Oracles card (now §0's "Nown owns no escrow" line), ARTICLE §6, §7 and
  §8 "Settling the money in the case", the karma-flow-money caption in both papers and both figure twins,
  ARCHITECTURE §2, §5b and §6.6, MASTER-DESIGN §3, [[escrow]], [[consent-and-consequence]], [[quorum]],
  [[karma-flow]], [[voting]], [[dealing]]. Credit: the 2026-10-06 redesign (stage-1 finding F5). Old text: commit
  13fa3e8.
- **2026-10-13 · Niko · A panel can be bribed without a seat, and the papers say so.** WP §8 and article §8 scope
  the capture arithmetic to an attacker who holds keys (to take seats he has to hold keys among those that
  answer), the quorum-scaling figure labels the cost of holding most keys that answer, and article §8 drops
  "without limit": for a fixed answering pool a key holder's cost tops out near holding half of it. Article §8
  states the promise to the seats, with the card "Bribing a panel", an OPEN-PROBLEMS section and reference 27;
  nineteen open problems. Why: a party who holds no seat can promise every seat that opens his outcome a little
  more than the most a match pays, if it loses, and nothing if it wins; opening his outcome then pays more either
  way, and the capture bound (p = 0) never prices it (finding F6 of [[redesign-2026-10-06]]). This is TODO item 6
  and the F6 part of redesign ruling 10. Scoped by dated notes that keep the old words: [[ARCHITECTURE]] §1 Q10
  ("without prejudice or a possibility of corruption"), §2 ("swinging enough stewards becomes practically
  impossible"), §4 ("collusion is made infeasible by cost") and [[MASTER-DESIGN]] §7. Source: his click on this
  exact text. Written: WHITEPAPER §8; ARTICLE Invitation, §8, ref 27; OPEN-PROBLEMS; both quorum-scaling twins;
  ARCHITECTURE §1, §2, §4, §6.18; MASTER-DESIGN §3, §7; README; [[quorum]], [[voting]]. Credit: Andrew Miller
  (the attack) and Vitalik Buterin (The P + epsilon Attack, 2015); the deposit lever is Paul Sztorc's as Buterin
  reports it; first applied to this design in [[ATTACKS]] B2 (2026-07-14). Old text: commit 13fa3e8.
- **2026-10-13 · Niko · The seat's tag decides the draw, and the reference client reads evidence offline.** (1) The case-bound tag of the linkable ring
  signature that seats a steward also decides the draw: a hash of the tag and the protocol's own randomness for the
  call must fall below the threshold, so the signature that seats him proves he qualified and names no one. (2) The
  reference client reads the evidence in a viewer with no network access. Why: §5b seated a steward with "a proof
  that his verifiable-random-function value for this case fell below the threshold", and a VRF proof checks only
  against its signer's public key (RFC 9381 §2), so a party watching the seat registrations could name every seat;
  and an exhibit that loads a resource from a party's own server, opened in an ordinary viewer, hands that party a
  seated steward's network address. Both break §0 "A steward is never identifiable, in any context". The draw fix is
  the 2026-10-06 review's own (F11 step 3); §5b's "opening tick" became the protocol's own randomness, since §0 keeps
  block time and randomness apart. Source: his click on this exact text. Written: ARTICLE §8 "One key takes one
  seat" and the §13 steward bullet; ARCHITECTURE §5b "The vote" and "Steward selection"; [[sortition]],
  [[relayed-exhibit]], [[case-file]].
- **2026-10-13 · Niko · Every signed message names its kind, and a ballot commitment carries its seat's tag.**
  (1) Every message a key signs begins with a prefix naming its kind, so the reader's signature on a challenge, or a
  candidate's on a hiring message, cannot count as one on a receipt, a dealing or a seal. Why: the challenge in
  designated showing and the "fresh message" in hiring are written by the other side, so either could be the hash
  of a dealing's terms or a seal, and the signer would consent without knowing it, against §0 "Consent and
  consequence". Credit: Anderson and Needham 1995 (explicit typing), Kelsey, Schneier and Wagner 1997 (the chosen
  protocol attack); references 24 and 25. Source: his click "Close both (Recommended)" on the signatures question, which covered
  (1) and (2). Written: ARTICLE §6 and §13 (hiring, live text), OPEN-PROBLEMS "Rings of
  keys", [[designated-showing]].
  (2) **A ballot commitment carries its seat's tag.** The commitment is a hash of the seat's
  linking tag, the choice and a fresh random value, and it is checked with the tag of the seat that published it.
  Why: no surface said what a commitment holds, and a hash of the choice and a random value opens for whoever
  presents the opening, so a seat that never read the file could publish another seat's commitment as its own,
  open it with that seat's opening and be paid as a matcher; identical commitments also showed clusters a late
  seat could copy. Refusing duplicates fails: arrival order differs between nodes (§5b "Panel arithmetic"), and
  voiding every copy would let one seat cost a careful reader his bond. Source: his answer to the 2026-10-13
  protocol scan. Written: ARCHITECTURE §5b "The vote", ARTICLE §8 "Reading and ruling" + reference 26,
  [[quorum]], TODO item 7. §0 and the whitepaper keep their wording unless he moves this into §0. Precedent: the
  F17 vote pair in [[redesign-2026-10-06]] ("hash-to-curve of case and seat tag"). Credit: Liskov, Lysyanskaya,
  Micali, Reyzin and Smith, "Mutually Independent Commitments", ASIACRYPT 2001, §1, who call copying a commitment
  "an obvious and easily preventable attack"; non-malleability with respect to identities, Lin, Pass and
  Venkitasubramaniam 2007, §2.2 and note 3, after Dolev, Dwork and Naor 2000. Not credited to Bednar: his guide
  §8.1 commitment has an undefined tag in a two-party key exchange, where no third party commits.
- **2026-10-13 · Niko · Credit corrected, and the pair tag's text states what the tag reveals.** Credit:
  [[relayed-exhibit]] credits the counterparty as the relay to Dan Smidt (bitcointalk, 27 May 2013; waxwing, 29 May
  2013: "full credit to dansmith for it"), where it said "Nown's own step", and the server-key-only disclosure to Luo,
  Jia, Shen and Kate (AFT 2025, §4), where it credited Bednar; Bednar stays credited as the paper the note was built
  from. Reference 19 links his paper at commit aeef996, the commit its text names (the old link opened his default
  branch). [[designated-showing]] gives his count since his commit 4650083, log2 6 ≈ 2.6 bits, beside the 2.3 of
  aeef996, and cites his programmer's guide; [[juraj-routstr-2026-10-12]] gains a line placing the guide on his
  website. Pair tag: ARTICLE §6 "Seeing repetition" and its card, OPEN-PROBLEMS "Two keys looping", ARCHITECTURE
  §6.14 and [[pair-tag]] said the counterparty stays hidden ("Who the source was stays as hidden as before", "the
  pair stays unlinked", "though never to whom"); they now say that both keys of a pair carry the same count under
  their own tags, so where no other key carries that count the record alone links them, and that whoever holds a
  key's private half (a buyer, a borrower, a thief, or a seller who kept a copy) can list its counterparties
  (redesign F23, F24). The local closing-rule candidate loses "so the pair never shows". Retiring the tag stays his
  separate click (TODO item 4). Source: his click "Fix all (Recommended)" ("The pair-tag text says what the tag reveals"); the preview quoted the
  four cuts and the private-half sentence, not the equal-count sentence or the guide line. Old text: commit 0a454c4.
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
