> **Reconciled 2026-07-26 to the current protocol (second pass).**

# Voting

How a quorum decides without any steward ever being visible. The hard rule ([[ARCHITECTURE]] §4, Niko
2026-07-23): nothing about a steward is identifiable, in any context, or the panel of strangers is theatre.**The count of seats is public, the holders are not** (Niko, 2026-07-26, second pass). Registration is a
public bond and a public tagged signature, every node compares tags to refuse a second seat from one key,
and the panel minimum has to be checkable or the ballot clock cannot start, so the number was never
hideable for free. It is also load-bearing: the settlement below rests on a majority of a defined set of
keys, and there is no defined set without a number. Anonymity lives entirely in WHO sits, which is the
half that keeps a briber, or another steward, from finding a seated key. A promise posted where every
seat sees it needs no finding ([[quorum]], "Bribing a panel").

The CALL precedes the dispute (2026-07-23): stewards commit bonds against the preview, the dispute opens
only at the panel minimum, and a lapsed call resolves the dealing to the **timeout outcome it fixed at
creation**. There is no "unresolved" record state; the parties chose at creation which way a silent
deadline falls, and it falls that way.

The **arbitration fee is posted at creation** by whoever opened the dealing; unused it returns, used it
pays the panel, and in the reference two-of-two [[escrow]] the ruled path reimburses it from the loser's
deposit once both traders sign that path. Small-stake disputes may
find no panel, which is accepted openly.If the count is even, ONE BALLOT IS SET ASIDE AT RANDOM, drawn by the same function that chose the panel, and that steward’s bond returns. The minimum panel derives from the
case's weight and from the capture bound ([[quorum]]).

**A seat is a dealing that settles in money alone**: bond back plus a **fixed bounty** for matching the
majority, bond **forfeited to the seats that matched** for a wrong ballot or a silence, and a seated steward has n
blocks to answer or forfeit. Nothing is written to the steward's key
([[consent-and-consequence]]).

**The panel is ONE side of that dealing, and that is what settles the bond** (Niko, 2026-07-26, second
pass; [[ARCHITECTURE]] §0 Quorums (9), which CLOSES §6.11).The verdict is the majority of the OPENED ballots, never of the seats: an empty seat is not a vote for
anything. The panel is odd so a majority always exists, and an even count sets one ballot aside at random,
drawn by the same function that chose the panel.What they sign is not open to them: one settlement follows deterministically from the verdict and
from figures fixed before the ballots opened, and a conforming client signs that one. Nothing here needs a covenant, a
custodian, or an oracle attesting the verdict to the rail. Open residue: funding the bond without linking
its source ([[ARCHITECTURE]] §6.10).

**The quorum is a cooperative** (Niko, 2026-07-28). The oracle is all stewards together, and that one side
makes a dealing with EACH steward separately, so every steward deals with a part of himself, one share in
the total size of the quorum, as a member deals with the cooperative he belongs to. There are as many
dealings as there are seats; each has its two outcomes fixed when its steward bonds, and each resolves on
its own against the same verdict. There is no joint pot, no threshold, and nothing signed at settlement.

Neighbors: [[quorum]] · [[steward]] · [[sortition]] · [[dealing]] · [[consent-and-consequence]] · [[escrow]] · [[block-time]]
