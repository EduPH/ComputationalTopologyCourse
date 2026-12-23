# Discrete Morse theory

> **Prerequisites:** [Simplicial homology over a field](simplicial-homology.md)  
> **Level:** intermediate  
> **Area:** data  
> **Status:** draft

## Summary

Discrete Morse theory, introduced by Robin Forman, pairs up cells of a complex so that the complex can be collapsed onto a much smaller one with the same homology. The unpaired cells, called **critical cells**, play the role of the critical points of a smooth function. The theory is useful in its own right, and it is a key preprocessing step for computing (persistent) homology quickly.

## Learning goals

This page returns to a single complex and asks how small it can be made without changing its [homology](simplicial-homology.md). The answer explains one of the main speed-ups behind [persistence software](computing-persistence.md).

After working through this page, you should be able to:

- perform elementary collapses and explain why they preserve homology;
- define a discrete gradient vector field and identify its critical cells;
- state Forman's theorem and the weak Morse inequalities, and use them to bound Betti numbers;
- explain how a gradient compatible with a filtration reduces the cost of computing persistence.

## Content

### Motivation: collapses

In a simplicial complex $K$, a simplex $\sigma$ is a **free face** of $\tau$ if $\sigma$ is a codimension-1 face of $\tau$ and of no other simplex. Removing both $\sigma$ and $\tau$ is an **elementary collapse**. It does not change the homotopy type, and so it does not change homology. For example, a filled triangle collapses to a point.

Discrete Morse theory organizes many collapses at once, and it says what remains when no more collapses are possible.

### Discrete vector fields

> **Definition.** A **discrete vector field** $V$ on $K$ is a set of pairs $(\sigma, \tau)$, where $\sigma$ is a codimension-1 face of $\tau$ and each simplex is in at most one pair. We draw the pair as an arrow $\sigma \to \tau$.

A **$V$-path** is a sequence
$$\sigma_0 \to \tau_0 \supset \sigma_1 \to \tau_1 \supset \sigma_2 \to \dots$$
that alternates between following an arrow and stepping down to a different face. $V$ is a **gradient vector field** (or acyclic matching) if there is no closed $V$-path.

A simplex that is not in any pair is **critical**. Let $m_k$ be the number of critical $k$-simplices.

*Example.* On a single edge $[a,b]$ with its two vertices, the vector field with the one arrow $a \to [a,b]$ has no closed path, and its only critical simplex is the vertex $b$. Following the arrow collapses the edge onto $b$. A path of several edges collapses onto one endpoint in the same way, one arrow at a time.

Equivalently, a gradient vector field comes from a **discrete Morse function** $f : K \to \mathbb{R}$ that is "almost" monotone: each simplex has at most one face with a higher or equal value and at most one coface with a lower or equal value. The arrows point from $\sigma$ to $\tau$ when $f(\sigma) \ge f(\tau)$.

### The main theorems

> **Theorem (Forman).** If $V$ is a gradient vector field on $K$, then $K$ is homotopy equivalent to a CW complex with exactly $m_k$ cells of dimension $k$.

Consequences:
- **Weak Morse inequalities:** $\beta_k \le m_k$ for every $k$.
- **Euler characteristic:** $\chi(K) = \sum_k (-1)^k m_k$.
- If $V$ has only one critical cell (a vertex), $K$ is contractible (collapsible).

### The Morse complex

The critical cells form a chain complex of their own, the **Morse complex**. Its boundary map counts gradient paths: over $\mathbb{F}_2$, the coefficient of a critical $(k-1)$-cell $\sigma$ in $\partial \tau$ is the number of gradient paths from the boundary of $\tau$ to $\sigma$, mod 2. The Morse complex has the same homology as $K$. It is often much smaller, so computing its homology is much faster.

### Discrete Morse theory and persistence

For a [filtration](filtrations.md), choose a gradient vector field that is **compatible with the filtration**: only pair $\sigma$ with $\tau$ if they enter at the same time. Then the Morse complex is itself filtered, and it has the same persistent homology as the original filtration (Mischaikow and Nanda). Simplices that enter at the same time can be cancelled in pairs before the matrix reduction even starts.

