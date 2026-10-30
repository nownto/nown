```{=latex}
\raggedbottom
\newenvironment{spec}{\par\addvspace{3pt}\begin{list}{}{\setlength{\leftmargin}{1.1em}\setlength{\rightmargin}{0.3em}\setlength{\topsep}{0pt}\setlength{\parsep}{3pt}\setlength{\itemsep}{0pt}}\item\relax\small}{\end{list}\par\addvspace{3pt}}
\newcommand{\nbox}{\leavevmode\raisebox{-0.2ex}{\large$\square$}\hspace{0.45em}}
\newcommand{\handlines}{\par\vspace{1pt}{\small\itshape Your wording:}\par\vspace{14pt}\noindent\rule{\linewidth}{0.3pt}\par\vspace{17pt}\noindent\rule{\linewidth}{0.3pt}\par\vspace{17pt}\noindent\rule{\linewidth}{0.3pt}\par\vspace{2pt}}
```

# The answer

The attested close and the timeout close can be built from §0 as it stands. The quorum close cannot, until six rulings land. One of them strikes a clause of §0 "The vote"; the other five fix reference constructions under §5b, which is your section. "The verdict is the outcome most of the opened ballots chose" stays word for word. Once the call, the seats, the commitments and the openings ride on the rail, the opened set is a set every node computes alike, and the odd panel with its random drop is decidable as written.

## How the answer was reached

Every file of the vault was read in full: the law, both papers, the open problems, the decision log, the three archive passes of October, 42 wiki notes, the July research files as history. Then a workflow of 41 agents ran for 103 minutes. Seven finder lenses (node, cryptographer, rail, quorum economist, client, law auditor, MVP scoper) found 63 raw issues; a merger folded them to 14; each of the 14 met two refuters, one against the law and the corpus and one against necessity for an MVP; nine survived. Three estimators (bottom-up against named libraries, top-down from the July DEVPLAN, throughput from the measured session cadence) were reconciled by a judge and checked by a completeness critic. Two panel-fill simulations ran on top. Nothing in §0 changed. The record is committed locally (a9f9f3f); nothing is pushed or deployed, and live is still 7b7648e.

## Five candidates that fell

The opened set: dissolved once a venue orders the openings. Terms and money parameters: terms of the dealing, with v1 defaults. Live text that presents open work as built: ruling 6 covers it. Node pay and the write price: §6.2, deferred. Capture and bribe economics: §6.18, deferred.

## What the audit struck from its own draft

The draft wanted a testnet mark down with a visible verdict certificate, which makes the proof cheap. §0 says the record shows "not its oracle", and your 2026-10-13 click says a mark down reads the same whoever ruled. So the mark-down circuit carries both close branches behind a private selector, at 4 to 9 FTE-months instead of 2 to 5.

## The six gates

Layer 0, your constructions under §5b, no §0 line moves:

1. Terms, receipt, nullifier, reach.
2. Case tag, beacon, draw, drop.
3. Venue and call on the rail.
4. Testnet parameters and scope.

Layer 1, your word on §0 or §5b text:

5. The bar as a term of the dealing, read from seals on the record.
6. Ruling 10 with the resolver line: strike the count-path clause of §0 "The vote"; on the testnet the seats settle through one escrow service as resolver, labelled custodial.

Rulings 7, 8 and 9 stay queued and gate nothing.

## Time

```{=latex}
\begin{small}
\setlength{\tabcolsep}{3pt}
\begin{tabular}{@{}p{0.42\linewidth}p{0.54\linewidth}@{}}
\textbf{Step} & \textbf{Figure and basis} \\
\hline
Your rulings & 9, about 25 minutes on paper. Basis: 24 clicks in 4 session days in October. \\[2pt]
Design closure to a buildable spec & 16 to 26 session days; 9 to 19 FTE-months. Basis: one law-to-every-surface pass per session day. \\[2pt]
Same, in calendar, as is & 3 to 20 months; about 1 month at July's pace. Basis: 5.6 session days a month over the project, 1.3 since v0.1. \\[2pt]
Build to a running signet testnet & 24 to 62 FTE-months. Basis: bottom-up against named libraries; the July DEVPLAN said 54. \\[2pt]
Of which the mark-down circuit & 4 to 9 FTE-months; 2 to 4 more with secp256k1 in-circuit. Basis: Purify, 943 ms prove, 50 ms verify. \\[2pt]
Three funded engineers & 11 to 28 months from the month they exist; 3 to 6 months of grant and recruiting lead time before that. \\[2pt]
Money & \$330k to \$1.2M before an audit of \$50k to \$150k. Basis: RESEARCH §9, \$120k to \$180k per dev-year. \\[2pt]
Build as is & No measured throughput: no protocol code in 108 days, 0 outside contributors. \\
\hline
\end{tabular}
\end{small}
```

