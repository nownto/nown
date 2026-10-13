# Key recovery

**Status: a v0.4 design (2026-07-16), absent from [[ARCHITECTURE]] §0 and from both papers** (noted
2026-10-13). §0: "A key lost is gone, and no party exists that could restore it", and "A sale hands over
control and cannot take control back from the seller." The record "holds marks down and seals. Nothing
else, ever." So the successor signature, the recovery commitment and the discontinuity marker below have
no place on it as written. Open ([[DECISIONS]] 2026-10-13): how a key's receipts pass with its private
half on a sale, and what a seller who kept copies can still show ([[key]]).

*The v0.4 text, kept as history:* An owner may retire a key by signing a successor (effective after a public delay) or register a hidden recovery-key commitment: on compromise, the revealed recovery key displaces the working key, older commitment winning. The commitment moves only under the recovery key itself, so buying a key without its recovery lineage buys nothing. Every discontinuity stamps a visible marker on the record. Lost keys mean a fresh start; nobody can restore a key for you.

Related: [[key]] · [[receipt]] · [[sovereignty]] · [[social-fork]] · [[karma-flow]] · [[SPEC]] · [[MASTER-DESIGN]]
