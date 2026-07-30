# Anonymous publishing runbook — Resolv

> **SUPERSEDED 2026-07-16: the project is named Nown, live at https://nown.to, repo github.com/nownto/nown (see CHANGELOG [2026-07-16.a]).** This runbook was NOT used for the launch: nown.to is a registrar-registered domain on a Git-connected Cloudflare Worker, so the real posture is **pseudonymity, not anonymity** (the paper's "Anonymous" byline is an authorship convention). Kept as the runbook for a future anonymous mirror (.onion), where every step below still applies.

How to put the Resolv site and whitepaper online so the publication cannot be traced to you.
Every step here is yours to run, on your own hardware, in a real terminal. Nothing in this
project deploys anything, and the night-shift safety marker blocks any push or deploy from this
session. The morning review is the only release gate.

The rule that governs everything below: **anonymity is only as strong as the weakest layer, and
one slip collapses all of them.** Read the whole file before you start.

---

## What "untraceable" has to defeat

Each of these can be compelled or mined, and each is a separate way to unmask you:

1. Domain WHOIS and registrar records.
2. DNS query logs.
3. The hosting provider's records and the origin server IP.
4. The payment trail (card, bank, KYC exchange, reused wallet, on-chain clustering).
5. Email or phone provider logs and recovery links.
6. TLS/CDN middlemen (Cloudflare sees your origin IP and answers subpoenas).
7. Analytics, fonts, or any external asset that phones home.
8. File metadata (EXIF, PDF author, document GUIDs).
9. Network-layer correlation (uploading from a home or work IP, or a device tied to you).
10. Timing correlation (posts aligned to your timezone and schedule).
11. **Stylometry** (your writing style can identify you from a few thousand words).
12. Reused identifiers (handle, email, key, wallet, avatar, a pet phrase) bridging the nym to you.

---

## The foolproof path (recommended)

A Tor v3 **.onion** static site, authored and operated only from an amnesic OS, funded only with
cash-sourced **Monero**. This removes the most layers at once: no WHOIS, no DNS, no registrar, no
CA, and no origin IP ever leaves the machine.

| Layer | Tool | Why | Pay |
|---|---|---|---|
| Workstation | **Tails** on a dedicated USB (all traffic forced through Tor), or Whonix in a VM | Kills IP linkage, leaves no local trace, prevents accidental clearnet leaks. Highest-leverage layer: onion hosting is worthless if you administer it from your home IP on your daily machine. | free; buy the USB with cash |
| Money | **Monero (XMR)**, no-KYC: cash → low-limit Bitcoin ATM (under the no-ID threshold) → atomic swap BTC→XMR (UnstoppableSwap) into a fresh wallet | Every paid layer must be paid without a name. A KYC exchange withdrawal is a direct name→wallet→purchase bridge. | cash |
| Naming | A self-generated **Tor v3 .onion** (no registrar, no WHOIS, no DNS, no CA). Optional clearnet vanity name: **Njalla** (registrant-of-record on your behalf, takes XMR, no ID) | The onion needs no domain at all, so the whole naming trail disappears. Njalla only if you want a human-memorable clearnet name. | onion free; Njalla ~€15/yr in XMR |
| Hosting | **Tor onion service** serving the static folder. Best: a cheap always-on box you own (no hosting account to subpoena). Else a no-KYC VPS paid in XMR (Njalla, 1984.hosting, SporeStack). Harden with **Vanguards**, scan with **OnionScan**, suppress the server banner, never co-locate a Tor relay | An onion service never reveals a server IP. | self-host = electricity; VPS = XMR |
| Clearnet mirror (only if you need mass reach) | The same static bundle on a second XMR-paid no-KYC VPS, reached by a Njalla domain, TLS by **Let's Encrypt directly**. Add an `Onion-Location` header pointing to the onion. **Never Cloudflare** | A CDN terminates TLS, stores your origin IP, and is one subpoena away. | XMR |
| Contact | No email if avoidable: publish a PGP key + a SimpleX or XMPP/OMEMO address. If email is required (Njalla signup), a Tor-only single-purpose Proton/Tuta account, never phone-verified, never reused | Email providers log IPs and recovery data. | free |
| Content | **Static HTML only** — this site already is: no server code, no analytics, no external fonts/scripts/images. Strip metadata from every file (`mat2`, `exiftool`). Author only inside Tails | Zero-dependency static site emits nothing. | free |
| Permanence | Pin the bundle to **IPFS**, archive a copy on **Arweave**, optionally publish as a **nostr nsite**. Content-addressing lets anyone verify integrity without trusting your host | Survives takedown; verifiable. | XMR/AR |

