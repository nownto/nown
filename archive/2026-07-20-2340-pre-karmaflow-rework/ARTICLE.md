# Nown: The Full Construction

### The companion long-form article to *Nown: A Peer-to-Peer Protocol for Portable Trust and Merit-Based Arbitration*

Released into the public domain (the Unlicense).

## Abstract

This is the companion long-form article to the short paper *Nown: A Peer-to-Peer Protocol for Portable Trust and Merit-Based Arbitration*. The short paper states, in brief, a protocol for trade between strangers in which no party can be captured: trust before a trade is carried by a reputation, called karma, that an account mints only through its own irreversible burns against its own settled dealings, and judgment after a trade is drawn from a quorum of high-standing accounts, called stewards, selected at random and anonymous to the traders and to one another, who attest a verdict a pre-signed escrow executes and never hold the funds. Wherever the short paper defers a construction to a companion article, that construction is built here in full: the mint and conservation of karma, the escrow outcome tree, the sealed case file, the endogenous entropy and delay function of the draw, the homomorphic sealed tally, the peer-prediction score and the correlated-error penalty, the nameless settlement, the deadline and long-stop ladder, the record architecture, the economics, the Sybil arithmetic, the social fork, the deployment path, and a parameter appendix. Reasoning is a priori throughout: the constructions, parameters, and inequalities stated here are design choices and their consequences, not measurements, and six interactive simulations illustrate the mechanisms rather than test them. The result is released into the public domain under the Unlicense, with no owner, no company, and no token. Every claim here is consistent with the short paper; where the short paper is terse, this article is full.

## 1. Method, axioms, and the claim

This article reasons a priori. Every proposition below is derived from the axioms of this section, proven by construction or by arithmetic, or stated as a bounded limit; a claim that is none of these does not appear. The protocol rests on how people act under a stated set of incentives, not on evidence that it works, and no early data would prove it. A parameter is a value the protocol sets, and a stated value is the claim that a setting exists which makes the argument go through, not a report that any deployment has run.

**The axioms.** Five hold throughout, each irrefutable, none assumed for convenience.

- *Action.* Human action is purposeful behavior (Mises 1949). To deny it one must act toward the goal of denying it, so the denial refutes itself; the axiom is known a priori, not sampled.
- *Body-ownership.* Every act runs through the actor's own body before it reaches anything outside it, so to dispute command of one's body one must exercise that command. Self-refuting to deny.
- *Demonstrated preference.* A ranking is shown only by a choice that costs the chooser something he cannot recover; speech is cheap, and the paid act is the one window onto the ranking (Mises 1949). A stated preference is a claim awaiting a costly choice to test it.
- *Time-scarcity.* Time is the one cost no actor recovers, stores, or accumulates faster than another; it moves one way only. Every actor faces the same one-directional scarcity, and no wealth buys more of it.
- *The one right.* A person owns his body and the fruits of his labor, and this holds universally, because any argument against it must employ the very body and means it denies (Hoppe 1989). It follows that no external authority is legitimate over what a person freely produced or freely agreed to, and that authority which can be exited must be earned rather than imposed.

These are the ground. The origin of a commodity that carries information and is owned by whoever holds it, money, was derived from the same starting point by Menger (1892): a good is taken because others will take it in turn, so it wins by recursive acceptance, and no ruler decrees it. The reputation this article constructs is a commodity of that kind. It is believed because others accept it, owned by no issuer, and its worth is conferred by acceptance, not by the cost that made it unforgeable. Cost and worth are kept apart throughout: a burn makes a record of conduct costly to fake, and only those who read it make the standing dear.

**The problem.** Trade between strangers requires two things a single party cannot supply without becoming a point of capture: before the trade, an estimate that the counterparty will perform; after it, a settlement of who is owed what if one does not. Every institution that has supplied either, a platform, an escrow agent, a rating bureau, a court, is a third party that can be censored, bribed, subpoenaed, or shut down, and that owns and can revoke what it issues, which under the one right is a standing appropriation of the fruits of a user's own conduct.

**The claim.** Given the axioms, the two functions can be supplied by the constructions of this article with no capturable party, and honest conduct is the payoff-maximal strategy, up to and only up to the four limits of section 16. Nothing stronger is claimed or defended. The protocol does not find the truth, does not make any single attack impossible, and does not promise a consequence that cannot be escaped. It prices what it cannot forbid, and states the price. Dispute resolution is the first use of the reputation it builds, the one where the incentive is easiest to show; the uses of a portable, unforgeable record of conduct are as wide as human dealing, and the article treats the court as the worked example rather than the whole.

Where an interactive simulation would make a mechanism legible, the text marks the point with a figure line; these simulations illustrate the constructions and do not test them.

The document proceeds in the order of the trade. The opening sections build the reputation: the present section orients the reader, the next constructs karma in full, and the third gives the prior reasons that fix karma's shape. The sections that follow build the escrow that holds the funds, the quorum that judges, the endogenous entropy and delay function of the draw, the sealed tally and nameless settlement of the verdict, the deadline that ends every case, and the record on which all of it is written.

Two orientation notes on where the protocol lives, developed fully in a later section. Value lives on a settlement rail whose spending paths are signed before they are needed, ordered by a public clock no participant controls. Everything else lives on an append-only log carried by many independent relays, which anyone may read and copy. Karma is a reading of that log and holds no separate existence. A delay function, a computation that takes a fixed span of wall-clock time no parallel hardware can shorten, appears wherever the protocol must make elapsed time itself the scarce input. These three, the rail, the log, and the delay function, are the whole substrate, and the reader may take them as given until the section that builds them. The result is released into the public domain under the Unlicense: no owner, no company, and no token, because a court that can be sold is a court that will be, and a thing meant for everyone must be owned by no one.

## 2. Karma

Karma is the product of the protocol, and dispute resolution is one use of it: a single number that rises only when an account pays for it and falls when the account is judged against, spending wherever trust is priced. This section constructs the number. It gives the mint function, proves that no arrangement of accounts can manufacture karma, states the decay and the recurring cost of standing, bounds expression by tenure, derives the inequality that prices farming out, and shows how any reader computes one account's standing from the log alone.

### 2.1 The mint: one source, one posted price

An account mints karma by exactly one act: an irreversible burn attached to a dealing it has settled. A burn is a sum of value paid into a provably unspendable output that commits the dealing's own record, so the value is destroyed beyond anyone's reach and the destruction is bound to a specific settled dealing between the burning account and a named counterparty. Deposits, escrow held at risk, fees paid for work, endorsements, and elapsed time mint nothing, because none of them removes value from the world. Settling a dealing without a burn is permitted and mints nothing.

The amount minted is a function of the value burned, shaped by two rules. First, mint per counterparty saturates. For a burning account i and a counterparty j within one period, let x be the total value i burns against the edge (i, j), and let the credited mint be g(x), where g is increasing, strictly concave, g(0) = 0, and bounded above by a per-edge ceiling M. A canonical choice is

g(x) = M · (1 - e^(-x/s)), with scale s.

Because g is concave, each further unit burned against the same counterparty mints less than the unit before it: the marginal mint g'(x) = (M/s)·e^(-x/s) is highest at x = 0 and falls monotonically. Recycling one partner saturates toward M and no further, so breadth across distinct counterparties is the only way to mint more, enforced by the arithmetic and not by a rule against reuse. Second, an account's total mint in a period is capped. Writing the pre-cap sum over counterparties, the minted amount is

μ_i(t) = min( Λ, Σ_j g(x_ij(t)) ),

where Λ is the per-period mint ceiling. Value burned buys mint up to Λ in a period and no further.

### 2.2 The conservation law

One property follows from the mint depending only on the burning account's own destroyed value: any set of accounts holds exactly the karma its members' burns minted, whatever the internal shape of its dealings.

State it precisely. Let S be any set of accounts, and consider the total karma minted to members of S over any span. Minting is additive over burns, and the mint credited to a burn is a function only of the burning member, the edge it burns against, and the value destroyed. A dealing between two members of S moves value from one to another and destroys none, so a transfer mints nothing; only a burn mints, and a burn destroys value that leaves the world. Therefore no rearrangement of the value circulating inside S changes the karma S holds. Its total is fixed by the burns its members performed, each priced on the same posted schedule an honest account pays, and bounded below by a strictly positive value-cost per unit held (Section 2.3). A ring trading with itself in a circle mints nothing an honest merchant would not, because the circle is transfers, and transfers do not mint. There is nothing on the mint to farm.

This is the sense in which karma is conserved: it is a bounded, concave image of destroyed value, and destroyed value is untouched by every internal transfer, because a transfer, unlike a burn, leaves the total in the world unchanged. The property is what an endorsement layer would break. If one account could raise another's karma by vouching for it, standing one account can grant another is standing a ring can grant itself, and the sum over S would exceed what its members burned. The protocol admits no such act: karma enters only where value leaves the world, and praise is free to exchange while a burn is not.

FIGURE/SIM: a ring of accounts moving value around a closed circle beside a single honest merchant burning the same total value, with the karma held by the ring and by the merchant plotted over time, showing the ring gains no unit its burns did not pay for.

### 2.3 Decay and the cost of standing

Minted karma does not stand still. Each period it is retained at a factor ρ with 0 < ρ < 1, so with δ = 1 - ρ the per-period decay, an account's stock evolves as

K_i(t+1) = ρ · K_i(t) + μ_i(t).

An account that mints nothing has μ = 0 and its stock falls geometrically, K_i(t+n) = ρ^n · K_i(t), toward zero: a parked account bleeds out, and a ring cannot hold its standing at a trickle. To hold a standing of K, an account must mint each period exactly what decay removes, μ = δ·K, since K = ρ·K + δ·K. Holding standing is therefore not a state but a recurring expense, paid in fresh burns for as long as the standing is held.

The recurring burn has a floor price. Because g is concave with maximal marginal mint g'(0) = M/s at the origin, minting an amount μ requires destroying value V with

μ = Σ_j g(x_ij) ≤ g'(0)·Σ_j x_ij = (M/s)·V, hence V ≥ p_min · μ, where p_min = s / M.

Here p_min is the lowest possible value-price of one unit of karma, approached only in the limit of many fresh edges each burned lightly; every real strategy pays more. So maintaining a standing of K costs at least p_min·δ·K in destroyed value each period. This is the quantity the anti-farming inequality weighs.

### 2.4 The tenure ceiling

Karma held is one bound on what an account can express; tenure is the other. What an account can express is the smaller of the karma it holds and a ceiling C(τ) that rises only as real time passes with the account unbroken:

expressed standing = min( K_i, C(τ_i) ),

where τ_i is the account's tenure measured against the public clock, and C is increasing in τ with C(0) at a small floor. Money moves K quickly: an account can burn to the period's mint ceiling Λ within a day. Time moves C, and nothing else does. A break in the account's line, an outright transfer or a sharp turn in conduct, resets τ to zero and collapses C(τ) to its floor, though the karma the account paid for and its readable history remain; a recovery under an older published commitment is not a break and does not reset τ. The ceiling is why building a threshold key costs a forced wait no burn can shorten, which the next subsection prices.

### 2.5 The anti-farming inequality

The mint cannot be farmed, so an attacker gains karma only by burning value at the posted price like anyone else. His one remaining path is to hold standing he never earns back through honest trade: a threshold key, kept above the steward karma threshold K_thr and past the minimum tenure, maintained purely to exploit the protocol. The inequality the decay constant must satisfy prices this path.

Building the key is pure loss: an irreversible burn of at least p_min·K_thr to reach the threshold, and a forced wait to the minimum tenure under the ceiling C(τ), neither recoverable. These are sunk. The recurring question is whether holding pays.

Holding cost per period. The cheapest eligible hold sits exactly at K_thr, so the holder must mint δ·K_thr each period to replace decay, at a destroyed-value cost of at least

H = p_min · δ · K_thr per period, for as long as the key stays eligible.

In-protocol return per period. A pure-exploit key that makes no real trade has three sources of in-protocol return, and the protocol prices each. Two of them decay must outweigh. The first is the steward margin, the pay for serving on panels above the cost of the reading the service requires; the protocol caps this margin at or below what an automated reader would charge, so it is a thin π_s at most, and recycling it into karma costs p_min per unit like any burn, so service cannot remint the decay that keeps the key eligible and contributes at most π_s toward it. The second is the interest saved on the holder's own locked deposits and bonds, I_own, return on his own capital and no subsidy from other users. Against these two the decay constant is chosen, jointly with the threshold and the mint scale, so that

p_min · δ · K_thr > π_s + I_own.

The third source is the value a seated key could swing by steering a verdict its way. This scales with the stake at issue, not with decay, so no choice of δ prices it, and the protocol bounds it two ways. The correlated-error penalty of Section 8 forfeits the bonds of a bloc that moves a case as one, so steering is not free even when it succeeds; and the escrow value a single verdict may swing is capped while the network is young (Section 12), so the most a steered verdict returns is held below the cost of assembling and exposing the bloc that steers it. The residual, an ambiguous high-value dispute in which a steered verdict need not read as a coincident bloc, is named as a limit in Section 16 rather than claimed away.

Holding the threshold costs more each period than it returns, inside the protocol, on all three counts. The decay inequality is scale-free in the attacker's size: a ring of n keys pays n·H to hold and earns at most n·(π_s + I_own) from the two decay-priced sources, so if one key is net-negative the ring is net-negative for every n and every budget, and the third source is bounded, case by case, by the capped escrow value rather than by the ring's size. A larger budget buys more keys, each individually losing, and pushing any key above K_thr only raises its H. No ring size and no budget makes holding pay from inside the protocol.

Why the same inequality does not price out the honest account is the whole point. An honest account pays the same H, but its return is not only π_s + I_own: it also collects the surplus of the real trade it actually made, value created outside the protocol's own transfers, and the worth, in the wider world, of being an account others trust. The forger has neither term, because he makes no real trade and his standing is worth nothing outside a protocol he holds it only to attack. Honest conduct clears the arithmetic on returns the protocol does not pay; the forger fails it on the returns the protocol does pay, which are capped for exactly this reason.

FIGURE/SIM: sliders for the decay δ, the threshold K_thr, the capped steward margin π_s, and the ring size and budget, plotting per-period holding cost H against per-period in-protocol return, and showing the holding cost staying above the return across the whole range while an honest account's total return, with trade surplus added, crosses above cost.

### 2.6 Canonical per-account computation over the log

Karma is held by no one; it is read from the log. Because the mint credited to an account depends only on events that name it as the burner, one account's standing is a fold over its own slice of the log, computed without the rest of the graph and without any global fixed point. The canonical computation for account i as of clock mark T is:

1. Gather every burn event on the log naming i as burner, settled under a mark at or before T, each carrying its destroyed value, its counterparty, and its period. Gather also every settled verdict event that names i on the losing side, each carrying the value a_i(t) decided against it in its period.
2. For each period t ≤ T, group i's burns by counterparty j, sum the destroyed value on each edge to x_ij(t), and compute the period mint μ_i(t) = min( Λ, Σ_j g(x_ij(t)) ).
3. Fold with decay and debit the adverse judgments: K_i(T) = max( 0, Σ_{t≤T} ρ^(T-t) · ( μ_i(t) − w · a_i(t) ) ), where w is a debit weight fixed by the protocol version. Standing falls when the account is judged against, by the same rule that makes it rise, and never below zero.
4. Read the tenure τ_i(T) from i's line on the log and return the expressed standing min( K_i(T), C(τ_i(T)) ).

