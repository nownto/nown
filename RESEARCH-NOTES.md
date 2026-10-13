# Research notes — the protocol as Niko has actually described it

Working notes kept by the research assistant, corrected against Niko's own words. Where a note here
conflicts with [[ARCHITECTURE]], the bible wins and this file is the bug. Where this file records
something the bible does not yet carry, it is queued for the next law update, dated.

Purpose: the papers were being written from a model larger than the protocol. This file holds the
protocol as it is, so the final pass is written from the thing rather than from my reconstruction of it.

**Note 2026-10-13.** [[ARCHITECTURE]] §0 was amended on Niko's clicks ([[DECISIONS]] 2026-10-13). The
record holds marks down and seals. Nothing else, ever. A ruling against a key lands as one mark down. A
ruling for a key leaves it a receipt, signed by a counterparty who is not that key, which the key carries
and shows to whom it chooses. Karma is computed by every reader from his own dealings, the receipts shown
to him, and the record. Where a dated note below says the record holds karma, karma movements, or karma
additions and deductions, or that an empty key cannot confer karma, it is history.

---

## 1. What the record holds (Niko, 2026-07-28, verbatim in substance)

> Dealings are not stored anywhere. No data about the dealing itself is ever public, only the karma score.
> A dealing is never visible in the network, only the karma result for both keys taking part in it. The
> protocol is very simple: it is a karma keep, and the only records it actually holds are karma additions
> and deductions, and seals.

This is the single largest correction to date. The record is **not** a log of dealings. It is a ledger of
karma movements per key, plus seals.

**Consequences that must land in the papers.**
- Everything I had written as "on the record" that is not a karma movement or a seal is wrong: the
  outcomes a dealing fixed, its oracle, its deadlines, its fee, the case file, the evidence, the preview,
  the ballots, the seat registrations. None of it is on the record.
- A reader of the record sees that a key gained or lost karma. He does not see from whom, for what, or
  under which terms. Privacy is the default and it is structural, not a policy.
- Working out which keys dealt with each other by pattern and timestamp analysis is an **application-layer
  use case**, not a protocol feature. The protocol neither offers it nor prevents it.
- Seals are "basically a protocol-defined limited free text field". How a seal is read, and what seal
  templates become standard, is application layer and will be settled by what the market actually does.

## 2. There is one kind of entry, and it is a dealing (Niko, 2026-07-28)

- A **ruling** is an action taken on a dealing, not a type of entry.
- A **seat** is conceptual: a quorum call sent to keys above the bar, and a subset of them accepting.
- A **ballot** is a 1/0 answer, an input the protocol reads. Not a record object.
- A **seal** is a dealing between two keys, optionally ratified by a quorum call.
- A **voiding mark** is an extended dealing carrying a pre-approved outcome after a set time or a
  condition fixed at the start.
- "Root" was my invention and has no referent.

**The dealing's life.** Opening the dealing opens the entry. It stays open until it closes by attestation,
by timeout, or by a quorum ruling. **The writing is one touch**: the karma result lands once, at close.

**Three outcomes, always.** Positive karma for both, or positive for one and negative for the other,
either way round. The timeout closes on the both-positive outcome, exactly as a dealing that went well.

## 3. The steward's bond, in full (Niko, 2026-07-28, third telling)

Every steward makes a dealing **between himself and all the other stewards**, and he is on both sides of
it: **100% of one side** (his own), and **1/x of the other** (the quorum), where x is the size of the
quorum.

