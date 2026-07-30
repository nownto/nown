> **Reconciled 2026-07-26 to the current protocol.** **The term is PULSE TIME** (Niko, 2026-07-26,
> second pass), never "the pulse clock" and never "block time". The filename stays `pulse-clock.md` so
> no wikilink breaks; the note and every live surface say pulse time.

# Pulse time

Nown's own clock, and the one thing about time the protocol does not yet have. [[block-time]] is the
borrowed measure it runs on meanwhile: bitcoin's clock, kept by globally verified proof of work on a
network Nown does not govern. There is no other block time, and pulse time is never called one.

Direction approved (Niko, 2026-07-23): Nown keeps time from its own pulse, so no outside network is
trusted and a global quiet slows every clock equally. The tick is the record's next committed
fingerprint; a verifiable delay function between fingerprints makes each tick cost real,
unparallelizable time; the tick is weighted by the karma of the keys dealing in it.

Gaming analysis: spam from empty keys moves nothing, because an empty key confers nothing on a
counterparty and adds nothing to a tick; a whale hurrying the clock erodes his own [[karma-dot]] along
with everyone else's, and every dealing he opens exposes him to a mark and a deduction if it is ruled
against him; no individual can slow the clock, only the whole network going quiet can, and a frozen clock
on a dead network is the correct reading. The weighting is not sufficient on its own: one man holding two
high-karma keys can deal them against each other and attest each correct, forever, at no cost. Pricing
that is part of what is open.

Two-phase bootstrap approved (2026-07-23): the borrowed tick from day one, pulse time in shadow from
genesis, deterministic saturation switchover read from the record itself, one-way with block time kept as
a passive checkpoint, community-revisable. OPEN ([[ARCHITECTURE]] §6.7, [[OPEN-PROBLEMS]] "Pulse time"):
thresholds, the exact pulse function, VDF calibration, node interaction. Dissected in [[ARTICLE]] §11.

Neighbors: [[block-time]] · [[the-record]] · [[node]] · [[karma-dot]]
