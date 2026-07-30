# Seal

What someone else certified about a key: a credential, membership, ownership, authorship, or another
attestation. Issued by a key, or ratified by a [[quorum]] where no single signer can carry the fact alone.
A key's [[mark]]s are what it did; its seals are what others have certified about it. ([[ARCHITECTURE]]
§0.)

**A seal is a [[dealing]] like any other**, so its outcomes and its [[oracle]] are fixed at issuance and a
challenge years later calls a panel to pick between things that were named when the seal was made. That is
what gives a later panel something to rule on, and it is what makes a denied seal cost the issuer.

**A denied certification marks the issuer alone** (Niko, 2026-07-26). The outcomes attach to the issuer's
claim; the subject countersigned to accept a seal rather than to underwrite it. The cost is accepted
openly: the buyer of a false credential is not marked, only the man who sold it.

**A seal mints karma from nothing** (Niko, 2026-07-29). It is a bookkeeping mark. It writes marks the way
any dealing does and moves nothing from one key to another.

**Nothing caps how many a key may issue or hold, and nothing needs to.** A school that certifies thousands
is read through the graduates it certified, and every one of them is out in the market dealing under a key
that carries the school's seal. Issue carelessly and the seal comes to mean what careless issue means. The
supply of seals is bounded by the reputation of the people issuing them. (This supersedes both the
receiver-cap framing of 2026-07-22 and the issuer-weight framing of 2026-07-24.)

**A seal is short free text** (Niko, 2026-07-28: *"at this point it's just free text"*). The protocol fixes
three things and no more: the field is short, both parties consented, and the entry is permanent. The
eight-field schema that stood here until 2026-07-30 was never Niko's; what a seal should carry is now an
open problem ([[OPEN-PROBLEMS]] "What a seal carries").

Some seals are permanent, some carry a term and lapse: a seal meant to lapse carries its ending inside it,
a timed dealing that appends a voiding mark at a stated block, and a client reads the pair as a lapsed
term. Ownership of a firm is written as a quorum-ratified seal on the firm's key, which makes transfer a
matter of handing over the key and re-sealing. A steward seal is how a key makes its stewarding known
without naming a case ([[consent-and-consequence]]).

OPEN ([[ARCHITECTURE]] §6.4): what a seal carries; how an application weighs many seals from few issuers;
label convergence; the firm-to-key binding; fractional-ownership sealing.

Neighbors: [[key]] · [[mark]] · [[quorum]] · [[dealing]] · [[consent-and-consequence]] · [[seal-slug]]
