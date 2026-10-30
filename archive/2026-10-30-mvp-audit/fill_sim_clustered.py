# Same model as fill_sim.py, but dealing is clustered: keys sit in C communities and a share `inside` of each
# key's dealings stay inside its community. A and B are strangers from DIFFERENT communities (the stranger case
# the quorum exists for). Reports the eligible set under an absolute bar (>=k credited receipts in both readings)
# and under the candidate "top 10% of the live distribution" bar.
import random, statistics
random.seed(11)
def build(N, D, C, inside):
    comm = [i % C for i in range(N)]
    members = [[i for i in range(N) if comm[i]==c] for c in range(C)]
    cp = [set() for _ in range(N)]
    for a in range(N):
        for _ in range(D):
            b = random.choice(members[comm[a]]) if random.random() < inside else random.randrange(N)
            if b != a: cp[a].add(b); cp[b].add(a)
    return cp, comm
def reach(cp, a, hops):
    r = set(cp[a])
    if hops == 2:
        for x in list(r): r |= cp[x]
    r.discard(a); return r
def eligible(cp, A, B, hops, bar):
    N = len(cp); rA, rB = reach(cp, A, hops), reach(cp, B, hops)
    kA = [len(cp[s] & rA) for s in range(N)]; kB = [len(cp[s] & rB) for s in range(N)]
    if bar.startswith('ge'):
        k = int(bar[2:]); tA = tB = k
    else:
        def thr(kk):
            nz = sorted(v for v in kk if v > 0); return nz[int(len(nz)*0.9)] if nz else 10**9
        tA, tB = thr(kA), thr(kB)
    return sum(1 for s in range(N) if s not in (A,B) and kA[s] >= tA and kB[s] >= tB)
print(f"{'N':>6} {'D':>3} {'C':>3} {'inside':>6} {'hops':>4} {'bar':>5} {'median|E|':>9} {'min':>4} {'P(E>=45)':>9}")
for N in (500, 2000):
    for D in (10, 30):
        cp, comm = build(N, D, 20, 0.8)
        for hops in (1, 2):
            for bar in ('ge1', 'ge3', 'top10'):
                Es = []; tries = 0
                while len(Es) < 40 and tries < 3000:
                    tries += 1
                    A, B = random.sample(range(N), 2)
                    if B in cp[A] or comm[A] == comm[B]: continue
                    Es.append(eligible(cp, A, B, hops, bar))
                print(f"{N:>6} {D:>3} {20:>3} {0.8:>6} {hops:>4} {bar:>5} {int(statistics.median(Es)):>9} {min(Es):>4} {sum(1 for e in Es if e>=45)/len(Es):>9.2f}")