- **All stewards sign the quorum side together.**
- **Each steward signs his own side for himself.**
- Each signs **every possible outcome** on accepting, and in doing so accepts that a minority vote
  forfeits his bond **to the stewards who matched** (Niko, 2026-07-30, restoring his own original design
from `nown-protocol-overview.md`: forfeited bonds to winning stewards is *"how they get paid; that's the
only reason they will take the job"*).
- The **quorum signature slot stays open only until a sufficient quorum size is reached.** A steward who
  has not signed in that time is simply left out of the quorum.

So the signing IS the seating, and every path is authorized before anyone votes. There is nothing to sign
at settlement and nothing to assemble. A steward who accepts is betting he can guess what the majority
will call. That is the whole game.

## 4. Randomness: a native RNG, separate from time (Niko, 2026-07-28)

Nown derives **network entropy from the action of the protocol** and uses it as the universal RNG oracle
wherever the protocol needs randomness: quorum calls, dropping a seat to reach an odd count, and future
uses, possibly including generating Nown keys from network-native entropy.

**This is not the clock.** Time and randomness are different objects and are never to be conflated.

**Bootstrap, the same shape as block time.** Launch on an established, trusted RNG, and switch to the
native one once the network carries enough entropy. **How much is enough is unknown for both the clock and
the RNG**, and both belong in the article as open problems to work on.

## 5. Seals move karma on both sides (Niko, 2026-07-28)

A seal moves **the subject's and the issuer's** karma, always in a preselected and consented form agreed
when the dealing is opened. Both parties have agreed beforehand to every possible consequence.

## 6. The quorum call: protocol trigger, application delivery

My answer, given to Niko 2026-07-28 and not yet ruled on. The protocol cannot push to a key without a
channel to that key, and a channel is an address, which the anonymity rule forbids. So eligibility is
protocol-fixed and each key tests it privately for itself; how a man learns his key qualified is a
client's problem. Pull, never push. **Open, because the record holds no dealings, so a call cannot be a
fact about a record entry: the call needs a transport that is not the record.**

## 7. Karma-looping: the question dissolves at the protocol level (Niko, 2026-07-28)

Niko, closing it: *"if no data of a dealing is recorded, including the fact that a key dealt with another,
how could we prevent the same keys from interacting? By design we must remain unaware of what two keys
dealt with, only how it ended. There is no mechanism to prevent the same keys from dealing and I am not
convinced there should be one."*

**This kills every pair-aware rule, mine and his both.** His once-per-pair candidate and my geometric
decay per pair each require the protocol to know that two keys have dealt before. The protocol
structurally cannot know it, and by design must not. Both are retired.

What survives, and it is the more interesting statement: **looping is not a protocol problem, because the
protocol has no pair to look at.** A key's karma is a sum of movements with counterparties nobody can see.
Whether a given history was built broadly or narrowly is a question about a pattern, and reading patterns
is what the application layer is for. The protocol declines to answer it in the same way, and for the same
reason, that it declines to measure what a dealing was worth: it cannot, so it does not pretend to.

Standing lesson for me: before proposing any rule, check whether the protocol can see the thing the rule
depends on. The record holds karma movements and seals.

## 7b. My retired suggestion, kept as a dead end (2026-07-28)

Geometric decay per pair: the nth dealing between two keys adds `f(k) · r^(n-1)`, giving every pair a
finite ceiling `f(k)/(1-r)`. Niko's once-per-pair rule is its `r = 0` case. Sound arithmetic, wrong
protocol: it needs a pair count the record does not hold. Recorded so it is not rediscovered.

## 8. The evidence package (Niko, 2026-07-28)

The quorum receives an **encrypted evidence package** at the beginning of the quorum session. It opens
only for a key that both (1) was included in the call round and (2) signed the quorum dealing. Stewards
who qualify can read it; nobody else can.

**Open, and named as such: decentralized data storage.** The package has to live somewhere.

With it, his reason for the whole shape: *"value is subjective, so the only way to avoid the impossibility
of quantifying one act against another is not to do it."*

## 9. The karma entry is a zero-knowledge proof of a counterparty (Niko, 2026-07-28)

A karma entry proves that a key signed a dealing **with another key, without revealing which**. His
analogy: a key signing a note to itself, on the condition that a valid counterparty exists and is not the
same key doing the signing.

Note against the 2026-07-22 "no ZK" ruling: that ruling was about the record being public and there being
no secret-revealing of history. This is a different use, proving a counterparty exists without naming him,
and it is Niko's own 2026-07-28 word. Flagged for the law update.

## 10. The quorum call is the first application layer (Niko, 2026-07-28)

The call and its invitations are handled **in the client, not in the protocol**. The reference client
carries the MVP of every use case: making dealings, receiving and answering calls, everything the protocol
does. Other clients may exist; the reference client is the reference.

## 11. A seal is free text, for now (Niko, 2026-07-28)

At this point a seal is just free text. The eight-field schema I wrote is not the protocol. The discussion
belongs in the article, framed as an open problem: what a seal should carry, and how templates become
standard, will be settled by what the market actually does with it.

## 12. Karma is plus and minus (Niko, 2026-07-28)

*"Negative dealing is minus and positive is plus, simple as that. Do not overcomplicate it."* What happens
above that is the application layer's business and out of our hands.

**The frame for all of it, his words:** *"The question is not how something will be utilized, but rather
how we can make the base protocol so useful the applications write themselves."*


## 8. Standing corrections to my own habits

- The record holds marks down and seals. Nothing else, ever (§0, amended 2026-10-13). Check every "on the
  record" claim against this.
- Do not invent structure. If Niko has not named an object, it does not exist.
- Report solutions, not problems (his standing rule, 2026-07-28).
- Positive framing: what the protocol does and what becomes possible, never what it removes.

---

## 14. Round four (Niko, 2026-07-29)

**Karma is not fractionable, and the counterparty's karma does not set the amount.** The band ladder is
dead. What replaces it as the sybil bound, his ruling: **an empty key cannot confer karma, only receive it
from a key that already has positive karma.** So two empty keys dealing mint nothing for either; a proven
key dealing with a newcomer confers on him and takes nothing back from him. The zero-knowledge entry needs
to attest one bit about the counterparty, that his karma is positive, without naming him.

**The quorum reward is an escrow on the settlement rail.** Stewards on one side, the oracle on the other.
Each single key signs a dealing with the oracle, and the oracle's signature is the **100% aggregate of all
stewards in the quorum**. The protocol holds nothing.

**A seal does not move karma, it mints it from nothing.** It is a bookkeeping mark. Nothing bounds
issuance, and nothing needs to: a school that certifies thousands had better be a big school, because
low-karma graduates will ruin its reputation. Usefulness is the application layer's.

**A dealing takes two keys**, and asking whether everyone must hold one is like asking whether every
customer needs a card because a shop takes them.

**The genesis beacon already answers the newcomer question** and is already open in ARCHITECTURE 6.1. I
asked something my own notes had answered; check the notes before asking. (Retired 2026-10-13: Niko's
2026-10-06 ruling 2, "no genesis beacon", dissolved the genesis open problem, and §6.1 now holds only its
retirement note. [[DECISIONS]] 2026-10-13.)