As is, with no engineer and no contributor, there is a spec date and no MVP date. The biggest swing is your session cadence, a 22-fold spread between July and the months since v0.1. Then rulings 5 and 6: if either is refused, the quorum close leaves the first testnet and only the attested and timeout closes run. Then the mark-down circuit and the curve.

## After the rulings

1. SPEC.md in MUST and SHOULD register, each section consuming the one before: terms and receipt; the record; the mark down; venue and call; seating and the vote; settlement through the resolver; seals; testnet parameters; who-learns-what tables; test vectors.
2. A simulator: record rules with nullifiers, the one-hop ring, panel fill under the answer rate, the seeding density that clears n qualifiers per random pair.
3. One outside review of the mark-down statement and the escrow and resolver scripts before any circuit or script is built.
4. One adversarial pass over the closed spec. Every closed state so far drew one.

# The nine rulings

Mark one box per ruling. The first option is the one I recommend. The ruled lines under each ruling are for your own wording. The sheet comes back to the session as a photo, or as one line in chat: "1A 2A 3A 4A 5A 6A 7A 8A 9A".

## 1. Terms, receipt, nullifier, reach

Gates the testnet. No §0 line moves; §5b is yours.

§0 says what a receipt and a mark down do. A builder needs their bytes: what both keys sign, what a key carries after a close, how a reader checks that the key showing a receipt did not lose that dealing, and how far "reach" travels. This ruling fixes the four at once.

Text that enters §5b:

::: spec
Terms T = {kind prefix, both keys, the outcomes, the oracle mode, the quorum schedule with a last-call block, deadline D, grace G, deposits and fee, one fresh secret per key}. Both keys sign T; the dealing id is H(T).

Receipt = T plus both opening signatures plus the close evidence: the counterparty's `nown/close` signature for an attested close; nothing for a timeout; for a ruled close, the record's mark down under the loser's nullifier.

Nullifier nf_K = H('nown/nf' || H(T) || K) inside every mark down; the record keeps the first valid mark per nullifier. A reader credits a receipt shown for K only if the record holds no mark down under nf_K, and either the close names K up or the height is past D + G.

Reach, v0.1: one hop. A signer is reached if a terms object the reader's own key co-signed names him.

Close windows per branch ride in T; the attestation window closes before the first draw height.
:::

Law lines kept: §0 "The Record", "Karma" and "Dealings" (l.36 to 37, 47 to 48, 52 to 54, 57 to 58, 61 to 63).

`\nbox`{=latex}**A.** Adopt as the reference construction (Recommended).

`\nbox`{=latex}**B.** Adopt, with reach at two hops: a signer counts when a terms object co-signed by a key my own dealings reach names him.

`\nbox`{=latex}**C.** Send it back with my wording.

```{=latex}
\handlines
```

## 2. Case tag, beacon, draw, drop

Gates the testnet. Replaces one §5b line: "Seats open at a later block no one can predict, derived from the case and a block after the call."

A quorum case needs a public tag the seats bind to, and the record must still show "not its oracle". If the tag were the dealing id, one hash would match every rail case to its mark down. So the tag comes from a secret in the terms. The draw itself is your 2026-10-13 click, unchanged.

Text that enters §5b:

::: spec
Public case tag c_r = H('nown/case', s_T, r), from a secret s_T in T and the round r.

Beacon(h) = the signet block hash at height h. H0 is a term of the dealing. The draw: a seat qualifies when a hash of its tag and beacon(H0) falls under the threshold. Widening rounds at H0 + r × W.

The dropped seat, where silence leaves an even count, is read from the first beacon after the reveal window closes, at depth d, over the openings ranked by tag.