The weights ρ, Λ, M, s, w, C, and the form of g are fixed by the protocol version, and the arithmetic is fixed-point, so two clients reading the same log slice derive the same number to the last digit and no two round apart. The debit only subtracts and mints to no one, so the conservation of Section 2.2 stands unweakened, and because it is applied from the verdict event itself at settlement, it needs no appeal and no later recomputation. Replaying every account is heavy, so a publisher may post a bond and publish signed totals as a convenience; any reader who recomputes a slice and proves a discrepancy from the log claims the bond, and the false total is discarded. Standing is settled by arithmetic anyone can repeat, not by an authority.

## 3. The costly signal and time as an unbuyable price

The mint of the previous section is a burn and not a rating, and the bound on the mint is time and not money alone. This section gives the reasons, which are prior to the arithmetic and decide its shape.

### 3.1 The costly signal

A choice that costs the chooser nothing reveals nothing about what he prefers. Speech is nearly free, and a person may say one thing and do another; what he is willing to give up to have his way is the evidence of what he values, because a preference is shown in what the chooser forgoes, not in what he asserts, in the tradition of demonstrated preference (von Mises, *Human Action*). A rating that costs nothing to give is worth nothing for the same reason, and a signal of trustworthiness is only as good as what it cost the sender who could have kept it.

So karma moves only on an act whose cost cannot be recovered. The act is a burn: value destroyed, beyond anyone's reach, bound to a dealing the account has settled. The irreversibility is the point. A deposit returned at the close, a fee that pays for work done, a stake merely held at risk each cost the account nothing in the end, because each is recovered or exchanged for value received; none leaves the world, and none moves karma. A profile description and a self-rating cost nothing at all. Only the burn is spent and gone, and only the burn is counted.

This is also why there is no endorsement. One account cannot raise another's karma by vouching for it, however sincere, because standing one account can grant another is standing a ring can grant itself, and the conservation of Section 2.2 would fail. More basically, an endorsement is secondhand: it reports one account's opinion of another, which is the capturable, gameable signal the protocol exists to replace. Karma is meant to prove what an account did, not what others say of it, so it is minted only by the account's own irreversible burns against its own settled dealings, and by nothing a third party can grant, exchange, or withdraw.

### 3.2 Time, the price no one can buy more of

If the only cost were money, the protocol would fall to whoever holds the most: a wealthy attacker would buy standing outright. Money is a poor measure of commitment because it can be borrowed, pooled, and spent all at once. Time cannot. A day costs the wealthiest attacker and the poorest honest user the same, and no one can buy a longer past or hold more than one day per day.

Time has a second property the protocol leans on, which can be shown rather than assumed: it cannot be run in parallel inside one identity. A computation built to take a fixed span of wall-clock time takes that span on one machine or on a million, because each step feeds the next and no hardware skips ahead. A delay function of this kind, together with a public clock no participant controls, lets the protocol meter elapsed real time as a quantity no budget compresses.

Karma is therefore bounded by tenure. What an account expresses is capped by C(τ), a ceiling that rises only as real time passes with the account unbroken, against that clock. A wealthy attacker can burn to the period's mint ceiling within a day, and the tenure ceiling still holds down what he can express for years, under the same clock as everyone else. Time is necessary and money is necessary, and neither alone buys standing.

The claim is bounded, and stated without flattery. Below the tenure ceiling, standing is priced in money and not in time alone: an account with more capital does reach a given expressed standing sooner. What the ceiling and the decay remove is the commanding position money could otherwise buy outright, a large standing purchased in a day. What they leave is a milder seniority bias, an advantage to the account that has simply existed and paid longer, and that bias dilutes as the network grows and long tenure becomes common. The protocol narrows the advantage of wealth; it does not erase it, and it does not claim to.

FIGURE/SIM: two accounts under one public clock, a wealthy attacker and a patient honest user, with capital poured in fast so held karma K jumps to the mint ceiling while expressed standing tracks the slowly rising tenure ceiling C(τ), showing expression gated by time even as money saturates the mint.

## 4. Escrow construction

A verdict must move funds or it is only an opinion, and yet the party who moves them must not be a party that can be captured. The escrow resolves this by separating two operations: judging the dispute, which is a preference and is left to the quorum, and executing the judgment, which is arithmetic and is left to the settlement rail. The quorum attests, the rail pays, and no key to the funds is ever held by anyone but the two traders. This section gives the construction that makes the separation hold.

### 4.1 The joint output and what it holds

When a trade is formed, the buyer and the seller together fund a single output on the settlement rail, controlled two of two by their two keys and by no third key. Call it the escrow output E. It holds the price P, the buyer's deposit D_b, the seller's deposit D_s, and the dispute fee F, so the whole of what the dealing puts at risk sits in one place under one joint control. Because E requires both signatures to move, neither party can withdraw alone, and no operator, relay, or steward can touch the funds at all. The sizing of D_b and D_s, which falls with an account's standing to a floor and never below it, belongs to the section on economics; here only their presence in E matters.

### 4.2 The pre-signed outcome tree

Two of two is a lock with no key to the future: if the parties later disagree, neither can sign, and the funds would sit forever. The escrow forecloses this by fixing, at the instant of funding and before any disagreement exists, every outcome the dealing may reach. Each outcome is a transaction that spends E, carrying both parties' signatures in advance. The set of these signed transactions is the outcome tree, and it is complete: for every way the dealing can end there is exactly one pre-signed path, so no live cooperation is required to reach any ending and the absence of a signature can never trap the funds.

The tree has two levels. From E directly:

- a cooperative close, spending E to any split both parties sign at the time;
- a timeout refund, spending E back to the parties, valid only after an absolute clock height t_T;
- an opening, spending E into a second output D, valid only before a cutoff height c defined below.

From the disputed output D, three verdict outcomes and a long-stop ladder:

- buyer-paid, seller-paid, and funds-returned, each a spend of D whose split is fixed at setup and each completed only by the quorum's single verdict signature over that outcome;
- a ladder of long-stop transactions, each timelocked and requiring no signer, that spend D after a generous delay in an order fixed by what the record objectively committed, the last rung a symmetric refund. The ladder is described with the deadline; it exists so that funds can wait but cannot be imprisoned.

Because the tree is signed in advance, the only object that ever needs to arrive later is the quorum's verdict signature, and it selects exactly one of the three verdict outcomes. The other two never gain that signature and stay inert. The rail therefore executes a judgment it cannot question and could not have anticipated, using signatures the traders laid down before the dispute existed.

FIGURE/SIM: the escrow outcome tree as an interactive branching diagram, from the funding output E through cooperative close, timeout, and opening, and from the disputed output D through the three verdict outcomes and the long-stop ladder, with the value routed to each leaf shown.

### 4.3 Cooperative close and timeout

The cheapest path is the one the parties walk when nothing goes wrong. At any time, by their two signatures alone, they may close E to any split they agree; this needs no quorum, no fee spent, and no delay, and it is the path a completed trade takes. The cooperative close stays open even after a dispute has opened, because D remains a two-of-two the parties jointly control: most disagreements end when both sides face the cost and delay of judgment, and a settlement reached before the panel is drawn costs nothing beyond the rail's own fee. A settlement reached after the draw forfeits the pre-posted fee F to the work already begun; the parties may buy back their own dispute, never the stewards' time.

If the trade simply stalls, with no delivery and no dispute, the funds must still come home. The timeout refund, pre-signed at setup and locked until t_T, returns each party its own stake and needs only one broadcaster. It is the default ending of a dealing that goes silent.

### 4.4 The dispute-open margin

An opening consumes E into D, and once E is spent the timeout can no longer run. This hands a party a lever: by opening at the last possible moment he could push resolution past t_T and force the machinery to run when he chooses. The margin removes the lever. An opening is valid only before the cutoff height c = t_T - Δ, where Δ is at least D_max, the maximum wall-clock span a dispute can consume from opening to its final long-stop exit, summed over the sealing and unveiling windows, the entropy window with its bounded extensions, the delay function, the voting and settlement spans, and the ladder's delays. With Δ ≥ D_max, an opening admitted at the last valid instant still concludes at or before t_T, so a verdict path can never collide with the timeout and the two endings are never both live. An attempt to open after c is void: it summons no quorum and freezes no eligibility, so it gains the late opener nothing, and the timeout stands. No one can sit on a grievance until the eligible set drifts his way, because the window in which a grievance can be raised is bounded by the life of the trade.

D_max is the sum of the windows a dispute passes through, each a stated parameter and none open-ended: the sealing window and the unveiling window that fix the file, the entropy window with its bounded extensions, the delay function span set just above it, the voting span in which seats are claimed, sealed ballots arrive, and the verdict signature is assembled, one further voting span for the single permitted refill, and the longest-rung delay of the default ladder beneath a case that seats no quorum twice. For a first profile, and as construction choices rather than measurements, the sealing window is on the order of two days, the unveiling window one day, the entropy window half a day at its fullest extension, the delay function three quarters of a day, and each voting span two days. A verdict on the ordinary path, where the first panel is quorate, therefore moves the funds in about six to seven days. The guaranteed worst case, where both panels fail and the pre-signed ladder must fire, adds the second voting span and the ladder's last rung, which by construction carries a margin of several times the longest case; with that rung near three times the two-panel span the whole is bounded at roughly a month. This bound is D_max, and the opening-cutoff margin Δ = t_T − c is set at least equal to it, so an escrow's timeout is placed about a month past the last admissible opening and a verdict path can never collide with it. Steward accountability settles separately, from the batch, within a settlement span on the order of a week after the verdict; it returns bonds and applies the convex forfeit and does not gate the funds, which have already moved.

### 4.5 What the settlement rail must provide

The construction asks five things of the rail, and no more.

1. Joint control with aggregatable signatures, so the escrow is held two of two and a joint signature is one signature.
2. Pre-committed alternative spend paths, so the outcome tree is fixed before it is needed and no ending depends on later cooperation, save the one adaptor-signing round named below.
3. Time locks against the public clock, both floors, spendable only after a height, for the timeout and the ladder, and ceilings, spendable only before a height, for the opening's cutoff, the latter emulated by a competing timelocked path where the rail lacks it natively.
4. Attestation-gated spends: a path that completes only when the legitimate panel for this opening publishes a signature over a named outcome. The panel key comes into being only after the draw, so it cannot be named at funding; the rail need not introspect it, because the two traders bind their three verdict paths to it in a single signing round once it exists, and the timelocked ladder, which needs no attester, is the floor beneath the fast path.
5. A public ordering with anchored commitments, the public clock, so the moment and order of the opening are fixed and checkable by every reader.

A rail that provides these carries value with pre-committed outputs under a public clock and needs nothing else. Money never appears on the append-only log, and nothing on the log moves money except the one verdict signature that crosses back to complete a path the traders bound before the verdict was known.

The design is built against the strongest rail of this kind, and on that rail today the five are realized as follows. The escrow output is one Taproot output whose internal key is the aggregate of the buyer's and seller's keys; its cooperative close is a spend along that key path, a single aggregated signature indistinguishable from an ordinary one. Its other endings live as script leaves: a timeout refund gated by an absolute height, and two opening transactions, one per party, each held fully signed, that spend the escrow into the disputed output. The disputed output is again a joint Taproot output whose leaves are the long-stop ladder, each rung a signerless spend released by a relative timelock and ordered by committed milestone, the last rung a symmetric refund at the longest delay. The floors of the third requirement are these native height and sequence locks; the ceiling, an opening admitted only before its cutoff, the rail cannot state directly, so the design emulates it by letting the matured timeout and a late opening race for the first confirmation, with the margin sized so an opening made in time always settles first.

The three verdict outcomes meet the edge of what the script can express. Each is a transaction spending the disputed output, locked by an adaptor signature to the point the panel will reveal for that outcome, in the manner of a discreet log contract (Dryja [9]). That point cannot be known at funding, because the panel's case key is drawn into being only after the dispute opens, so the escrow is signed in two stages. At funding the parties pre-sign every path that needs no case key: the cooperative close, the timeout, both openings, and the whole ladder. When the panel forms it announces, in the case file, its case key, one attestation nonce, and the three named outcomes, and only then do the two traders, in a single round, adaptor-sign the three verdict transactions against those now-existing points. The panel's verdict is then one signature over one outcome, and that signature is precisely the secret that completes that outcome's adaptor and no other; the remaining two never gain their secret and stay inert. The quorum holds no key to the funds and never signs a spend of the escrow: it publishes an attestation, and the traders' own pre-committed adaptors do the rest.

A party might refuse the second round, hoping to strand a verdict it expects to lose. The refusal buys nothing, because it is itself an act the ladder reads: posting one's half-signed verdict transactions by a committed height is a milestone, and the party whose halves are missing when the ladder matures takes its worst rung and forfeits its deposit. Co-signing is the dominated party's least bad move, so the fast path is reached without anyone's live goodwill, and where it is not, the timelocked ladder still ends the case. Three things sit at the edge and are named rather than hidden: the verdict contracts need one signing round after the draw, priced by the ladder rather than forbidden by the script; the opening's ceiling is emulated by a fee-priced race at the timeout boundary, so a rich late opener buys at most one real adjudicated dispute and never a hostage; and the rail never itself checks that a published key is the rightful panel's, a binding that lives in the case file and the traders' signing, not in the output.

## 5. The case file

A verdict is only as good as the record it is drawn on, and a record composed in the open invites the last mover to forge. The case file is therefore built under one discipline: each side commits to its evidence in sealed form before either side reveals, so neither composes its exhibits with the other's in view. The discipline runs in two windows, a sealing window and then an unveiling window, and it turns the order of moves into a defense.

### 5.1 The blinded fingerprint

When a dispute opens, the sealing window begins. Within it, each side reduces every exhibit it will rely on to a fingerprint. For an exhibit x_i it computes a commitment

c_i = F(x_i, case, side, r_i),

where r_i is a fresh, high-entropy blind and F is a commitment function that is binding, so no second exhibit opens the same c_i, and hiding, so c_i reveals nothing about x_i. The side publishes on the record, signed, the ordered list (c_1, ..., c_n) and the count n, and nothing more. The opponent learns only how many exhibits exist. The blind is load-bearing: without it, a low-entropy exhibit, a single figure or a yes or no, could be recovered by trying the few possibilities against c_i, and the fresh r_i makes each fingerprint uninformative whatever the exhibit's own entropy. Binding the fingerprint to the case and to the submitting side prevents adoption: a side cannot republish its opponent's fingerprints as its own and ride the opponent's later reveal, because c_i carries the side's identifier inside it.

Sealing first removes the forger's chief advantage. A document invented to rebut an exhibit must be committed before that exhibit is seen, against a case whose contents are still unknown. The party who would compose its evidence in answer to the other's is denied the sight it needs.

### 5.2 All or nothing

