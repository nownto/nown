export const meta = {
  name: 'nown-mvp-blockers',
  description: 'Find and adversarially verify what blocks a Nown MVP protocol, then estimate the time with named bases',
  phases: [
    { title: 'Find', detail: 'seven lenses read the corpus for MVP blockers' },
    { title: 'Merge', detail: 'dedupe into distinct issues' },
    { title: 'Verify', detail: 'law refuter + necessity refuter per issue' },
    { title: 'Estimate', detail: 'three independent work breakdowns, one judge' },
    { title: 'Critique', detail: 'completeness critic' },
  ],
}

const BASE = '/Users/niko/Developer/llc/nown'

const CONTEXT = `
You are auditing the Nown protocol (an ownerless peer-to-peer protocol for portable trust between strangers). Repository: ${BASE}.
STRICT RULE: READ-ONLY. Do not edit, create, move or delete any file inside the repository. Use the scratchpad only if you must write.

WHAT "MVP PROTOCOL" MEANS HERE (the question you are answering): a specification complete enough that a competent team can build a reference client plus nodes that run END TO END on a test network (bitcoin signet for block time and for money): keys; one record holding marks down and seals; dealings that close by attestation, by timeout, or by a quorum ruling; receipts carried by keys and karma computed per reader from his own dealings, the receipts shown to him and the record; a quorum that forms from strangers of high karma as both parties read it, votes by commit-then-open, reaches a verdict (most of the opened ballots, odd panel, random drop on an even count), and settles each steward's bond in money on the rail with the protocol holding nothing; seals. The law itself allows an MVP to BORROW block time and randomness from an outside source (ARCHITECTURE §0 "Block time and randomness": "Both bootstrap the same way, on an established outside source"), so pulse time and the native beacon are NOT MVP blockers unless something in the design forces them. Node pay is an open problem; volunteer nodes are acceptable for an MVP. Nothing has been implemented: README says "A design and research draft, not running code."

THE LAW: ARCHITECTURE.md §0 is law and wins on every conflict; §4 standing constraints; §5b reference constructions (PROPOSED, not law); §6 open questions (22 items, several retired); §7 decision log to 2026-07-30. DECISIONS.md is the decision log from 2026-10-05 (newest first). WHITEPAPER.md is the solutions-only build spec; ARTICLE.md carries reasoning, candidates and 17 open-problem cards; OPEN-PROBLEMS.md has the 17 sections. The vault owner (Niko) has standing rules you must respect when writing findings: quote his text (file and line) before claiming a flaw; never put a premise that contradicts his model; never call repeat dealing "pumping"; §0 "The vote" (majority of opened ballots, random drop) STANDS and the question of changing it was withdrawn on 2026-10-06, so a finding may say a rule cannot be built AS WRITTEN but must then name the ruling or the construction needed, not assume the rule changes. Report in the plain, neutral register: no hype, no doom, no hedging adverbs.

FILES TO READ (all under ${BASE}):
- ARCHITECTURE.md (law; 1254 lines; read §0 lines 11-137 in full, §4, §5b lines 439-565, §6 lines 566-781)
- WHITEPAPER.md (171 lines), ARTICLE.md (506 lines), OPEN-PROBLEMS.md (264 lines)
- DECISIONS.md (270 lines), TODO.md (145 lines; START HERE lists the 5 pending rulings and open items), GUARDRAILS.md §2-§3
- archive/2026-10-06-redesign/redesign-2026-10-06.md (the first-principles redesign summary; 35 findings F1-F35, rulings 1-2 adopted, 3 rejected, 4 withdrawn, 5-10 pending)
- archive/2026-10-06-redesign/stage1-compact-digest.md (the 35 findings in narrowed form with proposed fixes; 126 KB, read it in parts)
- archive/2026-10-13-protocol-scan/protocol-scan-2026-10-13.md, archive/2026-10-05-review/review-2026-10-05.md
- wiki/: quorum.md, seat-payout.md, closing-rule.md, receipt.md, designated-showing.md, escrow.md, sortition.md, voting.md, node.md, case-file.md, dealing.md, the-record.md, steward.md, randomness.md, pulse-clock.md, block-time.md, seal.md, mark.md, karma.md, zero-key-rule.md, consent-and-consequence.md
- History only, written for older models (do not treat as current spec, but useful for prior estimates and primitives): DEVPLAN.md (a 30-month, ~$2M plan for the 2026-07-14 design), RESEARCH.md (prior art and primitives; §8 lists what is buildable on bitcoin, §9 funding rates), ATTACKS.md, SPEC.md.

Key state facts (verified 2026-10-30): live site is commit 7b7648e (2026-10-05); §0 was amended 2026-10-13 (commit 9aaed01) and propagated (85235b4), unshipped; the closing-rule and seat-payout candidates are broken as written (F2-F4, F17-F19); the law's steward settlement ("one paying path per possible count of matching seats", "nothing is signed at settlement") was found unbuildable on a rail without covenants (F16) and the live whitepaper presents it as built; the record's agreement rule (first-anchored fingerprint whose contents are "published") was found not decidable (F9, F10); the mark entry has no written proof statement (F8); a verdict "most of the opened ballots" cannot be proven to a node because absences cannot be proven (F4); steward eligibility "high karma as both parties read it" has no construction for proving it unnamed (§6.20) and the panel-fill question "how many keys qualify once reach is fixed" is open; five rulings are pending (TODO item 4). The repository has 0 outside contributors (review 2026-10-05: 0 stars, 0 forks) and no funding.
`

