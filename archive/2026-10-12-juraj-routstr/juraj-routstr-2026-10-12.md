# Juraj Bednar's routstr-confidential, mapped onto Nown (2026-10-12)

Niko asked: *"investigate this post and article by juraj and think of ways it cold complement nown /goal
integrate and credit where relevant, suggest before deploying. i confirm all changes. keep it short"*
(post x.com/jurbed/status/2109613986320662691; article "Seven magic tricks inside one AI request",
juraj.bednar.io, 12 Oct 2026; paper and programmer's guide at github.com/jooray/routstr-confidential,
commit aeef996).

Correction (2026-10-13): the programmer's guide is a PDF on Bednar's website,
https://juraj.bednar.io/wp-content/uploads/2026/10/routstr-confidential-for-programmers.pdf, linked from his
repository's README since commit d4c09d9 (12 Oct 2026). The paper is paper/paper.pdf at commit aeef996.

Workflow `wf_048217fe-825` (36 agents): read the article, the paper and the guide; five lenses proposed
13 candidates; merged to five; each candidate refuted by law, crypto, credit and red-team verifiers;
sources hunted to primary text; drafts voice-checked; a critic ranked the survivors. Final check
`wf_2c5772f0-7e8` (voice, law, facts) on the written text. Full result: `workflow-result.json`.

## Adopted by Niko (2026-10-12, three clicks)

- **Designated showing** joins the receipt candidate: [[designated-showing]], [[receipt]], ARTICLE §6
  "Reading from the reader's side" with its card, OPEN-PROBLEMS "Rings of keys", ARCHITECTURE §6.15,
  references 18 to 22.
- **Relayed exhibit** in the reference client: [[relayed-exhibit]], ARTICLE §13 "Attests" and "Disputes",
  references 19 and 23.
- **Who learns what**, one table per flow, for SPEC.md: TODO open item 7.

## Dropped (reasons logged in [[DECISIONS]] 2026-10-12)

- C2, use card "A broker, chosen": adds nothing; a client paying bearer ecash with no persistent key has no
  dealings of his own, so he credits no receipt.
- C4, "The posted fee is a reservation": Nown has the shape since 2026-07-28.b; crediting Bednar would
  misattribute (his paper calls the reservation the node's existing billing).
- Twelve red-team verdicts, ten kills and two deferrals, each against a named law: zkTLS as an evidence gate (Q10); a web server as the
  oracle (§0, two oracles); aborted sessions on the record (§0, the record); 2PC ballot tallies (GUARDRAILS
  §2); designated-verifier proofs inside record entries (a record entry must convince every node); a Cashu
  mint for bonds (custody); routstr-confidential to fetch the case file (the fetch still identifies the
  steward, and the provider sees the file); set-intersection machinery (simplicity); a broker staking karma
  or being vouched for (§0); the reservation and abandon fee (already Nown's shape); the sealed envelope for
  seat points and a 2PC pair tag (both deferred, see below).

## Deferred

- Rogue-key safety for the oracle-side aggregate key: if the stewards' joint key is a plain sum, the last
  seat can pick his key to cancel the others (Bednar's "sealed envelope" lesson; MuSig, ePrint 2018/068).
  Queued with the seat-payout rework, TODO open item 5.
- The sealed envelope for seat points: same rework.
- A 2PC pair tag: the pair tag awaits retirement (TODO open item 4).

Neighbors: [[receipt]] · [[designated-showing]] · [[relayed-exhibit]] · [[DECISIONS]] · [[PIPELINE]]
