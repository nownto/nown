# Relayed exhibit

**Status: candidate, reference-client feature, application layer** (Niko, 2026-10-12). [[ARTICLE]] §13, the
reference-client bullets "Attests" and "Disputes". The protocol reads none of it. The exhibit is one more
optional item in the evidence package ([[case-file]]), judged like any other ([[ARCHITECTURE]] §2: no fraud
detector; Q10: no "checkable-only" gate).

**The use.** Where the fact a dealing turns on sits on a web server (a bank transfer, a courier scan, an
order page), one side fetches the page through the other, best at the moment he pays.
1. The fetcher hands the counterparty the handshake keys; he checks the server's certificate himself.
2. He relays bytes he cannot read and signs the fingerprints of every byte he relayed, under the key he
   dealt with.
3. The fetcher hands over the server's application key; the counterparty reads the page and attests from
   what he saw. The dealing can close here, through the parties' own oracle.
4. If the dealing goes to a panel, the page, the signature and the response key go in the evidence
   package. Each steward checks them offline: one signature, the fingerprints, a certificate chain, one
   decryption. The request carrying the fetcher's login stays hidden, since in TLS 1.3 the request and
   response keys are siblings and neither yields the other.

**Why the counterparty.** TLS protects each direction with a symmetric key, so the client alone can always
forge a transcript (TLSNotary FAQ: "can trivially generate fake transcripts locally"). An exhibit convinces
a stranger only through a second party who was in the session. In a dispute the counterparty is the one
second party whose help would be help against himself. Forging the exhibit takes his help, and two keys that
agree close by attestation and bring no case.

**Limits.** The fetcher must have no way to inject packets on the counterparty's line (TLSNotary's proxy
mode "trades the MPC step for a network-path security assumption"). The WebPKI can misissue. A session
token in the response is exposed unless the fetcher logs out first. The server sees the relay's address and
can block it (Smidt, same thread: "the bank can ban escrow's IP"). A relayed page can load images from the
server that sent it, and that server may be a party's. A steward's client shows the package in a viewer
with no network access. It follows no link and loads no resource the package names ([[case-file]]).

**The HTTP check.** Luo, Jia, Shen and Kate (AFT 2025) prove proxying secure for a fixed, polynomial-size set
of response prefixes. Accept Date as the first or second header, with any header before it taken from a
short fixed list such as Server. nginx writes Server before Date (ngx_http_header_filter_module.c), and Luo
et al. note "both Apache and Nginx ... have Server and Date as the first two response headers". A rule that
demands Date first rejects every page nginx serves with its own Server line.

**Credit.** Dan Smidt, TLSNotary (bitcointalk, April 2013): a proxy collects the encrypted dumps of the
payer's bank session, and in a dispute the payer hands the escrow agent the key. The counterparty as the
relay is Smidt's too (same thread, 27 May 2013: "the gateway user should be the beneficiary of the payment.
(The beneficiary has no interest to defraud himself)"; waxwing, 29 May 2013: "full credit to dansmith for
it"). Juraj Bednar's paper (commit aeef996, §2, §4.1, §4.7, §5 risk 9) is the source this note was built
from: a TLS 1.3 relay that verifies the handshake and signs fingerprints of every relayed byte, and who can
forge what. Opening only the server's write key is earlier, in Luo, Jia, Shen and Kate (AFT 2025, §4: "client
P opens the response m and the server write key/IV pair (SWKi, SWIVi) to verifier V"). Also DECO (Zhang,
Maram, Malvai, Goldfeder, Juels, ACM CCS 2020; proxy mode, arXiv 1909.00938 App. C.4) and ORIGO (Ernstberger,
Lauinger, Wu, Gervais, Steinhorst, PoPETs 2025). Article references 19 and 23. Credit corrected 2026-10-13
(Niko's click): the counterparty as the relay had been called Nown's own step, and the server-key-only
disclosure had been credited to Bednar.

Neighbors: [[case-file]] · [[application-layer]] · [[designated-showing]] · [[MASTER-DESIGN]]