const ISSUE_ITEM = {
  type: 'object',
  properties: {
    key: { type: 'string', description: 'short kebab-case id' },
    title: { type: 'string' },
    layer: { type: 'string', description: 'record | karma-receipts | quorum-formation | quorum-vote | quorum-settlement | money | seals | anonymity | clock-beacon | nodes | spec-tooling | governance' },
    law_quote: { type: 'string', description: 'verbatim quote of the governing text' },
    law_ref: { type: 'string', description: 'file and line, e.g. ARCHITECTURE.md:87' },
    why_blocks_mvp: { type: 'string', description: 'what a builder cannot do today, concretely' },
    what_exists: { type: 'string', description: 'candidate / open problem / pending ruling / nothing, with refs' },
    needed: { type: 'string', enum: ['ruling', 'construction', 'parameter', 'decision', 'implementation', 'analysis'] },
    needed_detail: { type: 'string', description: 'the exact ruling text, construction, parameter or decision needed' },
    severity: { type: 'string', enum: ['blocker', 'needed-for-testnet', 'deferrable'] },
    depends_on: { type: 'array', items: { type: 'string' } },
    refs: { type: 'array', items: { type: 'string' }, description: 'file:line refs and finding ids (F1..F35, §6.x)' },
  },
  required: ['key', 'title', 'layer', 'law_quote', 'law_ref', 'why_blocks_mvp', 'what_exists', 'needed', 'needed_detail', 'severity', 'refs'],
}

const FINDINGS_SCHEMA = {
  type: 'object',
  properties: {
    lens: { type: 'string' },
    issues: { type: 'array', items: ISSUE_ITEM },
    mvp_scope_note: { type: 'string', description: 'what this lens says can be deferred for an MVP and why, with law refs' },
  },
  required: ['lens', 'issues', 'mvp_scope_note'],
}