When the sealing window closes, the unveiling window opens. Each side now publishes in full, onto the same record, every exhibit x_i together with its blind r_i. An exhibit is admitted only if it opens its recorded fingerprint exactly, that is, if F(x_i, case, side, r_i) equals the c_i posted earlier. The reveal is all or nothing: a side that unveils fewer exhibits than it sealed, or that fails to open even one, has its entire submission struck and is judged as if it had submitted nothing. There is no holding a surprise back after seeing the other hand, because a side can unveil only what it already sealed, and waiting inside the window buys nothing. The rule denies the tactic of sealing broadly and revealing selectively to fit the case as it develops.

### 5.3 One public file

Because the exhibits themselves enter the record, not merely their fingerprints, the case file is one public object. Whether any submission stands or is struck is a pure function of the record at the window's close, so every observer, and every steward, computes the same admitted set. The verdict is signed over the file's own fingerprint, a commitment to the whole admitted file, so the signature names exactly what was judged and a party cannot show one file to some stewards and another to others; there is only the record. What is unveiled stays public, so each party strips from its exhibits, before sealing, whatever it is not prepared to have read by anyone, and both know that price when the trade is formed.

Submissions are bounded: a fixed maximum count of exhibits, a fixed size for each, a fixed total, and a written statement under a fixed length. The bound makes full publication cheap for every reader and denies the tactic of burying a panel under volume. What a fixed bound cannot hold is probed, on a grave case, by the written questions the quorum may put to both parties, which join the file under the same seal-then-unveil discipline within their own windows; that mechanism is described with the verdict.

### 5.4 Silence and its defaults

Silence is an act, and the file reads it. A side that seals nothing, or seals and fails to unveil, loses its standing to contest and leaves the panel to judge the record that remains. But the remaining side does not win by default: an unopposed claim is not thereby proven, the side that speaks must still carry its own claim on the evidence it shows, and the unresolvable ballot stays open to a panel that finds the lone account unproven. If neither side produces a valid submission, the funds return, as in an abandoned trade, and confirming that the record holds no valid submission asks arithmetic of the record, not judgment of a steward.

One ordering property ties the file to the draw that follows. The quorum is drawn only after the unveiling window closes, so the file is complete and immutable before a single steward exists. There is no panel to tailor a packet to and no steward to reach before the record is fixed. When the file is at last read, each steward's client lays the exhibits before him in an order drawn from that steward's own private selection, so a file built to steer its reader by sequence cannot count on the sequence in which it is read.

FIGURE/SIM: a two-lane seal-then-unveil timeline where each side posts a list of blinded fingerprints and the opponent sees only the count, then reveals; a control lets a side withhold or alter one exhibit at reveal time and shows its whole submission struck.

## 6. Sortition

The quorum must be unpredictable before it is drawn and unknown after it decides, or it can be bribed, threatened, or packed. Randomness taken from an outside committee would restore exactly the trusted party the protocol removes, so the randomness is grown from the protocol's own activity and then made unforecastable by a computation no one can outrun. This section constructs the draw and prices the one bias it cannot erase.

### 6.1 Endogenous entropy

Every account carries a seed that changes as it acts. Each action folds a committed trace of itself into the account's seed on the append-only log,

seed_a ← H(seed_a, trace of the action),

so the trace cannot be altered or chosen after the fact, and the seed is the account's own irreversible history reduced to entropy. No account holds a seed it can freely set; it holds only the seed its past has produced.

### 6.2 Commit-first ordering

A dispute opens with a signed record naming exactly one escrow. The first such record for that escrow is the only one that counts, and the clock mark m under which it lands fixes the moment of opening. Eligibility freezes at m: the karma threshold, the minimum tenure, the distance from both traders in the graph of settled dealings, and the cap on any one cluster's share are all read off the record as it stood at m. Nothing done afterward changes who may be drawn. Fixing eligibility at the first opening denies a party the trick of re-opening, or of waiting, until the eligible set drifts toward accounts he controls.

### 6.3 The delay function

Entropy for the draw is collected only after the case file has closed. A window W of fixed span opens at that close, and the seeds of accounts that act inside W are combined into one value, the disputants' own actions excluded; if too few independent clusters contribute, W extends by fixed steps a bounded number of times and then proceeds with what has arrived.

The combined value alone is not safe. The last account to act inside W could try many actions and keep the one that steers the result, and the party who opened the dispute could choose a quiet hour and supply the window's activity himself. So the combined value, joined with the opening record and its clock mark m, is passed through a delay function: a computation that takes a fixed span τ of wall-clock time to run, an instant to verify, and that no quantity of parallel hardware can hurry, because its steps are inherently sequential and parallelism cannot reduce sequential depth. Two facts follow. First, m did not exist when the opening was chosen and is set by a process no participant controls, so even a party who supplies every action in W commits each act before the input is complete. Second, τ is set longer than W can extend, so no one, not even a machine started the instant W opened, holds the output before W has closed. The output is the draw seed σ. The only way to compute σ faster is a faster single processor, a bounded margin that returns below as the one bias the draw prices rather than erases.

### 6.4 Private self-selection

Each eligible account then checks, privately and under its own secret key sk, whether σ selected it, by evaluating a verifiable function of the seed (a verifiable random function):

(v, π) = VRF(sk; σ, case), selected if v < θ,

where θ is set so the expected number selected is the panel's oversample count. Selection proves itself: the proof π verifies against the account's public key and reveals nothing about any other account. A drawn account learns only that it was drawn, can prove that fact without naming itself, and acts thereafter under a key built for this case alone. The panel is a set of pseudonyms that exists for this case only, unknown to the traders, to one another, and to any relay. There is no roster held anywhere, at any moment, for anyone to subpoena or to buy.

### 6.5 Transport anonymity

Anonymity of the drawn is only as strong as the messages that reach them. A case file addressed to its panel would name the panel to whoever carried it, so nothing is addressed: the case is published once, to everyone, and every eligible account fetches every case, so fetching reveals nothing. Ballots and shares return through the same open channel, uniform in size and cadence, and accounts not drawn post traffic of the same shape, so sending reveals no more than fetching. The carriers of messages are assumed hostile; they can refuse to carry, which redundancy routes around, or watch, and see only that everyone fetched and everyone spoke. This anonymity carries a stated cost, that every eligible account fetches every case, which is the price of a panel no one can find and which prunes with the case once it settles.

### 6.6 No redraws

If a panel fails to fill, there is no second roll. The seed σ fixes, once, a total order over every eligible account, and the panel is filled from the front of that order. A drawn account takes its seat by acting under its case key within a fixed span; a seat never taken passes to the next account along the same fixed path, at no penalty, because a silence no one can tell from not being drawn cannot be priced. Commitment begins at the claim, seats already taken do not move, and an absence shifts exactly one seat, to a successor settled in advance. Neither stalling nor engineered silence can shop for a friendlier panel, and with the dispute-open margin bounding how long a grievance can wait and the cluster-share cap bounding how much of any panel one group can hold, the three rules together close the draw to shaping.

### 6.7 The priced residual bias

No randomness of this kind is perfectly unbiasable, and this construction is not. The delay function rests on a bound on how fast the fastest single processor can run it, and the entropy rests on who supplies the window. A draw can be skewed only by an actor who both dominates the activity inside W and holds a decisive sequential speed advantage over everyone else, and even then only by the margin ε by which his processor leads. The design prices that margin. To supply the window an attacker must control a capped share of contributing clusters, and manufacturing independent-looking clusters costs the account sacrifice for each; to exploit the lead he must grind within ε·τ, which a small ε makes narrow. The residual advantage per draw is bounded, and the escrow value permitted in any single dispute, held low while the network is young, is set below the cost of realizing it, so the protocol holds an inequality of the form

value a biased draw could capture ≤ cost to bias the draw.

This is the standard the draw meets, in place of a proof of the impossible: not a randomness that cannot be skewed, but a skew that costs more than the dispute it could decide.

FIGURE/SIM: a draw timeline from the opening, with eligibility frozen at m, through the entropy window W, the delay function running for τ shown as a bar that adding processors does not shorten, the seed σ, and each eligible account privately testing v < θ; attacker sliders for window share and processor speedup show the resulting bias probability against the priced escrow cap.

### 6.8 The cluster-share cap

The filters of 6.2 keep out anyone close to a party, but not a group that certifies itself. A ring that vouches for its own members can grow without limit, and every member it adds is one more account above the threshold and far from the traders, so without a further rule a large enough ring fills the eligible set and then the panel. The cluster-share cap bounds how much of the draw any one self-certifying group can hold, by a rule every client computes the same way from the public graph. The bound is not an authority's judgment but an arithmetic each reader repeats.

A cluster is defined by the shape of the graph alone. Take the graph as it stood at the opening mark m, its accounts as vertices and its settled dealings as edges. Keep only the edges that are mutual and embedded: an edge survives when both accounts have settled with each other and their two neighborhoods overlap in at least t common accounts, a count fixed by the protocol version. The clusters are the connected components of what remains, and an account in no surviving edge is its own singleton. Connected components are a pure function of the edge set, with no seed, no ordering, and no tie to break, so every client that reads the same graph derives the same partition. The rule lumps rather than splits: a dense self-vouching ring, whose members all share neighbors, falls into one component and is counted as one cluster. To escape the count an attacker must make his accounts look mutually unacquainted, which is to forgo the very cross-certification that gave them standing, and to buy independent-looking membership from the honest graph at the per-account sacrifice priced in Section 13.

The cap turns the partition into a bound on the eligible set. Let E be the accounts that pass the threshold, the tenure, and the distance from both parties at m, and let each cluster's eligible members be its accounts within E. A cluster may fill at most a fraction φ of the admitted set, φ fixed by the version. The admitted set is computed by water-filling: every cluster starts fully admitted, and while any cluster exceeds φ of the current total it is trimmed to that share and the total recomputed, until none exceeds it. The computation has one fixed point, reached whatever order the trims are taken, so the admitted set is the same for every client. Where a cluster is trimmed, the members kept are its highest by a fixed per-account key, chosen once by the version and independent of the draw seed, so which accounts a ring loses is settled before the seed exists and cannot be reground.

The cap is enforced before the draw, not after it, and anonymity forces this. A panel is a set of pseudonyms that no one, not even a seat, can survey; a single seat cannot know how many other seats share its cluster, so no per-seat proof can attest a bound on the panel's composition. The cap is therefore folded into the eligible set itself. The admitted set is public: its members, and only its members, carry a leaf in the set the draw runs over, and its root is a function of the graph that every client recomputes. The selection proof of 6.4 already shows two things, that the seed drew the account and that the account is one of the eligible set; the eligible set it now proves membership in is the capped one. A trimmed account holds no leaf and can produce no proof. No cluster label is ever shown, because membership in the capped set is itself the certificate that the cap was met. The machinery is the one already built, a one-of-many membership proof, pointed at a set the cap has already thinned.

On the panel the bound is statistical, not mechanical, and the design says so. A uniform draw of n seats from a set in which one cluster holds at most φ gives that cluster at most φ times n seats in expectation, and a majority only in the tail of the hypergeometric law. For the small panels a young network draws, that tail is not zero. It is the same residual 6.7 prices: the escrow value a single dispute may carry is held below the cost of driving that tail up, so a cluster large enough to threaten a majority still cannot make the threat pay. The cap rests on reading the shape of the graph, and a thin graph has little shape to read, so the protection it adds is weak exactly when the network is young. This is not concealed and not repaired to zero: it is one of the reasons the young-network schedule holds the escrow bound low and lifts it only as the graph thickens enough for the partition to mean something, the same handoff Section 17 sets under genesis.

FIGURE/SIM: the reader grows a self-certified ring as a share of the eligible set and watches the water-filling trim clip it to φ before the draw, then draws panels and sees the ring's seat count sit at φ·n in expectation with a majority only in the priced hypergeometric tail; a thinness slider shrinks the graph and shows the partition degrade, tracked by the young-network escrow bound falling with it.

## 7. The sealed tally

The previous section fixed the case file and drew a panel of pseudonyms who never speak. This section builds the object that turns their private readings into one public verdict without any of them being seen: a tally that opens its own counts and never a single ballot, under a key that never wholly exists.

### 7.1 The joint per-case key

When the panel forms, its seats run a distributed key generation of the round-optimized threshold kind, producing one public key `Y` for the case and, for each seat `i`, a private share `y_i` of the matching secret. The whole secret `y = Σ y_i` is assembled at no place: each seat holds only its own share and a commitment to the others'. The generation fixes a threshold `t`, so that any `t` seats can act with the key and any `t - 1` learn nothing from their shares. Set `t` to the panel's voting majority. The same key serves twice, to seal the ballots and to sign the verdict, so the seal borrows no authority the verdict does not already require, and there is no holder to subpoena and no machine to tap.

### 7.2 Homomorphic sealed counts

The answer set is `A = {for-buyer, for-seller, unresolvable}`, naming an outcome of the trade and never a quality of the person, and each seat's ballot is a one-hot vector over `A`. Seat `i` seals its answer by publishing, for each option `a`, an encryption under `Y` of the bit `b_{i,a} ∈ {0,1}` that is `1` on its chosen answer and `0` elsewhere. The sealing is additively homomorphic: a ciphertext has the form `Enc(m) = (g^r, Y^r · h^m)` with fresh randomness `r`, and the product of two ciphertexts encrypts the sum of their plaintexts. Multiplying the sealed bits across all seats therefore yields, for each option `a`, one ciphertext of the count `C_a = Σ_i b_{i,a}`, formed by anyone from the public record with no seat opening anything. The panel then jointly decrypts the three counts and nothing else: `t` seats each contribute a decryption share carrying a proof the share is honest, and `C_B`, `C_S`, `C_U` become public while every ballot stays sealed. Decryption returns `h^{C_a}`; because `C_a` lies in `0..n`, the count is read by a bounded search no larger than the panel.

### 7.3 Validity proofs

A sealed ballot that was not one-hot would corrupt the count, so each ballot carries a short proof, non-interactive and checkable by anyone, that reveals nothing of the vote and establishes two facts: every option ciphertext encrypts a bit, a disjunctive proof that its plaintext is `0` or `1`; and the three ciphertexts together encrypt exactly `1`, a proof from the seat's own randomness that their product opens to `h^1`. A ballot whose proof fails is struck before the product is formed, so a malformed or double-weighted vote cannot enter the tally. The counts an observer forms are counts of well-formed one-hot ballots, and the arithmetic that opens them is checkable, not trusted.

### 7.4 The silent re-vote

A steward may replace its sealed ballot at any moment before the close, and only the last sealing under its case key is counted. Because every sealing draws fresh randomness and a fresh proof, a re-post that changes the vote and one that changes nothing are the same event to any watcher of the record: two ciphertexts, each hiding its plaintext. Stewards re-post at random moments as ordinary behavior, so the record carries a stream of indistinguishable updates. A steward coerced to vote a certain way complies while watched and re-seals its true answer in private, and nothing on the record betrays which posting was honest. The seal survives observation of the channel, though not the sale of the key, a limit stated below.

### 7.5 Stated bounds

Three limits are named rather than buried.

