# Threat Model & Red-Team Findings — Resolv

> **NOTE 2026-07-16: written for Resolv v0.2; the project is now Nown (WHITEPAPER.md v0.3).** Findings still bind, but map terms: jury/juror -> quorum/steward; drand -> protocol-native randomness (VDF+VRF); several fixes prescribed here are folded into v0.3, others remain open. Still the living threat model.

**Compiled 2026-07-14.** Five adversarial reviewers attacked the v0 design sketch through distinct lenses (reputation economist, Dark-DAO bribery designer, Bitcoin/threshold-crypto engineer, mechanism-design referee, ex-OpenBazaar founder). **Every mechanism in v0 was found fatally or seriously flawed.** This document is the honest catalogue — it is the reason the whitepaper is v0.2, not v0.1. Each finding lists the exploit, whether v0's own mitigation held (it never did), and the fix now folded into the design.

Severity: **FATAL** = breaks the protocol outright · **SERIOUS** = economically exploitable · **MODERATE** = degrades under pressure.

---

## A. Reputation / karma economics

| # | Attack | Sev | Fix in v0.2 |
|---|---|---|---|
| A1 | **"Non-transferable" is fiction — the key-resale market.** A pubkey is a secret its owner can *sell*. Burned scammer buys an aged top-5% key and inherits karma/eligibility instantly; or a legit trader sells their key to someone who exit-scams at the unlocked cap. A liquid market prices keys at discounted expected scam value. | FATAL | **Economic security moves to fresh bonds at decision time, not karma.** Karma only gates *eligibility*; a bought key still must post per-trade capital it can lose. Large trade caps require a *recent bonded round*, not pure history. |
| A2 | **log(fee) inverts.** karma efficiency = log(1+fee)/fee is *maximized as fee→0* — the rule rewards many tiny-fee wash trades, the opposite of intent. ~500 distinct-counterparty 1000-sat self-trades (~$300) unlock a $100k cap → ~300× ROI exit scam. | FATAL | Karma minted only from **bonded escrow value irrevocably at risk**, weighted by **counterparty diversity + independently-earned counterparty karma**, **WoT-anchored (asymmetric, per Cheng-Friedman)**. Aggregate live-exposure cap, not per-trade. |
| A3 | **EigenTrust oligarchy captures all three roles.** The same top-5% set is jury pool **+** guardians **+** the karma-weighted backstop electorate. An entrenched clique *is* the majority — it doesn't need to bribe. | SERIOUS | **Decouple the three roles.** Backstop is a **large one-juror-one-vote sortition panel with diligence pay, NOT karma-weighted.** Cap any WoT-cluster's share of the eligibility set (spectral sybil-cluster detection). Newcomer on-ramps independent of incumbent attestation. |
| A4 | **Bootstrapped ring packs the jury.** A ring that is fraction *p* of the pool expects 101·*p* seats and concentrates on high-value cases; the ≥2-WoT-hop filter is defeated because a large sybil ring manufactures its own hop distance. | SERIOUS | Per-cluster eligibility caps; jurors' karma must derive from **disjoint trust paths**; **value-scaled juries + sublinear sampling**; price appeals so the final round's cost exceeds max disputable value. |
| A5 | **Exit-scam timing beats the cap + decay clock.** Build/buy karma over months, then in one epoch open maximal simultaneous exposure and vanish; 12-month decay is irrelevant to a days-long burst. | SERIOUS | **Strict aggregate live-exposure cap** net of unsettled trades; velocity limits; deposit scales with concentration + short tenure (→ near-100% for young-behavior keys); **behavior-triggered** freeze on abnormal exposure spikes. |
| A6 | **Decay wash-maintenance entrenches incumbents** at ~$/yr via tiny circular self-trades. | MOD | Decay offset must come from **newly-attested distant counterparties**; discount intra-cluster trades toward zero for maintenance. |

**Net:** karma is a *reputation filter for eligibility*, deliberately weak; **the money that makes fraud -EV is the fresh per-trade bond/deposit.** This is the single biggest correction from v0.

---

## B. Collusion & bribery (Dark-DAO lens)