const LENSES = [
  { key: 'node-implementer', prompt: 'LENS: you are the engineer who must write the NODE. Ask only: what must a node store, what rule lets it accept or reject each entry (a mark down with its proof and nullifier; a seal), how two nodes agree on one record (the first-anchored fingerprint rule and its "published" condition), who anchors fingerprints to the clock and pays, how entries are served, how spam and free permanent writes are bounded. For each thing you cannot code today, state the exact gap with the law quote.' },
  { key: 'cryptographer', prompt: 'LENS: you are the cryptographer. Ask only: what proof statements the law requires (the karma entry: "a zero-knowledge proof that a valid counterparty, who is not the marked key, co-signed the dealing" and "also proves that the dealing was ruled against that key"; a mark down proving its panel qualified, §6.19; a steward proving "high karma as both parties read it" unnamed, §6.20; the nullifier; the seat under a linkable ring signature with the case bound into the tag; the ballot commitment; receipts and designated showing; the evidence package that "opens only for a key that both was included in the call round and signed the quorum dealing"). For each: is it specified as a statement a prover and verifier can implement; which primitive exists as a usable library today (name it) and which is unconstructed; what anonymity it leaks (F11, F20, F22). State gaps precisely.' },
  { key: 'rail-engineer', prompt: 'LENS: you are the bitcoin engineer who must build the money side on signet without covenants. Ask only: the two-of-two escrow with the mutual close, one path per outcome, the timeout path (F5 accepted open); the fee posted at creation and how it reaches stewards one-time keys that first exist at seating; each steward bond as a dealing with the oracle aggregate ("one paying path per possible count of matching seats", "Nothing is signed at settlement", "the stewards sign the oracle side together", MuSig2 n-of-n and BIP341 outpoint commitment, F16-F19); the rogue-key issue for the aggregate; what the rail can and cannot check about a verdict under "most of the opened ballots". For each: buildable today as written, buildable with a named change, or not buildable; cite the law line.' },
  { key: 'quorum-economist', prompt: 'LENS: you are the mechanism designer. Ask only whether a quorum can FORM and FUNCTION on a small test network: eligibility "strangers of high karma as both parties read it" where karma is per reader and a reader credits only receipts from keys his own dealings reach (so two strangers reaches may not intersect: how many keys qualify once reach is fixed, §6.20, and how far reach travels, open); the answer rate and the seating race ("the signature slot stays open only until the quorum is full", F15); forfeits to matchers under capture (F15); stalls (F14); the panel size function and its parameters; bribery (F6, stated open); the fee and bond levels; the lapsed call closing up for both. Separate what is a parameter to set from what is an unsolved mechanism, and say which blocks an end-to-end testnet run.' },
  { key: 'client-implementer', prompt: 'LENS: you are the engineer who must write the REFERENCE CLIENT (ARTICLE.md §13 lists its duties). Walk every flow: generate keys; open a dealing (what exactly is signed: terms, outcomes, oracle, deadlines, fee, kind prefix); attest a close; let a deadline pass; what a receipt holds and where it is stored and shown (what a receipt holds is open); compute karma for the user (what "reach" means in code: direct counterparties only, or paths, and how a reader tells a timeout receipt from a dealing a ruling closed); issue the call (application layer, no transport specified; the two parties excluded at the call, F20); build and host the encrypted evidence package (storage open §6.9, offline viewer); steward mode (test the tag privately, seat, read, commit, open, sweep); write the mark down (who writes it, F3); seals with countersignature and ending. For each step state what is unspecified and what decision would close it.' },
  { key: 'law-auditor', prompt: 'LENS: you are the auditor of the LAW itself. Ask only: where does §0, §4 or §5b contradict itself or a candidate, where does live text present open work as built (§0: "Open problems are in §6 and are never presented as built"), which of the five pending rulings (TODO item 4) and which NEW rulings a build cannot start without (list the exact ruling text needed, each as one click), and which 2026-10-13 propagation left a stale sentence. Quote everything with file:line. Do not propose protocol redesigns; name the rulings.' },
  { key: 'mvp-scoper', prompt: 'LENS: you are the MVP scoper. Ask only: which open problems and candidates can be legitimately DEFERRED for a first end-to-end testnet without breaking §0 (name the law line that permits deferral: e.g. borrowed clock and beacon, volunteer nodes, plain receipt showing before designated showing, a fixed reach parameter), which decisions (not research) close a gap in a day, and which problems cannot be deferred because the testnet cannot run without them. Produce the minimal MVP scope as a list, and the blockers as issues. Be concrete about what "deferred" costs (e.g. anonymity not yet guaranteed on testnet) and whether the law tolerates that cost on a testnet.' },
]