First, the opener is the majority. Because `t` seats decrypt, any `t` colluding seats could, together and off the record, open a single ballot as easily as a count. With `t` set to the voting majority, the coalition that can break the seal is the coalition that already writes the verdict, and it gains nothing by breaking it, since it faces the correlated-error penalty of the next section either way.

Second, unanimity reveals. A count of `n` for one answer discloses every ballot by subtraction, and no sealing conceals a panel that agrees completely. A briber who buys unanimity to read the votes has bought the verdict itself, at full price, in the open, under the heaviest penalty the mechanism carries. The disclosure is the visible cost of a bought consensus, not a leak an attacker exploits cheaply.

Third, a lopsided count narrows the minority. A split of `(n - 1, 1, 0)` fixes the dissenting ballot to a hiding set of size one, and in general a seat's privacy is only as wide as the smaller side it sits in. The panel grows with the stake, so it grows the crowd each vote hides in; the width of the hiding set is a parameter the escrow bound already sets. What stays public in every case is the shape of the counts, and nothing else.

FIGURE/SIM: an interactive panel where the reader sets the panel size and the vote split, watches the homomorphic product open the three counts while individual ballots stay sealed, and sees the hiding set shrink as a count approaches unanimity.

## 8. Peer-prediction scoring and the correlated-error penalty

The tally aligns the answers; it does not yet reward reading them. A panel can measure only agreement, and agreement is a treacherous target, because it pays a good guess about the crowd as richly as a good judgment of the case. This section builds the score that separates the two, and the penalty that turns collusion's payoff negative before a bloc can form.

### 8.1 Why plain majority is not enough

Reward every seat that lands with the majority, and the profit-maximizing move need not touch the evidence. Let the base rate of the obvious answer across cases be `π > 1/2`. A seat that ignores the file and votes the obvious answer collects the majority reward with probability near `π` at no cost of reading. A seat that reads pays that cost for a verdict which, on the easy cases, matches the guess anyway. Plain majority reward pays the base-rate guess and the honest read alike, so it does not single out reading as the paying strategy. It also rewards herding: a seat that expects others to guess the obvious answer does best to guess it too, and the evidence drops out of everyone's calculation. The failure is structural, not a matter of tuning the reward.

### 8.2 Agreement above coincidence

The fix is to pay agreement above the level two seats would reach by coincidence, and to charge the coincidence back. Each steward serves a batch of cases, not one, and is scored across the batch. The score reads only what the tally makes public, the opened counts of each case, together with the seat's own ballots, because a single peer's ballots are sealed forever and no record links one peer's votes across cases. The peer a seat is scored against is therefore not a named steward but a ballot drawn at random from the panel, reconstructed from the counts.

For a case `c` with panel size `n_c` and opened counts `count_c(a)` over the answers `a`, let

`q_c(a) = (count_c(a) - 1[r_{i,c} = a]) / (n_c - 1)`

be the fraction of the other opened ballots on `c` that read `a`, formed from the public counts and the seat's own vote `r_{i,c}` alone. Let

`f_i(a) = (1 / M_i) · Σ_c 1[r_{i,c} = a]`

be the seat's own answer frequency over the `M_i` cases of its batch, and let

`ḡ(a) = (Σ_c count_c(a)) / (Σ_c n_c)`

be the population frequency of answer `a` over the window's opened counts. The per-case batch score is

`S_i(c) = q_c(r_{i,c}) - Σ_a f_i(a) · ḡ(a)`.

The first term is the seat's agreement with a random other ballot on the same file. The second is the agreement its own answer habit would strike against a random ballot of the population by coincidence alone, the product of the two marginals. Their difference is the excess agreement the shared file induces above what the seats' voting habits produce on their own. Every quantity in it is public or the seat's own, so the score is computable by anyone from the counts and by the seat from its ballots, and it asks the steward nothing beyond the votes it already sealed. This is what lets the score live under the sealed tally of Section 7 and the nameless settlement of Section 9, which between them leave no peer ballot and no cross-case link for a pairwise score to read.

Two properties follow, and they are the point. Any strategy whose report ignores the file, a fixed answer, a coin, a vote of the base rate, carries no information about the other seats' ballots, so its agreement with a random peer is only the coincidence its marginals produce, and the two terms of `S_i` cancel in expectation across the batch, `E[Σ_c S_i(c)] ≈ 0`. Honest reading scores positive under one stated assumption, that two stewards who read the same file agree on it more often than their marginals would predict; then whenever any peer also reads, the shared-file term `q_c` rises above the coincidence term and the excess is the signal. This is the correlated-agreement form of the informed-truthfulness guarantee of multi-task peer prediction (Shnayder, Agarwal, Frongillo and Parkes, 2016): truthful reading is the payoff-maximal equilibrium, and no case-independent strategy competes with it. The averaging leaves the guarantee intact, because `q_c` and `ḡ` are unbiased estimates, drawn from the counts, of the very agreement rates the pairwise form measures against a named peer, and expectation is linear; the reference peer is replaced by the crowd without moving the equilibrium. The single-question surprisingly-popular mechanism (Prelec, Seung and McCoy, 2017) is a different construction for a different task, the elicitation of a forecast, and belongs only where the protocol aggregates one, not here.

Three details close the definition. First, the target is a random peer ballot and never the aggregate verdict: `q_c` counts the other seats' individual votes, so a seat is paid for predicting an independent reading, not for landing with the majority, and the herding that plain agreement rewards earns nothing above its own coincidence. Second, the answer set is ternary, and the score decomposes into two binary layers so that the binary guarantee applies cleanly. A first layer scores resolvable against unresolvable, `{for-buyer, for-seller}` against `{unresolvable}`; a second scores for-buyer against for-seller among the resolvable ballots only. Both layers read their counts off the same opened totals, `count_B + count_S` and the split within it, and the seat's score is their sum, so each layer inherits the binary guarantee and the sum inherits it too. Third, the guarantee is asymptotic in the batch. A window that has settled fewer than `M_min` cases falls back to the majority-only bar of the staged rollout, the plain agreement test with its named herding weakness, until the window carries cases enough for the coincidence estimates to clear their own noise; the peer-prediction bar takes over at `M_min`, and `M_min` is set as low as the count statistics allow.

### 8.3 The correlated-error penalty

Scoring pays reading; a separate rule punishes reading wrong together, and both settle from the same batch at its close, with no overturn and no second panel. The penalty rises with the number of seats in a batch that moved the same way against the reading the batch's own coincidence-adjusted counts reward. Let `k` be the size of that coincident bloc and `k*` the size of a bare majority of the panel. The slashed fraction of a seat's bond follows a convex schedule,

`σ(k) = min(1, (k / k*)^γ)`, with `γ > 1`,

rising from near zero for an isolated deviation to the whole bond as `k` approaches `k*`. An isolated failing score costs little, because strangers drawn apart and sworn to silence fail independently now and then. A bloc that fails the same way pays toward the whole of its stake, because independent honest error is nearly uncorrelated, so a large simultaneous deviation is itself evidence of coordination, and coordination is the thing being priced, whether or not any outside reading could name the coordinated answer wrong. The measure is computed at settlement from the opened counts alone, so it needs no truth oracle and no reopening of the verdict. Since `σ` is convex, each further seat added to a bloc costs the conspiracy more than the last, and the total cost of a decisive bloc approaches its entire stake, so the profit of collusion is driven negative before the bloc is large enough to move a verdict, save in the one case the protocol names as a limit: a panel bought whole, whose coincident answer no batch-internal measure can distinguish from unanimous honest agreement.

### 8.4 The honest-dissenter corollary

The same convexity frees the honest dissenter, and it does so without any later court to appeal to. Consider a seat that reads the file and privately suspects the emerging majority is a coordinated error rather than honest agreement. If it swallows the doubt and joins the bloc, it makes itself one more seat in a coincident mass, exposed to `σ(k)` with `k` large, near the whole bond, exactly when that mass is the kind the settlement prices as collusion. If it votes the doubt and dissents, it risks only the small minority forfeit should its own batch score fall short, and it keeps the clean, positive score its honest reading earns across the other cases of the batch, which a bought bloc cannot match on cases it did not buy. Let `p` be the seat's private probability that the majority is such a coordinated error. Dissent is preferred whenever the expected loss from joining, `p · σ(k)`, exceeds the expected loss from dissenting, `(1 - p) ·` (minority forfeit); for a bloc near `k*` the slash approaches the whole bond, so even a modest private doubt makes dissent the cheaper move. The doubt is voted rather than buried, and the panel keeps the independent private signals that a herding reward would suppress, all settled from the batch itself with no verdict ever reopened.

FIGURE/SIM: an interactive scorer where the reader picks a strategy (read honestly, vote the base rate, flip a coin, or join a bloc), runs a batch, and watches the correlated-agreement score converge to zero for every case-independent strategy and to a positive value for honest reading; a second control sets the bloc size `k` and shows `σ(k)` crossing the point where expected collusion profit turns negative.

## 9. Nameless settlement

The verdict is signed and the funds have moved. What remains is to pay the seats that judged well, return their bonds, and slash those that erred, without ever linking a steward's account to the seat it held. This section builds that settlement out of one-of-many claims, spend-once tickets, and a slash collected by silence.

### 9.1 The problem of the paid seat

A steward that collected its pay by signing with its account would name itself a member of the panel, undoing the anonymity the draw and the sealed tally spent so much to hold. Payment and bond return must be claimable without revealing which seat claims, while still barring a seat from collecting twice and barring a seat that erred from collecting at all. The record must show that some seat was paid, never which.

### 9.2 One-of-many claims from fresh keys

After the counts open, the case pool is fixed: the losing deposit plus the lapsed bonds of erring seats, divided into equal shares, one per seat of the panel. A steward collects its share from a fresh key, unlinked to its account and to its case key, but only once its batch has settled, and only if its batch score clears the bar. The claim is a membership proof of the same family as the bond return: it establishes, revealing nothing else, that the claimant knows the randomness of one recorded ballot on this case, and that its agreement above coincidence over the settlement window clears the stated bar, without disclosing which ballot it is or which other cases it served. Pay therefore turns on the batch score and never on siding with this case's majority, so a seat that read the file and dissented is paid exactly as one that agreed, and the reader is never punished for reading. The proof is logarithmic in the panel size and hides the claimant among the case's ballots at once. The pool pays one equal share to each valid, distinct claim, and a share left unclaimed, by a seat that failed the bar or never came forward, rolls forward. The record shows that a qualifying seat collected, and how many did, never which accounts they were.

### 9.3 Spend-once tickets

A membership proof alone would let one seat collect every share by claiming many times, so each claim carries a ticket, a value `T = PRF(s)` derived deterministically from the ballot's own secret `s`, unique to the seat and reproducible only by it. The pool accepts at most one claim per ticket, so two claims from the same seat collide on `T` and only one pays. The claimed payout key is bound into the proof itself, so no watcher can lift a claim from the record and redirect it. A ticket names no seat and links to no account; its only property is collision with its own second use.

### 9.4 Bond return over the batch

The seat's bond returns by a proof of the same family, taken over the batch rather than the single case: that the seat's agreement above coincidence, summed across the cases it served in the settlement window, clears the stated bar of the previous section. A claim that spans several of a steward's seats declares none of them. It ranges over every ballot settling in the window, carries one ticket per seat, and shows how many seats it covers and nothing of where they sat, so the crowd it hides in is the whole settlement rather than one panel.

The bar is checked in the proof, not by a checker who sees the votes. A seat proves, in zero knowledge, that it knows the randomness and one-hot plaintext of one recorded sealed ballot in each seat it covers over the window, and an answer-frequency vector consistent with those ballots, such that the batch score `Σ_c S_i(c)`, recomputed inside the proof from the public opened counts and the population frequency `ḡ` alone, clears the bar `B`. The statement is one of many over the recorded ballots, so it hides which ballots the seat cast; it carries one spend-once ticket per seat, so it cannot be replayed; and it reveals nothing but the tickets and the single fact that the bar is met. No peer's plaintext enters the proof, since only the public counts do, and no pseudonym or account appears in it, so the clean seat reclaims its bond without naming a seat it held. A seat that erred cannot produce the score, so it cannot produce the proof, and its bond lapses by the silence of the next section. Below `M_min` settled cases the same proof is taken against the majority-only bar of the staged rollout instead, with the correlated-error slash of Section 8.3 still read from the counts.

### 9.5 Slash by silence

A clean seat proves and reclaims. A seat that erred, falling below the batch bar, cannot produce the proof, so its bond lapses to the pool at the deadline. Paying the slash is thus doing nothing at all, and the loss is collected by silence. Escaping a deserved slash would require a false proof, which the soundness of the proof forbids. Because the slash is a non-event, undergoing one reveals nothing beyond a bond left unclaimed, and the lapsed bond is never attributed to an account. The design pays honesty by an act and punishes error by an omission, so the visible record carries claims and silences, and no names.

### 9.6 The account settles once and does not reopen

The verdict is final over the funds and over the record alike. The verdict signature moves the escrow once, by exactly one pre-signed outcome, and no later act reverses it, because a right to reclaim the money or to reopen the record would only hand the patient and the rich a lever to grind the poor into surrender. There is no appeal, no retrospective quorum, and no second look. What holds a corrupt or careless panel to account is therefore not a later court but the reward itself, which is settled the moment the batch closes and computed from what the tally has already opened.

The account settles from the batch, without a truth oracle and without a second reading. A seat's bond returns only against a clearing score, the peer-prediction score of section 8 computed over the public opened counts of the batch and the seat's own ballots, so a seat that ignored the file, voted a fixed answer, or guessed the crowd fails the bar and forfeits by that alone. Correlated error is priced on top: bonds that fail together, moving as one bloc across the cases they shared, forfeit on the convex schedule of 8.3, the more of them that move alike the more each pays, because strangers drawn apart and sworn to silence should not err in unison, and a bloc that does is the signature of coordination whether or not any outside reading could name the coordinated answer wrong. The reference throughout is the batch's own opened counts, never a later panel's opinion, so nothing is deferred to a review and nothing is ever clawed back: pay and bond return are final when the settlement window closes.

This is the deliberate shape of the mechanism, not a gap in it. The protocol does not promise to catch every bribe. A panel bought whole makes its purchased answer the very point the batch coincides on, and no score computed from that batch can call it wrong without the truth oracle the protocol denies itself; against that case stands not a second reading, which would merely restore the appeal finality exists to refuse, but the two defenses named as limits, the cost of buying a panel no one can find and the social fork of section 15. What the settled account does reach is the ordinary corruption the protocol can price: the lone sold vote, the lazy crowd-guesser, and the bloc too visible in its agreement to pass for independent error. Consequence is made certain for those and honestly left probabilistic for the panel bought entire, which is the most a court judged by imperfect people, reading evidence that can be forged, can truthfully claim.

### 9.7 No linkage remains

The account signs nothing that names its seat. The seat exists only under a case key, used for the joint key, the sealed ballot, and the verdict share, and that key is never published beside the account. Pay and bond return happen under fresh keys through membership proofs and tickets. The public facts of a settled case are the counts, the number of claims, and the total paid, and the times of the claims are drawn at random by each client inside a stated window, uniform in shape with ordinary traffic, so the hour of a claim names no one either. Between the closed counts and the paid pool there is no object that ties a steward to the case it decided.

