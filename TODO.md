# TODO — Nown

## ☀️ START HERE — 2026-10-05 (brainstorm open: the protocol reviewed, the hand-over planned)

**Live: `7b7648e` on `nownto/nown` main (2026-10-05, the pair tag in the article). Rollback: `ebfc295`.**
`./verify.sh` **GREEN** (2026-10-05). Local edits this session are not committed.

**Where we are.** Niko asked for a critical read of the whole protocol and a plan to outsource protocol
work, keeping the site himself. The read is filed: [[review-2026-10-05]]
(`archive/2026-10-05-review/review-2026-10-05.md`). His direction is logged in [[DECISIONS]], which is the
one decision log from today on.

**The governing finding:** under §0 as written, two keys that carry karma can mark each other up without
limit at no cost, so the public tally is set by its holder, and the quorum's karma bar with it. Fixes A–D
in the review keep the record at marks and seals.

**Next action (Niko):** rule on the remaining items in the review's §7. Ten minutes.

**Shipped 2026-10-05:** the pair tag, a candidate for two keys looping, in article §6 + card + OPEN-PROBLEMS.

### Open items

1. **Rulings, review §7** (Niko): who merges protocol PRs; Fix A (receipts, trust read per reader); Fixes
   C+D (nullifiers, ballots as attestations, majority of seats, fixed split); the four text items in §5.
2. **After the rulings:** propagate to §0, both papers, `what-is-nown`, OPEN-PROBLEMS, wiki, per the single
   source of truth rule. Then the hand-over steps in review §6 (spec, issues, simulator, public voice file,
   rationale log, repo split).
3. **Add the "Bribing a panel" card** to OPEN-PROBLEMS and article §8 (review §4). Needs no ruling beyond
   wording; do it with item 2.
4. **Close PR #4 and its branch** `cloudflare/workers-autoconfig`: `wrangler.jsonc` ships on main.
   `git push origin --delete cloudflare/workers-autoconfig` (remote write: Niko's word first).
5. **The simulations** stay held back. The small simulator in review §6.5 replaces them as the next build.

Local research files written against older models (`ATTACKS.md`, `SPEC.md`, `DEVPLAN.md`,
`REVIEW-2026-07-20.md`, `nown-protocol-overview.md`) ship nowhere. `ARCHITECTURE.md` beats all of them.

**Standing rules:** report solutions, never problems · the LAN IP for previews, never localhost · commit
before any deploy · merge to `main` is the deploy (until the repo split in review §6.1 is ruled).

Everything this file held before 2026-10-05 is in `TODO-ARCHIVE-2026-07.md`, verbatim.