phase('Find')
log('Seven lenses reading the corpus')
const found = (await parallel(LENSES.map(l => () =>
  agent(`${CONTEXT}\n\n${l.prompt}\n\nProduce between 4 and 10 issues. Each issue: the law quote with file:line, why a builder is blocked today, what exists, what is needed (as a ruling text, a construction, a parameter, a decision, an analysis), severity for the MVP as defined above, and refs. Prefer fewer, sharper issues over a catalogue. Your final output is the structured object only.`,
    { label: `find:${l.key}`, phase: 'Find', schema: FINDINGS_SCHEMA })
))).filter(Boolean)
log(`Finders done: ${found.length}/7 returned, ${found.reduce((n, f) => n + f.issues.length, 0)} raw issues`)

phase('Merge')
const MERGED_SCHEMA = {
  type: 'object',
  properties: {
    issues: { type: 'array', items: { type: 'object', properties: Object.assign({}, ISSUE_ITEM.properties, { sources: { type: 'array', items: { type: 'string' } } }), required: ISSUE_ITEM.required.concat(['sources']) } },
    dropped: { type: 'array', items: { type: 'object', properties: { key: { type: 'string' }, merged_into: { type: 'string' } }, required: ['key', 'merged_into'] } },
    scope_notes: { type: 'array', items: { type: 'string' } },
  },
  required: ['issues', 'dropped', 'scope_notes'],
}
const merged = await agent(`${CONTEXT}\n\nYou are the MERGER. Below are the raw issues from seven lenses. Dedupe them into at most 14 distinct issues (same underlying gap = one issue; keep every source lens in "sources"; keep the sharpest law quote and the most concrete needed_detail). Do not drop a distinct gap to hit the cap; if more than 14 remain, keep the 14 with the highest severity and list the rest in "dropped" with merged_into set to "cut-for-cap". Keep the finders' mvp_scope_notes as scope_notes. Verify each kept law quote against the file before keeping it (read the file). Output the structured object only.\n\nRAW:\n${JSON.stringify(found, null, 1)}`,
  { label: 'merge', phase: 'Merge', schema: MERGED_SCHEMA })
log(`Merged to ${merged.issues.length} issues (${merged.dropped.length} folded)`)

phase('Verify')
const VERDICT_SCHEMA = {
  type: 'object',
  properties: {
    refuted: { type: 'boolean' },
    confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
    reason: { type: 'string' },
    quotes: { type: 'array', items: { type: 'string' } },
    corrected_statement: { type: 'string', description: 'the narrowed statement that survives, or empty if refuted' },
    mvp_minimum: { type: 'string', description: 'necessity lens only: the smallest thing an MVP needs here' },
    severity: { type: 'string', enum: ['blocker', 'needed-for-testnet', 'deferrable'] },
  },
  required: ['refuted', 'confidence', 'reason', 'quotes', 'corrected_statement', 'severity'],
}
const verified = await pipeline(merged.issues,
  issue => parallel([
    () => agent(`${CONTEXT}\n\nYou are the LAW-AND-TECHNICAL REFUTER. Try to REFUTE this issue: show that the law or the corpus already answers it (quote file:line), or that the claimed gap is not real, or that a builder could proceed today without it. Default to refuted=true if uncertain. If it survives, write the narrowed corrected_statement and set severity.\n\nISSUE:\n${JSON.stringify(issue, null, 1)}`,
      { label: `refute-law:${issue.key}`, phase: 'Verify', schema: VERDICT_SCHEMA }),
    () => agent(`${CONTEXT}\n\nYou are the NECESSITY REFUTER. Assume the gap is real. Try to REFUTE that an MVP (as defined above) needs it SOLVED: can it be deferred, replaced by a fixed parameter, a one-line decision, or a testnet-only simplification without breaking a §0 law line or stopping the end-to-end run? Quote the law line that permits or forbids the deferral. Default to refuted=true (i.e. deferrable) only if you can name the deferral and its cost. Fill mvp_minimum and severity.\n\nISSUE:\n${JSON.stringify(issue, null, 1)}`,
      { label: `refute-need:${issue.key}`, phase: 'Verify', schema: VERDICT_SCHEMA }),
  ]).then(([law, need]) => ({ issue, law, need, survives: !!law && !law.refuted })),
)
const surviving = verified.filter(Boolean).filter(v => v.survives)
log(`Verify done: ${surviving.length}/${merged.issues.length} issues survive the law refuter`)