FIGURE/SIM: an interactive settlement where the reader watches a claim prove membership in the majority and burn its ticket without revealing which sealed ballot it opens; one toggle attempts a double claim and shows the ticket collision reject it; another marks a seat as erring and shows its bond lapse to the pool by silence, unnamed.

## 10. The deadline and the long-stop ladder

A court that can hang is a hostage taker: if a verdict could be withheld forever, the power to withhold would be worth money, and a party facing loss would pay for delay rather than judgment. Every dispute therefore ends, on a clock no participant can hurry, through one of four exits: the parties' late agreement, a verdict, a tie read as unresolvable, or a default that needs no signer. This section builds the clock that fixes the deadline and the ladder that fires when every panel has failed.

### 10.1 The hybrid deadline

The deadline passes only when two independent timers have both run their course: the public clock and a delay function. The public clock beats with the work supplied to it; adding work quickens it and withdrawing work slows it, both priced far beyond any dispute the protocol carries, since shifting the clock by a tenth means commanding a tenth of all the work in the world to gain hours in a week. The delay function is the second timer, and it closes the gap the first leaves. It cannot be hurried by adding machines, only by outrunning the single fastest machine anyone holds, the same narrow speed margin the draw rests on. So the deadline cannot meaningfully be brought forward: that would take both commanding the world's work and holding a decisive hardware lead. It can be pushed back, by slowing the public clock, and slowing resolves nothing, because it delays every path equally, including the attacker's own exit, and forfeits, for every day it runs, the income the withdrawn work would have earned. The deadline is the later of the two timers, so neither a fast machine nor a burst of work alone can move it.

### 10.2 Quorate threshold and oversample

Each panel tier publishes a quorate threshold `q`, an odd number of ballots, and the draw seats `n > q` stewards. The margin `o = n - q` is the oversample, and absences up to `o` are expected and absorbed. If at least `q` ballots arrive sealed and well-formed by the deadline, the panel is quorate and the answer with the most ballots is the verdict. A steward who took a seat and cast no ballot earns nothing and its bond lapses, because a seat held silent is a seat denied to one who would have judged. To deny the case a verdict at all, an attacker must silence more than `o` seats out of `n`, seats assigned by a draw it could not predict, so the oversample sets directly how many captured seats a stall would take.

### 10.3 The tie reads unresolvable

A tie at the top is not a stall. Two answers with an equal leading count is read as the verdict unresolvable, and the pre-signed refund outcome is signed. A panel that reads one file and cannot lean either way is itself evidence of ambiguity, and ambiguity already has a verdict, the one the unresolvable ballot carries. No steward profits from engineering a tie: ballots are sealed, so a tie cannot be aimed at, and a tie pays no majority, so there is nothing to aim for. The three-valued ballot and the tie rule together mean a genuinely balanced case returns the funds rather than forcing a coin.

### 10.4 Identifiable abort

The verdict moves funds through one threshold signature assembled from the seats' shares, and the assembly is where a stall would hide. It is built so that it cannot. Each seat contributes its partial signature with a proof the part is correct, so the aggregation either completes the signature or names precisely the seats that withheld a valid share. A named withholder is excluded from the retry and pays, and the penalty rises steeply with how many withheld in the same round, by the correlated-error schedule of the earlier section: one silence is likely a failure, many together are likely a plan. To block the signature outright, colluders must fill every seat of the oversample margin, seats they could not have predicted at the draw, and every one is named and stripped together. Silence is the one act the transcript attributes, so the abort a plain multi-party signature leaves anonymous is here always owned.

### 10.5 One refill

If a panel fails, too few ballots or a blocked signature, the failed seats are struck and the panel refills exactly once, along the same order the seed fixed at the draw, under the same frozen eligibility. It cannot be shopped for a friendlier panel, because the order was fixed before any seat was known and eligibility was frozen at the opening. There is no third filling. A mechanism that refilled without limit would let a party who can silence a few seats grind through panels until a favorable one formed; one refill absorbs an unlucky failure without opening that door.

### 10.6 The milestone-ordered default ladder

If the second panel also fails, the funds move anyway. At escrow setup the parties pre-sign a ladder of long-stop outcomes that spend the disputed funds after a generous delay, with no quorum and no signer required at the time. The ladder is ordered by what the record objectively committed. Each rung names a milestone agreed at setup and a rail outcome, and a rung becomes valid only if its milestone was met and committed to the record, a carrier's signed receipt matching a fingerprint, a revealed handover secret, and no higher rung's milestone was met. The most strongly committed milestone carries the shortest delay and fires first; the last rung, a symmetric refund, carries the longest delay and becomes valid only where the record commits nothing.

The ordering is load-bearing. A bare refund default would pay the one party who wants deadlock: a buyer already holding the goods would keep the goods and take the money back, so a party who can force a stall would always prefer the refund. Ordering the ladder by committed performance denies him that, because where he holds the goods the record says so, and the rung that pays the seller fires first. Because a trace can be manufactured around a hollow performance, the bound on how much may rest on any single verdict covers the best rung as well: forcing the default must cost more than the default can pay, so a manufactured milestone buys less than it costs to stage. The last rung rides the public clock alone, with no delay function beneath it, so its delay carries a margin of several times the longest case a dispute can run, and no ordinary case reaches it.

### 10.7 Bounded delay, not a hostage

On a long-stop exit the pre-posted fees are burned, the stewards who failed pay, and neither trader gains or loses standing; both sides lose time and the fee. The party who would profit from a standstill cannot cause one alone: it requires silencing enough stewards to close the oversample margin twice in succession, on two panels drawn from a frozen set it could not predict, with every silencer named and stripped both times. The default turns the worst failure from a permanent hostage into a bounded delay, and a hostage that must be released is not worth taking. Funds can wait; they cannot be imprisoned.

FIGURE/SIM: an interactive timeline where the reader sets the oversample margin and a per-seat silence probability and watches the probability the panel stays quorate, the number of seats an attacker must name and forfeit to force an abort, and, when both panels fail, the milestone-ordered ladder firing rung by rung with its staggered delays.

## 11. Sovereignty, keys, and recovery

### 11.1 The protocol rules on the trade, not the person

The protocol decides who owes what under an agreement two parties entered freely. It does not decide whether the trade was wise, whether it was lawful where the parties live, or whether either party is of good character. Those questions belong to the individuals who bear their consequences, and the protocol holds no view on them. No supervising authority sits inside the protocol or above it. Its rules bind because the participants run them, and they bind only over what the participants have placed under them: the escrowed value of one dealing and the standing each account has itself minted. A dispute is a question about an obligation, not a trial of a person, and the record a quorum reads is the dealing's own file, not a dossier.

This is the third commitment of the design, beside the burn that mints karma and the crowd that judges: sovereignty. It has a concrete consequence for identity. The protocol cannot verify who holds a signing key, and it does not try. That the holder of a key is unknowable is the same property that lets value rest on the settlement rail without anyone's permission, and it is what keeps a reputation the property of its bearer rather than of a registrar. An account is therefore a transferable thing. It can be sold as a business is sold, carrying its history with it, because the protocol has no notion of a person to attach the history to instead.

### 11.2 A sale carries the history, never the seniority

Transferability creates a hazard the protocol must price. If standing passed silently with a key, a reputation would become a bearer instrument: years of honest conduct could be bought, and the buyer could spend the seller's demonstrated trustworthiness on a defection the seller never contemplated. The protocol closes this by separating what a sale can and cannot move.

Two things carry with the key. The karma the account minted carries, because that was paid for with real burned value and is not in question, and the account's readable history carries, because the log cannot be rewritten. One thing does not carry: the tenure. A change of hands resets the account's tenure to zero and collapses what its karma can express, and the account must earn its ceiling again as real time passes under the public clock. Because the protocol cannot observe a sale directly, it treats a sharp discontinuity in an account's conduct as the observable signal of one, and a transfer and an abrupt turn in behavior are handled by the same rule: both reset tenure. A bought reputation therefore buys the history and the minted karma, and buys back none of the seniority that let that karma be spent. The buyer holds a proof of what was done and must serve out the clock before he can wield it.

### 11.3 Losing a key, and the committed recovery lineage

A key can be lost or stolen, and an account that could survive neither would be too fragile to hold a reputation worth years. The protocol provides two instruments, both built so that no authority is needed to operate them.

The first is succession. An account retires its working key by signing a successor with the working key, and the succession takes effect only after a fixed public delay measured on the public clock. The delay is the point of the instrument: a rotation is never instant, so there is always a window between the announcement of a new key and its authority.

The second is a committed recovery key. At creation or later, an account may register a recovery key by publishing only a commitment to it, a short value that binds the recovery key without revealing it, stamped on the record at the moment it is filed. The recovery key stays hidden until it is needed. When the working key is compromised, the owner reveals the recovery key, and the reveal displaces the working key after the same public delay.

The precedence rule is what defeats a thief. Among competing claims to control an account, a claim backed by a recovery commitment filed earlier beats a claim backed by a later commitment or by the working key alone. A thief who steals a working key can sign a successor, but he cannot have committed a recovery key before he had the account, so any recovery the true owner filed before the theft is older and wins the contest. The thief cannot outrun a commitment made before the theft existed. And because the recovery commitment is itself replaced only by a supersession signed with the recovery key, and never with the working key, possession of the working key alone can never move the recovery lineage. An account changes hands in full only when its recovery lineage does, so a buyer who does not demand that the seller supersede the recovery commitment has bought an account the seller can reclaim.

Recovery is distinguished from sale on purpose. A recovery under the older commitment is not a change of hands, so it does not reset tenure. A single theft, caught and reversed through the recovery key, costs an honest account none of the standing it spent years building. The tenure reset falls on transfers and on genuine discontinuities of conduct, not on an owner defending his own account with an instrument he committed to in advance.

FIGURE/SIM: a timeline race between a thief who steals the working key and rotates it and an owner who reveals a recovery key committed before the theft, showing the public delay window and which claim wins as the commitment dates and reveal times vary.

### 11.4 Lost keys are a fresh start

An account that loses every key, working and recovery alike, is gone, and the protocol offers no way back. The refusal is not an oversight. Anyone who could restore an account from outside its own keys would be an authority over accounts, able to seize any account by declaring it lost, and a power that can restore is a power that can confiscate. The protocol holds no such power. What remains to the holder of a lost account is what remains to anyone: a fresh account at zero standing, earned again from the first burn. A fresh start is real, and it carries its real cost, the whole history left behind. The same door lets one person hold many unlinked accounts and reveal of each only what a dealing requires, because the ability to reveal oneself selectively, and no more, is what privacy is.

## 12. Economics

### 12.1 Deposits, priced to a floor

Both traders post their deposits and the dispute fee into the escrow when the trade is set, before either has cause to quarrel. Opening a dispute therefore costs no new money, and a poor but honest party is never priced out of defending itself: the fee that pays the stewards was placed in escrow at the start, by both sides, as a condition of the trade. The capital that makes fraud unprofitable is the deposit, and the deposit is sized to the dealing. It scales up with the value at stake, so a party who defects risks capital in proportion to the prize, and it scales down with the depositing account's karma, so an established account posts a thin deposit and a fresh one posts near the full value.

The discount that karma earns has a floor, and the floor is the load-bearing part of the rule. However high an account's standing, its deposit never falls to a level at which defecting on this trade becomes profitable: the deposit lost on defection always exceeds what defection could take. Good conduct buys a cheaper entry, and buys nothing more. This is why a bought reputation is not a bought immunity. The discount is all a reputation confers, and the stake that must actually be lost is posted fresh, in this trade, by whoever holds the key today. A history proves what was done; it never stands in for the capital a present dealing puts at risk.

FIGURE/SIM: deposit as a function of karma at several dispute values, showing the diminishing discount and the horizontal floor below which the deposit never drops.

### 12.2 Karma opens doors and never carries the money

One correction to a natural assumption is worth stating plainly, because an earlier account of the protocol got it wrong. Karma does not gate the size of a dealing. Standing decides who may steward, and standing is read to admit an account to roles and communities that price trust, but the value an account may put at risk in a single trade is bounded by the deposit, and in aggregate by the bond described below, and by neither's karma. The reason is the one given under sovereignty: an account can be sold, so its standing proves what was done and never who now holds the key, and letting standing authorize a larger exposure would let a bought history authorize a stranger's fraud. Money is bounded by money. Karma opens doors.

### 12.3 The aggregate exposure cap and the headroom bond

A deposit prices one dealing at a time, and by itself it leaves a hole. Nothing in a per-dealing deposit bounds how many dealings a key may hold open at once. An established account, posting a thin deposit on each, could open many dealings in a single week, collect every payment that moves outside the escrow, deliver nothing, and abandon the key. The standing forfeited was already spent in the plan, so the per-dealing deposit, correct for each dealing alone, does not bound the sum.

The protocol closes the hole by capping a key's total open exposure against a bond. Every opening states, in its signed record, the value its counterparty stands to lose if the key defaults and the escrow's own return path cannot cover it. The sum of that declared exposure across a key's unsettled dealings may not exceed the bond the key holds locked for the purpose. The exposure multiple is one: the bond covers, in full, what all of a key's open counterparties could lose at once.

Consider the exit this bounds. An attacker opens dealings whose declared exposures sum to $E$, defaults on every one, and vanishes. His gross take is at most $E$. Against each of those dealings the opening bound a pre-signed outcome that a verdict against him completes, paying the wronged counterparty out of the bond, and the bond is at least $E$. His net from the total exit is therefore at most $E - E = 0$, and he has additionally destroyed the account. The profit of the patient multi-dealing fraud, which the deposit alone did not reach, is driven to zero by the headroom bond.

The bond is held the way the escrow is held. The owner alone can reclaim it, and only after a timeout that outlasts every dealing it backs. Deposits sitting inside the key's open escrows do not count toward the bond, because a deposit answers only to its own dealing and can be recovered by a quiet cooperative close with a friendly counterparty; only the bond is capital a verdict is certain to reach. The bond is the same for every key, and karma never lifts it. Anyone who plans to disappear has already written off his standing, so a limit that grew with standing would be secured by the one asset the defaulter has already discounted to nothing. Only capital a verdict can seize changes the arithmetic of an exit.

The cap needs no enforcer, and it cannot be raced. Every opening has one position on the public record, the pair P(e) = (m, j) of the clock mark m at which its content opens and the canonical index j that the mark's own serialization fixes for it within that mark. P orders all of a key's openings into one strict sequence, identical for every client, so no two openings are ever simultaneous even when they share a mark. An opening e is admitted only if the key's running open exposure, summed over every opening at a position at or before P(e) that has not settled at a position at or before P(e), does not exceed the bond. Because that sum is an inclusive prefix over P and not a snapshot of whatever a client last saw, two openings that land in the same batch cannot both count themselves against a record that omits the other: the later in P order carries the earlier inside its sum, and if the two together breach the bond it is always the later that is void. The surviving opening is fixed by record position, never by wall-clock arrival and never by which counterparty signed first. Before funding a dealing or paying on an outside rail, a counterparty's client evaluates this same prefix as of the latest settled mark plus every pending opening it can see, confirms the bond outlives the dealing, and refuses to sign an opening that would breach the cap; and because the binding test is the on-record prefix, a breaching opening mints no karma and convenes no quorum however the signing went, so no informed counterparty gains by accepting one. An opening never funded releases its place after a short deadline stated in itself, and settlement by any path removes its dealing from the sum at its own settled position. The limit polices itself as a signature does.

