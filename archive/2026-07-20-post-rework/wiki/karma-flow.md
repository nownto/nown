# Karma flow: how karma is attained and radiated

The fundamental building block (Niko's architect question, 2026-07-20): how does a key attain and
radiate karma as it associates with other keys, what variables are tracked and ZK-provable, what is
the success oracle, and in a transaction how does karma flow (who gets how much, from where, when).
This is the mechanism [[karma]] and [[SPEC]] rest on. A design proposal, defensible; open edges are
in [[TODO]] known issues.

## 1. The unit: an interaction in a context

Karma changes only through an **interaction** between keys inside a **context**. A context is a
construct one user defines for a use case: a trade, a contract, a hire, an access grant. The context
sets two things: the **success oracle** (how the outcome is decided) and the **karma rule**
(magnitudes and flow). The context's creator sets it; any key may interact under it with its own key.

## 2. The success oracle (context-dependent, composable)

An oracle decides success or failure. Three kinds, which compose:
- **Attestation.** Both parties sign that the interaction completed. Silence with no dispute reads as success.
- **Quorum.** On a dispute, or when a context needs a fact ratified (a contract's terms met, a delivery
  confirmed), a drawn [[quorum]] of high-karma strangers judges. The same quorum that settles a money
  dispute can ratify a non-monetary agreement.
- **Karma as its own oracle.** The context's rule reads karma directly. A hire takes the top-karma keys
  matching the employer's stated karma rule for the role; an access gate opens when a key clears a bar.
  Here the karma balance is the oracle and the outcome is automatic.

## 3. Attainment and radiation: the flow

Karma is not printed and not a hoard. It flows through association.

To gain karma a key needs another key to **associate** with it in a context, and the interaction to
succeed. A key that associates puts a measure of its own standing behind the interaction.

- **On success**, karma radiates to you from the standing of the keys who dealt with you, bounded by
  (a) the **stake** at risk in the interaction and (b) the **standing of the associating key**. Dealing
  well with a proven key radiates more than dealing with an unknown. Both parties radiate to each other.
- **On failure** (a defection, a lost dispute), the failing key takes a permanent negative event, and
  the key that vouched by associating loses the small standing it staked. A high-standing key is
  selective about whom it deals with, and its association is worth more for exactly that reason.

This answers the four questions. **Who:** the parties to the interaction. **How much:** bounded by
stake times associating-key standing times the context rule. **From where:** radiated from the standing
of the keys willing to associate with you, priced by the stake. **When:** at resolution, once the oracle
has spoken. Radiation is from a **real dealing**, never a free vouch, so [[no-endorsement]] still holds.

## 4. Density over time (not a stock)

Karma is the density of net events (positive minus negative), weighted by magnitude, over a trailing
window, diluting as time carries the window forward. Sustained density over a long horizon is the
strongest signal. Age alone is nothing. Quick to climb, hard to hold ([[karma]] §density).

## 5. Anti-farming: why a ring cannot radiate to itself

A ring can associate internally, but internal association radiates only the ring's own bounded standing
and shows on the record as a closed loop. To radiate real karma the ring needs an outside high-standing
key to associate with it, and that key stakes its standing to do so, which it will not do for a known
ring. Readers weigh the shape of the graph and discount closed loops. The exact reading is a known issue.

## 6. ZK-provable variables

Tracked per event, hidden but provable: context id, counterparty standing bucket, stake, outcome,
timestamp. A key proves, without revealing its history:
- **Balance in context.** "My karma under ruleset R, in context C, at time T, is at least X."
- **Association weight.** "This success event was with a counterparty of standing at least W."
- **Oracle outcome.** "The oracle confirmed success (or failure)."
- **Selective disclosure.** Reveal only the figure a context needs, nothing else.

Related: [[karma]] · [[quorum]] · [[no-endorsement]] · [[sovereignty]] · [[SPEC]] · [[ARCHITECTURE]] · [[TODO]]
