# Designated showing

**Status: candidate, not law** (Niko, 2026-10-12). Part of the [[receipt]] candidate; [[OPEN-PROBLEMS]]
"Rings of keys"; [[ARCHITECTURE]] §6.15; [[ARTICLE]] §6 "Reading from the reader's side".

**The gap.** Anyone holding a signature and the public key can check it. A receipt shown to one reader can
be handed on, so "shows to whom it chooses" ([[DECISIONS]] 2026-10-06) would hold for the first showing only.

**The proof.** The holder proves that he has the counterparty's signature on the receipt, or that he knows
the private half of the reader's key. Jakobsson, Sako and Impagliazzo (EUROCRYPT 1996, LNCS p.144):
"Instead of proving Θ, Alice will prove the statement 'Either Θ is true, or I am Bob.'" The reader knows the
holder has the signature; a copy he passes on proves nothing, since he could have made it himself.

- **Possession first.** The reader signs a fresh challenge with the named key before the proof (JSI §7,
  p.151: "Bob has to prove knowledge of Φ_Bob to Alice").
- **Encrypted, unsigned.** The proof travels encrypted to the reader and unsigned by the holder, so no third
  party can tell who made it (JSI appendix, p.154: "transcripts can be probabilistically encrypted using
  the public key of the intended verifier").
- **Made from a signature.** Any holder of a signature can make the proof without the signer: universal
  designated-verifier signatures (Steinfeld, Bull, Wang, Pieprzyk, ASIACRYPT 2003). The Schnorr form
  (Steinfeld, Wang, Pieprzyk, PKC 2004) fits Schnorr keys; whether it runs unchanged on BIP-340 x-only keys
  is unchecked.
- **Dealing id.** A fingerprint of fresh values both keys give at opening, after Bednar's session id (guide
  §7.2: `sid = SHA256(nonce_c || nonce_n || SHA256(reservation_release_id))`).

**The proof over receipts hides both sides.** It needs both sides' counterparties, so the key and the reader
compute it together, each side entering its receipts hidden. Receipts go into every reading, so it must
leak nothing on abort and open nothing afterward. Bednar accepts at most log2 5 ≈ 2.3 bits per session
(paper §5 risk 3, §9) because those bits are "about values drawn fresh for that one session and thrown
away" (article, 12 Oct 2026).
Huang, Katz and Evans (IEEE S&P 2012, §IV.A): "it is unwise to execute a secure computation many times
since each execution leaks some information", and "an attacker can alter its own inputs to probe the
victim's private inputs". So a reader can still learn which of his own counterparties a key dealt with by
choosing what he enters (Guo et al., USENIX Security 2022). Open.

**Limits.** The counterparty holds the same receipt. A reader can repeat what he learned on his word. A
reader key that others hold with him, jointly or in hardware they trust, convinces them too; JSI close
that with a certification agency, and Nown keys have none. An application that reads for many users is
taken at its word.

**Credit.** Juraj Bednar: the line between a receipt and a proof ("A receipt is N's signed statement, not a
proof to outsiders", paper §2), proofs that "convince the other person in the session and nobody else"
(article, 12 Oct 2026), the two-sided session id, inputs never reused. Mechanism: Jakobsson, Sako,
Impagliazzo 1996; Steinfeld et al. 2003, 2004. Leakage and probing: Huang, Katz, Evans 2012. Article
references 18 to 22.

Neighbors: [[receipt]] · [[relayed-exhibit]] · [[application-layer]] · [[MASTER-DESIGN]]