| # | Attack | Sev | Fix in v0.2 |
|---|---|---|---|
| B1 | **Public per-juror reveal = verdict-proof selling.** commit-reveal *requires* each juror to publish a signed `{ballot,nonce}`. A briber pays per one-time key on the public reveal; one-time keys hide the *human*, which is irrelevant — the bribe is denominated in the exact object the protocol publishes. This is the MACI problem. | FATAL | **Never reveal individual ballots.** Threshold-decrypted / homomorphic **aggregate-only tally**, MACI-style **key-change** so a bribed juror can silently re-vote. Coordinator role **threshold-split among prior-epoch jurors** (no single trusted coordinator). *This is the hardest open piece — the whitepaper says so plainly.* |
| B2 | **Costless P+ε conditional bribe.** "Pay everyone who voted A, but only if A *loses*." Dominant strategy → everyone votes A → A wins → payout never fires → **attacker pays $0.** "No running tally" is irrelevant; it's a one-shot conditional on the final public outcome. | FATAL | Dies only if the **pivotal vote is unknowable to the bribe oracle** (→ B1's hidden ballots) **plus** a subsidy-to-defect counter-bribe **plus** losing burns attacker capital. Layer all three; delete the naive "p+ε defended by appeals" claim. |
| B3 | **Appeal escalation is inverted — it taxes the victim.** A p+ε bribe costs the attacker ~0, so doubling the jury doubles nothing; meanwhile the honest party pays 2× fee each round (~0.28V burned over 3 rounds) and the case funnels to the plutocratic backstop the attacker owns. | FATAL | **Loser of a confirming appeal forfeits an escalating deposit to the appellee** (frivolous defensive appeals become -EV); appeals must **allege a specific defect + show new evidence**; later rounds are **larger AND paid/diligent** so they *dominate* earlier ones instead of re-rolling. |
| B4 | **Karma-weighted backstop is plutocratic and wash-buyable** (see A2/A3). Every hard case funnels here. | SERIOUS | Backstop = **sortition, one-juror-one-vote, heavy diligence pay**; never linear-in-karma; per-pubkey weight cap; cluster detection. |
| B5 | **Self-selection sortition forces one-time-key ↔ persistent-key linkage** (no ZK), deanonymizing jurors; relay timing correlates who fetches the packet. | SERIOUS | **ZK membership+selection proof** ("I am *some* selected eligible member" without revealing which), decoupled from the persistent key; Tor-only transport + **cover traffic (all eligibles fetch every packet)**. |
| B6 | **Seed grinding:** summoner grinds case-id offline against a known block hash; appeals give *fresh* juries → pay to re-roll the panel; a miner withholds an unfavorable block (~3.125 BTC). | MOD | **Commit case-id ≥k blocks before the seed**; derive seed from **drand** (unbiasable) or several consecutive block hashes; **appeal seed = deterministic function of the original commitment + round number** (no reroll); snapshot eligibility at commit. |

---

## C. Bitcoin / threshold-crypto feasibility

| # | Attack | Sev | Fix in v0.2 |
|---|---|---|---|
| C1 | **v1 guardian custody is just Fedimint.** 15-of-21 FROST: any 15 can steal or freeze; **withholding is an unattributable liveness fault → unslashable**; monthly resharing doesn't revoke departed shares (old quorum can still sign the same key). | SERIOUS | **Jury is a verdict *oracle*, not a key-holder** (keystone change). Escrow is **2-of-2 between the traders** (Bisq-style) with DLC/adaptor CETs completed by the jury's threshold attestation. Where any signer set is used, wrap in **ROAST** (identifiable-abort → slashable) and rotate to a **new group key with on-chain sweep**. |
| C2 | **Lightning hold-invoice can't survive a multi-day dispute** — HTLC CLTV bounded; weaponized channel jamming (hold-time = dispute-time). | FATAL | **On-chain taproot escrow for anything disputable.** Lightning only for short happy-path release + small fidelity bonds, with a force-close to the on-chain taproot if unresolved. Upfront/holding fees + per-signer HTLC-slot caps price jamming. |
| C3 | **"Mechanical transcript verification" is hidden Byzantine consensus over unreliable relays.** A party withholds reveal events from a subset of verifiers → no threshold converges → stall or conflicting signatures. | SERIOUS | **Canonical case-commitment:** the jury protocol emits **one aggregate threshold attestation**; verifiers check a single signature, not raw relay history. Evidence/reveal events carry **OpenTimestamps + inclusion proofs**; incomplete transcript → deterministic default (cancel+refund). |
| C4 | **Gift-wrap recipient tag deanonymizes the jury.** NIP-17 must tag the recipient pubkey; a relay carrying ~101 invitations *sees the whole panel in the clear.* | SERIOUS | **Pull, not push:** publish only the case; each eligible juror **locally checks a VRF against their own key** (stealth-address / PSI style) — no per-recipient tag anywhere. Accept + communicate via fresh one-time keys over Tor. Keep the eligibility set large. |
| C5 | **Cashu mint is a custodial SPOF** for bonds + the dispute pot (can print unbacked, freeze payouts, fund bribes). | SERIOUS | **Bonds + pot on-chain taproot**, not a mint. Ecash only for small short-lived bonds with **proof-of-reserves + force-redeem**; real value settles on-chain. |
| C6 | **VRF-over-blockhash grindable** (as B6). | MOD | drand beacon + pre-committed case-id + eligibility snapshot at commit. |