FIGURE/SIM: a key's running open-exposure sum against its bond ceiling as dealings open and settle, with an attempted opening that would breach the cap rejected by the counterparty's client.

### 12.4 The unresolvable verdict, and paying for hard cases

Most disputes have a losing side, and the loser's forfeited deposit pays the stewards who judged with the outcome. One verdict has no loser: unresolvable, the reading a panel returns when the file will not lean either way, which sends the funds back to both parties. Work was still done, and someone must pay for it, or the stewards would face a call on every hard case rather than an honest reading of it. So the unresolvable verdict is funded from the dispute fees both sides posted at setup, split in equal parts among the panel, with both deposits returned alongside the disputed funds. The fee is set so that this pay clears the cost of reading the file and stays below the pay of a decided verdict. The safe call never outpays the right one, and judging that a case cannot be judged is compensated as the work it is, rather than punished into a coerced decision.

### 12.5 The protocol takes nothing

The protocol takes nothing. Every fee flows to the people who did the work of judging, and there is no issuer standing between them and the fee, because there is no issuer. This is a requirement of the design, not a matter of taste, and the reason is a single line: anyone who could profit from the court could sell it, and a court that can be sold is a court that will be. A fee-taking company would be a standing address for a subpoena and a standing price for a bribe. An ownership share priced in a market would be judicial power for sale, handing the court to whoever bought the most of it. The protocol has neither, and it forbids both, because an earning model is precisely the capturable party the whole construction exists to remove. It is funded the way shared infrastructure is funded, by the people who want it to exist and by whoever chooses to run a relay, and it is released into the public domain under the Unlicense, owned by no one so that no one can sell it. Neutrality is the product. An owner would be the flaw.

## 13. Sybil resistance

The security of the protocol is the cost of faking karma, and that cost must be dear to the patient attacker and to the rich one alike. An attack on karma has exactly two shapes: minting standing without paying its price, and holding standing without earning its upkeep. The design closes the first with a conservation law and the second with an inequality its constants must satisfy. This section states both, derives the inequality in full, and reconciles the result with the karma of Section 2.

### 13.1 Uniform creation sacrifice

Creating an account costs an irreversible sacrifice, a fixed sum destroyed on the settlement rail, uniform for everyone. A thousand accounts cost a thousand times one, and there is no volume discount, because the sacrifice is a rail output with no schedule that cheapens in bulk. The sacrifice does not by itself stop a rich attacker, who can pay it a thousand times. It sets the per-identity floor on which the rest of the defense is built: every account the attacker fields has already cost him, before it mints a single unit of karma.

### 13.2 The mint cannot be farmed

Karma is minted at one source and one posted price: an irreversible burn attached to a dealing the account has settled. The amount minted rises with the value burned, up to a fixed ceiling in each period, and each further burn against the same counterparty is worth less than the last, so the yield of any one relationship saturates and breadth across distinct counterparties is enforced by the shape of the curve, not by a rule that must be policed.

Because a burn destroys value that no one recovers, the mint obeys a conservation law. Let a set of accounts $S$ be given, of any internal shape. Write $b$ for the total value its members have burned and $\mu$ for the mint map that turns burned value into karma. The karma the set holds is exactly $\mu(b)$, its own burns and no more, and $\mu$ carries no multiplier above one at any point: no unit of karma, anywhere on the curve, is minted for less than a floor price $p_{\min}$ of destroyed value. A ring that trades only with itself gains nothing from the trading. Its internal payments net out, and the only karma any member holds is what its own burns minted, at the same posted price an honest merchant pays. There is no edge, no loop, and no endorsement that mints standing, because standing enters only where value leaves the world, and a closed loop cannot make value leave. Endorsement is absent from the protocol for exactly this reason: any instrument by which one account could raise another's standing is an instrument by which a ring could raise its own, and a multiplier above one, placed anywhere, is a press that prints karma. The mint has no such multiplier, so the mint cannot be farmed.

### 13.3 The hold cannot be farmed: the anti-farming inequality

Conservation forces an attacker off the mint and onto the only remaining path: to hold standing he does not earn back through honest trade, paying its upkeep out of pocket in the hope that the standing returns more than it costs. One inequality, which the protocol's constants are chosen to satisfy, makes that path lose money every period.

Consider a key held purely to exploit the protocol, with no real trade behind it, kept at the karma level $K^{*}$ that qualifies it to steward and past the minimum tenure $T^{*}$. Account for it period by period.

The cost of building it is paid once and is pure loss. To reach $K^{*}$ the holder must burn value $B^{*} \ge p_{\min} K^{*}$, destroyed beyond recovery, and he must wait out the tenure ceiling, which releases what karma can express only as real time passes under the public clock and which no burn can hurry. Money buys the burn. It cannot buy the wait.

The cost of holding it recurs every period. Minted karma decays at a rate $\delta$ per period, so a level $K^{*}$ sheds $\delta K^{*}$ of karma each period, and holding the level steady means reminting $\delta K^{*}$ with fresh burns. By conservation this costs at least

$$ H \;=\; p_{\min}\,\delta\,K^{*} $$

of destroyed value per period, and no arrangement of counterparties lowers it, because $p_{\min}$ is the floor price everywhere on the mint curve. The decay must be reminted with distinct counterparties, and it must be reminted with a burn: no other event replaces it. In particular, serving as a steward does not replace it. Stewarding pays a fee and mints no standing of any kind: the fee is ordinary cash, and turning cash into karma costs the same floor price as any other burn, so a key cannot steward its way to its own upkeep.

Against that recurring cost stands the most the key can earn inside the protocol in a period. There are two candidate sources, and each is bounded to the point where it cannot fund $H$.

First, the steward fee. A case pays its stewards, but the fee is set at the cost of the reading work, the sum an automated reader would charge to do the same reading. The margin above that cost is capped at or below it, so the net surplus from serving, fee minus the cost of actually reading, is not positive. A key that stewards to earn its upkeep must do the reading it is paid for, and is left with nothing over. The fee is cash, and the holder may burn it into karma as he would any other value, but the burn mints at the floor price alone, so it buys exactly the karma its destroyed value pays for and offsets no decay for free.

Second, the interest saved on the holder's own locked capital, his deposits and his bond. This is real, but it is his own money and no subsidy from the protocol: he forgoes the same interest by locking the capital that he saves by not having to lock it elsewhere, so at the margin it is a wash, and in no case is it value the protocol creates for him. It cannot be counted as a farming return.

Summing the in-protocol return, the fee nets to at most zero whether it is kept as cash or burned into karma at the floor price, and the interest term is not a protocol return at all. The largest in-protocol return $R$ that can be applied to the upkeep $H$ is therefore not positive:

$$ R \;\le\; 0 \;<\; p_{\min}\,\delta\,K^{*} \;=\; H. $$

The decay constant $\delta$ is chosen so that this holds with margin, and it holds for any ring size and any budget. Ring size does not help, because conservation makes $p_{\min}$ independent of how many accounts share the burns: a larger ring holds more karma but pays the same floor price for every unit of it, so its upkeep scales with its holdings and its return does not. Budget does not help, because a larger budget builds the position faster but does not change the sign of the per-period ledger: the return terms are capped by the reading cost and by the holder's own capital, while the upkeep grows with the karma held. The farmer's account runs at a loss every period, and a larger farm runs at a larger loss.

The honest merchant clears the same arithmetic, and this is the test of the derivation. He pays the same $H$ to hold the same standing, but his ledger carries two terms the farmer's lacks: the surplus of the real trades he actually made, which the farmer, trading with no one, does not have, and the worth outside the protocol of being trusted by strangers, which is the whole reason he sought standing and which the farmer cannot realize without doing the honest trade he is trying to avoid. The inequality does not forbid holding standing. It forbids holding standing that no real dealing pays for.

FIGURE/SIM: the per-period ledger of a threshold-holding key, upkeep $p_{\min}\,\delta\,K^{*}$ against capped in-protocol return, swept over ring size, budget, and the decay constant $\delta$, with the honest merchant's trade-surplus term added to show where the ledger turns positive.

### 13.4 Reconciliation with Section 2, and the open problem

The two results compose into the whole defense, and they map onto the two properties Section 2 gave karma. Conservation, from Section 2, closes the static farm: at any instant, a set of accounts holds exactly the karma its burns paid for, whatever its internal shape. Decay under the tenure ceiling, developed here, closes the dynamic farm: across periods, holding that karma costs more than it can return to anyone not doing honest trade. Section 2 said minted karma decays and is renewed only by fresh burns, and this section is the reason the decay is there. It is the recurring cost that the capped returns cannot meet. A burst of early activity bleeds toward zero, a ring cannot hold itself at a trickle, and there is no inflow to capture, because the mint answers to burned value alone and not to who traded with whom.

One problem stays open, and it is stated plainly rather than buried. Telling distinct persons apart without an identity document is unsolved at scale. Every cost above is a cost per account, and the whole defense assumes that an account is expensive to stand up as a distinct-looking participant. An attacker who can cheaply manufacture identities that pass for distinct people pays the per-account sacrifice but escapes the scarcity the sacrifice is meant to price, and against him the protocol is only as strong as the best answer to the personhood problem, which it does not claim to solve and which returns as a named limit in Section 16. The protocol raises the cost of a Sybil attack by a stated and derivable amount. It does not claim to make one impossible.

## 14. The architecture: the record in full

The protocol lives in two places, and the separation is load-bearing rather than incidental. Value lives on a settlement rail: escrows, deposits, bonds, burns, and the sacrifices that create accounts are outputs on that rail, and every path by which such an output may be spent is signed before it is needed. Everything else lives on the record: an append-only log of signed events that anyone may read and copy, held in full by many independent machines. A public clock binds the two. Events are gathered into batches, each batch is reduced to one short commitment, and that commitment is placed on the rail under a clock mark, so the order the rail already carries becomes an order over the record. Exactly one object ever crosses back from the record to the rail, the verdict signature, and it completes a spending path the traders signed before the dispute existed. Money never appears on the record, and nothing on the record moves money except that one signature.

This division is what lets a subjective judgment settle objective funds without a custodian. The rail supplies replicated, ordered finality for value; the record supplies cheap, redundant, self-proving storage for everything the rail must not carry: statements, evidence, ballots, and standing. The clock is the only shared reference between them, and it is a reference no participant controls.

### 14.1 When an event is on the record

An event is on the record when three conditions hold together: its actor has signed it, its commitment sits under a clock mark deep enough to be settled, and its full content is open for anyone to copy. The first two bind the signer; the third makes what was bound readable by every other party. A commitment settled but not yet opened is pending: it binds its signer and burdens no one else.

Position follows one rule, and the rule is what makes the past immutable. The canonical position P(e) of an event is the first settled clock mark at which both its commitment is settled and its full content is open on the record. It is the later of the two marks, the one at which the reader can at last see what was bound. P(e) is assigned once, at that mark, and never moves earlier. A commitment sealed at an early mark and opened only much later takes the later position, not the earlier one: the seal reserves nothing on the record but a claim its signer must still open to make real.

From this single rule, the record as it stood at any mark is fixed the instant that mark settles. The record at mark m is the set of events whose position is at or before m, and because no position ever moves earlier, nothing can afterward be inserted beneath a mark already settled. A party who commits early, waits, and opens late cannot slip his event into a position that has already passed. This is the property every other part of the protocol reads. The first-opening rule of the draw, the eligibility freeze at m, the aggregate exposure sum, the distance filter over settled dealings, an account's karma at a mark, and each tie-break all read P and nothing else. The bare mark under which a commitment first landed is not a position, and no computation reads it.

Ties are broken without discretion. Among events sharing one position, a fixed key orders them, the mark at which content opened first and the commitment's own fingerprint next, and every client applies the same key to reach the same order. If one event is anchored twice, its earliest qualifying mark governs, and an actor's own anchor of his own event is authoritative for it.

A commitment cannot stay pending without end. Its effective deadline to open is the earlier of the deadline its signer stated and a fixed protocol span K of marks after the commitment settled, with K held small. Content not opened by that effective deadline is struck, judged as never submitted, while the signature under it still binds the signer. The seal is therefore a short-lived option and not a standing one: the pending commitments overhanging any mark are bounded in age, and a reader who sees a commitment older than K marks with no open knows it is struck for good.

One further mark exists and is deliberately kept outside all of this. A signer who wishes to prove that some content existed no later than a given time may attach an existence attestation, an anchor of the content's fingerprint that testifies against postdating. Such an attestation is admissible only as exhibit content, weighed by stewards like any other evidence in a case. It is never an input to a protocol computation, and it never moves P(e). The record keeps one ordering law, and P is the whole of it.

The case file and the ballot are instances of this law, not exceptions to it. When a side seals an exhibit's fingerprint in the sealing window and opens the exhibit in the unveiling window, the fingerprint is the commitment and the reveal is the content opening, so the exhibit's position is the mark at which it is unveiled, and an exhibit never unveiled is struck exactly as any unopened commitment is. When a steward re-posts its sealed ballot at random moments to mask coercion, each re-post is another anchor of one committed event, its earliest anchor governing, and the ballot's content opens only in the aggregate the panel finally counts, never alone. The seal-then-unveil discipline of the case file and the re-seal of the ballot are the one rule read in two named windows, and the record orders them by the same P it orders everything else.

### 14.2 What the record carries, and what it declines

The record carries load only for events that reference value on the rail. A load-bearing event names a rail output, a sacrifice, a burn, an escrow, a bond, or an opening, or else it belongs to an open case; relays are obliged to carry these, and clients replay these. Free-floating content that names no output is carry-optional and never load-bearing, so no account can compel the network to store weight it did not pay for. The cost of the permanent record grows with paid conduct, not with unpriced noise, which is the property that keeps a public log from becoming a public dumping ground.

### 14.3 Three roles, none trusted for correctness

Three kinds of machine carry the protocol, and not one of them is trusted to be correct.

A **relay** stores the log and serves it to anyone who asks. Relays are assumed hostile; the answer to a hostile cache is redundancy, since any machine may run one and the same event rests on many.

A **client** reads the log and verifies it. It can replay every load-bearing event under the fixed weights, or it can check a single account's standing from only the events that name that account, because karma is a fold over those events and no account's standing depends on a global computation. Local verifiability is what makes the record light to audit: a reader who cares about one account never recomputes the graph.

A **summary publisher** posts a bond and publishes signed totals, so a client may read an aggregate without gathering it. The bond is a rail output with a pre-signed forfeiture path, and any client that replays the log and proves a discrepancy completes that path, so a false total is corrected by arithmetic and no judge is called. The bond is at least the largest value a false total could steer before its challenge window closes, so a high-value read waits out that window. The honesty of a summary therefore rests on some honest replayer existing and able to challenge; where none does, the safe path is the reader's own replay.