No drand client, no delay function.
:::

`\nbox`{=latex}**A.** Adopt (Recommended).

`\nbox`{=latex}**B.** Adopt, but read the beacon from the call's own confirmation height, with no H0 in the terms.

`\nbox`{=latex}**C.** Send it back with my wording.

```{=latex}
\handlines
```

## 3. Venue and call on the rail

Gates the testnet. §5b text; §0 "The vote" stays word for word.

"Most of the opened ballots" needs an opened set every node computes alike, and "full" needs a count every node agrees on. The rail gives both: every act of a case is a confirmed transaction, ordered by the rail.

Text that enters §5b:

::: spec
The call is a rail transaction tagged with the case that locks the fee; the counterparty watches the rail from signing. Registration, commitment and opening are rail transactions under the seat's one-time key, with a kind prefix.

"Full" = the first n confirmed registrations. The opened set = openings confirmed by the deadline height. Fewer than n at seating fails the round; the last round's lapse leaves the dealing to its timeout. The panel is odd at seating.

The mark down keeps both close branches in one circuit with a private selector. The verdict branch proves membership in the per-window rail index every node builds, plus the count, so the circuit never re-verifies n ring signatures.

The package key is wrapped to the seat's one-time key; both parties' clients serve the package; a package nobody can fetch leaves the dealing to its timeout.
:::

`\nbox`{=latex}**A.** Adopt (Recommended).

`\nbox`{=latex}**B.** Keep the call off the rail, in client gossip, and put only commitments and openings on it.

`\nbox`{=latex}**C.** Send it back with my wording.

```{=latex}
\handlines
```

## 4. Testnet parameters and scope

Gates the testnet. These are parameters; the one design decision inside is the curve.

Text that enters the testnet section of the spec:

::: spec
One anchorer: the operator's signet UTXO lineage, one OP_RETURN root per interval, I = 10 blocks, d = 6. Residual: the operator can delay or omit an entry; the union-record rule waits for a second anchorer.

Attested seals, permanent, L = 280 bytes.

One curve for every karma-layer signature: karma keys on the proof system's curve; rail keys BIP-340; karma keys never touch the rail.

The first testnet proves the quorum's mechanics; steward anonymity stays open on it (§6.9, §6.10, F11, F22).

Client MUST lines: a seat acts over a Tor circuit never shared with the key's traffic; bonds and fees come from fresh coins, never co-spent; payouts go to fresh keys; every client that saw a call fetches every package.
:::

`\nbox`{=latex}**A.** Adopt (Recommended).

`\nbox`{=latex}**B.** Adopt, but keep karma keys on secp256k1 and pay the in-circuit cost, 2 to 4 FTE-months more.

`\nbox`{=latex}**C.** Send it back with my wording.

```{=latex}
\handlines
```

## 5. The bar as a term of the dealing

Gates the testnet. Touches §0 Quorums and §5b "Steward selection"; extends redesign ruling 4.

Your text: a panel is "strangers of high karma as both parties read it". Each party's reading is private, and a stranger's receipts reach a party only by showing, so no construction found lets a steward prove both readings without being named (§6.20). The simulation adds a second fact: a share-of-the-distribution bar seats no 9-seat panel below several thousand active keys (a median eligible set of 4 keys at 1,000 keys with 10 dealings each; 0 to 17 keys in clustered networks of 500 to 2,000). A bar read from seals on the record fills.

Text that enters:

::: spec
The terms name an issuer set I that both parties' own dealings reach, and a count t. A key qualifies when the record carries at least t seals on it from I. A seal names its issuer on the record, and a reader whose dealings reach the issuer counts it for the bar from the record alone.

The eligible set E is then public and the same for both parties. The seat is the linkable ring signature over E with the case in the tag (§5b as written); the parties are excluded by their own case tags.

Testnet default: I = one guild key whose membership seal every joining key takes; t = 1. The receipt-based bar stays open as §6.20.
:::

`\nbox`{=latex}**A.** Adopt: the bar is a term of the dealing, read from seals (Recommended).

`\nbox`{=latex}**B.** Keep the receipt bar as written and leave the quorum close out of the first testnet; attested and timeout closes only.

`\nbox`{=latex}**C.** Send it back with my wording.

