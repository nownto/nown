# Escrow

Machinery of the quorum oracle ([[quorum]]), used when a dealing carries money. A 2-of-2 output held by the traders alone: price + both deposits + dispute fees. Every outcome pre-signed at setup: cooperative close (open until the verdict signs, late settlement pays the pre-posted fee once a panel is drawn), timeout refund, the three verdict outcomes completed by the quorum's single threshold signature, and the [[long-stop-ladder]] that needs no signer at all. A dispute opening consumes the escrow inside a fixed margin before timeout. The quorum never holds the money; it only signs which pre-set outcome the record commits, and its ruling writes a karma event that flows standing between the parties like any settled dealing ([[karma-flow]]).

Related: [[quorum]] · [[long-stop-ladder]] · [[deadline]] · [[exposure-cap]] · [[karma-flow]] · [[SPEC]] · [[MASTER-DESIGN]]
