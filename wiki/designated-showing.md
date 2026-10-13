# Designated showing

**Status: candidate, not law** (Niko, 2026-10-12). The receipt it shows is law: since 2026-10-13
[[ARCHITECTURE]] §0 says a ruling for a key leaves it a [[receipt]], signed by a counterparty who is not
that key, which the key carries and shows to whom it chooses. This candidate is how the key shows it.
[[OPEN-PROBLEMS]] "Rings of keys"; [[ARCHITECTURE]] §6.15; [[ARTICLE]] §6 "Reading from the reader's side".

**The gap.** Anyone holding a signature and the public key can check it. A receipt shown to one reader can
be handed on, so "shows to whom it chooses" ([[ARCHITECTURE]] §0, from [[DECISIONS]] 2026-10-06) would hold
for the first showing only.

**The proof.** The holder proves that he has the counterparty's signature on the receipt, or that he knows
the private half of the reader's key. Jakobsson, Sako and Impagliazzo (EUROCRYPT 1996, LNCS p.144):
"Instead of proving Θ, Alice will prove the statement 'Either Θ is true, or I am Bob.'" The reader knows the
holder has the signature; a copy he passes on proves nothing, since he could have made it himself.

- **Possession first.** The reader signs a fresh challenge with the named key before the proof (JSI §7,
  p.151: "Bob has to prove knowledge of Φ_Bob to Alice").
- **A prefix on every signed message.** No format is fixed for what a key signs, so a signature on a
  challenge is also a signature on any receipt, dealing or seal whose signed bytes match it. An employer
  who writes the candidate's "fresh message" ([[ARTICLE]] §13) can send the hash of a seal on the
  candidate's key, or of a dealing's terms in the candidate's name, and the candidate signs it with the
  key that clears the bar. The seal lands without his consent ([[ARCHITECTURE]] §0, Consent and
  consequence), and the dealing can end in a panel ruling against him. The holder has the same lever over
  the reader: nothing limits what the challenge may be, and the 2026-10-12 draft has the holder write it
  ("He signs the holder's fresh challenge with it first",
  `archive/2026-10-12-juraj-routstr/workflow-result.json`). Signed with a key the next reader's dealings
  reach, the challenge becomes a receipt that reader credits, for a dealing that never happened, and each
  reading hands the holder one more; signed with a fresh key, it is worth nothing. HAC Remark 10.40,
  p.418: "If B challenges A with r_B = h(x), A's response to this authentication request may (unwittingly)
  provide to B its RSA signature on the hash value of the (unknown to A) message x." So every message a
  key signs begins with a prefix naming its kind: the challenge, the hiring proof, a dealing's terms, a
  closing, a receipt, a seal and its countersignature, the fingerprints a [[relayed-exhibit]] signs. A
  prefix on one kind alone leaves it open while what a receipt holds is open, since the holder can write a
  receipt that begins with the challenge's prefix. The answer is a signature the reader computes himself:
  in a Schnorr identification run the holder picks the challenge number, and "the zero knowledge protocol
  can be used as an oracle to generate signatures" (Anderson and Needham, CRYPTO '95, §3, after Landrock).
  Their Principle 3: "Be careful when signing or decrypting data that you never let yourself be used as an
  oracle by your opponent"; their fix includes "explicit typing of nonces". Kelsey, Schneier and Wagner
  name the chosen protocol attack (Security Protocols 1997, LNCS 1361, pp.91-104) and give the rule
  (preprint p.11): "every time some key is used, there must be a cryptographic binding between the message
  produced and the unique identifier of that message". BIP-340 (Wuille, Nick, Ruffing), Domain Separation:
  "applications should ensure that a signed application message intended for one context is never deemed
  valid in a different context", "typically realized by partitioning the message space".
- **Encrypted, unsigned.** The proof travels encrypted to the reader and unsigned by the holder, so no third
  party can tell who made it (JSI appendix, p.154: "transcripts can be probabilistically encrypted using
  the public key of the intended verifier").
- **Made from a signature.** Any holder of a signature can make the proof without the signer: universal
  designated-verifier signatures (Steinfeld, Bull, Wang, Pieprzyk, ASIACRYPT 2003). The Schnorr form
  (Steinfeld, Wang, Pieprzyk, PKC 2004) fits Schnorr keys; whether it runs unchanged on BIP-340 x-only keys
  is unchecked.
- **Dealing id.** A fingerprint of fresh values both keys give at opening (candidate, Niko 2026-10-12),
  after Bednar's session id (guide §7.2: `sid = SHA256(nonce_c || nonce_n || SHA256(reservation_release_id))`).

**The proof over receipts hides both sides.** It needs both sides' counterparties, so the key and the reader
compute it together, each side entering its receipts hidden. Receipts go into every reading, so it must
leak nothing on abort and open nothing afterward. Bednar accepts at most log2 6 ≈ 2.6 bits per session
(paper §5 risk 3, §9, since his commit 4650083; log2 5 ≈ 2.3 at commit aeef996, in his article of 12 Oct
and in guide §8.5) because those bits are "about values drawn fresh for that one session and thrown away"
(article, 12 Oct 2026).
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
(article, 12 Oct 2026), the two-sided session id, inputs never reused. Guide: J. Bednar, AI assisted. How
routstr confidential mode works: A programmer's guide to protocol v2. PDF, 10 October 2026.
https://juraj.bednar.io/wp-content/uploads/2026/10/routstr-confidential-for-programmers.pdf. Mechanism: Jakobsson, Sako,
Impagliazzo 1996; Steinfeld et al. 2003, 2004. Leakage and probing: Huang, Katz, Evans 2012. A prefix per
kind of signed message: Anderson and Needham 1995 (Principle 3, explicit typing); Kelsey, Schneier, Wagner
1997 (the chosen protocol attack, the identifier rule); BIP-340 (Wuille, Nick, Ruffing) for Schnorr keys.
A hash sent as the challenge: Menezes, van Oorschot, Vanstone, HAC Remark 10.40. An identification run as
a signing oracle: P. Landrock (Cambridge Protocols Workshop, 1995), via Anderson and Needham. Article
references 17 to 21, 23 and 24.

Neighbors: [[receipt]] · [[relayed-exhibit]] · [[application-layer]] · [[MASTER-DESIGN]]
