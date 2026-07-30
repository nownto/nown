> **Reconciled 2026-07-26 to the current protocol (second pass).** A quorum is a panel of anonymous high-karma stewards, **called** for one case. Each posts a **separate bond** to accept a seat, **commits** a ballot for one of the outcomes agreed before the dealing and **reveals** it after the deadline. The majority answer is the verdict, and it is final. **Panel size is public**; who holds the seats is not. **The panel is one side of a dealing**, and a majority of the registered one-time keys signs the settlement: matching returns the bond and pays a **fixed bounty**, missing or staying silent **forfeits the bond to the parties**. The quorum decides the outcome but **never takes custody of the funds**, and the seat **writes nothing to a steward's key**. Collusion is not detected, it is priced out. ([[ARCHITECTURE]] §0.)

A quorum **seat is a dealing** (§4): the steward opens it by posting the bond, knowing both endings, and it
settles in **money alone**. See [[voting]] · [[consent-and-consequence]].

See also [[steward]] · [[oracle]] · [[sortition]] · [[escrow]] · [[block-time]]

---

# Quorum

One of the two oracles ([[oracle]]), the one **called** for a dispute or to ratify a fact two parties
cannot settle between themselves. A panel of [[steward]]s of high standing, called for the one case from
the roster by [[sortition]], anonymous to the traders and to each other. It holds all power within the
case, and no appeal sits above it.

**A plain majority-vote guessing game, nothing more.** Each steward reads the same file and answers in
private which of the two pre-agreed outcomes the case falls to, and the answer that carries is the one
most of them give. The panel does not find truth; it converges on the evidence, because strangers apart
from one another, unable to coordinate, each answer what they expect the others to answer, which on clear
evidence is what the evidence shows. Ballots are **committed, then revealed after the deadline**, so no
one can read a running count and copy it, and a seat that does not reveal inside the window forfeits
exactly as a wrong one does. A seated steward has n blocks to answer or forfeit, counted from the moment
the panel fills.

**Panel size is public, deliberately** (Niko, 2026-07-26, second pass: *"for now we keep quorum size
visible public information and later consider if it is a problem to be solved"*). Seats are taken in the
open, by a public bond and a public tagged registration, so the count is public as they fill: every node
compares those tags to refuse a second seat from one key, and the panel minimum has to be checkable by
everyone or the ballot clock cannot start. It is also load-bearing, because the settlement below needs the
panel's side to be a defined set of keys and there is no defined set without a number. **What is hidden is
WHO holds the seats.** A steward cannot tell which keys sit beside him, so he cannot coordinate; an
attacker cannot find them, so he cannot buy them. The choice is open to revisit in a network that exists
([[ARTICLE]] §9).

**Settlement: the panel is ONE SIDE of a dealing** (Niko, 2026-07-26, his construction; it closed the last
open piece of the quorum). Every registration carries a one-time key.The verdict is the majority of the OPENED ballots, never of the seats: an empty seat is not a vote for
anything. The panel is odd so a majority always exists, and an even count sets one ballot aside at random,
drawn by the same function that chose the panel.What they sign is not open to them: one settlement follows deterministically from the verdict and
from figures fixed before the ballots opened, and a conforming client signs that one. A missing signature cannot stall anything, because it was never needed. No
covenant, no custodian, and no oracle attesting the verdict to the rail.

**Capture is priced over the answering population.** The pool a panel is called from is the **roster**,
the keys above the standing bar less the two parties, and never "the network". Seats are voluntary, so
what matters is the share of the keys that actually answer. For a panel of n seats, an attacker holding a
share p of the answering population, and a tolerated failure probability e, the bound is
**n >= ln(1/e) / (2(1/2 - p)^2)**. Panel size grows with the network and with the weight of what is
arbitrated; a stalled count grows the panel to the limit, and past the limit the dealing resolves to the
**timeout outcome it fixed at creation**, every bond returns, and no bounty is paid.

It never holds funds ([[escrow]]). Its ruling adds karma to the key ruled correct, writes a permanent mark
and a deduction on the key ruled incorrect, and moves the money the two of them set aside along the path
they pre-signed ([[karma-flow]] §3). The same panel that settles a money dispute can ratify a contract, a
delivery, a translation, or a marriage.

Supersedes the old sealed-tally / peer-prediction / correlated-error machinery (assistant overcomplication, cut 2026-07-21; see [[GUARDRAILS]], [[PIPELINE]] PAST). Related: [[karma-flow]] · [[steward]] · [[sortition]] · [[voting]] · [[deadline]] · [[escrow]] · [[GUARDRAILS]] · [[SPEC]] · [[MASTER-DESIGN]]

**The quorum is a cooperative** (Niko, 2026-07-28). The oracle is all stewards together, and that one side
makes a dealing with EACH steward separately, so every steward deals with a part of himself, one share in
the total size of the quorum, as a member deals with the cooperative he belongs to. There are as many
dealings as there are seats; each has its two outcomes fixed when its steward bonds, and each resolves on
its own against the same verdict. There is no joint pot, no threshold, and nothing signed at settlement.
