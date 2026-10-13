# Development Plan — Resolv

> **SUPERSEDED 2026-07-16: the project is named Nown, live at https://nown.to, repo github.com/nownto/nown (see CHANGELOG [2026-07-16.a]).** This is the Resolv v0.2 plan: terminology (jury/juror), stack, and phases superseded by WHITEPAPER.md v0.3 (stewards, quorum, protocol-native randomness). Kept as historical record.

> **Note 2026-10-13:** [[ARCHITECTURE]] section 0 was amended on Niko's four clicks ([[DECISIONS]]). The record holds marks down and seals. Nothing else, ever. A ruling for a key leaves it a receipt, signed by a counterparty who is not that key, which the key carries and shows to whom it chooses. Karma is computed by every reader from his own dealings, the receipts shown to him, and the record, so it differs by reader. A panel is called from strangers of high karma as both parties read it. The deterministic karma indexer, the canonical karma snapshot, the genesis arbiters and the imported starter karma below contradict section 0. The genesis open problem retired the same day.

**Draft v0.2 — 2026-07-14.** Budget and architecture calibrated against RESEARCH.md (§8 crypto, §9 funding) and ATTACKS.md.

## Principles
- **No token, no ICO, no company.** Grant/donation funded (OpenSats/Brink/HRF/Spiral model). Neutrality is the product; an owner is the bug.
- **Jury is a verdict oracle, never a custodian.** This single architectural choice (whitepaper §6) is non-negotiable — it is what makes the crypto buildable *and* keeps signers out of money-transmitter status.
- **Simulation before users.** The voting game is testable synthetically; don't burn trust on live failures.
- **Embed into an existing nostr exchange** rather than launch an empty marketplace.
- **Money-bearing code ships last, capped, audited.** Cap escrow value low; raise only as measured accuracy justifies.
- **Build on today's Bitcoin.** MuSig2 + FROST/ROAST + adaptor-signature DLCs + drand all work now; CTV/CSFS is a v2 upgrade path, never a dependency.

---

## Phase 0 — Spec + simulation (months 0–6) · ~$180k
**Team:** 1 protocol architect + 1 simulation engineer (+ part-time mechanism-design academic reviewer).
- Formal spec: nostr event kinds (attestation, summons, evidence, ballot, verdict) as candidate NIPs; karma function; drand-seeded cryptographic sortition; encrypted aggregate-tally ballot scheme; escrow taproot/CET layout; verdict-attestation format.
- **Agent-based simulator** — the load-bearing deliverable. Model karma dynamics, wash-trading ROI, and juror strategies (honest / lazy / bribed / RL-adversarial) across the parameter space (panel size vs dispute value, bond sizing, decay, eligibility percentile, cluster caps). Explicitly reproduce every ATTACKS.md exploit and show the fix holds.
- Draft whitepaper v1 + simulation results; open review period.
- **Exit criteria:** no economically-rational attack survives simulation under a stated attacker budget; parameters chosen with a published sensitivity analysis; the p+ε / verdict-proof-selling defense (encrypted aggregate tally + key-change) shown sound in a formal model.

## Phase 1 — Reference implementation + testnet (months 6–18) · ~$900k
**Team:** 4–5 (2 protocol/Rust, 1 crypto — FROST/ROAST + adaptor-sig/DLC integration, 1 client dev, architect).
- **Karma indexer** — deterministic, reproducible score from relay data (Vertex-style recomputable-from-public-events, no trusted oracle).
- **Sortition + jury coordinator library** — drand seeding, self-selection VRF, ZK membership/selection proof, encrypted ballot collection, threshold aggregate decryption split across prior-epoch jurors, RBTS/DMI/surprisingly-popular scoring.
- **Escrow engine** — 2-of-2 MuSig2 taproot; pre-signed CETs with adaptor signatures for {buyer, seller, invalid}; timeout-refund path; jury FROST+ROAST verdict-attestation key. On signet / mutinynet.
- **Reference client + dispute UI**, adversarial evidence handling (blind submission, clarifying-question round).
- **Shadow-judging trial** — replay historical resolved disputes (donated Bisq/Mostro case data); measure jury-vs-known-outcome agreement.
- **Exit criteria:** end-to-end testnet dispute lifecycle (open → sortition → ballot → verdict → CET execution) green; shadow-judging agreement ≥ target (e.g. 85%); external spec review; quorum-failure and timeout defaults exercised.

