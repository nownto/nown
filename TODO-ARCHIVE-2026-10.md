# TODO archive — Nown, October 2026

Moved verbatim out of `TODO.md` by /wrapup on 2026-10-06 (zero-loss; a queue holds only what still needs something).

---

## ☀️ START HERE — 2026-10-05 (brainstorm open: the protocol reviewed, the hand-over planned)

**Live: `7b7648e` on `nownto/nown` main (2026-10-05, the pair tag in the article). Rollback: `ebfc295`.**
`./verify.sh` **GREEN** (2026-10-05). Session files committed locally as `366cc97` (the vault has no remote).

**Where we are.** Niko asked for a critical read of the whole protocol and a plan to outsource protocol
work, keeping the site himself. The read is filed: [[review-2026-10-05]]
(`archive/2026-10-05-review/review-2026-10-05.md`). His direction is logged in [[DECISIONS]], which is the
one decision log from today on.

**The governing finding:** under §0 as written, two keys that carry karma can mark each other up without
limit at no cost, so the public tally is set by its holder, and the quorum's karma bar with it. Fixes A–D
in the review keep the record at marks and seals.

**Next action (Niko):** rule on the redesign ([[redesign-2026-10-06]], asked in chat). Nothing ships until then
(his order, 2026-10-06). The 2026-10-06 article candidates stay local and will be superseded if the redesign is adopted.

### Open items

1. **Ship the 2026-10-06 article candidates** (receipts, closing rule, seat payout) and `CONTRIBUTING.md`
   "Who merges" on Niko's word.
2. **After the rulings:** propagate to §0, both papers, `what-is-nown`, OPEN-PROBLEMS, wiki, per the single
   source of truth rule. Then the hand-over steps in review §6 (spec, issues, simulator, public voice file,
   rationale log, repo split).
3. **Add the "Bribing a panel" card** to OPEN-PROBLEMS and article §8 (review §4). Needs no ruling beyond
   wording; do it with item 2.
4. **Close PR #4 and its branch** `cloudflare/workers-autoconfig`: `wrangler.jsonc` ships on main.
   `git push origin --delete cloudflare/workers-autoconfig` (remote write: Niko's word first).
5. **The simulations** stay held back. The small simulator in review §6.5 replaces them as the next build.