Placing a batch commitment on the rail is an action, not a fourth kind of machine: any participant may anchor a batch, including an actor anchoring only his own event. No role holds authority, because every object proves itself. A signature, a clock mark, a delay function's output, and a selection proof are each checked by the reader and never believed on the sender's word.

### 14.4 Censorship and eclipse, bounded and named

Relays are caches, not gatekeepers, under one stated assumption: each participant reaches at least one honest relay. Under it, a relay that refuses an event delays it at itself and nowhere else, since any machine may carry any event and the order over events is set by the public clock, which no relay controls. An actor whom every relay refuses can place his own commitment on the rail himself, so suppressing an event outright means censoring the settlement rail, whose price the deadline has already fixed. Censorship degrades to delay.

Where the assumption fails, the failure is bounded and named, not defended to zero. An eclipse that cuts specific eligible accounts off from every honest relay can shift seats toward the accounts an attacker can reach, and because a silence no one can distinguish from not being drawn cannot be priced, that shift is not directly penalized. It is bounded instead by the cap on any one cluster's share of a panel, by the oversample margin, and by the default ladder that ends every stalled case. It is a residual of the same class as the delay function's speed margin.

The self-anchoring escape is for a trader's funds, which are not anonymous. It is never a channel for a steward's anonymous ballot, which a rail output would link back to a seat, so a censored steward's only clean recourse is another relay, and total censorship of a whole panel degrades to no verdict and the default ladder, not to a stolen one.

FIGURE/SIM: an eclipse dial the reader turns from zero to full, showing seats drift toward the attacker's reachable set while the cluster cap, oversample margin, and default ladder hold the shift inside a named bound rather than letting it run to a captured verdict.

### 14.5 Who pays to carry it at the edge

Who runs the relays, and why, is answered at the edge and not by the protocol, which pays no one. A relay or a summary publisher may charge those who read through it, as shared infrastructure is funded by those who use it, and the protocol neither collects nor forbids that charge. This leaves one tension, stated plainly: a relay paid by its readers may refuse a non-payer, which is the same reachability gap named above, so the liveness of the record for a given account rests on at least one relay willing to carry for it. The protocol makes carrying cheap and permissionless; it does not promise that someone will carry for free.

### 14.6 What the record keeps and forgets

The record grows, and it forgets on stated terms. One part is kept for as long as the protocol runs: the burns and settled dealings that carry karma, the openings, the verdicts, the movements of bonds, and the counts an exposure sum reads. This part grows with conduct, and a client replays it cheaply, because each case adds a bounded, fixed amount to it. The rest is kept only as long as it is needed. Exhibits may be pruned to their fingerprints once their settlement span has passed, and because each verdict is signed over its file's own fingerprint, what a quorum judged stays provable after the exhibit itself is gone. Traffic whose only purpose was to hide a sender may be pruned once its settlement window has closed. An opening never funded releases its place after the short deadline it names. So the permanent state grows with the graph of conduct and not with the volume of evidence.

One cost is stated without softening. Every eligible account fetches every case, because a case addressed to its panel would name that panel to whoever carried the message. That is the price of a panel no one can find. It is held down per case by the bounds the case file already sets on submissions, and it prunes with the case's traffic once the case has settled. It is the single place the record's cost grows with the number of disputes and the size of the eligible set, rather than with conduct alone, and the design pays it deliberately to buy an unlocatable quorum.

## 15. The social fork as final backstop

Behind every mechanism above sits one more. It is weaker in kind, because it is a recourse of coordination and not of arithmetic, and it is the last one, standing where the priced defenses end. Karma is a computation over a public log under fixed weights, not an instrument an attacker can own. What an attacker can acquire is accounts, keys, and burns written to the log; what he cannot acquire is the readers' choice of which computation to run over that log.

If a set of accounts is shown to be a coordinated fabrication, clients can adopt a new version of the rules, a new fixed weighting, that denies those accounts standing, and recompute from the same log. A version is published whole, so within any version everyone still derives one number, and what forks is only the choice of version and never the arithmetic inside it. Nothing is confiscated, because the log is untouched, and nothing is voted on, because each reader chooses for itself which version to trust, exactly as it already chose to run the protocol's weights at all.

### 15.1 Consistency with per-account locality

The fork is cheap, and it is non-custodial, precisely because standing is local. An account's karma is a fold over the events that name it, so a new version is a new fold, applied by each reader to each account on its own. Denying the flagged set standing means zeroing the weight on the flagged accounts' own burns. Because standing depends only on the events that name an account, this changes only the flagged accounts' numbers and leaves every honest account's number identical across the two versions. There is no global re-tally, no coordinator, and no moment at which anyone holds everyone's standing. The fork inherits the same locality that lets any reader check any one account from that account's own events: it is that check, run under a different set of weights, for the accounts a reader has chosen to discount.

FIGURE/SIM: the same log read under two versions of the weights, with honest accounts' numbers identical across both versions and the flagged ring's numbers dropping to zero under the second, so that only the flagged nodes move.

### 15.2 The attacker keeps his entries and loses his audience

The log cannot be rewritten, so the attacker keeps his entries. His burns happened, and they stay on the record. Under the version his readers have adopted, those burns mint nothing, so he holds his entries and no audience. The prize for capturing the graph is a graph whose readers have left.

This is a recourse of coordination, and the protocol claims no more for it. It rests on readers agreeing to move, and it can fail if they do not. But it changes the economics of the last attack. Buying the graph buys a set of log entries and the readers' trust that those entries are honest, and the fork lets the readers withhold the second while the attacker keeps only the first. It is the backstop behind the graph-purchase limit named next, and it turns that limit's residue into the cheapest kind of nothing an attacker can buy.

## 16. Limits in full

The protocol rests on reasoning about how people act, not on evidence that it works, and it keeps the two apart. It cannot be proven in advance, and a correlation in early data would not prove it either. What can be shown is where it must hold and where it cannot. Four limits survive every part of the design. They are named here, not buried, and each is given with the bound that contains it.

### 16.1 Bought keys

A signing key can be bribed, and no seal on a ballot stops its owner from selling the vote or proving to a buyer how it was cast. The seal defends against coercion, not against a willing seller. A steward can re-post its sealed ballot so that a vote changed under threat looks the same as a vote that changed nothing, but a steward who hands over its case key and secret has sold the vote outright, and no construction recovers a secret its holder chose to give away. What the sale cannot deliver is a score. The bought vote is still measured against the batch, and a vote bought to swing a particular case departs from the honest reading the batch rewards, so it fails the bar and forfeits the bond behind it. Buying a seat's compliance is possible. Buying a profitable and unpunished verdict is bounded by the cap on how much value may rest on a single verdict while the network is young, and by the steep penalty on stewards who err together.

### 16.2 Off-protocol collusion

The reward that makes honest reporting the paying strategy weakens when stewards coordinate, and stewards who find a channel outside the protocol can coordinate. Against this stands the structure that keeps them apart. The draw is anonymous, no roster of a panel is held anywhere, and a steward knows nothing of the others who sit with it, so coordinating is not joining a conspiracy already assembled but building one among strangers the system is designed to keep from finding each other, inside the very system their standing is worth something in. And the penalty for correlated error rises steeply with the number who err together, so a bloc that moves the same wrong way pays toward the whole of its stake. Collusion is not impossible. It is made expensive, self-incriminating in proportion to its size, and unrewarding to the point that a bloc's expected return is negative before it forms.

### 16.3 Personhood without identity

Telling distinct persons apart without an identity document is unsolved at scale, and it is the one limit with no internal backstop. Every cost the protocol imposes is a cost per account, and each assumes an account is expensive to field as a distinct participant. An attacker with a cheap supply of identities that pass for distinct people, whether real humans he can rent or a defeat of the personhood problem in his favor, pays the per-account sacrifice and escapes the scarcity it was meant to price. The protocol imports an external signal of personhood only where a costly reputation graph already exists, and only under a capped and versioned rule that prices the imported standing as if it had been burned here, so a foreign graph seeds a start without minting unpriced weight. That is a mitigation, not a solution. The protocol raises the cost of the attack and does not claim to make it impossible.

### 16.4 Graph purchase

The final limit is the attacker who does not fake the graph but buys it: real accounts, real keys, real standing, acquired with real money. The defense is that the graph is expensive to buy, not that it cannot be bought, and expense is a bound, not a wall. Everything above raises the price: the uniform sacrifice per account, the floor price of every minted unit, the decay that must be paid every period, the tenure that money cannot hurry, and the caps on any one cluster's share of a panel. Behind that price sits the backstop of Section 15. An attacker who pays it acquires a set of log entries and the readers' belief that those entries are honest, and the fork lets the readers withhold the second while he keeps only the first. The protocol does not claim to be unstoppable. It claims to make the cost of capturing it exceed the value it protects, for stakes kept within that bound while the network is young, and to name the places where that claim rests on price rather than on proof.

## 17. Deployment walkthrough

The protocol begins with no accounts, no standing, and no panel, and the design states openly how it crosses from there to a working network rather than assuming a populated one into existence.

The first machines are relays, which anyone may run and which serve every event to everyone. A first implementation runs some and needs no permission to; a later one adds more, and the log rests on all of them at once. Nothing about the record's structure changes as the count of relays grows, so this axis needs no bootstrapping ceremony.

### 17.1 Genesis stewards and the triggered handoff

An empty graph cannot draw a panel. The quorum's filters assume accounts above a threshold and several steps apart, and on the first day there are neither. Rather than conjure a panel, the protocol runs a disclosed and bounded genesis. A named, published set of genesis stewards decides the first disputes under a handoff fixed in advance: once the count of accounts qualified to steward passes a stated threshold, the clock mark that crosses it hands judgment to the ordinary draw and the genesis set retires. The arrangement is disclosed to every trader before he commits, exactly as the young-network regime of the quorum is disclosed, because weak protection named is a price a young network may accept and weak protection hidden would be a fraud by the protocol.

Because the genesis stewards are named, and a named arbiter is a target, the escrow bound is held especially low under genesis, lower than the young-network schedule alone would set it, and it lifts only as the draw takes over. Two honesty limits govern the handoff. The defense that stops a self-dealing ring from packing a panel, the bound on any cluster's share of the draw, rests on reading the shape of the trust graph, and a first profile may not yet carry that reading. Until it does, the draw resists a manufactured ring only as far as the escrow bound allows, so the threshold that triggers the handoff must itself be set high enough, and gated tightly enough, that a cheap ring cannot cross it to seize the draw it unlocks. The genesis is honest about being a bridge, not a fortress.

FIGURE/SIM: a genesis timeline where the reader raises the qualified-steward count toward the handoff threshold and watches the escrow bound track upward, with a slider that tries to cross the threshold using a manufactured ring and shows why the gating and the low bound make the seizure unprofitable.

### 17.2 Capped graph imports

Where a costly reputation graph already exists, its standing can seed the first accounts, so the genesis is not judged by strangers with nothing at stake. Such an import is capped and versioned, and the standing it grants is priced as if it had been burned here, so a foreign graph seeds a start and never mints weight without a matching cost. An uncapped read of an outside graph would be an unbounded mint; the cap and the burn-equivalent pricing close that hole while still borrowing the cold-start standing.

The natural graphs to read are those already built on costly, signed, portable reputation rather than on a platform's private ratings, since only a graph whose standing was itself paid for can be repriced here without importing an unearned weight. Chronicle Network, the open and ownerless reputation graph developed by Luka Dover and the Cartographers Guild [12], is the closest existing instance of such a graph and the most natural first source to read: its entries are signed, its costs are real, and no company owns the result, so an import from it grants standing that a burn already backed somewhere. Reading Chronicle does not make the two protocols one, and it imports Chronicle's own capture surface only to the extent the cap allows; the young network borrows a beginning and then earns its own graph. An interoperating pair of ownerless graphs, each priced in its own costly acts and each readable by the other under a cap, is the general shape by which portable reputation escapes the cold start without a central issuer to seed it.

A companion measure smooths the same early period. While the network is young and no outside venue yet reads its karma, asking a newcomer to destroy value for a standing nothing outside can spend would earn nothing, so a small floor of karma settles from an honest dealing itself, with no burn required. The deliberate burn is optional on every dealing, and a hundred honest trades that burn nothing simply move no karma beyond that floor. As the network matures and outside demand for its standing appears, the burn becomes the path to standing above the floor, and the floor recedes.

### 17.3 A clean trade, end to end

A clean dealing runs to completion without a panel. Two parties agree, and each client funds the two-of-two output on the settlement rail with the price and its deposit, and signs in advance the outcomes the dealing may take. The opening is written to the record, signed and marked, and it counts against each key's exposure sum from its place in the order. The trade completes, and the parties close the output cooperatively on the rail, the one path that needs only their two signatures. Each writes the settled dealing to the record, and a party who wants standing from it attaches a burn, a sum destroyed against the dealing's own record, which mints karma up to the period's ceiling, more for a fresh and distant counterparty than for a familiar one. The exposure the opening booked is released. No steward is drawn, no fee is spent beyond the rail's own, and the public clock has only to mark the events. The quorum exists for the trade that does not end this way.

### 17.4 A disputed trade, end to end

A disputed dealing calls every part in turn. Either party opens a dispute by a signed record naming one escrow, and the opening consumes the escrow on the rail, so the timeout can no longer run. The first opening for that escrow is the only one that counts, and the clock mark upon it freezes eligibility: the threshold, the distance from both parties, and the cluster caps are read off the record as it stood at that mark. A sealing window opens, and each side publishes the fingerprints of the exhibits it will rely on; the relays carry them, and no reader learns more than a count. The sealing window closes and an unveiling window opens, and each side publishes its exhibits in full onto the same record, where a submission stands or is struck by a rule every reader computes alike.

Only when the file is closed does entropy collection begin: a fixed window opens, the changing seeds of accounts that act inside it are combined, the combined value is joined with the opening and its clock mark, and the whole is passed through a delay function no parallel hardware can hurry and that runs longer than the window can extend. Its output is the draw seed. Each eligible account checks privately, against its own key, whether the seed selected it, and a drawn account takes its seat by acting under a key built for this case alone. The panel that forms is a set of stewards unknown to the traders, to each other, and to the relays that carry their messages.

The stewards jointly build the case key, each holding a fragment and the whole never existing. Each reads the one public file and casts a ballot sealed under the joint key, carrying a proof that it holds one valid answer and revealing nothing else. When voting closes, anyone forms the sealed counts, the panel opens the counts and no single ballot, and the answer with the most ballots is the verdict. The verdict is signed under the same joint key, and that one signature completes exactly one pre-signed outcome on the rail: buyer paid, seller paid, or funds returned. Later, and apart, each majority steward collects its share and reclaims its bond by nameless proofs against the public record, and the losing deposit and the lapsed bonds of the seats that erred pay the seats that judged with the outcome. If too few stewards act, the panel refills once along the order the seed fixed, and failing that a pre-signed default on the rail moves the funds after a generous delay with no signer required. At every step the rail holds the value, the record holds the evidence and the votes, the clock orders them, and one signature is all that crosses.

