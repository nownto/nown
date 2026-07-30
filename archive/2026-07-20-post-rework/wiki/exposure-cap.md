# Exposure cap

Anti exit-scam bound. The sum of a key's open value-at-risk may not exceed a fixed multiple of a locked, seizable headroom bond that outlives every dealing it backs. Escrow deposits never count toward the bond; [[karma-flow|karma]] never raises the multiple (standing radiates from dealings, it is not collateral, and at exit time it is already written off). Self-enforcing: openings are ledger-ordered, every client sums them, no informed counterparty signs a breaching opening. Keeps the value at risk in any single dealing bounded, most useful while a network is young.

Related: [[escrow]] · [[quorum]] · [[long-stop-ladder]] · [[sovereignty]] · [[karma-flow]] · [[SPEC]] · [[MASTER-DESIGN]]
