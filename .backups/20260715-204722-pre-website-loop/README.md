# Resolv — Universal Arbitration Protocol

A research project: **decentralized dispute resolution with no owner, no token, and no trusted third party.** Reputation from trade, disputes judged by a random anonymous bonded jury acting as a verdict *oracle* (never a custodian), escrow held only by the two traders. Justice that needs no state — promising only what the evidence supports.

Started 2026-07-14 by Niko.

## Documents (read in this order)

| File | What it is |
|---|---|
| **[WHITEPAPER.md](WHITEPAPER.md)** | The idea, publishable — problem, solution, reasoning, honest limits. Start here. |
| **[RESEARCH.md](RESEARCH.md)** | Prior-art digest: 11 areas, ~90 sources (Kleros, Bisq, Mostro, nostr, FROST, mechanism design, funding, legal, naming). |
| **[ATTACKS.md](ATTACKS.md)** | Red-team threat model — every v0 mechanism broken by a 5-lens adversarial panel, each mapped to its fix. |
| **[DEVPLAN.md](DEVPLAN.md)** | Build plan: 4 phases, ~30 months, ~$2M, grant-funded. No earning model (by design). |
| **[NAMING.md](NAMING.md)** | Name decision — **Resolv** (working name → openresolv.com); rationale, alternatives checked, and known same-name projects. |
| **[LINEAGE.md](LINEAGE.md)** | Provenance — Resolv is the hardened justice layer of Niko's ~2018 **Weconomy** protocol (Karma · Quorum · Personal Responsibility); what carried, what got fixed, what Weconomy still adds. |

## The one-paragraph version

Every market resolves disputes with a trusted judge — a platform, an escrow company, or a token-holding majority — and that judge can be censored, bribed, subpoenaed, or shut down. Resolv replaces the judge with a **random anonymous jury** sampled by public randomness (drand) from **high-karma peers** (reputation earned from settled trades, used *only* to decide who may judge). Jurors post **fresh bitcoin bonds** sized to the dispute, vote by **encrypted aggregate-only ballot** scored with a **truth-serum rule** that beats majority vote exactly when the majority is wrong, and output **one threshold signature** that completes a payout from an escrow **only the two traders control**. The jury attests; it never holds the money — which is what makes it buildable on today's Bitcoin *and* keeps everyone out of money-transmitter law. No token, no company: any owner could sell the court, so there is none.

## Honest status

This is a **design and research draft, not running code.** The whitepaper (§12) and threat model state the open problems plainly: bribery of a juror's signup key, off-protocol collusion, no empirical proof that crowd-juries converge to truth at high stakes, and a social (not cryptographic) ultimate backstop. The claim is **not** "unstoppable like Bitcoin" — it is "the first dispute system with no single party to bribe, subpoena, or switch off, whose capture cost can exceed the value it secures, for bounded-value trades."

## Provenance

Built from a 16-agent research + adversarial-review workflow (11 prior-art researchers, 5 red-team lenses) on 2026-07-14; the v0.1 design sketch was rewritten to v0.2 after the review found fatal flaws in every original mechanism.