---

## D. The voting game (mechanism-design referee)

| # | Attack | Sev | Fix in v0.2 |
|---|---|---|---|
| D1 | **Coherent=majority makes truth irrelevant (rational ignorance).** On a $1,000 trade, ~$1.90/juror across 101 seats vs a full bond at risk, and payoff depends on matching the crowd, **not** on reading. Nobody reads; everyone plays "predict the crowd." Slashing the minority *punishes anyone who reads and dissents.* | FATAL | **Value-scaled juries** (3 small-claims → larger on appeal, appellant-funded); **modest flat diligence pay** decoupled from coherence; **stop slashing minority-of-vote per se** — pay partly for **justification quality** audited by a second-order jury; **multi-task/batch scoring (DMI)** so lazy strategies pay less than informed judgment. |
| D2 | **"Split" is the dominant focal cop-out → fraud becomes +EV.** "Split" is the variance-minimizing vote; once a plurality reasons so, it self-fulfills and every dispute resolves ~50/50 on merits-blind grounds — a scammer nets ~50% of every trade at scale. | FATAL | **Remove "split" as a free first-class ballot.** Force A/B binary; "both-at-fault" requires an explicit evidence-anchored marker in the packet; graded damages are a *separate* majority sub-question. |
| D3 | **Correlated-error / Condorcet failure.** All jurors decrypt the *same* adversarially-crafted packet → errors perfectly correlated → the majority is confidently, unanimously wrong; adding jurors *amplifies* the bias. | FATAL | **Adversarial structure:** blind evidence submission; give juror subsets different evidence orderings to detect manipulation; a **clarifying-question round** both parties must answer; **stratify jurors across independent karma clusters**; **Invalid/ambiguous verdict** that refunds. A pure read-and-vote panel cannot beat a packet-optimizing adversary. |
| D4 | **p+ε defense collapses when truth isn't the focal point** (follows from D1-D3): the briber only nudges toward the already-focal wrong answer, costing ε not p+ε. | SERIOUS | Fix D1-D3 first (they *create* the truth focal point); add a **subsidy-to-defect pool** paying jurors who break from a suspiciously-large coordinated bloc. |
| D5 | **Appeal variance-mining by the rich loser.** Each fresh panel ≈ an independent noisy draw; a rich loser buys extra lottery tickets while the honest winner must survive every round. | SERIOUS | Fees escalate **super-linearly + forfeited to the standing winner**; appeal must allege a **specific defect**, not re-roll; later rounds **deterministically dominate** (larger, paid, more diligent); cap rounds unless new evidence. |
| D6 | **Karma-weighted backstop is plutocratic + farmable** (= B4). | SERIOUS | (= B4). |
| D7 | **Fee/deposit asymmetry locks out the poor honest summoner** (must front 3–5% to dispute, refunded only on win). | MOD | **Both parties pre-post the dispute fee into the pot at escrow setup** — raising a dispute costs no fresh capital; refund from the loser's pre-posted stake; small victim-subsidy pool from protocol fees. |

---

## E. Bootstrap, unit economics, evidence, legal (ex-OpenBazaar founder)