## Phase 2 — Audit + embedded pilot (months 18–30) · ~$800k + ~$150–250k audits
**Team:** same 4–5 + external auditors.
- **Security audits** (staggered, 2 firms): escrow/adaptor-sig + sortition/ballot crypto + client. ~$25k/engineer-week (Trail of Bits benchmark) → $50–150k per audit.
- **Embedded pilot:** integrate as the dispute layer of a live Mostro-class nostr exchange, replacing its admin "solver." Hard trade-size **and dispute-value caps**; v1 scope limited to cryptographically-attestable disputes (crypto-for-crypto, LN-preimage, hash-committed digital goods, signed-carrier shipping).
- **Genesis→sortition handoff:** run bounded founder-operated genesis arbiters with a published block-height-triggered switch to full sortition at ≥500 karma-qualified keys; import capped starter karma from nostr WoT / Bisq account-age.
- Public paid attack bounties on the live game (paid griefing welcome — it is data).
- **Exit criteria:** N real disputes resolved, zero escrow-path exploit, appeal/coherence/accuracy stats published, handoff to sortition executed on schedule.

## Phase 3 — Hardening + ossification (months 30+)
- Raise caps stepwise as accuracy data justifies. Harden the ballot-encryption/key-change layer. Covenant/DLC custody-simplification (v2) if CTV/CSFS activates.
- Hand the spec to independent implementations; freeze the core protocol; dissolve any residual coordination role. The end state is a protocol nobody runs.

---

## Budget summary
| Item | Estimate |
|---|---|
| Phase 0 — spec + simulation (2 FTE × 6 mo + review honoraria) | ~$180k |
| Phase 1 — reference impl + testnet (4.5 FTE × 12 mo + infra) | ~$900k |
| Phase 2 — pilot (4.5 FTE × 12 mo) | ~$800k |
| Security audits (2 firms) | ~$150–250k |
| Simulation compute, bounties, misc | ~$100k |
| **Total, ~30 months to audited mainnet-with-caps** | **~$1.9–2.3M** |

**Basis:** $120k–180k per dev-year (Brink/OpenSats going rate); Brink ran the entire Bitcoin-Core grant pipeline on ~$1.6M/yr. This is squarely within OpenSats Nostr Fund capacity for a nostr-native, bitcoin-escrow protocol.

## Funding strategy
- **Individual devs apply to OpenSats/Brink-style long-term-support grants** — not a "project" raising a treasury. This keeps the protocol ownerless (no entity holds funds), exactly like Bitcoin Core.
- Cultivate **2–3 independent funders** (OpenSats Nostr Fund + HRF + a patron) — concentration risk is real; Bitcoin Core depends on ~5 orgs.
- **Ship a working prototype first** — Dorsey's 14-BTC gift to fiatjaf shows one dev with a working protocol attracts patron funding before any org exists.
- Optional commercial upside via the **Fedimint/Fedi split**: protocol stays grant-funded and ownerless; separate companies build clients/apps and raise VC without touching protocol governance.

## Earning model
**None, by design** (whitepaper §10). The protocol cannot have an owner without becoming corruptible: a fee-collecting company is a subpoena/bribe target; a token confers purchasable judicial power and collapses into the plutocracy that killed Aragon Court and recentralized UMA. Kleros's 2018 ICO raised only ~$2.5M — barely 2× one year of this budget — and permanently saddled the protocol with a security. **100% of protocol fees flow to jurors/escrow-signers; sustainable revenue exists only at the edges** (clients, relays, interface providers may charge). The core is a public good, funded like Bitcoin's and nostr's.

## Open questions (carry into Phase 0)
- **Canonical karma snapshot for sortition.** Sortition needs an agreed eligibility set at dispute-open; personalized/subjective karma resists sybils but complicates consensus on *who* is eligible. Resolve the snapshot-agreement mechanism (deterministic recomputation + commitment).
- **Distributing the ballot-decryption/coordinator role** across prior-epoch jurors without reintroducing a trusted coordinator — the hardest crypto sub-problem (MACI decentralization is still roadmap upstream).
- **ZK membership+selection proof** performance at panel scale.
- **Evidence privacy vs juror verifiability** for the attestable-fact set (LN preimages, delivery hashes, carrier-API signatures).
- **Genesis-arbiter legal posture** during the bounded bootstrap (one-time analysis, before Phase 2).

*Companion docs: WHITEPAPER.md, RESEARCH.md, ATTACKS.md, NAMING.md.*
