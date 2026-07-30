# Verified primary sources — Nown WP + article (2026-07-20)

Every reference checked against a primary/authoritative source (source-hunter). Chicago style.
For Niko's direction; NOT yet applied to the papers. Companion to [[DEBATE-TEST-AUDIT-WP]].

## Whitepaper references — verdicts

| # | Status | Canonical citation |
|---|---|---|
| 1 Douceur, Sybil Attack | ✓ correct | John R. Douceur, "The Sybil Attack," in *Peer-to-Peer Systems (IPTPS 2002)*, LNCS 2429 (Springer, 2002), 251–260. |
| 2 Friedman & Resnick | ✓ correct | Eric J. Friedman and Paul Resnick, "The Social Cost of Cheap Pseudonyms," *J. Economics & Management Strategy* 10, no. 2 (2001): 173–199. |
| 3 Micali, Rabin, Vadhan (VRF) | ✓ correct | Silvio Micali, Michael O. Rabin, Salil P. Vadhan, "Verifiable Random Functions," *FOCS '99* (IEEE, 1999), 120–130. |
| 4 Boneh, Bonneau, Bünz, Fisch (VDF) | ✓ correct | Dan Boneh, Joseph Bonneau, Benedikt Bünz, Ben Fisch, "Verifiable Delay Functions," *CRYPTO 2018*, LNCS 10991 (Springer, 2018), 757–788. (ePrint 2018/601.) |
| 5 Shnayder et al. (peer prediction) | ✓ correct, IS the CA source | Victor Shnayder, Arpit Agarwal, Rafael Frongillo, David C. Parkes, "Informed Truthfulness in Multi-Task Peer Prediction," *EC '16* (ACM, 2016), 179–196. |
| **6 (current: "A. Kate, Y. Huang…")** | ✗ **FABRICATED — no such paper** | REPLACE with the pair: Chelsea Komlo and Ian Goldberg, "FROST: Flexible Round-Optimized Schnorr Threshold Signatures," *SAC 2020*, LNCS 12804 (Springer, 2021), 34–65; AND Rosario Gennaro, Stanislaw Jarecki, Hugo Krawczyk, Tal Rabin, "Secure Distributed Key Generation for Discrete-Log Based Cryptosystems," *EUROCRYPT '99*, LNCS 1592 (Springer, 1999), 295–310 (J. Cryptology 20, no. 1 (2007): 51–83). FROST = threshold signing; Gennaro et al. = the DKG that makes the per-case key "born split". |
| 7 Dryja (DLC) | ✓ correct (self-published) | Thaddeus Dryja, "Discreet Log Contracts," MIT DCI, 2017 (Scaling Bitcoin Stanford). Cite as manuscript. |
| 8 Mises, Human Action | ✓ correct | Ludwig von Mises, *Human Action: A Treatise on Economics* (New Haven: Yale University Press, 1949); Scholar's Edition (Mises Institute, 1998). |
| 9 Hughes, Cypherpunk's Manifesto | ✓ correct (self-published) | Eric Hughes, "A Cypherpunk's Manifesto," 9 March 1993, activism.net. |
| **10 Dover, Chronicle** | ✓ **REAL** / ⚠ web project + NIKO'S CALL | Luka Dover, *Chronicle: An Open Protocol for Public Trust and Accountability on the Web*, Cartographers Guild, https://chronicle-network.org/ (MIT). Live web project, cite by URL + date-accessed, NOT as academic literature. **Strikingly close to Nown's own design (costly signed trust events, batched, Bitcoin-anchored) — Niko to confirm the intended relationship (prior art / inspiration / sibling) and that citing it is desired.** |

## Article extra references

- **11 Groth & Kohlweiss** ✓ — Jens Groth, Markulf Kohlweiss, "One-Out-of-Many Proofs: Or How to Leak a Secret and Spend a Coin," *EUROCRYPT 2015*, LNCS 9057 (Springer, 2015), 253–280.
- **12 Prelec, Seung, McCoy** ✓ *for surprisingly-popular ONLY* — Dražen Prelec, H. Sebastian Seung, John McCoy, "A Solution to the Single-Question Crowd Wisdom Problem," *Nature* 541 (2017): 532–535. ⚠ MISMATCH if ever cited for the batch peer-prediction score — that is Shnayder et al. (#5). Check in-text usage.

## Uncited primitives — canonical sources now available to add

- **Adaptor signatures (formal):** Lukas Aumayr et al., "Generalized Channels from Limited Blockchain Scripts and Adaptor Signatures," *ASIACRYPT 2021*, LNCS 13092 (Springer, 2021), 635–664. (Poelstra's scriptless scripts = origin, non-peer-reviewed.)
- **Homomorphic ElGamal tally:** Ronald Cramer, Rosario Gennaro, Berry Schoenmakers, "A Secure and Optimally Efficient Multi-Authority Election Scheme," *EUROCRYPT '97*, LNCS 1233 (Springer, 1997), 103–118.
- **Menger, origin of money:** Carl Menger, "On the Origin of Money" (singular), trans. C. A. Foley, *The Economic Journal* 2, no. 6 (1892): 239–255; and *Principles of Economics* (1871; Free Press trans. 1950).
- **Hoppe, argumentation ethics:** Hans-Hermann Hoppe, *A Theory of Socialism and Capitalism* (Kluwer, 1989), ch. 7; and *The Economics and Ethics of Private Property* (Kluwer, 1993).

## Action flags
1. **Fix #6 (fabricated)** — unambiguous; the FROST + Gennaro pair is the correct canon.
2. **#10 Dover/Chronicle — Niko's call** on the relationship and whether/how to cite (real, but a sibling design).
3. **Check article #12 Prelec usage** — must not stand in for the batch score.
4. Mark self-published sources (Dryja, Hughes, Dover) as manuscript/web in the reference style.
