# Multiparameter persistence

> **Prerequisites:** [Persistent homology](persistent-homology.md), [Filtrations](filtrations.md)  
> **Level:** advanced  
> **Area:** frontier  
> **Status:** draft

## Summary

Many datasets have more than one natural scale, such as distance and density, or space and time. **Multiparameter persistence** filters by several parameters at once. The catch is that there is no complete barcode in this setting, so the field studies computable invariants instead: rank invariants, fibered barcodes, Hilbert functions and signed barcodes. It is one of the most active research areas in TDA, and practical software is now available.

## Learning goals

This page starts the research-frontier part of the course. It asks what happens to [persistent homology](persistent-homology.md) when a [filtration](filtrations.md) has two or more parameters, and why the clean answer of the one-parameter theory, the barcode, is no longer available.

After working through this page, you should be able to:

- explain, with an example, why a single filtration parameter can be insufficient;
- define a bifiltration and a multiparameter persistence module;
- explain what it means that there is no barcode for two or more parameters;
- describe the main computable invariants (Hilbert function, rank invariant, fibered barcode, signed barcode) and how they are related;
- compute a fibered barcode by restricting a bifiltration to a line.

## Content

### Why one parameter is not enough

Vietoris–Rips persistence is [stable](stability-and-distances.md) under small perturbations of *all* the points, but not robust to **outliers**. A few points in the middle of a circle can kill its $H_1$ class early, and scattered background noise creates many spurious features. A natural fix is to also filter by **density**, keeping only points in dense regions. But which density threshold? Choosing one brings back the problem persistence was meant to solve. The answer is to vary both parameters together.

### Bifiltrations

> **Definition.** A **bifiltration** is a family of complexes $K_{(a,b)}$, for $(a, b) \in \mathbb{R}^2$, with $K_{(a,b)} \subseteq K_{(a',b')}$ whenever $a \le a'$ and $b \le b'$.

More generally, an **$n$-parameter filtration** is indexed by $\mathbb{R}^n$ with the product order. Common examples:

