# Computing persistent homology

> **Prerequisites:** [Persistent homology](persistent-homology.md)  
> **Level:** intermediate  
> **Area:** persistence  
> **Status:** draft

## Summary

The standard algorithm for persistent homology is Gaussian elimination on the **boundary matrix** of a filtered complex, with columns processed in filtration order. The birth–death pairs can be read directly from the reduced matrix. Modern software adds optimizations such as clearing, cohomology and apparent pairs to scale to millions of simplices.

## Content

### The boundary matrix of a filtration

Start from a simplex-wise [filtration](filtrations.md#simplex-wise-filtrations) $\sigma_1, \sigma_2, \dots, \sigma_n$, where each simplex appears after its faces. The **boundary matrix** $D$ is the $n \times n$ matrix over $\mathbb{F}_2$ with

$$D[i, j] = 1 \iff \sigma_i \text{ is a codimension-1 face of } \sigma_j.$$

Because faces come first, $D$ is strictly upper triangular. It contains the boundary maps of every dimension at once.

### Standard column reduction

For a column $j$, let $\mathrm{low}(j)$ be the row index of its lowest 1, or undefined if the column is zero.

```
for j = 1, ..., n:
    while there is j' < j with low(j') = low(j):
        column j  <-  column j + column j'      (over F2)
```

The result is a matrix $R = DV$, where $V$ is upper triangular and invertible. $R$ is **reduced**: no two non-zero columns have the same low.

### Reading off the pairs

> **Pairing lemma.** After reduction:
> - If $\mathrm{low}(j) = i$, then $\sigma_i$ creates a class and $\sigma_j$ destroys it. This gives a bar $[f(\sigma_i), f(\sigma_j))$ in dimension $\dim \sigma_i$.
> - If column $j$ is zero and $j$ is not the low of any column, then $\sigma_j$ creates an **essential** class: a bar $[f(\sigma_j), \infty)$.

The pairing does not depend on which column operations were used, as long as they only add earlier columns to later ones. Pairs with $f(\sigma_i) = f(\sigma_j)$ are bars of length zero and are usually not reported.

### Complexity

The reduction takes $O(n^3)$ operations in the worst case, where $n$ is the number of simplices. Matrix multiplication methods improve this to $O(n^\omega)$. In practice the matrices are very sparse and reduction is often close to linear time.

The real bottleneck is usually $n$ itself. A Vietoris–Rips complex on $N$ points has up to $\binom{N}{k+1}$ simplices of dimension $k$. With $N = 1000$ points, there are about $1.7 \times 10^8$ triangles. This is why the choice of complex ([see here](complexes-from-data.md)) matters as much as the algorithm.

### Optimizations used in practice

| Technique | Idea | Used in |
|---|---|---|
| **Clearing (twist)** | If $\mathrm{low}(j) = i$, column $i$ will reduce to zero. Process dimensions from the top down and set it to zero without reducing it. | PHAT, Ripser, GUDHI |
| **Cohomology** | Reduce the coboundary matrix instead. Same barcode, but much less work for Rips filtrations, especially combined with clearing. | Ripser, Dionysus |
| **Implicit matrices** | Never store $D$; generate columns on the fly from the distance matrix. | Ripser |
| **Apparent and emergent pairs** | Detect many pairs directly from the filtration order, without any column operations. | Ripser |
| **Compression** | Shrink the complex first (collapses, [discrete Morse theory](discrete-morse-theory.md)). | GUDHI, CubicalRipser |
| **Parallel and distributed** | Split the matrix into chunks (spectral sequence) or reduce in parallel. | DIPHA, giotto-ph, Oineus |
| **GPU** | Massive parallelism for the filtration and apparent pairs. | Ripser++ |

Ripser combines most of these ideas, which is why it is often orders of magnitude faster than a direct implementation.

### Representatives

The matrix $V$ also stores the information about cycles. For a pair $(i, j)$, column $j$ of $R$ is a cycle that represents the class killed by $\sigma_j$. For an essential class, column $j$ of $V$ is a representative cycle. Computing $V$ costs extra memory, so many libraries make it optional.

## Example

A complete, unoptimized implementation of the standard algorithm, checked against GUDHI.

```python
import numpy as np
import gudhi

def persistence_pairs(simplex_tree):
    """Standard reduction over F2. Returns a list of (dim, birth, death)."""
    filtration = list(simplex_tree.get_filtration())   # simplex-wise order
    index = {tuple(s): i for i, (s, _) in enumerate(filtration)}
    values = [f for _, f in filtration]
    # sparse columns: sets of row indices
    columns = []
    for s, _ in filtration:
        faces = [tuple(s[:k] + s[k + 1:]) for k in range(len(s))] if len(s) > 1 else []
        columns.append({index[f] for f in faces})

    low_to_col = {}
    pairs, paired = [], set()
    for j, col in enumerate(columns):
        while col and max(col) in low_to_col:
            col ^= columns[low_to_col[max(col)]]       # add the earlier column
        if col:
            i = max(col)
            low_to_col[i] = j
            paired.update((i, j))
            dim = len(filtration[i][0]) - 1
            if values[j] > values[i]:
                pairs.append((dim, values[i], values[j]))
    for j, (s, f) in enumerate(filtration):
        if j not in paired:
            pairs.append((len(s) - 1, f, np.inf))
    return pairs

rng = np.random.default_rng(0)
theta = rng.uniform(0, 2 * np.pi, 40)
X = np.c_[np.cos(theta), np.sin(theta)] + 0.05 * rng.standard_normal((40, 2))
st = gudhi.RipsComplex(points=X, max_edge_length=2.5).create_simplex_tree(max_dimension=2)

ours = sorted((d, round(b, 6), round(e, 6)) for d, b, e in persistence_pairs(st) if d < 2)
st.compute_persistence(min_persistence=0)
theirs = sorted((d, round(b, 6), round(e, 6)) for d, (b, e) in st.persistence() if e > b and d < 2)
print("same barcode as GUDHI:", ours == theirs)
print("H1:", [p for p in ours if p[0] == 1 and p[2] - p[1] > 0.1])
```

## Exercises

1. Write the boundary matrix of the filtration $a, b, c, ab, bc, ac, abc$ and reduce it by hand. Which pairs do you get? Which simplex creates the essential $H_0$ class?
2. Prove that if $\mathrm{low}(j) = i$ in the reduced matrix, then column $i$ of $R$ is zero.
3. Explain why clearing gives the most savings when dimensions are processed from the highest down.
4. *(Coding)* Time the implementation above against ripser.py for increasing numbers of points. Where does the naive version stop being practical?
5. *(Coding)* Modify the code to also keep track of $V$, and output a representative cycle for the longest $H_1$ bar.

## Related pages

- [Software catalogue](../software/README.md): libraries that implement these algorithms.
- [Discrete Morse theory](discrete-morse-theory.md): shrink complexes before computing.
- [Vines and vineyards](vineyards.md): update the reduction as the filtration changes.
- [Complexes from data](complexes-from-data.md): keep $n$ small in the first place.

## References

- A. Zomorodian, G. Carlsson, "Computing persistent homology", *Discrete Comput. Geom.* 33, 2005.
- H. Edelsbrunner, J. Harer, *Computational Topology: An Introduction*, AMS, 2010. Chapter VII.
- C. Chen, M. Kerber, "Persistent homology computation with a twist", *EuroCG*, 2011.
- V. de Silva, D. Morozov, M. Vejdemo-Johansson, "Dualities in persistent (co)homology", *Inverse Problems* 27, 2011.
- U. Bauer, "Ripser: efficient computation of Vietoris–Rips persistence barcodes", *J. Appl. Comput. Topol.* 5, 2021.
- N. Otter, M. A. Porter, U. Tillmann, P. Grindrod, H. A. Harrington, "A roadmap for the computation of persistent homology", *EPJ Data Science* 6, 2017.