phase('Estimate')
const ESTIMATE_SCHEMA = {
  type: 'object',
  properties: {
    basis: { type: 'string' },
    phases: { type: 'array', items: { type: 'object', properties: {
      name: { type: 'string' },
      items: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, fte_months_low: { type: 'number' }, fte_months_high: { type: 'number' }, basis: { type: 'string' } }, required: ['item', 'fte_months_low', 'fte_months_high', 'basis'] } },
      fte_months_low: { type: 'number' }, fte_months_high: { type: 'number' },
    }, required: ['name', 'items', 'fte_months_low', 'fte_months_high'] } },
    calendar: { type: 'array', items: { type: 'object', properties: { team: { type: 'string' }, months_low: { type: 'number' }, months_high: { type: 'number' }, note: { type: 'string' } }, required: ['team', 'months_low', 'months_high', 'note'] } },
    assumptions: { type: 'array', items: { type: 'string' } },
    dominant_uncertainty: { type: 'string' },
    total_fte_months_low: { type: 'number' },
    total_fte_months_high: { type: 'number' },
  },
  required: ['basis', 'phases', 'calendar', 'assumptions', 'dominant_uncertainty', 'total_fte_months_low', 'total_fte_months_high'],
}
const issuesForEstimate = JSON.stringify(merged.issues.map(i => ({ key: i.key, title: i.title, layer: i.layer, needed: i.needed, needed_detail: i.needed_detail, severity: i.severity, depends_on: i.depends_on })), null, 1)
const ESTIMATORS = [
  { key: 'bottom-up', prompt: 'BASIS: bottom-up by component. For every blocker and every MVP component (spec: rulings, constructions, SPEC.md with proof statements and who-learns-what tables, simulator, test vectors; build: node, crypto library, reference client, escrow and bond settlement on signet, call transport, evidence hosting, testing), name the comparable existing artifact that bounds the effort (e.g. a named library that already implements the primitive, a named protocol with a similar component) and state FTE-months low/high. Two phases: A "spec to MVP-buildable" and B "reference implementation on signet". No number without a named basis.' },
  { key: 'top-down', prompt: 'BASIS: top-down from the only prior plan in the vault, DEVPLAN.md (Phase 0 spec+simulation 6 months 2 FTE ~$180k; Phase 1 reference implementation + testnet 12 months 4-5 FTE ~$900k; rates from RESEARCH.md §9: $120k-180k per dev-year), written for the 2026-07-14 design. Adjust it item by item for what the current design REMOVED (FROST custody, sealed tally, peer prediction, appeals, karma indexer as a global score) and ADDED (zero-knowledge mark proofs, per-reader karma over receipts, seat proofs against both parties readings, bond settlement without covenants, designated showing). Show each adjustment with its reason. Give FTE-months and calendar under the same team shapes.' },
  { key: 'throughput', prompt: 'BASIS: the project\'s own measured throughput. Read CHANGELOG.md (1792 lines; the dated entries), DECISIONS.md and git log (run: git -C ' + BASE + ' log --format="%ad %s" --date=short | head -80) to measure: how many rulings Niko makes per session and the cadence of sessions (July 14-30 2026 daily; then Oct 5, 6, 12, 13, 22, 30); how long each spec iteration took; how many workflow-agent passes it took to converge §0. Then estimate how long the PENDING RULINGS plus the NEW rulings the blockers need would take at that cadence, and how long the design closure would take if done the way the project has actually worked (Niko plus an AI session, no outside contributors: 0 stars, 0 forks on 2026-10-05, hand-over plan unbuilt). Give two scenarios: as-is (Niko + AI sessions) and funded team (3 engineers). State calendar months with the measured basis for each number.' },
]
const estimates = (await parallel(ESTIMATORS.map(e => () =>
  agent(`${CONTEXT}\n\n${e.prompt}\n\nTHE ISSUES (merged, pre-verification):\n${issuesForEstimate}\n\nOutput the structured object only.`,
    { label: `estimate:${e.key}`, phase: 'Estimate', schema: ESTIMATE_SCHEMA })
))).filter(Boolean)
log(`Estimators done: ${estimates.length}/3`)

