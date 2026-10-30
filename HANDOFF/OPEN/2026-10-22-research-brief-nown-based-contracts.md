# Research brief — Nown-based contracts

**Opened:** 2026-10-22 by the WOW session, on Niko's mark on his printed *Way of the World* Part IV proof (ch24 The Exit,
beside "Judges you can leave"): *"add more discussion about Nown. Also open a research brief on Nown based contracts"*.
**Owner:** the NOWN session. **Law:** [[ARCHITECTURE]] §0 and [[GUARDRAILS]] govern every line of the answer.
When the answer is filed (a `wiki/` note, and an [[OPEN-PROBLEMS]] card if a real problem turns up), stamp the outcome
here and move this file to `HANDOFF/ARCHIVE/<date>/`.

## The question

How far can an agreement between strangers be written as a Nown dealing, so that the dealing is the contract and its
oracle is the court the parties chose before they dealt?

What §0 already fixes, in its words: everything a dealing can do "is agreed by both keys before it opens: what it can
resolve to, who rules it, whether a quorum may be called and when"; its rulings are polar and there are exactly three;
"a deadline that passes with neither attestation nor verdict closes the dealing as up for both"; the record "holds
marks down and seals. Nothing else, ever"; where a dealing carries money the reference construction is a two-of-two
escrow between the traders, and the protocol "takes custody of nothing".

## What the research has to settle (solutions only, per GUARDRAILS §0aa)

1. **Which contracts fit.** A sale with delivery, a service with a deliverable, a deposit, a milestone payment: each as
   a dealing with outcomes fixed in advance. Name the classes that fit as they stand.
2. **Which do not, and the smallest consented change that would fit them**, or a plain statement that they belong to
   the application layer: obligations that run on (rent, employment), contracts that need more than two outcomes,
   chains of dealings (a contract whose second stage opens only if the first closed up).
3. **Where the terms live.** No term may touch the record. The terms, the evidence package and the outcome list have to
   travel with the parties and reach a quorum encrypted (the evidence-storage open problem, §6).
4. **What enforcement reaches.** The money in escrow and one mark down. State what a contract needs beyond that, if
   anything, and whether it is an application-layer matter.
5. **The theory under it.** Contract as a transfer of title between owners (the libertarian title-transfer theory), and
   how a Nown dealing carries it. The WOW book uses Milgrom, North and Weingast (1990) on the Champagne fairs and Greif
   (1989) on the Maghribi traders for reputation-enforced courts; start there. Candidate further sources, to be located
   and quoted verbatim before use (none verified yet): Rothbard, *The Ethics of Liberty*, on contract; Williamson Evers,
   "Toward a Reformulation of the Law of Contracts" (1977); N. Stephan Kinsella, "A Libertarian Theory of Contract"
   (2003); Nick Szabo on smart contracts (1997).

## Done when

A `wiki/` note (one node, linked to [[MASTER-DESIGN]] and to `dealing`, `oracle`, `quorum`, `escrow`) answers 1–4 on §0
as it stands, with every source quoted at the page, and any real gap is an [[OPEN-PROBLEMS]] card. Nothing ships and §0
does not change without Niko's word.
