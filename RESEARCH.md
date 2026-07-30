# Prior Art & Research Digest — Universal Arbitration Protocol

**Compiled 2026-07-14.** Source of record for the whitepaper and dev plan. 11 research areas, ~90 primary sources. Every claim below is attributable; URLs live in the per-area source lists at the end of each section.

---

## 0. The one-sentence state of the art

**Nobody has decentralized dispute *adjudication*.** Every P2P market — dead or alive — pushed trust to an edge but kept one trusted human or company as the judge. Token-courts (Kleros) made the judge a plutocracy. That residue is exactly the gap this protocol targets, and the research says it is attackable but not obviously closable — the honest framing is *defense-in-depth against a well-funded adversary*, not "unstoppable like Bitcoin."

---

## 1. Decentralized courts (Kleros, Aragon, Celeste, Jur)

- **Kleros is the only survivor, and it's thin.** ~1,500+ cumulative disputes by 2023; 2025-26 growth is niche (curation registries, an Argentine fintech chargeback pilot ~120 cases, small municipal pilots in Mendoza/Junín). Mechanism works; *demand* is the binding constraint.
- **Mechanics:** stake PNK → drawn ∝ stake → commit-reveal vote → incoherent (minority) stakes redistributed to coherent (majority) → appeal roughly doubles the jury (2N+1) at escalating fees. Min jury 3.
- **Kleros v2** (Arbitrum beta since Nov 2024, core contracts still in review April 2026): adds Shutter threshold-encrypted votes, Chainlink RNG for drawing, modular "dispute kits," Vea cross-chain bridge. Not yet the production court in mid-2026.
- **Aragon Court = the canonical failure and the strongest "no token" evidence.** Its work-token ANJ secured the court at only ~$6M vs ANT's ~$125M, making the court ~20× cheaper to attack than the org; ANJ was merged back into ANT in 2021, product renamed, all front-ends sunset **Dec 1 2024**, repo archived May 2025. *Security came from value-at-stake, not the token per se.*
- **Celeste** (1Hive, BrightID-gated Aragon fork) survives only as one DAO's internal funding-dispute appendage. **Jur** raised a 2018 ICO, got no caseload, pivoted to "network states," went quiet.
- **Academic critique (Frontiers 2023; Ohio St. J. Disp. Resol. 2022):** due-process deficit (anonymous financially-interested jurors can't be conflict-screened), financialization, and **informational cascades — coherence rewards push jurors to guess the majority, not find truth.**
- **Real-court recognition exists but only as a hybrid:** a 2021 Mexican court enforced a Kleros outcome because a *conventional human arbitrator* adopted it into a formal award (see §10).

**Design consequences:** Bundle arbitration into a trade flow that *generates disputes natively* (the one pattern that worked) — don't sell a standalone court. No-token means the security budget = jurors' bitcoin bonds; size aggregate bonds-per-case against the disputed amount or a rich counterparty profitably eats the slashing. Karma forfeiture can be a *stronger* deterrent than token loss **iff** karma gates real recurring income.

Sources: Frontiers in Blockchain (2023) survey; docs.kleros.io (PNK, parameterization); Kleros 2026 project update; kleros/kleros-attacks (p-epsilon.sol); Bergolla/Seif/Eken (2022); CoinDesk (Aragon); aragon-court repo archive.

---

## 2. P2P escrow — where each still trusts a third party

| System | Escrow | Who judges | Residual trust |
|---|---|---|---|
| **OpenBazaar** (†2021) | 2-of-3, user-picked moderator | volunteer moderator | moderator honesty + **company funding (OB1) — died when money ran out** |
| **Bisq v1** | **2-of-2, no third key** + deposits + timelocked burn-to-DAO | bonded DAO arbitrator who personally reimburses | arbitrator judgment (economic, bond-slashable) |
| **Bisq Easy** (2024) | **none** (buyer pays fiat first) | nobody; moderators can only ban | seller's *purchasable* reputation; caps $6–600 |
| **Hodl Hodl** | 2-of-3, company holds 1 key | company admins | company |
| **RoboSats** | Lightning hold-invoice | coordinator alone | coordinator = custodian + judge |
| **Peach** | 2-of-2 with Peach | Peach arbitrator; unilateral after ~30d | company |
| **LocalBitcoins** (†2023) | full custody | company | everything — **fined €500k by Finnish FSA June 2025** |

**The reusable building blocks:** Bisq's **2-of-2 multisig + both-sides security deposits + timelocked burn** gives skin-in-the-game with *no third key*. A jury verdict can *replace the bonded arbitrator* as the trigger that redirects the deposit. Mostro's evidence pattern (voluntary handover of a per-trade decryption key to the mediator; chat is tamper-evident) is directly reusable.

**The warnings:** OpenBazaar died from (a) ad-hoc moderator selection with no stake, (b) no post-trade attestation loop, (c) single-company funding. Bisq Easy proves reputation-alone caps trade size to ~$600 and that *purchasable* reputation is a sybil-cost, not trust. Timelock defaults matter enormously — every survivor has an explicit worst-case deadline and default outcome.

Sources: CMU FC'20 "Open Market or Ghost Town?"; Bisq docs & wiki; RoboSats federation.md & escrow docs; Hodl Hodl / Peach terms; The Block / Forbes (LocalBitcoins).

---

## 3. Nostr — most of the plumbing exists; the adjudication layer does not

- **Mostro** is the closest prior art: non-custodial Lightning P2P exchange over nostr, hold-invoice escrow, per-trade ephemeral keys (identity-key / trade-key split with monotonic `trade_index`), rating events (kind 38384), dispute events (kind 38386) — **but disputes are resolved by operator-whitelisted human "solvers"** (`admin-add-solver`, `admin-settle`). That admin is exactly the TTP our jury replaces. A Mostro-compatible dispute kind gives an instant user base.
- **Ready primitives to reuse, not rebuild:** NIP-69 (kind 38383 P2P orders — shared order pool across Mostro/RoboSats/lnp2pbot/Peach); NIP-99 classifieds (NIP-15 marketplace is deprecated); NIP-17/44/59 gift-wrapped metadata-hiding DMs; NIP-57 zaps + NIP-60/61 Cashu wallets/nutzaps (**"the payment is its own receipt"** — costly-signal + bond primitive).
- **Reputation today = follows-graph WoT only:** Vertex (free, open-source personalized-PageRank DVM, signed responses); WoT relays (bitvora/wot-relay admits authors within N follow-hops); nostr-wot 0–1 trust scores. An active **WoT-a-thon (Nov 2025–Apr 2026)** is building exactly this frontier.
- **What's missing (all new NIPs):** mutual (two-signature) post-trade attestation, sybil-resistant non-transferable karma, verifiable juror sampling, juror bonding/slashing, majority-coherent payout. NIP-58 badges are unstaked vanity — do not use as karma.

**Design consequence:** The protocol can be a pure *overlay* of new event kinds. Copy Mostro's key-split and evidence-disclosure verbatim. **Karma requires a persistent identity key — reputation and full privacy are in tension** (Mostro makes reputation opt-in for this reason).

Sources: mostro.network protocol docs & DeepWiki; NIP-17/44/58/59/60/61/69/99; Vertex (vertexlab.io); Nostr Compass (2026-06) status.

---

## 4. Schelling-game oracles — when does crowd-voting converge to truth?

**All descend from Vitalik's 2014 SchellingCoin: stake, commit-reveal vote, reward the median/majority, punish deviation.** Theory says truth is the focal point. Practice shows three predictable breaks:

1. **Coordinated stake / whale capture.** UMA's all-holder DVM failed *visibly at scale in 2025-26:* a whale manipulated a ~$7M Ukraine-minerals market (Mar 2025); a $60M Strategy-BTC market resolved against a documented SEC 8-K; WSJ found the 10 largest wallets cast >half the votes in most disputes and ~1-in-5 disputes had conflicted voters. UMA **retreated to 37 whitelisted proposers** (MOOv2, Nov 2025) — i.e. recentralization.
2. **Credible bribes (P+ε).** Flip the equilibrium at *zero realized cost* (see §6).
3. **Ambiguity — the dominant real-world failure, bigger than bribery.** Augur's "Invalid-market" design-flaw attacks and Polymarket's fiascos were fights over *question wording*, not vote-buying.

**The workhorse mitigations:** escalation games (Reality.eth bond-doubling; Kleros exponential appeals) that keep the expensive backstop rarely used, plus an **ultimate social backstop** (Augur's *fork* — the token splits, holders must migrate or lose everything; exercised only once, deliberately, in 8 years, as a 4-month drill in 2026). **Truthcoin/Hivemind** (Sztorc) adds SVD reputation-weighting + a labor-token holders lose if the oracle lies — never launched (needs BIP300 drivechains).

**Hard-won lessons for us:** Random small juries **dominate** all-holder voting (removes the buy-51% path — our single strongest choice). You **need an escalation ladder**, not one-shot juries. You need a mandatory **Invalid/ambiguous verdict** that refunds. **No solid empirical evidence exists that Schelling juries converge to truth at high stakes** — positive evidence is limited to low-stakes Kleros/Reality.eth. **Design assuming the mechanism only works when stakes-per-dispute are small relative to jurors' at-risk bonds+reputation, and cap escrow size accordingly.**

Sources: SchellingCoin (2014); P+ε (2015); Reality.eth whitepaper; Kleros-vs-UMA; The Defiant (2026 $60M dispute, WSJ stats); Augur fork (Lituus, 2026); Truthcoin whitepaper.

---

## 5. Reputation & web-of-trust — what actually resists sybils

**The hard theorem (Cheng & Friedman, 2005): no *symmetric* reputation function is sybilproof.** Any score computed identically for all nodes from the graph alone is inflatable by minting identities. Only **asymmetric, flow-based** metrics anchored at a trusted vantage (Advogato max-flow, personalized PageRank/TrustRank, EigenTrust's seed) can *bound* sybil gain — but they re-introduce a trust root (seed capture is the standard attack). **SybilLimit:** on a fast-mixing social graph you can bound accepted sybils to O(log n) *per attack edge* (a real human-to-attacker link) — near-optimal. **Sybil defense caps damage per compromised relationship; it never eliminates it.**

**Empirical regularities:**
- **eBay-style bilateral feedback inflates to ~99–100% positive** (retaliation fear, reciprocity) → raw scores are uninformative. eBay removed sellers' ability to negatively rate buyers.
- **#bitcoin-otc WoT: the dominant fraud was build-then-burn** — a few honest trades to accumulate rating, then exit-scam. Plus organized trolling to destroy honest users' reputations.
- **Wash trading is cheap wherever fabricated interactions pay:** ~95% of LooksRare's $18B volume was wash trades. *Any reward tied to interaction volume gets farmed unless each interaction has irreducible cost.*
- **Whitewashing is unavoidable with free pseudonyms** (Friedman-Resnick): equilibrium forces newcomers to "pay dues." Remedies = entry cost or once-per-person identity.
- **Proof-of-personhood (BrightID/PoH/Idena/Passport) is all partial and losing to deepfakes** (synthetic-identity fraud +311% YoY; deepfake fraud +2,137% since 2022). **Do not depend on it.**

**Design consequences (load-bearing):** Karma must **not** be a global symmetric score — make it subjective (computed from the counterparty's/verifier's vantage) or anchor it in **irreducible per-unit bitcoin cost** (mint karma only from mutually-attested trades with real escrow value at risk, karma ≪ value spent). Expect **build-then-burn** → karma must decay, weight recency, and **never let a short good streak unlock large one-shot extraction. Bonds — not karma — carry marginal economic security at decision time.** Attestations must be blind/simultaneous-reveal (or they inflate like eBay). Embrace "new keys pay dues." Discount stranger-negatives (griefing vector).

Sources: Cheng & Friedman (SIGCOMM 2005); EigenTrust (Kamvar 2003); Advogato (Levien); SybilLimit (Yu 2008); "Rise and Fall of Reputation in a Web of Trust: Bitcoin-OTC" (2020); Resnick/Cabral-Hortaçsu (eBay); Friedman-Resnick (2001); Chainalysis (wash trading); DeSoc/SBT (Weyl-Ohlhaver-Buterin 2022); deepfake stats 2025.

---

## 6. Collusion, bribery & vote-buying — the adversary's toolkit

- **P+ε (Buterin 2015):** attacker credibly commits (via contract) to pay P+ε to aligned voters *only if the attack fails*. Voting with the attacker becomes dominant; if all comply, **attacker pays nothing.** This is the canonical break of "majority-coherent-gets-paid."
- **Dark DAOs (Daian, Kell, Miers, Juels 2018):** trustless escrow contracts + SGX attestation enable **undetectable vote-buying cartels** with hidden membership and budget. Crucially: **commit-reveal does NOT stop it** — the briber verifies compliance at the public reveal (or demands the salt). Pseudonymity doesn't help because **users can sell access to the identity's benefits.** Conclusion: permissionless on-chain voting tends toward plutocracy *absent secret-ballot infrastructure.*
- **The engineered countermeasure — MACI:** encrypted votes + **secret key-change** so a bribed voter can visibly comply then silently re-vote → "no one but the coordinator can prove how you voted." **But it needs a trusted coordinator who can decrypt all votes**, and it doesn't stop bribery of the *initial signup key*. v3.x maintained under Privacy Stewards of Ethereum; threshold/TEE decentralization of the coordinator is roadmap, not shipped.
- **Keynesian beauty contest (the quieter killer):** coherence-paid jurors converge on the *salient/simple* answer, not truth; arbitrary conventions ("always pick C") can self-reinforce; **there is no mechanism in Kleros to verify jurors read evidence,** and the socio-legal survey found 71% of jurors are financially motivated with small stakes who skip appeals when gas > fee.
- **Buterin's prescription (On Collusion, 2019):** hard-to-transfer identity **plus** votes that are **unprovable/unrevocable.** Non-transferability alone is insufficient — you must make the *vote* unsellable, not just the identity.

**Design consequences:** Coherence-majority at N≈101 is a textbook P+ε target. Layer **all three** defenses (any one alone fails): (a) votes **unprovable** (encrypted aggregate-only tally, MACI-style — the hardest, honestly-still-open piece), (b) losing an attack **burns attacker capital** (forfeited appeal deposits), (c) a **subjective fork** as final backstop. No-token removes Kleros's fork-out-the-attacker defense → **our fork analog must be social: client-side repudiation of a corrupted attestation lineage — specify it explicitly.**

Sources: P+ε (2015); On Collusion (2019); Dark DAOs (Daian et al. 2018); MACI docs (PSE); LessWrong "Keynesian beauty contests"; Cyberjustice Lab (2022); Bergolla et al. (2022); Subjectivity/Exploitability Tradeoff (2015).

---

## 7. Mechanism design — eliciting honest judgment *without* a ground-truth oracle

This is the most important constructive section: the academic literature has mechanisms the v0 sketch didn't use.

- **Condorcet Jury Theorem requires independence + per-juror competence > ½.** Both fail when jurors share one evidence packet. **Correlated errors can *reverse* the benefit of adding jurors** — a big N is not automatically better; adding jurors to a shared bias *amplifies* it. This directly indicts "101 jurors read the same packet."
- **Bayesian Truth Serum (Prelec, Science 2004) + Robust BTS (Witkowski-Parkes 2012):** ask each juror for a verdict **AND a prediction of the vote distribution.** RBTS is **strictly incentive-compatible for every n ≥ 3, needs no known prior, payments never negative** — fits bonded juries.
- **"Surprisingly Popular" (Prelec-Seung-McCoy, Nature 2017):** pick the answer that is *more popular than predicted*. **Cuts errors 21–24% vs majority vote, and works precisely when the majority is wrong** — using only votes + vote-share predictions.
- **DMI / Correlated Agreement (Kong-Schoenebeck; Shnayder et al.):** **dominantly truthful** (truth beats any strategy regardless of others) in *multi-task* settings — requires each juror to judge **a batch of cases**, not one. This is how you kill lazy/collusive voting.
- **Fundamental limit:** all peer-prediction rewards *agreement*, not accuracy; uninformative equilibria exist and no mechanism guarantees a dominant truthful equilibrium when agents can coordinate off-protocol (nostr DMs). **Defense-in-depth is the ceiling, not a silver bullet.**
- **The Athenian Heliaia is a direct working prototype (~4th c. BCE):** odd panels of 201/401/501 (bigger stakes → bigger panel), drawn *same-day by kleroterion lottery* from ~6,000 volunteers **explicitly to defeat bribery**, secret bronze-ballot vote, **no deliberation**, paid a modest flat wage (3 obols). Modern **Flanigan et al. (Nature 2021)** give provably-fair, manipulation-robust sortition algorithms (open-source StratifySelect) for exactly "sample a representative panel from a self-selected pool."

**Design consequences (adopted into v0.2):** (1) **Value-scaled juries** (3 for small claims → larger only on appeal). (2) **BTS second question + surprisingly-popular aggregation** — the single biggest accuracy upgrade available. (3) **Multi-task/batch scoring** for dominant-truthfulness. (4) **No deliberation** (preserves independence; a chat channel recreates correlated error *and* a collusion channel). (5) **Last-moment unpredictable sortition.** (6) **Modest flat pay** — keep the big upside/downside in bond + coherence, not base fee. (7) **Stratify across independent karma clusters** to fight correlated error.

Sources: SEP "Jury Theorems"; Prelec (2004); Witkowski-Parkes (2012); Prelec-Seung-McCoy (Nature 2017); Kong (arXiv 1911.00272; JACM 2024); Shnayder et al. (EC 2016); Gao-Wright-Leyton-Brown; Wikipedia "Dikasterion"; Flanigan et al. (Nature 2021).

---

## 8. Bitcoin crypto primitives (mid-2026) — what's actually buildable

- **Threshold Schnorr is production-viable.** FROST is standardized (**RFC 9591**); audited Rust (`ZcashFoundation/frost`, NCC-audited) with a `frost-secp256k1-tr` Taproot ciphersuite; **BIP 445** assigned Jan 2026. **ROAST** (Blockstream) wraps FROST to **guarantee signing terminates even with malicious/offline signers** — essential for adversarial juries. Reported scaling: ~100-of-150 at ~1 sig/sec.
- **But a 101-juror FROST key *holding escrow* is the wrong default:** per-dispute DKG among anonymous, churning parties is the **unsolved** engineering problem (the audit covered *signing*, not adversarial 101-party DKG over nostr); key shares create long-lived liability; **withholding is an unslashable liveness fault, not provable misexecution.**
- **The right pattern — jury as verdict *oracle*, not custodian:** buyer+seller lock escrow in a **2-of-2 MuSig2 taproot** output (BIP 327, production-ready) with pre-signed CETs (payout templates) via **adaptor signatures / DLC** adapted to the jury's verdict signature. The jury is **one** FROST+ROAST threshold oracle attesting "A wins / B wins / invalid" — it **never touches funds.** (Known caveat: oracle-party collusion → mitigated by the random anonymous sampling + bonds.) **This also solves the legal problem** (§10): signers never have "total independent control."
- **Do NOT build multi-day escrow on Lightning hold-invoices:** HTLC CLTV is bounded (~2 weeks max, often far less), hold-time = dispute-time invites **channel jamming** (483-HTLC-slot limit), and RoboSats caps holds at 1–8h. Use Lightning only for short happy-path + small fidelity bonds; put disputable escrow **on-chain taproot.**
- **Randomness:** use **drand / League of Entropy** (~15-org threshold-BLS beacon, unbiasable, verifiable, every ~30s) — strictly better than Bitcoin block hashes, which a miner can bias by withholding a block (cost ≈ block subsidy ~3.125 BTC). If block-hash is used, commit the case-id to a *future* height *before* the hash is known and cap dispute value below the subsidy.
- **Covenants (CTV/CSFS):** a BIP 9 activation client is signaling (2026-03-30 → 2027-03-30, 90% threshold) but **contentious — do not build a dependency on it.** Everything above works on today's rules. If it activates, it's a v2 upgrade path (on-chain verdict verification, covenant juror-bonds).
- **Ecash bonds (Cashu):** unlinkable but **custodial** (a mint can print unbacked tokens / go offline / censor). Use only for small short-lived bonds with proof-of-reserves + force-redeem; keep real value on-chain.

Sources: RFC 9591; ZcashFoundation/frost (+PR #730); ROAST (eprint 2022/550); Spark FROST research; MuSig2 (secp256k1 PR #1479); dlcspecs MultiOracle.md; RoboSats escrow docs; Bitcoin Optech (CTV); drand.love; Bonneau et al. (eprint 2015/1015); Cashu NUT-11.

---

## 9. Funding an ownerless protocol

- **No token needed and no token wanted.** Kleros's 2018 ICO raised only ~$2.5M — *barely 2× one year of a small team's budget* — and permanently saddled the protocol with a security (plutocracy + regulatory risk).
- **The grant ecosystem funds exactly this thesis:** OpenSats moved ~$8M in 2025 (>$30M cumulative; a **>$10M Nostr Fund** seeded by Dorsey's $10M gift); Brink ran the whole Bitcoin-Core grant pipeline on ~$1.6M/yr; HRF quarterly waves ($325k–800k+); Spiral funds 30+ FTEs. **Going rate: $120k–180k per dev-year.**
- **The Fedimint/Fedi split is the template for optional commercial upside:** protocol grant-funded and ownerless; a *separate* company builds apps/clients and raises VC without touching protocol governance.
- **Audits are the big non-salary line:** Trail of Bits ~$25k/engineer-week → a serious escrow+jury audit is **$50k–150k** (possibly two).
- **A single patron can bootstrap:** Dorsey sent fiatjaf 14 BTC (~$245k) directly. **Ship the working prototype first; funding follows a demo.**

**Budget:** 3–6 devs = **$500k–1.2M/yr**; ~30 months to audited mainnet-with-caps ≈ **$1.8–2.3M** all-in. Cultivate 2–3 independent funders (concentration risk is real — Core depends on ~5 orgs). Design the protocol to **survive zero funding** (simple enough to maintain part-time).

Sources: OpenSats 2025 review; Brink 2023 report; HRF fund; Spiral; Fedi Series A; 7BlockLabs (audit costs); ICO Drops (Kleros); ChainCatcher (Core funding concentration).

---

## 10. Legal reality-check (facts only)

- **A raw crowd-jury verdict is almost certainly *not* an enforceable arbitral award** under the New York Convention: anonymous jurors (Art. V(1)(b) due process), no seat in a contracting state (Art. I), procedural-clarity gaps (Art. II). **In-protocol enforcement must come from escrow + stakes, not courts.**
- **The only real precedent is a hybrid:** the 2021 Mexico case worked because a *named human arbitrator* (with a seat) contractually adopted the Kleros output into a formal signed award. Copy that pattern only if court-enforceability is ever wanted for a large trade.
- **FinCEN (FIN-2019-G001 §4.2.2):** a multisig provider that only adds a co-signing key and **lacks "total independent control"** is **not** a money transmitter. It *becomes* one if value sits in its accounts or it has total independent control — **so a jury-controlled 5-of-9 that moves funds without the parties drifts toward §1960 transmitter status** (cf. Tornado Cash / Samourai prosecutions).
- **EU MiCA:** "custody" = *safekeeping OR controlling* keys/means-of-access (Art. 3(1)(17)) — broader than FinCEN; **Recital 22 exempts services "provided in a fully decentralised manner without any intermediary"** — but *partial* decentralization does **not** help.

**Design consequence (decisive):** **jury decides, never holds.** Party-held 2-of-2 keys + jury-as-oracle keeps signers out of "total independent control," lands inside MiCA's Recital 22 safe harbor, and removes the single biggest legal exposure. This is why the §8 architecture (oracle, not custodian) is non-negotiable.

Sources: Kleros/Kluwer (Mexico case, NY Convention); FinCEN FIN-2019-G001; MiCA Reg. (EU) 2023/1114 Art. 3(1)(17) & Recital 22; CMS (MiCA custody).

---

## 11. Name collision check

| Name | Risk | Finding |
|---|---|---|
| **Heliaia** | **LOW** ✅ | No crypto project/company/trademark. Only hit: one dormant GitHub repo. **heliaia.org/.net/.io all free** (as of 2026-07-14). `.com` freshly taken 2026-03 — act on the rest fast. |
| **Astraea** | HIGH ✗ | An existing **published decentralized-oracle protocol literally named Astraea** (IEEE 2018 — exact niche), the Astraea *Foundation for Justice* nonprofit, Astraea Earth (acquired). All domains taken. Drop. |
| **Sortis** | HIGH ✗ | Sortis Holdings/Capital (US finance firm, OTC:SOHI — adjacent commercial class) **and** Pfizer's EU trademark for atorvastatin. Only `.io` free. Drop. |

**Also:** avoid any *kleroterion/kleros*-derived name (reads as a Kleros clone). Uncollided classical backup: **Dikasteria** (`dikasteria.org` free) — the actual lot-selected Athenian jury courts. Greek-justice names are being land-grabbed right now (heliaia.com 2026-03, dikast.org 2025-07) — **secure domains before publishing.**

Sources: whois (2026-07-14); IEEE Astraea; sortis.com / EMA Sortis; Kleros branding.

---

## Cross-cutting conclusions that reshaped the design

1. **Jury = verdict oracle, never custodian.** Fixes crypto feasibility (§8), the money-transmitter problem (§10), and guardian cold-start (§2) *simultaneously*. This is the keystone correction.
2. **Bonds carry security at decision time; karma only gates eligibility.** Non-transferable karma is defeated by key-sale (§5, §6); economic security must be fresh capital sized to the disputed value.
3. **The voting game must be upgraded past naive majority-coherence:** BTS + surprisingly-popular + multi-task scoring + no-deliberation + Invalid verdict (§4, §7). Naive coherence is a beauty contest that makes fraud +EV.
4. **Escalation ladder + explicit social backstop, not one-shot juries** (§4, §6).
5. **drand for randomness, on-chain taproot for disputable escrow, MuSig2+DLC for verdict execution** (§8).
6. **Constrain v1 to cryptographically-attestable disputes; karma-scaled deposits; embed in a live nostr exchange** to beat cold-start and evidence-forgery (§2, §3).
7. **No token, grant-funded, ~$2M/30mo. Name it Heliaia** (§9, §11).