---

## Step by step (the single most robust path)

1. **Hardware, with cash.** Buy a USB (and any always-on hosting box) with physical cash. Install
   Tails on the USB. From here on, every identity-linked action happens **only** inside Tails.
   Never touch your home OS, home browser, or any account tied to your name.

2. **Money.** Cash → low-limit Bitcoin ATM (buy under the no-ID limit) → atomic-swap that BTC to
   **Monero** (UnstoppableSwap) into a fresh wallet. No card, no bank, no KYC exchange, ever.

3. **Prepare the files** (inside Tails):
   - Copy `resolv-site.html`, `resolv-whitepaper.html`, `WHITEPAPER.md` into the session.
   - `cp resolv-site.html index.html` so the onion serves the site at its root. The whitepaper
     link is already relative, so it works as-is beside it.
   - **Swap the GitHub placeholder** `https://github.com/resolv-protocol/resolv` in `index.html`,
     `resolv-whitepaper.html`, and the README to your real repo URL (see `GITHUB-SETUP.md`).
   - **Strip metadata:** `mat2 *.html *.md` (and regenerate any PDF so author/GUID fields are
     empty). Confirm with `exiftool`.

4. **Onion service.** On your box, install Tor. In `torrc` set a `HiddenServiceDir` and
   `HiddenServicePort 80 127.0.0.1:8080`, and serve the static folder on `127.0.0.1:8080` with a
   minimal static file server bound to localhost. Read the `.onion` address from the
   `hostname` file. That address **is** the site's name.

5. **Harden.** Run **Vanguards** (guard-discovery defense), scan the service with **OnionScan**
   (it flags info leaks and IP bleed), suppress the server's version banner, and never run a
   public Tor relay on the same machine.

6. **(Optional) clearnet mirror**, only if you want reach beyond Tor users: a second XMR-paid,
   no-KYC VPS with the same static folder, **Let's Encrypt** directly on the box, a Njalla domain
   configured over Tor, and an `Onion-Location` header so clearnet visitors are pointed to the
   authoritative onion. Treat the VPS as disposable; it exposes an IP, but not you.

7. **Permanence.** Pin the bundle to IPFS, archive a copy to Arweave, and optionally publish it as
   a nostr nsite. Share the CID / Arweave TX so anyone can verify the bytes.

8. **Announce from the nym only.** A fresh nostr key or a burner, never an identity-linked
   account, never from a home IP, and not on your usual timezone pattern.

---

## Stylometry — the hardest leak, and one you have already reduced

Authorship analysis can link a text to a known author from only a few thousand words. This is the
one leak you cannot fix after publishing, because your words **are** the payload.

The Resolv whitepaper and the site were written on purpose in a **neutral, plain register that is
deliberately NOT your book voice** (no WOW cadence, no em-dashes, no signature phrases). Keep it
that way:

- **Never** paste passages from your books, your signed posts, or your usual writing under the nym.
- Keep the nym's voice constant, plain, and distinct from your public writing.
- For any new public text, draft, then paraphrase (a round-trip machine translation or a rewrite),
  then a manual pass for a flat, consistent voice.
- Drop personal anecdotes, idiosyncratic punctuation, pet phrases, and locale spellings.

---

## Pitfalls (any single one deanonymizes you)

- Uploading or administering from a home/work IP or a device tied to you.
- A reused handle, email, PGP key, wallet, or avatar that bridges nym to name.
- A KYC-exchange or card payment anywhere in the chain.
- Cloudflare or any CDN in front of the clearnet mirror (origin-IP leak).
- File metadata left in an HTML, image, or PDF.
- Timing and timezone patterns that match your daily life.
- A phone-verified account anywhere.

---

## Honest limit

The onion path removes the most layers, but nothing here is absolute. The residual risk is
**operational** (your own discipline across every step) and **stylometric** (your words). One slip
on the weakest layer collapses all the others. Go slowly, do each step only inside Tails, and never
let the nym touch anything that touches your name.
