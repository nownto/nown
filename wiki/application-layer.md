# Application layer

Everything a user touches. Every conforming application computes the same karma for the same reader from
the same record and receipts; what an application decides is what to show, what to filter, what bar to
set, and what to compute on top. **Karma DOT** ([[karma-dot]]) lives here, the example metric: a key's
score over its age plus a settling constant. So do gates, seal templates, the quorum call, the reference
client, and any reading of patterns the record does not itself offer. Client-side rules never change the
record or the karma beneath. ([[ARCHITECTURE]] §0.) Karma may gauge competence without knowing the
individual behind a key.

This is what lets many uses sit on one Nown: a gate that opens on a karma bar, a lender pricing a
counterparty, an employer screening keys, a notary certifying a fact, two traders settling a dispute. All
of them are the same protocol read differently. Filters, thresholds, and rankings belong here and nowhere
else. What a browser shows is never what the record holds.

Repetition is dealing, and reading it is the application's job: a receipt shown to a reader names the key
that signed it, so he sees repetition himself. The [[relayed-exhibit]] is a reference-client candidate
([[ARTICLE]] §13). Showing a [[receipt]] through a proof made for one key ([[designated-showing]]) is a
candidate ([[ARTICLE]] §6). Whether a proof that names no counterparty should show how many different
keys signed the receipts it counts is open ([[OPEN-PROBLEMS]] "Rings of keys").

Neighbors: [[the-record]] · [[karma]] · [[karma-dot]] · [[receipt]] · [[social-fork]] · [[designated-showing]] · [[relayed-exhibit]] · [[MASTER-DESIGN]]