FIGURE/SIM: a step-through of one disputed dealing from opening to settlement, letting the reader pause at the eligibility freeze, the seal-then-unveil windows, the delay-function draw, the sealed tally, and the single verdict signature, and letting the reader kill stewards to watch the refill and then the default ladder engage.

### 17.5 The staged profile, minimal to full

A first implementation need not carry every mechanism at once, and the instrument that degrades the young-network quorum also defines what it may defer. A minimal profile runs the record and the relays, accounts and their sacrifice, the two-of-two escrow with its cooperative close, timeout, and verdict outcomes, a karma reduced to burns against settled dealings with distinct counterparties under a tenure ceiling, small panels of disclosed stewards paid by plain majority, disputes whose evidence proves itself, and tight caps on escrow value. It defers the sealed tally, the anonymous draw, the delay function, the cluster-share cap, and the batch scoring, and it discloses each deferral and the low cap that deferral justifies, so a trader always knows the strength of the protection he trades under.

Later profiles add the sealed ballot, then the anonymous draw and the delay function, then the cluster-share cap, the batch scoring, and the nameless claims, and each lifts the cap only as far as its added protection earns. The protocol is therefore not all or nothing. It has a smallest honest form a first market can use, and a stated path from there to the whole.

## 18. Parameter appendix

Every tunable below is a construction choice, not a measured quantity, and each is stated with its role and the constraint it must satisfy rather than a claimed optimum. Illustrative default orderings are given where they clarify a relationship; they are example settings for a first profile, not empirical findings.

### 18.1 Karma parameters

**Mint ceiling (`M`).** The maximum karma a single account can mint in one period, and the ceiling beyond which further burns against the same counterparty are worth progressively less. Its role is to make the mint answer to real time as well as to money: a wealthy actor can reach `M` within a day, then must wait out the tenure curve like anyone else. `M` also bounds the per-period holding cost in the anti-farming inequality below.

**Decay constant (`δ`).** The fraction of minted karma that decays each period, renewed only by fresh burns. Its role is to force continuous cost on held standing, so a parked account or a ring bleeds toward zero. `δ` is the parameter that carries the anti-farming inequality, derived in full below.

**Tenure curve (`T`).** The schedule by which the ceiling on what an account may *express*, as opposed to what it holds, rises with unbroken account age against the public clock. Its role is to price seniority in time that no one can buy in parallel. `T` resets to zero on a discontinuity (a transfer or a sharp break in conduct); it is not reset by a recovery under an older commitment.

**Account-sacrifice cost.** The uniform irreversible sacrifice required to create an account. Its role is Sybil pricing at the identity layer: a thousand accounts cost a thousand times one, with no volume discount.

**Import cap.** The ceiling on standing a pre-existing outside reputation graph may seed into a new account, priced as if burned here. Its role is to let a cold start borrow standing without minting unpriced weight.

#### The anti-farming inequality and its derivation

Karma is burn-conservation: any set of accounts holds exactly the karma its own burns minted, whatever its internal shape, so the mint itself cannot be farmed. An attacker's only remaining path is to *hold* a threshold key he never earns back through honest trade, and one inequality, which `δ` must satisfy, prices that path out.

Consider one threshold key held purely to steward, with no real trade behind it. Building it costs an irreversible burn and a forced wait under the tenure curve, both pure sunk loss. Holding it costs, each period, the karma it must remint to offset decay. To sit at the karma threshold `K*`, the key loses `δ·K*` of standing per period and must remint it. Reminting is possible only by burning value, and if `p` is the lowest marginal value-burned-per-karma-minted under the schedule, the per-period holding cost is at least

    H  =  p · δ · K*      (feasible only while δ·K* ≤ M; above that the threshold cannot be held at all).

Against `H` stands the most the key can earn *inside* the protocol per period:

    R  =  m + i ,   with   m ≤ c ,

where `m` is the steward margin, capped at or below `c`, the cost an automated reader would charge for the same work, and `i` is the interest saved on the key's own capital by the deposit-floor discount its standing buys. Both terms are the holder's own value: `m` is fair pay for labor, not minted karma, and `i` is a return on his own locked capital, not a subsidy. Stewarding mints no standing; `m` is cash, and burning it into karma destroys it at the floor price like any other value, so the whole of `R`, whether kept as cash or converted, falls short of the `δ·K*` that decay removes each period. **Service cannot pay for its own seat.**

The anti-farming inequality is therefore that `δ` is chosen so that, per period,

    H  >  R        i.e.        p · δ · K*  >  c + i,   equivalently   δ  >  (c + i) / (p · K*).

It is size-independent. A ring of `n` self-dealing keys holds, by conservation, exactly what it burned, so holding `n` thresholds costs `n·H` per period, while `n` keys can serve at most `n` seats and earn at most `n·R`. The factor `n` cancels: `n·H > n·R` reduces to `H > R`, for any ring size and any budget. An honest account clears the same arithmetic, but its return also carries the surplus of the trade it actually made and the worth, outside the protocol, of being trusted, which the forger lacks. The forger pays `H` every period and can never close the gap from inside; the honest trader pays `H` too, and closes it from the trade itself.

FIGURE/SIM: a control that sweeps `δ`, `K*`, and ring size `n`, plotting per-period holding cost `H` against in-protocol return `R` and showing the crossover where holding the threshold turns permanently loss-making regardless of `n` or budget.

### 18.2 Trade and exposure parameters

**Deposit floor.** The lowest a per-trade deposit can fall as standing rises. Its role is to keep the fresh stake lost on a defection above the profit of that defection, however high the karma; standing buys the discount down to the floor, never past it.

**Exposure multiple (`= 1`).** The ratio of a key's declared open exposure to the bond that backs it, set to exactly one. Its role is to make the bond cover in full what every open counterparty could lose at once, so the profit term of a total exit is zero. Each opening declares the value its counterparty stands to lose if the key defaults and the escrow's own return path cannot cover it, and the sum across a key's unsettled dealings may not exceed the bond.

**Dispute-opening margin.** The fixed span before an escrow's timeout matures inside which a dispute may still be opened, sized so a case opened at the last valid moment still concludes first. Its role is to deny a party the tactic of sitting on a grievance until the eligible set drifts his way.

### 18.3 Draw and panel parameters

**Karma threshold (`K*`) and minimum tenure.** The floor of standing and account age required to enter the eligible set. Their role is to seat only accounts with something at stake and a history to lose; karma buys eligibility only, never a heavier vote.

**Graph distance.** The minimum number of steps a steward must sit from both parties in the trust graph. Its role is to bar anyone who knows either trader. It relaxes on a disclosed schedule in a thin network, with the escrow bound tightening in proportion.

**Cluster cap.** The maximum share of the eligible set, and of the panel actually drawn, that any one trust cluster may hold. Its role is to stop a self-certifying group from packing a quorum however large it grows.

**Panel size and quorate threshold.** The odd number of seats drawn and the smaller odd number of sealed ballots that make a panel quorate. Panel size grows with the stake, so the pay for reading always clears its cost and no large sum rests on a handful.

**Oversample margin.** The number of seats drawn above the quorate threshold. Its role is to absorb absences and to force colluders who would block the verdict signature to fill every seat of the margin, all of them named and stripped together if they withhold.

**Delay-function span.** The fixed wall-clock time the delay function takes, unshortenable by parallel hardware, set to run longer than the entropy window can extend. Its role is to ensure no one holds the draw seed before the window closes, pricing out both the last-actor and the quiet-hour biasing attacks.

### 18.4 Case-file and deadline parameters

**Sealing window.** The span in which each side publishes only the fingerprints and count of its exhibits. Its role is to fix each side's evidence before either sees the other's, so a forgery must be built before the exhibit it rebuts is seen.

**Unveiling window.** The span in which each side publishes its exhibits in full. Its role is to complete and freeze the case file before a single steward is drawn; unveiling is all-or-nothing.

**Settlement span.** The stated period after a verdict during which a steward's batch closes and its pay and bond return are computed, from the opened counts and the seat's own ballots, with no overturn and no second panel (8.3, 9.6). Verdicts are final over funds and record alike; a bond returns against a clearing score and a coincident bloc forfeits on the convex schedule, both settled once at the close of the span, after which exhibits may be pruned to fingerprints.

**Long-stop delay.** The generous delay after which a pre-signed default outcome moves the funds with no signer, carrying a margin of several times the longest case a dispute can run. Its role is to turn the worst failure from a permanent hostage into a bounded delay.

**Time-to-verdict budget (D_max).** The maximum wall-clock span a dispute can consume from opening to its final exit, equal to the sum of the sealing window, the unveiling window, the entropy window with its extensions, the delay function span, two voting spans (the first panel and its single refill), and the longest-rung ladder delay. Its role is to give the opening-cutoff margin Δ a concrete floor (4.4) and to state honestly how long a dispute takes. First-profile magnitudes: sealing two days, unveiling one day, entropy half a day, delay function three quarters of a day, each voting span two days, giving a verdict on the ordinary path in about six to seven days and a worst case, both panels failing, bounded at roughly a month; the settlement span, about a week, runs after the verdict and settles the bonds without gating the funds.

**Summary challenge window.** The span a high-value read of a bonded summary must wait out before relying on it, with the publisher's bond set at least to the largest value the summary could steer before the window closes.

### 18.5 Genesis parameters

**Genesis threshold.** The count of accounts qualified to steward that, once crossed, hands judgment from the named genesis set to the ordinary draw. Its role is to time the handoff; it must be set high enough, and gated tightly enough, that a cheap manufactured ring cannot cross it to seize the draw it unlocks.

**Genesis escrow bound.** The cap on escrow value while the named genesis stewards judge, held below even the young-network schedule because a named arbiter is a target, and lifted only as the anonymous draw takes over.

## 19. Interactive simulations

Six simulations attach to this article. Each lets the reader play the adversary against one protocol claim and watch the mechanism, not an assertion, defeat the attack. Each entry names the claim it tests.

**The lazy steward.** Tests that the batch peer-prediction score pays reading and nothing else: a steward who votes without reading agrees only by coincidence and, scored across a batch for agreement above chance, earns nothing over many cases however he guesses.

FIGURE/SIM: the reader runs a lazy or copycat voting strategy across a batch and watches its batch score converge to zero while a reader's score stays positive.

**Buy the verdict.** Tests that a bought vote cannot deliver a score: a briber may move one sealed count, but the sold vote fails the batch's bar, forfeits its bond, and the correlated bloc pays toward the whole of its stake, so corrupting a verdict costs more than the verdict can pay.

FIGURE/SIM: the reader buys votes up a sliding budget and watches purchased seats lose their bonds faster than the swung outcome returns.

**Pack the draw.** Tests the cluster-share cap, frozen eligibility, and unpredictable draw: a self-certifying cluster grown to any size still cannot fill a quorum, because its share of the panel is capped and the seed is unknown until the case file closes.

FIGURE/SIM: the reader grows a manufactured cluster and watches its expected seats plateau at the cap no matter how large it becomes.

**Farm a ring.** Tests burn-conservation and the anti-farming inequality: a ring trading in a circle mints exactly what it burned, holds only the karma its burns paid for, and bleeds under decay, so holding the steward threshold costs more per period than the threshold can return, for any ring size or budget.

FIGURE/SIM: the reader sets ring size and budget and watches per-period holding cost stay above in-protocol return at every scale.

**The perfect exit.** Tests the exposure cap at multiple one: a patient fraud opens many thin-deposit dealings and vanishes, and finds the locked bond covers full declared exposure, so the profit of a simultaneous total default is bounded to zero and the take is only what fresh capital he already burned.

FIGURE/SIM: the reader opens dealings up to the cap and watches the seizable bond track total declared exposure one-to-one.

**Demand an appeal.** Tests finality, the deadline, and the default ladder: a party who withholds or demands to reopen, to grind the other into surrender, finds every dispute ends on a clock no one can hurry, through a verdict, a tie read as unresolvable, or a signer-less default, and that the verdict is final over funds and record alike, so a war of attrition has no move to make. Accountability for the panel is not a later court but the reward settled the moment the case closes, which the sim shows leaving the attritionist nothing to grind.

FIGURE/SIM: the reader stalls and demands reopening and watches the hybrid clock and long-stop ladder settle the case anyway at a bounded, unhurryable deadline.

## References

1. J. R. Douceur. The Sybil Attack. In Peer-to-Peer Systems (IPTPS 2002), LNCS 2429. Springer, 2002.
2. E. J. Friedman, P. Resnick. The Social Cost of Cheap Pseudonyms. Journal of Economics and Management Strategy 10(2), 2001.
3. S. Micali, M. O. Rabin, S. P. Vadhan. Verifiable Random Functions. FOCS, 1999.
4. D. Boneh, J. Bonneau, B. Bünz, B. Fisch. Verifiable Delay Functions. CRYPTO, 2018.
5. V. Shnayder, A. Agarwal, R. Frongillo, D. C. Parkes. Informed Truthfulness in Multi-Task Peer Prediction. ACM EC, 2016. (The correlated-agreement peer-prediction score of section 8.)
6. D. Prelec, H. S. Seung, J. McCoy. A Solution to the Single-Question Crowd Wisdom Problem. Nature 541, 2017. (The surprisingly-popular forecast mechanism; used only for the outcomeless forecast of section 15, never for the batch score.)
7. C. Komlo, I. Goldberg. FROST: Flexible Round-Optimized Schnorr Threshold Signatures. SAC, 2020.
8. R. Gennaro, S. Jarecki, H. Krawczyk, T. Rabin. Secure Distributed Key Generation for Discrete-Log Based Cryptosystems. EUROCRYPT, 1999.
9. R. Cramer, R. Gennaro, B. Schoenmakers. A Secure and Optimally Efficient Multi-Authority Election Scheme. EUROCRYPT, 1997.
10. J. Groth, M. Kohlweiss. One-Out-of-Many Proofs: Or How to Leak a Secret and Spend a Coin. EUROCRYPT, 2015.
11. T. Dryja. Discreet Log Contracts. MIT Digital Currency Initiative (manuscript), 2017.
12. L. Aumayr, O. Ersoy, A. Erwig, S. Faust, K. Hostáková, M. Maffei, P. Moreno-Sanchez, S. Riahi. Generalized Channels from Limited Blockchain Scripts and Adaptor Signatures. ASIACRYPT, 2021.
13. C. Menger. On the Origin of Money. The Economic Journal 2(6), 1892.
14. L. von Mises. Human Action: A Treatise on Economics. Yale University Press, 1949.
15. H.-H. Hoppe. A Theory of Socialism and Capitalism. Kluwer Academic Publishers, 1989.
16. E. Hughes. A Cypherpunk's Manifesto. Essay, activism.net, 1993.
17. L. Dover. Chronicle: An Open Protocol for Public Trust and Accountability on the Web. Cartographers Guild, https://chronicle-network.org (accessed 2026). Related work: an open, ownerless graph of costly, signed reputation.

---

*Released into the public domain under the Unlicense. No rights reserved. No owner.*