# MVP blockers (2026-10-30)

**Status: assessment, not law.** What stands between [[ARCHITECTURE]] §0 as amended on 2026-10-13 and a spec a
builder can implement, with the time it takes. Full record: [[mvp-audit-2026-10-30]]. Subordinate to
[[MASTER-DESIGN]]; the open problems themselves live in [[OPEN-PROBLEMS]].

**The finding in one line.** The law is complete enough to build the attested close and the timeout close
today; the quorum close is not buildable until six clicks land, and three of them touch §0 or §5b text.

**Gates, in order.** Each is a construction already in the corpus or a ruling with exact text; none re-opens §0
"The vote" (the verdict is the outcome most of the opened ballots chose; withdrawn question, [[DECISIONS]]
2026-10-06).

1. **Terms, receipt, nullifier, reach** as reference constructions ([[receipt]], [[closing-rule]]). The receipt
   is the co-signed terms plus both opening signatures plus the close evidence; the nullifier rides inside every
   mark down and is checked on every receipt a reader credits; reach is one hop.
2. **Case tag, beacon, draw, drop** ([[randomness]], [[sortition]]). The public case tag comes from a secret in
   the terms, so a quorum case on the rail cannot be matched to its mark down and the record keeps "not its
   oracle". Beacon = the signet block hash at a height written in the terms. The drop reads the first beacon
   after the reveal window closes.
3. **Venue and call** ([[case-file]], [[voting]]). The call, the registrations, the commitments and the openings
   are rail transactions tagged with the case, so "full" and "the opened ballots" are sets every node computes
   alike; that is what makes "most of the opened ballots" decidable without a §0 change. The mark down keeps both
   close branches in one circuit and proves the verdict against the rail index the nodes build.
4. **Testnet parameters and scope**: one anchorer ([[the-record]], [[node]]), permanent attested seals
   ([[seal]]), one curve for every karma-layer signature, and the line that the first testnet proves the
   quorum's mechanics and not steward anonymity ([[steward]]).
5. **The bar as a term of the dealing** ([[quorum]], [[sortition]]; §6.20). "High karma as both parties read it"
   over receipts has no construction that leaves a steward unnamed, and a share-of-the-distribution bar seats no
   9-seat panel below several thousand active keys (simulation in the archive). The testnet bar reads seals on
   the record from an issuer set both parties reach; needs pending ruling 4 extended.
6. **Pending ruling 10 with the resolver line** ([[seat-payout]], [[escrow]]; §6.17). The count-path clause
   has no transaction set on a covenant-less rail (F16 of [[redesign-2026-10-06]]); on the testnet the seat
   bonds settle through one escrow service implementing the verdict as its resolver (§0 "any escrow service may
   implement it as a resolver"), labelled custodial, never presented as built.

**Time.** Niko: 9 clicks, about 20 to 30 minutes over two sessions. Design closure: 16 to 26 session days, which
is 3 to 20 months at the measured cadences (one month at July's). Build to a running signet testnet: 24 to 62
FTE-months; with three funded engineers 11 to 28 months from the month the team exists; $330k to $1.2M before an
audit. As-is there is no build throughput (no protocol code, no contributors), so the as-is figure is a spec
date, not an MVP date. The dominant uncertainty is session cadence, then the three gating clicks.

**What the audit struck.** A testnet mark down with a visible verdict certificate: §0 "not its oracle" and
Niko's 2026-10-13 click ("a mark down reads the same whoever ruled") forbid it, so the circuit carries both
branches at 4 to 9 FTE-months instead of 2 to 5.

Related: [[karma]] · [[mark]] · [[dealing]] · [[oracle]] · [[block-time]] · [[DEVPLAN]] · [[SPEC]] ·
[[protocol-scan-2026-10-13]] · [[review-2026-10-05]].
