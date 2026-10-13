> **Reconciled 2026-07-26 to the current protocol (second pass).**

# Voting

How a quorum decides without any steward ever being visible. The hard rule ([[ARCHITECTURE]] §4, Niko
2026-07-23): nothing about a steward is identifiable, in any context, or the panel of strangers is theater.

**The count of seats is public, the holders are not** (Niko, 2026-07-26, second pass). Registration is a
public bond and a public tagged signature, every node compares tags to refuse a second seat from one key,
and the panel minimum has to be checkable or the ballot clock cannot start, so the number was never
hideable for free. It is also load-bearing: the settlement below rests on a majority of a defined set of
keys, and there is no defined set without a number. Anonymity lives entirely in WHO sits, which is the
half that keeps a briber, or another steward, from finding a seated key. A promise posted where every
seat sees it needs no finding ([[quorum]], "Bribing a panel"). *(Superseded 2026-07-30: the record carries
no seat, so no node compares tags, and the count is a fact of the call round and the settlement rail;
[[sortition]], [[quorum]].)*

The CALL precedes the dispute (2026-07-23). A steward bonds when he accepts, and the evidence opens only
for a key that both was included in the call round and signed the quorum dealing. The dispute opens only
at the panel minimum, and a lapsed call leaves the dealing to its deadline. A deadline that passes with
neither attestation nor verdict closes the dealing as up for both ([[ARCHITECTURE]] §0), and each key
keeps a [[receipt]].

The **arbitration fee is posted at creation** by whoever opened the dealing; unused it returns, used it
pays the panel, and in the reference two-of-two [[escrow]] the ruled path reimburses it from the loser's
deposit once both traders sign that path. Small-stake disputes may find no panel, which is accepted
openly. The minimum panel derives from the case's weight and from the capture bound ([[quorum]]).

**A seat settles in money alone and yields no receipt** (§0 Quorums, law since 2026-10-13). A seat is a
dealing. For a match it pays the bond back, a **fixed bounty** out of the fee, and a share of the bonds
forfeited by the seats that missed. For a miss or a silence the bond is **forfeited to the seats that
matched**. A seated steward has n blocks to answer or forfeit. Nothing is written to the steward's key
([[consent-and-consequence]]).

**The panel is ONE side of that dealing, and that is what settles the bond** (Niko, 2026-07-26, second
pass; [[ARCHITECTURE]] §0 Quorums (9), which CLOSES §6.11). The verdict is the outcome most of the opened
ballots chose; a silent seat is not a vote for anything. The panel is odd, and where silence leaves an even
count one seat is dropped at random by the protocol's own [[randomness]], with that steward's bond
returned. Both the verdict and the count of matching seats are public once the choices open, so a steward
signs one paying path per possible count of matching seats when he accepts and the case selects one;
nothing is signed afterward. Open residue: how a rail that cannot read the verdict selects the paying path
([[seat-payout]], [[ARCHITECTURE]] §6.17), and funding the bond without linking its source
([[ARCHITECTURE]] §6.10).

**The quorum is a cooperative** (Niko, 2026-07-28). The oracle is all stewards together, and that one side
makes a dealing with EACH steward separately, so every steward deals with a part of himself, one share in
the total size of the quorum, as a member deals with the cooperative he belongs to. There are as many
dealings as there are seats; each has its outcomes fixed when its steward signs, and each resolves on its
own against the same verdict. There is no joint pot, no threshold, and nothing signed at settlement.

Neighbors: [[quorum]] · [[steward]] · [[sortition]] · [[randomness]] · [[seat-payout]] · [[receipt]] · [[dealing]] · [[consent-and-consequence]] · [[escrow]] · [[block-time]] · [[MASTER-DESIGN]]
