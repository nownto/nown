# Panel-fill simulation under ARCHITECTURE §0 eligibility: "strangers of high karma as both parties read it",
# where a reader credits a receipt only if his own dealings reach the key that signed it.
# Model: N keys; each key opens D dealings with uniformly random counterparties; every dealing closes up for both,
# so each key holds a receipt signed by each counterparty. No marks down (best case for fill).
# reach_1(A) = keys A dealt with directly. reach_2(A) = reach_1 plus the counterparties of those keys
# (assumes they show A their receipts; "how far reach travels" is open, so both are reported).
# karma_A(S) = number of S's receipts signed by keys in reach(A).
# Bar variants: >=1 credited receipt; or top 10% of the nonzero karma distribution as A reads it.
# Eligible for a case between strangers A,B (never dealt): S not in {A,B}, S clears the bar for A and for B.
import random, statistics
random.seed(7)
def build(N, D):
    cp = [set() for _ in range(N)]
    for a in range(N):
        for _ in range(D):
            b = random.randrange(N)
            if b != a:
                cp[a].add(b); cp[b].add(a)
    return cp
def reach(cp, a, hops):
    r = set(cp[a])
    if hops == 2:
        for x in list(r):
            r |= cp[x]
    r.discard(a)
    return r
def eligible(cp, A, B, hops, bar):
    N = len(cp)
    rA, rB = reach(cp, A, hops), reach(cp, B, hops)
    kA = [len(cp[s] & rA) for s in range(N)]
    kB = [len(cp[s] & rB) for s in range(N)]
    if bar == 'ge1':
        tA, tB = 1, 1
    else:  # top 10% of nonzero readings
        def thr(k):
            nz = sorted(v for v in k if v > 0)
            return nz[int(len(nz)*0.9)] if nz else 10**9
        tA, tB = thr(kA), thr(kB)
    return sum(1 for s in range(N) if s not in (A, B) and kA[s] >= tA and kB[s] >= tB)
print(f"{'N':>6} {'D':>3} {'hops':>4} {'bar':>5} {'median|E|':>9} {'min':>4} {'P(E>=45)':>9}  (45 = 9 seats at a 20% answer rate)")
for N in (200, 1000, 5000):
    for D in (10, 30):
        cp = build(N, D)
        for hops in (1, 2):
            for bar in ('ge1', 'top10'):
                Es = []
                tries = 0
                while len(Es) < 40 and tries < 2000:
                    tries += 1
                    A, B = random.sample(range(N), 2)
                    if B in cp[A]: continue
                    Es.append(eligible(cp, A, B, hops, bar))
                print(f"{N:>6} {D:>3} {hops:>4} {bar:>5} {int(statistics.median(Es)):>9} {min(Es):>4} {sum(1 for e in Es if e>=45)/len(Es):>9.2f}")