This idea is used for large images and volumes, where adjacent cubes often share the same value. It underlies software such as [Perseus](https://people.maths.ox.ac.uk/nanda/perseus/), and the algorithms of Robins, Wood and Sheppard for images. Morse–Smale complexes, implemented for example in the [Topology ToolKit](https://topology-tool-kit.github.io), are the main tool for analysing scalar fields in scientific visualization.

### Finding a good gradient

Finding a gradient with the *minimum* number of critical cells is NP-hard in general. Greedy strategies work well in practice:
- perform elementary collapses while possible;
- when stuck, declare a maximal simplex critical, remove it, and continue.

Every sequence of collapses and removals of maximal simplices gives a valid (acyclic) gradient.

### Common pitfalls

- Not every pairing is a gradient. A closed $V$-path means the arrows chase each other around a loop, and the collapses cannot all be carried out.
- The inequalities go one way: $m_k \ge \beta_k$. A gradient with many critical cells is still valid, only less useful.

## Example

A greedy gradient on a 9-vertex triangulation of the torus. The Morse inequalities and the Euler characteristic can be checked on the result.

```python
from itertools import combinations

# 9-vertex triangulation of the torus: a 3x3 grid with opposite sides identified
def v(i, j):
    return 3 * (i % 3) + (j % 3)

triangles = []
for i in range(3):
    for j in range(3):
        triangles.append(tuple(sorted((v(i, j), v(i + 1, j), v(i + 1, j + 1)))))
        triangles.append(tuple(sorted((v(i, j), v(i, j + 1), v(i + 1, j + 1)))))

K = set()
for t in triangles:
    for k in range(1, 4):
        K.update(combinations(t, k))

def cofaces(s, cells):
    return [t for t in cells if len(t) == len(s) + 1 and set(s) <= set(t)]

def greedy_gradient(cells):
    cells = set(cells)
    pairs, critical = [], []
    while cells:
        free = next(((s, cf[0]) for s in cells
                     if len(cf := cofaces(s, cells)) == 1), None)
        if free:                                  # elementary collapse
            s, t = free
            pairs.append((s, t))
            cells -= {s, t}
        else:                                     # stuck: remove a maximal simplex
            top = max(cells, key=len)
            critical.append(top)
            cells.remove(top)
    return pairs, critical

pairs, critical = greedy_gradient(K)
m = [sum(1 for c in critical if len(c) == k + 1) for k in range(3)]
counts = [sum(1 for c in K if len(c) == k + 1) for k in range(3)]
print("simplices per dimension:     ", counts)        # [9, 27, 18]
print("critical cells per dimension:", m)
print("Euler characteristic:", counts[0] - counts[1] + counts[2],
      "=", m[0] - m[1] + m[2])
print("Betti numbers of the torus: [1, 2, 1]  (each <= m_k)")
```

The complex has 54 simplices, but only 4 are critical: $m = (1, 2, 1)$. This is the best possible result for the torus, since $m_k \ge \beta_k$. Greedy strategies do not always reach the optimum, but they usually come close.

## Key takeaways

- A discrete gradient pairs simplices so that each pair can be collapsed away; what remains are the critical cells.
- The complex has the homotopy type of a complex built from the critical cells only, so $m_k \ge \beta_k$.
- Pairing only simplices that enter a filtration at the same time preserves persistent homology, and shrinks the matrix to be reduced.

## Exercises

1. Draw a gradient vector field on a hollow triangle with exactly one critical vertex and one critical edge.
2. Show that the filled triangle is collapsible: find a gradient vector field with a single critical vertex.
3. Prove that $\chi(K) = \sum_k (-1)^k m_k$ follows from Forman's theorem.
4. Why must a gradient vector field have no closed $V$-paths? Construct a discrete vector field on a hollow triangle that has a closed path, and explain what goes wrong.
5. *(Coding)* Run `greedy_gradient` on a triangulation of the dunce hat, which is contractible but not collapsible. How many critical cells do you get? Can any gradient achieve a single critical vertex?

## Related pages

- [Computing persistent homology](computing-persistence.md): where reductions help.
- [Cubical complexes](cubical-complexes.md): images, where discrete Morse theory is most useful.
- [Simplicial homology over a field](simplicial-homology.md): what is being preserved.

## References

- R. Forman, "Morse theory for cell complexes", *Adv. Math.* 134, 1998.
- R. Forman, "A user's guide to discrete Morse theory", *Sém. Lothar. Combin.* 48, 2002.
- K. Mischaikow, V. Nanda, "Morse theory for filtrations and efficient computation of persistent homology", *Discrete Comput. Geom.* 50, 2013.
- V. Robins, P. J. Wood, A. P. Sheppard, "Theory and algorithms for constructing discrete Morse complexes from grayscale digital images", *IEEE TPAMI* 33(8), 2011.
- T. K. Dey, Y. Wang, *Computational Topology for Data Analysis*, Cambridge University Press, 2022.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- B. Furmanek, J. Mazur, M. Soriano-Trigueros, "How far is a complex from admitting a perfect discrete Morse function?" [arXiv:2612.07313](https://arxiv.org/abs/2612.07313), 2026 (measuring how far a complex is from having a perfect discrete Morse function).
- K. Woytowich, N. Nnadi, E. Munch, "Updating a Discrete Morse Vector Field for a Lower Star Filtration Vineyard", [arXiv:2609.31954](https://arxiv.org/abs/2609.31954), 2026 (updating a discrete vector field as the filtration changes).
