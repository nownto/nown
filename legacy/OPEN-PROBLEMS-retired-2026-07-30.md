# Retired open problems (moved out of OPEN-PROBLEMS.md, 2026-07-30)

Zero-loss archive. These three problems were live until the protocol model was corrected across four
rounds of Niko's rulings on 2026-07-28 and 2026-07-29. Each one depended on something the protocol turned
out never to hold. Kept here so the reasoning is not rediscovered from scratch.

See [[ARCHITECTURE]] section 7 (decision log, 2026-07-29) and [[RESEARCH-NOTES]] for the rulings that
retired them, and [[PIPELINE]] for the ledger entry.

---

## Karma-looping between willing keys (retired 2026-07-30)

**Why it is gone.** Both candidates asked the protocol to know that two keys had dealt before. The record
holds karma marks and seals, so it has no pair to look at, and by design it must not. Niko, 2026-07-28:
*"if no data of a dealing is recorded, including the fact that a key dealt with another, how could we
prevent the same keys from interacting? By design we must remain unaware of what two keys dealt with, only
how it ended. There is no mechanism to prevent the same keys from dealing and I am not convinced there
should be one."*

Reading a pattern is now stated in [[ARTICLE]] section 6 as application-layer work, which is where it
belongs.

**The retired text.**

> Anyone may deal with anyone. Nobody says who a man may trade with, and the only way to vote in a market
> is to deal in it. Two keys that both carry karma can therefore deal with each other as often as they
> like, adding to each other every time, at no cost to either and with nobody harmed. Nothing detects it,
> and nothing should try: a firm dealing inside itself, a family, a guild, and two friends who trade often
> all look the same on the record, and all of them are legitimate.
>
> The candidate under discussion is that a pair mints once. The first ruled dealing between two keys adds;
> every later dealing between the same pair is recorded, can still fail, and can still mark, but adds
> nothing. It stops the loop without telling anyone whom to deal with.
>
> **Open:** whether once per pair is the right grain, what a failure between an already-minted pair does,
> what it costs a genuine long relationship that would have kept earning, and how it interacts with the
> rates below.

**Also retired with it:** the geometric-decay-per-pair variant proposed by the research assistant, where
the nth dealing between two keys adds `f(k) * r^(n-1)` for a finite per-pair ceiling of `f(k)/(1-r)`.
Sound arithmetic, wrong protocol: the once-per-pair rule is its `r = 0` case and both need a pair count
the record does not hold. Recorded in [[RESEARCH-NOTES]] section 7b.

## The rates (retired 2026-07-30)

**Why it is gone.** Karma is not fractionable and a mark is a mark. There are no percentages to fix, no
share of a key's own karma to deduct, and no amount taken from the counterparty's score. Niko, 2026-07-29:
karma moves in whole marks, in two directions, with no limit either way. The sybil bound that the rates
were carrying is now the zero-key rule: a key at zero confers nothing.

The one live question inside this problem, whether a proven key lifting its own fresh keys inflates the
supply, is stated in [[ARTICLE]] section 6 as a mono-source history an application can read off the graph.

**The retired text.**

> One rate per kind of dealing, in percentages, fixed in the protocol, along with the share of its own
> karma a failing key is deducted.
>
> **Open:** the percentages themselves, and how the supply grows with real dealing without cheapening what
> earlier dealing earned. The mono-source lending bound belongs in the same simulation: a proven key can
> deal with its own fresh keys and lift them, and whether that inflates the supply faster than real
> dealing grows it is unknown.

## The case preview (retired 2026-07-30)

**Why it is gone.** The quorum call is application layer, in the reference client (Niko, 2026-07-28). What
a call shows a prospecting steward is a client's design decision rather than a protocol rule, so it is no
longer a protocol problem. The part that stayed a protocol problem, where the encrypted evidence package
lives between the call and the verdict, is now its own entry: **Storing the evidence**.

**The retired text.**

> A prospecting steward decides on the class of dealing, the weight band, the evidence size and the terms
> of a seat. The preview has to inform that decision and fingerprint no party.
>
> **Open:** the exact fields, and the proof that they do not leak.

## The bond and the fee (merged, not retired, 2026-07-30)

Folded into **Enough voluntary voters**, which was asking the same question from the other end: what makes
enough competent readers answer a call. The fee level, the bond priced against a careful evening, the
deposit margin, and the lapsed-call marking question all live there now.