const JUDGE_SCHEMA = {
  type: 'object',
  properties: {
    reconciled_range: { type: 'object', properties: {
      spec_phase_months_low: { type: 'number' }, spec_phase_months_high: { type: 'number' },
      build_phase_fte_months_low: { type: 'number' }, build_phase_fte_months_high: { type: 'number' },
      calendar_as_is_months_low: { type: 'number' }, calendar_as_is_months_high: { type: 'number' },
      calendar_team3_months_low: { type: 'number' }, calendar_team3_months_high: { type: 'number' },
    }, required: ['spec_phase_months_low', 'spec_phase_months_high', 'build_phase_fte_months_low', 'build_phase_fte_months_high', 'calendar_as_is_months_low', 'calendar_as_is_months_high', 'calendar_team3_months_low', 'calendar_team3_months_high'] },
    where_estimators_disagree: { type: 'array', items: { type: 'string' } },
    assumptions: { type: 'array', items: { type: 'string' } },
    dominant_uncertainty: { type: 'string' },
    critical_path: { type: 'array', items: { type: 'string' }, description: 'ordered list of the dependencies that set the calendar' },
  },
  required: ['reconciled_range', 'where_estimators_disagree', 'assumptions', 'dominant_uncertainty', 'critical_path'],
}
const judge = await agent(`${CONTEXT}\n\nYou are the JUDGE of three independent estimates. Reconcile them into one range per phase and per team shape. Where they disagree by more than 2x, say which basis is stronger and why. List the assumptions every number rests on, name the dominant uncertainty, and give the critical path (which rulings and constructions gate which build work). Use the VERIFIED issues (below) as the scope, not the raw ones.\n\nVERIFIED ISSUES:\n${JSON.stringify(surviving.map(v => ({ key: v.issue.key, title: v.issue.title, needed: v.issue.needed, corrected: v.law.corrected_statement, mvp_minimum: v.need && v.need.mvp_minimum, severity_law: v.law.severity, severity_need: v.need && v.need.severity })), null, 1)}\n\nESTIMATES:\n${JSON.stringify(estimates, null, 1)}\n\nOutput the structured object only.`,
  { label: 'judge', phase: 'Estimate', schema: JUDGE_SCHEMA })

phase('Critique')
const CRITIC_SCHEMA = {
  type: 'object',
  properties: {
    missing_issues: { type: 'array', items: { type: 'string' } },
    wrongly_refuted: { type: 'array', items: { type: 'string' } },
    unverified_claims: { type: 'array', items: { type: 'string' } },
    estimate_gaps: { type: 'array', items: { type: 'string' } },
    recommendation: { type: 'string' },
  },
  required: ['missing_issues', 'wrongly_refuted', 'unverified_claims', 'estimate_gaps', 'recommendation'],
}
const critic = await agent(`${CONTEXT}\n\nYou are the COMPLETENESS CRITIC. Read the law and OPEN-PROBLEMS.md yourself, then the audit below. Ask: which MVP blocker is missing (a §6 item, an F-finding, a pending ruling, a flow in ARTICLE §13 that nobody covered)? Which refutation was wrong (quote the law that shows the gap is real)? Which claim rests on nothing? Which component did every estimator skip? Be specific; file:line for every point.\n\nMERGED ISSUES:\n${JSON.stringify(merged.issues.map(i => ({ key: i.key, title: i.title, severity: i.severity, needed: i.needed })), null, 1)}\n\nVERDICTS:\n${JSON.stringify(verified.filter(Boolean).map(v => ({ key: v.issue.key, law_refuted: v.law.refuted, law_reason: v.law.reason, need_refuted: v.need && v.need.refuted, need_reason: v.need && v.need.reason, mvp_minimum: v.need && v.need.mvp_minimum })), null, 1)}\n\nJUDGE:\n${JSON.stringify(judge, null, 1)}\n\nOutput the structured object only.`,
  { label: 'critic', phase: 'Critique', schema: CRITIC_SCHEMA })

return { found, merged, verified: verified.filter(Boolean), surviving: surviving.map(v => v.issue.key), estimates, judge, critic }
