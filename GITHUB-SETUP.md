# Project repository + PR workflow — Resolv

> **SUPERSEDED 2026-07-16: the project is named Nown, live at https://nown.to, repo github.com/nownto/nown (see CHANGELOG [2026-07-16.a]).** The repo exists and the site/whitepaper already link to it; the placeholder-swap steps below are done. The PR triage/approval workflow section remains current. Anonymity discussion is historical: the launch was pseudonymous (Cloudflare + registrar), not anonymous.

The repository is the home of the project. It starts holding one thing: the whitepaper. Everything
else grows by public contribution, drafted and triaged with care, with a human approving every
merge. This file is the plan. Creating the account, creating the repo, and merging are yours to do
(a session under the night-shift marker cannot push or deploy); Claude drafts and reviews.

---

## Where to host it (anonymity vs. reach)

- **Codeberg** (or a self-hosted **Gitea** on the same onion box) — the more anonymous choice.
  Gitea-based, Tor-friendly, no phone number required to sign up. Best if anonymity is the priority.
- **GitHub** — the most reach and the largest contributor pool. The catch: signing up over Tor
  usually triggers a phone/SMS or hard captcha, which is a deanonymization surface. Use it only if
  reach outweighs that, and only via the anonymous account discipline below.
- **Self-hosted Gitea on the onion** — maximal control and anonymity, least reach. A good mirror
  even if the public repo lives on Codeberg or GitHub.

The site's links are a placeholder (`github.com/resolv-protocol/resolv`). Point them at whichever
host you choose; the site does not care.

---

## The anonymous account (do this inside Tails, over Tor)

- Create the account only inside the amnesic OS, over Tor, from the nym — never your home IP, never
  a personal email or handle.
- Use a **Tor-only, single-purpose email** (Proton/Tuta created over Tor), never phone-verified,
  never reused anywhere else.
- Pick a nym unrelated to any handle you have used. No avatar that appears elsewhere.
- If a host demands a phone number over Tor (GitHub often does), that is the moment to prefer
  Codeberg or self-hosted Gitea instead of feeding a phone into the chain.

## Git identity hygiene (the commits leak too)

- Set the repo's author to the nym, never your real name or email:
  `git config user.name "resolv"` and `git config user.email "resolv@<nym-mail>"`.
- Commit timestamps carry your **timezone**. Neutralise it: commit with `TZ=UTC` (e.g.
  `TZ=UTC git commit ...`), so the offset never points at where you live.
- Do not sign commits with a key tied to your identity. If you sign, use a nym-only key.
- Push only over Tor, only from the nym session.

---

## Initial repository layout

The repo starts minimal and honest:

```
resolv/
  README.md          what it is, the pitch, links to the site + whitepaper, how to contribute
  WHITEPAPER.md      the paper (v0.1), the Unlicense
  LICENSE            the Unlicense (everything: documents, site, tooling)
  CONTRIBUTING.md    how contributions are handled (below)
  NOTICE             one line: everything here is public domain under the Unlicense
  site/              (optional) the static site, if you host it from the repo as well
```

- **Licensing (CORRECTED 2026-07-30; the CC0/0BSD text below is dead).** Everything is the **Unlicense**, all through: the papers, the site, the tooling, and any future code. Locked 2026-07-16, and `verify.sh` fails the whitepaper on a stale CC0 mention. Historical text follows.
- ~~**Licensing.** The whitepaper and docs are **CC0** (public domain, nothing to own or litigate).~~
  When code arrives it is **0BSD or MIT-0** (maximally permissive, no attribution required) — put
  that in `NOTICE` now so contributors know the terms before they contribute. A contribution to a
  CC0 / 0BSD project is itself dedicated to the public domain / maximally free; state that plainly
  so there is never an ownership dispute.

---

## How pull requests are handled

The public opens PRs and issues. A human approves every merge. Because a Claude session cannot
reach the live repo on its own (and the safety marker blocks any push), the loop is
human-in-the-loop and simple:

1. **A contributor opens a PR.** `CONTRIBUTING.md` sets expectations up front (below).
2. **You bring it to a session.** Either paste the diff, or drive it yourself over Tor:
   `gh pr list`, `gh pr view <n>`, `gh pr diff <n>` (GitHub) or the Codeberg/Gitea equivalent.
3. **Claude drafts a triage** against a fixed rubric:
   - *Ethos:* does it keep the project ownerless — no token, no company, no owner, no fee, no
     admin key, no captured dependency? Anything that smuggles one in is declined.
   - *Fidelity:* does it match the whitepaper's design, or is it a real, argued improvement?
   - *Correctness:* does the change do what it claims, without breaking an invariant?
   - *Voice:* docs stay in the plain, neutral, anti-slop register (no em-dashes, no hype).
   - *Security / anonymity:* nothing that adds tracking, external calls, or a deanonymizing asset.
   - A suggested reply to the contributor, and a **merge / revise / decline** recommendation.
4. **You decide and merge.** Approval is always yours. Claude never merges and never pushes.

## `CONTRIBUTING.md` — what it should say (draft)

- What the project is, in two lines, and the link to the whitepaper.
- The ethos as a hard filter: ownerless, no token, no company, no owner. Contributions that add any
  of those are declined, however good otherwise.
- Licensing: by contributing you agree your contribution is released to the public domain (docs,
  CC0) or under the maximally permissive code license (0BSD / MIT-0). No CLA, no rights retained.
- How review works: every PR is triaged against the rubric above; a human approves every merge;
  there is no token, no bounty, and no equity — you contribute because it should exist.
- A note on anonymity: contributors are welcome under a pseudonym; the project itself is maintained
  anonymously and keeps it that way.

---

## Keeping the maintainer anonymous over time

- Every interaction with the repo happens over Tor, from the nym, never linked to your identity.
- Watch commit metadata (author, timezone) on every commit, not just the first.
- Keep the maintainer's written voice in the same neutral register as the whitepaper (see
  `ANONYMOUS-PUBLISHING.md` on stylometry) — issue replies and commit messages are text too.
- The moment reach tempts you to link the nym to a real account, stop: that link is permanent.
