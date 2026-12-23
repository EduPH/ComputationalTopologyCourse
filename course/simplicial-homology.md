# Simplicial homology over a field

> **Prerequisites:** [Simplicial complexes](simplicial-complexes.md)  
> **Level:** introductory  
> **Area:** foundations  
> **Status:** draft

## Summary

Homology turns a shape into a sequence of vector spaces $H_0, H_1, H_2, \dots$ Their dimensions, the **Betti numbers**, count connected components ($\beta_0$), independent loops ($\beta_1$), enclosed voids ($\beta_2$) and so on. Over a field such as $\mathbb{Z}/2$, computing homology is just linear algebra on boundary matrices.

## Learning goals

[Simplicial complexes](simplicial-complexes.md) gave us a way to store a shape. Homology is the first tool that *measures* it: it counts the holes of each dimension. All of persistence is built on the definitions of this page.

After working through this page, you should be able to:

- compute the boundary of a chain over $\mathbb{F}_2$;
- explain, with examples, what cycles, boundaries and homology classes are;
- compute Betti numbers from the ranks of boundary matrices, and check the result with the Euler–Poincaré formula;
- explain what an induced map is and why it is the key to persistence;
- say why we work over a field, and what can change when the field changes.

## Content

The guiding idea is simple: a hole is detected by something that goes around it. A closed loop of edges that is *not* the boundary of a collection of triangles must surround a hole. Homology makes the three phrases "closed loop", "boundary of" and "the same hole" precise, using nothing more than linear algebra.

We work over the field $\mathbb{F}_2 = \mathbb{Z}/2 = \lbrace0, 1\rbrace$, where $1 + 1 = 0$. This choice removes all sign bookkeeping. Most software uses $\mathbb{F}_2$ (or another small prime field) by default.

### Chains

Let $K$ be a simplicial complex. The space of **$k$-chains** $C_k(K)$ is the $\mathbb{F}_2$-vector space with one basis vector for each $k$-simplex. A $k$-chain is a formal sum of $k$-simplices, which over $\mathbb{F}_2$ is the same as a *set* of $k$-simplices. Addition is symmetric difference.

### The boundary operator

The **boundary** of a $k$-simplex is the sum of its $(k-1)$-faces:

$$\partial_k [v_0, \dots, v_k] = \sum_{i=0}^{k} [v_0, \dots, \widehat{v_i}, \dots, v_k],$$

where $\widehat{v_i}$ means "omit $v_i$". Extended linearly, this gives a linear map $\partial_k : C_k \to C_{k-1}$. For example,

$$\partial_2 [a,b,c] = [b,c] + [a,c] + [a,b], \qquad \partial_1 [a,b] = b + a.$$

> **Key lemma.** $\partial_{k-1} \circ \partial_k = 0$. *The boundary of a boundary is empty.*

*Check on a triangle:* $\partial_1 \partial_2 [a,b,c] = (b+c) + (a+c) + (a+b) = 2a + 2b + 2c = 0$ over $\mathbb{F}_2$.

### Cycles, boundaries and homology

- **$k$-cycles** $Z_k = \ker \partial_k$: chains with no boundary, such as closed loops of edges.
- **$k$-boundaries** $B_k = \mathrm{im} \partial_{k+1}$: chains that bound something one dimension up.

Because $\partial \circ \partial = 0$, every boundary is a cycle: $B_k \subseteq Z_k$.

> **Definition.** The **$k$-th homology** of $K$ is the quotient vector space $H_k(K) = Z_k / B_k$. Its dimension $\beta_k = \dim H_k(K)$ is the **$k$-th Betti number**.

The intuition is that a cycle which is not a boundary encloses a genuine hole. Two cycles are **homologous** (equal in $H_k$) when they differ by a boundary, so homology counts holes, not loops.

*Example.* In the hollow triangle, the only non-zero 1-cycle is $z = [a,b] + [b,c] + [a,c]$. There are no triangles, so $B_1 = 0$ and $H_1 = Z_1 / B_1$ has dimension 1: one hole. In the filled triangle, the same cycle is now the boundary $\partial_2 [a,b,c]$, so $B_1 = Z_1$ and $H_1 = 0$: the hole has been filled.

### Computing Betti numbers by matrix rank

Write $\partial_k$ as a 0/1 matrix $D_k$ with one row per $(k-1)$-simplex and one column per $k$-simplex. With $n_k$ the number of $k$-simplices, rank–nullity gives

$$\beta_k = \dim Z_k - \dim B_k = \big(n_k - \mathrm{rank} D_k\big) - \mathrm{rank} D_{k+1}.$$

Ranks are computed by Gaussian elimination over $\mathbb{F}_2$.

| Complex | $n_0, n_1, n_2$ | $\mathrm{rank} D_1, D_2$ | $\beta_0, \beta_1, \beta_2$ |
|---|---|---|---|
| Hollow triangle | 3, 3, 0 | 2, 0 | 1, 1, 0 |
| Filled triangle | 3, 3, 1 | 2, 1 | 1, 0, 0 |
| Tetrahedron boundary (sphere) | 4, 6, 4 | 3, 3 | 1, 0, 1 |

### Betti numbers and the Euler characteristic

> **Euler–Poincaré formula.** $\chi(K) = \sum_k (-1)^k n_k = \sum_k (-1)^k \beta_k$.

This follows from rank–nullity, and it is a quick sanity check on any computation. For the sphere, $4 - 6 + 4 = 1 - 0 + 1 = 2$.

### Induced maps