| Bifiltration | Parameters | Use |
|---|---|---|
| Density–Rips (codensity–Rips) | scale, density threshold | robustness to outliers |
| Function–Rips | scale, any function on points | combining geometry with a variable of interest |
| Degree–Rips | scale, vertex degree | density-free robustness (Lesnick–Wright) |
| Multicover | radius, number of balls covering a point | robust, parameter-free density |
| Space–time | scale, time | dynamic data ([see this week's paper](../literature/2026/2026-W51.md#topology-of-spatiotemporal-trajectories)) |

### Multiparameter persistence modules

Taking homology gives a **multiparameter persistence module**: vector spaces $V_u$ for $u \in \mathbb{R}^n$, with linear maps $V_u \to V_v$ for $u \le v$ that commute. In algebraic terms, this is a graded module over the polynomial ring $\mathbb{F}[x_1, \dots, x_n]$.

### There is no barcode

For one parameter, the [structure theorem](persistent-homology.md#the-structure-theorem) decomposes every module into intervals. For $n \ge 2$, this fails badly:
- indecomposable modules can be arbitrarily complicated, not just intervals;
- their classification involves continuous parameters (Carlsson and Zomorodian showed there is no complete discrete invariant).

So we need **incomplete but computable invariants** that are stable and informative.

### Invariants

- **Hilbert function:** $u \mapsto \dim V_u$. Simple, but it ignores the maps.
- **Rank invariant:** $(u \le v) \mapsto \mathrm{rank}(V_u \to V_v)$. It is complete for one parameter, but not for several.
- **Fibered barcode:** restrict the module to each line of positive slope in $\mathbb{R}^n$. This gives a 1-parameter module, which has a barcode. The collection of these barcodes is equivalent to the rank invariant. RIVET visualizes it interactively.
- **Signed barcodes:** write the rank invariant (or the Hilbert function) as a signed sum of rectangles or hooks (Botnan, Oppermann, Oudot). This gives a barcode-like object with positive and negative bars.
- **Interval multiplicities and interval ranks:** approximate the module by interval-decomposable ones, and count how often each interval appears, with signs (Asashiba, Gauthier, Liu). Like signed barcodes, these are barcode-like summaries that can take negative values.
- **Minimal presentations:** a finite description by generators and relations. It is the starting point for most computations, and it is much smaller than the original bifiltration.

### Distances and stability

The **interleaving distance** generalizes directly to $n$ parameters, and it is the universal stable distance (Lesnick). It is NP-hard to compute for $n \ge 2$ (Bjerkevik, Botnan, Kerber). Computable alternatives include the **matching distance**: the supremum, over all lines of positive slope, of the (suitably weighted) bottleneck distance between the two barcodes on that line. It is a lower bound for the interleaving distance.

### Computation and vectorization

Practical pipelines usually:
1. build a bifiltration (often from a function–Rips or a function–Delaunay construction);
2. compute a minimal presentation (for example with mpfree);
3. compute an invariant: fibered barcodes, Hilbert functions or signed barcodes;
4. vectorize it for machine learning, for example with multiparameter landscapes (Vipond), multiparameter persistence images (Carrière and Blumberg), or signed-measure embeddings (Loiseaux et al.).

The Python library [multipers](https://github.com/DavidLapous/multipers) implements most of this pipeline. [RIVET](https://github.com/rivetTDA/rivet) is the reference tool for exploring 2-parameter modules interactively. [MPIntInv](https://github.com/Enhao-Liu/MPIntInv) computes interval-based invariants (interval multiplicities, interval ranks and signed interval multiplicities).

### Common pitfalls

- Expecting a barcode. Any picture of a multiparameter module (a Hilbert function, a signed barcode, a fibered barcode) is an incomplete summary; two different modules can share it.
- Forgetting the scales. The parameters usually have different units (a distance and a density, say), and the result depends on how they are normalised relative to each other.

## Example

A fibered barcode by hand. We build a codensity–Rips bifiltration on a circle with background noise, then compute 1-parameter persistence along lines that combine both parameters. This needs only GUDHI.

```python
import numpy as np
import gudhi
from sklearn.neighbors import NearestNeighbors

rng = np.random.default_rng(0)
t = rng.uniform(0, 2 * np.pi, 150)
circle = np.c_[np.cos(t), np.sin(t)] + 0.05 * rng.standard_normal((150, 2))
outliers = rng.uniform(-1.5, 1.5, (150, 2))
X = np.r_[circle, outliers]

# codensity: distance to the 10th nearest neighbour (small = dense)
dist, _ = NearestNeighbors(n_neighbors=11).fit(X).kneighbors(X)
codensity = dist[:, -1]

# bigrade of each simplex: (Rips scale, max codensity of its vertices)
rips = gudhi.RipsComplex(points=X, max_edge_length=2.0).create_simplex_tree(max_dimension=2)
bigrades = [(s, scale, codensity[s].max()) for s, scale in rips.get_filtration()]

def barcode_on_line(c, slope=4.0):
    """1-parameter filtration along the line: enter at max(scale, slope * (codensity - c))."""
    st = gudhi.SimplexTree()
    for s, scale, cd in bigrades:
        st.insert(s, filtration=max(scale, slope * (cd - c)))
    st.compute_persistence()
    h1 = st.persistence_intervals_in_dimension(1)
    return np.sort(h1[:, 1] - h1[:, 0])[-2:]       # two largest H1 persistences

print("Rips only (no density):   ", barcode_on_line(c=10.0))
for c in [0.3, 0.2, 0.15]:
    print(f"line with offset c={c}:  ", barcode_on_line(c))
```

With Rips alone, the circle's $H_1$ bar is only about 3.5 times longer than the largest noise bar. On well-chosen lines that also use density ($c = 0.2$ or $0.15$), it is more than 30 times longer. The outliers enter late, so they can no longer create or destroy loops.

## Key takeaways

- Several parameters arise naturally, most often scale together with density, and they repair the sensitivity of Rips persistence to outliers.
- For two or more parameters there is no complete discrete invariant, so one works with incomplete, computable and stable ones.
- Restricting to a line gives ordinary one-parameter persistence; the family of all such barcodes is the fibered barcode, equivalent to the rank invariant.

## Exercises

1. Show that the Hilbert function does not determine the rank invariant. *Hint:* compare two different modules over a $2 \times 1$ grid with the same dimensions.
2. Take three points on a line: two close together in a dense region and one far-away outlier. Draw the regions of the $(\text{scale}, \text{codensity})$ plane where $\dim H_0 = 1, 2, 3$.
3. Explain why restricting a 2-parameter module to a line of positive slope gives a 1-parameter persistence module.
4. Show that the matching distance is a lower bound for the interleaving distance.
5. *(Coding)* Install `multipers` and compute the signed barcode (or Hilbert function) of the codensity–Rips bifiltration from the example. Compare it to the fibered barcodes above.

## Related pages

- [Vines and vineyards](vineyards.md): a 1-parameter family of filtrations, the simplest step beyond one parameter.
- [Canopies and persistence bundles](canopies.md): persistence over a parameter space.
- [Stability and distances between diagrams](stability-and-distances.md): interleavings, which generalize to several parameters.
- [Software catalogue](../software/README.md): RIVET, multipers and MPIntInv.
- [Literature updates](../literature/README.md): recent work in this fast-moving area.

## References

- G. Carlsson, A. Zomorodian, "The theory of multidimensional persistence", *Discrete Comput. Geom.* 42, 2009.
- M. Lesnick, "The theory of the interleaving distance on multidimensional persistence modules", *Found. Comput. Math.* 15, 2015.
- M. Lesnick, M. Wright, "Interactive visualization of 2-D persistence modules", arXiv:1512.00180, 2015.
- M. B. Botnan, M. Lesnick, "An introduction to multiparameter persistence", arXiv:2203.14289, 2022.
- M. B. Botnan, S. Oppermann, S. Oudot, "Signed barcodes for multi-parameter persistence via rank decompositions", *SoCG*, 2022.
- H. B. Bjerkevik, M. B. Botnan, M. Kerber, "Computing the interleaving distance is NP-hard", *Found. Comput. Math.* 20, 2020.
- H. Asashiba, E. Gauthier, E. Liu, "Interval replacements of persistence modules", arXiv:2403.08308, 2024.
- H. Asashiba, E. Liu, "Interval multiplicities of persistence modules", arXiv:2411.11594, 2024.
- O. Vipond, "Multiparameter persistence landscapes", *JMLR* 21, 2020.
- M. Carrière, A. Blumberg, "Multiparameter persistence image for topological machine learning", *NeurIPS*, 2020.
- D. Loiseaux, L. Scoccola, M. Carrière, M. B. Botnan, S. Oudot, "Stable vectorization of multiparameter persistent homology using signed barcodes as measures", *NeurIPS*, 2023.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- Á. J. Alonso, M. Kerber, "Compressed and Approximate Degree-Rips Bifiltrations", [arXiv:2612.35389](https://arxiv.org/abs/2612.35389), 2026 (smaller degree-Rips bifiltrations).
- M. Clémot, J. Digne, J. Tierny, "The sublevel Flood bifiltration: towards scalable 2-parameter persistent homology", [arXiv:2610.05441](https://arxiv.org/abs/2610.05441), 2026 (a scalable bifiltration for large point sets).
- T. K. Dey, S. Varshney, "Computing Homology Presentations from 3-parameter Filtrations Efficiently", [arXiv:2612.15321](https://arxiv.org/abs/2612.15321), 2026 (computing presentations with three parameters).
- T. K. Dey, M. Lavrenko, "Decomposing Persistence Modules Efficiently in Theory and Practice", [arXiv:2612.00575](https://arxiv.org/abs/2612.00575), 2026 (splitting a module into indecomposables).