| # | Attack | Sev | Fix in v0.2 |
|---|---|---|---|
| E1 | **Cold-start deadlock.** No trades → no karma → no jurors/guardians → no trades. Top-5% of 200 users = 10 people who all know each other → the 2-hop filter *empties* the pool. Seeding by fiat = a centralized launch that then entrenches genesis insiders. **This killed OpenBazaar.** | FATAL | **Admit an explicit centralized bootstrap:** founder-operated genesis arbiters, with a **block-height-triggered, published handoff** to sortition once the eligibility set exceeds a threshold (e.g. 500 karma-qualified pubkeys). **Import external nostr WoT / Bisq account-age as capped starter karma.** **Embed in a live Mostro-class exchange** so disputes are real day one. |
| E2 | **Cost stack loses to every incumbent.** 15%+15% locked + 3–5% fee + week latency vs Binance P2P (zero-fee, 15-min, staff resolution). Only users left are those banned everywhere → **adverse selection toward scammers/sanctioned actors** → high dispute rate → death spiral. | FATAL | **Karma-scaled deposits** (15% new → ~2% established → converges to centralized pricing for repeat users); **optimistic settlement** so juries fire only on the ~1–2% contested tail; **target verticals where centralized escrow is impossible** (no-KYC ramps in capital-control jurisdictions) and own the small honest TAM. |
| E3 | **Jury economics don't clear at 101 seats.** Median P2P trade $100–500; 4% fee split across 50+ coherent jurors = pennies each; **no quorum-failure path → a case with 30 acceptances hangs, funds frozen.** | SERIOUS | Value-scaled panels (D1); **explicit quorum-failure default** (timeout → cancel+refund or standing verdict); per-juror **minimum fee floor** funded by the loser; on-chain taproot (not hold-invoice) so nothing force-closes mid-dispute. |
| E4 | **Fiat-leg evidence is unfalsifiable.** No oracle into SEPA/Zelle/ACH; 101 jurors adjudicate photoshopped screenshots he-said-she-said; "split" hands a professional forger 50% at scale. | SERIOUS | **Constrain v1 to cryptographically-attestable disputes:** crypto-for-crypto swaps, **lightning-preimage proof of payment**, digital goods with **hash-committed delivery**, tracked shipping via a **signed carrier-API oracle**. A jury cannot manufacture ground truth that isn't on the wire. Reversible fiat rails wait for open-banking / TLSNotary payment attestations. |
| E5 | **Guardians = unlicensed money transmitters** (18 U.S.C. §1960; FinCEN 2019; cf. Tornado/Samourai). Top-karma pubkeys with public histories + posted bonds are **structurally identifiable**; one subpoenaed relay dedoxes the quorum. | FATAL | **Jury decides, never holds** (= C1). Party-held 2-of-2 keys keep signers out of "total independent control"; lands inside **MiCA Recital 22** fully-decentralized safe harbor. For court-enforceability of a big trade, copy the **Mexico hybrid** (human arbitrator adopts the jury output). |

*(Note 2026-10-13: the E1 fix is not in the law. Under [[ARCHITECTURE]] §0 as amended, reach starts from
each reader's own dealings, so nothing is seeded at launch, and the genesis open problem retired
([[DECISIONS]] 2026-10-13). How many keys qualify for a panel once reach is fixed is open.)*

---

## Residual risks that survive every fix (state them honestly in public)

1. **Bribery of the initial signup key** (MACI's own residual): a juror can register with a briber-controlled/enclave-generated key that key-change can't repair. No known full fix.
2. **Off-protocol coordination:** anonymous jurors can still meet on nostr DMs; peer-prediction guarantees *degrade* under side channels — the mechanism-design literature proves **no dominant truthful equilibrium exists** when agents coordinate off-protocol. Defense-in-depth is the ceiling.
3. **No empirical evidence** that Schelling juries converge to truth at *high* stakes; the only high-stakes system tested (UMA) failed and recentralized. → **Cap escrow value low, raise slowly, publish accuracy stats.**
4. **The subjective backstop is capturable in principle** by an adversary who has already out-bought the entire web of trust — the same attack reputation systems make maximally expensive, but not impossible. The no-token "social fork" (client-side repudiation of a corrupted lineage) is a *coordination hope*, not a cryptographic guarantee.

**Bottom line:** v0 promised "unstoppable like Bitcoin." The evidence supports a weaker, honest claim — **"harder to capture than any existing court, and the first with no single party to bribe, subpoena, or switch off"** — *only if* every fix above ships and escrow value stays bounded while the mechanism is proven in simulation and live low-stakes operation.