```{=latex}
\handlines
```

## 6. Ruling 10 with the resolver line

Gates the testnet. Strikes one clause of §0 "The vote"; adds a resolver on the testnet under §0's own line.

§0 as it stands:

> Both the verdict and the COUNT of matching seats are public once the choices open, so a steward signs one paying path per possible count of matching seats when he accepts and the case selects one; nothing is signed afterward.
>
> — ARCHITECTURE §0, *The vote*

A rail without covenants has no transaction set that pays one path per count to seats it cannot name (finding F16). The whitepaper, the README ("MVP-complete"), the article, MASTER-DESIGN and the wiki present it as built. §0 already carries the way out: "Nown owns no escrow: it supplies the verdict, and any escrow service may implement it as a resolver."

Text that enters:

::: spec
§0 "The vote": strike "so a steward signs one paying path per possible count of matching seats when he accepts and the case selects one"; keep "nothing is signed afterward"; add "How a rail that cannot read the verdict pays the seats that matched, and how the fee reaches the panel, is open (§6.17)." Carry it to WHITEPAPER l.91, README l.30, ARTICLE, MASTER-DESIGN and the wiki.

Testnet: the seat bonds and the fee settle through one escrow service implementing the verdict as its resolver. Its key is a term of every dealing. Labelled custodial on every surface, never presented as built. Refund paths written: unused fee, lapsed call, left-out registrations, no verdict.
:::

`\nbox`{=latex}**A.** Adopt: strike the clause, state §6.17 open, testnet seats through a labelled custodial resolver (Recommended).

`\nbox`{=latex}**B.** Strike the clause and state §6.17 open, and wait for a trustless construction before any testnet seat settles; none is bounded today.

`\nbox`{=latex}**C.** Send it back with my wording.

```{=latex}
\handlines
```

## 7. Steward anonymity wording

Does not gate the testnet. Touches §0 l.92 and l.134.

§0 says "A steward is never identifiable, in any context" and "The steward is never identifiable." A party who can compel the steward, with a seized device or an order, breaks the absolute, and nothing in the design stops him. The redesign's narrowed line holds as a mechanical property.

Text that enters:

::: spec
A steward is unidentifiable by anyone who cannot compel him, and by no one once his epoch secret is erased.
:::

`\nbox`{=latex}**A.** Narrow the wording as above (Recommended).

`\nbox`{=latex}**B.** Keep §0 as written; state in §6 that the first testnet does not reach it.

`\nbox`{=latex}**C.** Send it back with my wording.

```{=latex}
\handlines
```

## 8. Escrow options as terms

Does not gate the testnet. Second half of redesign ruling 6; the first half landed 2026-10-13.

§0: "Nown owns no escrow: it supplies the verdict, and any escrow service may implement it as a resolver." §5b describes one construction, the traders' own 2-of-2 with every ending fixed at funding. This ruling makes the choice a term both keys sign.

Text that enters §5b:

::: spec
The escrow is a term of the dealing. The terms name one of: the traders' own 2-of-2 with the timeout path fixed at funding; a named escrow service implementing the verdict as its resolver; no escrow. The protocol prescribes none and reads none.
:::

`\nbox`{=latex}**A.** Adopt (Recommended).

`\nbox`{=latex}**B.** Keep the 2-of-2 as the only construction the papers describe.

`\nbox`{=latex}**C.** Send it back with my wording.

```{=latex}
\handlines
```

## 9. Deadlines stay in block time

Does not gate the testnet. Touches §0 "Block time and randomness" and closes §6.7.

§0: block time is the borrowed clock, and time and randomness "both switch to the native one at a threshold nobody has yet established." Pulse time has had no construction that cannot be gamed since July (§6.7), and every deadline in the design already counts confirmed blocks.

Text that enters:

::: spec
Deadlines count in block time for good. Pulse time is a reading of the record's own activity, kept at the application layer. §0's switch line applies to randomness alone; §6.7 closes.
:::

`\nbox`{=latex}**A.** Adopt (Recommended).

`\nbox`{=latex}**B.** Keep §0 as written: the native clock stays the goal, the threshold stays open.

`\nbox`{=latex}**C.** Send it back with my wording.

```{=latex}
\handlines
```