A simplicial map $f: K \to L$ sends chains to chains and commutes with $\partial$. It therefore induces linear maps $f_*: H_k(K) \to H_k(L)$, with $(g \circ f)_* = g_* \circ f_*$. This **functoriality** is what makes [persistent homology](persistent-homology.md) possible: an inclusion $K \subseteq K'$ gives a map $H_k(K) \to H_k(K')$ that tells us which holes survive.

### Why a field?

Over the integers, homology groups can have **torsion**. For example, the real projective plane $\mathbb{RP}^2$ has $H_1(\mathbb{RP}^2; \mathbb{Z}) = \mathbb{Z}/2$. Over a field, homology groups are vector spaces, described completely by their dimension, and persistence modules decompose into barcodes. The price is that the answer can depend on the field:

| Coefficients | $\beta_1(\mathbb{RP}^2)$ | $\beta_2(\mathbb{RP}^2)$ |
|---|---|---|
| $\mathbb{F}_2$ | 1 | 1 |
| $\mathbb{Q}$ or $\mathbb{F}_3$ | 0 | 0 |

In practice this rarely matters for data, but it explains why software lets you choose the coefficient field. Some software can also tell you when it matters: [Perseus](https://people.maths.ox.ac.uk/nanda/perseus/) computes persistent homology over $\mathbb{Q}$ together with a certified list of the primes $p$ for which $\mathbb{F}_p$ gives a different barcode.

### Common pitfalls

- $\beta_1$ counts *independent* loops, not all loops. On a torus there are infinitely many closed curves, but $\beta_1 = 2$.
- Homologous cycles are equal in homology, not equal as chains. A homology class is a whole family of cycles that differ by boundaries.
- Betti numbers can depend on the coefficient field when the space has torsion. If two programs disagree, check which field each one uses.

## Example

A tiny $\mathbb{F}_2$ homology calculator, followed by the same result with GUDHI.

```python
import numpy as np
from itertools import combinations

def rank_f2(M):
    """Rank of a 0/1 matrix over F2 by Gaussian elimination."""
    M = M.copy() % 2
    rank, rows, cols = 0, *M.shape
    for c in range(cols):
        pivot = next((r for r in range(rank, rows) if M[r, c]), None)
        if pivot is None:
            continue
        M[[rank, pivot]] = M[[pivot, rank]]
        for r in range(rows):
            if r != rank and M[r, c]:
                M[r] ^= M[rank]
        rank += 1
    return rank

def betti_numbers(maximal_simplices):
    simplices = {}
    for s in maximal_simplices:
        for k in range(1, len(s) + 1):
            for face in combinations(sorted(s), k):
                simplices.setdefault(k - 1, set()).add(face)
    simplices = {k: sorted(v) for k, v in simplices.items()}
    top = max(simplices)
    ranks = {}
    for k in range(1, top + 1):
        index = {f: i for i, f in enumerate(simplices[k - 1])}
        D = np.zeros((len(simplices[k - 1]), len(simplices[k])), dtype=np.uint8)
        for j, s in enumerate(simplices[k]):
            for face in combinations(s, k):
                D[index[face], j] = 1
        ranks[k] = rank_f2(D)
    return [len(simplices[k]) - ranks.get(k, 0) - ranks.get(k + 1, 0)
            for k in range(top + 1)]

sphere = list(combinations(range(4), 3))      # boundary of a tetrahedron
print(betti_numbers(sphere))                  # [1, 0, 1]

import gudhi
st = gudhi.SimplexTree()
for s in sphere:
    st.insert(list(s))
st.compute_persistence(persistence_dim_max=True)  # include the top dimension
print(st.betti_numbers())                     # [1, 0, 1]
```

## Key takeaways

- Homology is the quotient *cycles modulo boundaries*. The property $\partial \circ \partial = 0$ is what makes the quotient meaningful.
- Over a field, computing homology is linear algebra: $\beta_k = n_k - \mathrm{rank}\ D_k - \mathrm{rank}\ D_{k+1}$.
- Maps between complexes induce linear maps between homology groups. Persistence studies exactly these maps for the inclusions of a filtration.

## Exercises

1. Compute $\beta_0, \beta_1$ by hand for the graph made of two triangles that share an edge.
2. Prove $\partial_{k-1} \circ \partial_k = 0$ for a general $k$-simplex over $\mathbb{F}_2$. *Hint:* each $(k-2)$-face is obtained by deleting two vertices, in two different orders.
3. Show that $\beta_0$ equals the number of connected components of the 1-skeleton.
4. Use the Euler–Poincaré formula to find $\beta_1$ of the torus, given $\beta_0 = \beta_2 = 1$ and $\chi = 0$.
5. *(Coding)* Use `betti_numbers` on a triangulation of the torus and confirm $[1, 2, 1]$. Then try a triangulation of the Klein bottle and compare the result over $\mathbb{F}_2$ with what you know about $\mathbb{Q}$.

## Related pages

- [Filtrations](filtrations.md): watch homology change as a complex grows.
- [Persistent homology](persistent-homology.md): track holes across scales.
- [Computing persistent homology](computing-persistence.md): the matrix reduction behind it.
- [Discrete Morse theory](discrete-morse-theory.md): shrink a complex without changing its homology.

## References

- H. Edelsbrunner, J. Harer, *Computational Topology: An Introduction*, AMS, 2010. Chapter IV.
- A. Hatcher, *Algebraic Topology*, Cambridge University Press, 2002. Sections 2.1 and 3.A.
- T. Kaczynski, K. Mischaikow, M. Mrozek, *Computational Homology*, Springer, 2004.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- T. K. Dey, R. Tinarrage, "Computing Integral Persistence Efficiently", [arXiv:2611.35324](https://arxiv.org/abs/2611.35324), 2026 (how torsion makes the answer depend on the field).
