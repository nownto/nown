# github.com/nownto/nown — full history as it stood before the 2026-07-30 reset

Zero-loss archive, taken immediately before the v0.1 publish force-pushed a single fresh commit over
`main`. Niko's word, 2026-07-30: *"reset the github history and deploy the nown website in it's entirety
to nown.to"*. DEPLOY-v0.1.md option **A** (keep the repo, wipe its history).

`nown-mirror.git` is a `git clone --mirror`, so it carries **every ref**: branches, tags, and the
`refs/pull/*` refs GitHub keeps for pull requests. 17 commits.

## What was there

- `refs/heads/main` at `8a29622`, the state nown.to was serving.
- `refs/heads/cloudflare/workers-autoconfig` at `74bbb4d`, the branch Cloudflare created when the repo was
  connected to Workers Builds. It is the only place `wrangler.jsonc` lived; the autoconfig PR (#4) was
  never merged into main.
- Pull requests 1 through 4.

## To restore any of it

    git clone nown-mirror.git restored
    cd restored && git log --all

To put a branch back on the remote:

    git push https://github.com/nownto/nown.git 8a29622:refs/heads/old-main

## Honest limit of the reset

Force-pushing `main` removes the old commits from the branch, and GitHub still serves them through the
pull-request refs of PRs 1 to 4 and through any direct commit URL someone saved. Only deleting and
recreating the repository (DEPLOY-v0.1.md option B) removes those as well. Recorded here so nobody later
believes the old history is unreachable when it is not.
