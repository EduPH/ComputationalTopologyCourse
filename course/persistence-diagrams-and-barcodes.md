# Persistence diagrams and barcodes

> **Prerequisites:** [Persistent homology](persistent-homology.md)  
> **Level:** introductory  
> **Area:** persistence  
> **Status:** draft

## Summary

Barcodes and persistence diagrams are the two standard ways to show the output of persistent homology. A barcode draws each feature as a horizontal bar from its birth to its death. A persistence diagram draws it as a point $(\text{birth}, \text{death})$ in the plane. They contain exactly the same information.

## Learning goals

[Persistent homology](persistent-homology.md) produced a multiset of intervals. This page is about presenting and reading that output, which is what you will actually look at in practice.

After working through this page, you should be able to:

- convert between a barcode and a persistence diagram;
- read persistent Betti numbers off a diagram;
- explain why the diagonal is part of every diagram;
- describe sensible ways to separate signal from noise, and their limits;
- say what a representative cycle is and why it is not unique.

## Content

### Barcodes

The **barcode** in degree $k$ is the multiset of intervals $\lbrace[b_i, d_i)\rbrace$ from the [structure theorem](persistent-homology.md#the-structure-theorem). It is drawn as horizontal bars stacked vertically, with the filtration parameter on the horizontal axis. Long bars are robust features; short bars are typically noise. Barcodes are easy to read when there are few features.

### Persistence diagrams

The **persistence diagram** $\mathrm{Dgm}_k$ is the multiset of points $(b_i, d_i)$ in the extended plane $\lbrace(x, y) : x < y \le \infty\rbrace$. Some conventions:

- All points lie *above* the diagonal $y = x$, since death comes after birth.
- The **persistence** $d_i - b_i$ is the vertical distance to the diagonal. Points far from the diagonal are prominent features; points near it are noise.
- Essential classes ($d_i = \infty$) are drawn on a horizontal line at the top of the plot.
- For distance purposes, the diagonal is counted with **infinite multiplicity**. Every diagram contains every diagonal point. This lets two diagrams with different numbers of points be compared: extra points can be matched to the diagonal (see [stability](stability-and-distances.md)).

Diagrams scale better than barcodes when there are many features, and they are the form used in theory.

### What diagrams tell you

> **Fundamental lemma.** The persistent Betti number $\beta_k^{a,b}$ equals the number of points of $\mathrm{Dgm}_k$ in the quadrant $\lbrace(x, y) : x \le a,\ y > b\rbrace$.

So a persistence diagram encodes all persistent Betti numbers at once. Some common patterns:

| Pattern | Interpretation |
|---|---|
| One point far from the diagonal in $H_1$ | one dominant loop (e.g. a circle) |
| A cloud of points near the diagonal | noise or fine-scale texture |
| Many $H_0$ points with large death | well-separated clusters |
| Points born late in $H_1$ | loops that only appear at large scales |

### Signal versus noise

There is no universal threshold for "long". Common practical choices include:
- looking for a gap in the sorted persistences;
- comparing with diagrams of random or shuffled data;
- statistical confidence sets (bootstrap, subsampling), which are implemented for example in the R package `TDA`.

### Representative cycles

A diagram says *that* a loop exists, not *where*. Most software can also return **representative cycles** or cocycles, chains that realise each point. They are not unique. Choosing a "nice" one, such as the shortest, is a separate and often harder problem (optimal cycles).

### Variants you will meet

- **Extended persistence** pairs the essential classes too, so that every point is finite.
- **Zigzag persistence** handles sequences with maps in both directions, $K_1 \subseteq K_2 \supseteq K_3 \subseteq \dots$
- **Persistence landscapes and images** are vector summaries of diagrams for statistics and machine learning ([see here](vectorizations-and-ml.md)).

### Common pitfalls

- A point close to the diagonal is not automatically noise, and a point far from it is not automatically meaningful. Persistence measures robustness to perturbation, which is related to, but not the same as, scientific importance.
- Plots often cap infinite bars at the largest finite value. Check how your plotting function draws essential classes.

## Example

```python
import numpy as np
from ripser import ripser
from persim import plot_diagrams
import gudhi
import matplotlib.pyplot as plt

rng = np.random.default_rng(1)
theta = rng.uniform(0, 2 * np.pi, 150)
X = np.c_[np.cos(theta), np.sin(theta)] + 0.08 * rng.standard_normal((150, 2))

dgms = ripser(X, maxdim=1)["dgms"]

fig, axes = plt.subplots(1, 2, figsize=(10, 4))
plot_diagrams(dgms, ax=axes[0], show=False)     # persistence diagram
axes[0].set_title("Persistence diagram")

st = gudhi.RipsComplex(points=X, max_edge_length=2.0).create_simplex_tree(max_dimension=2)
gudhi.plot_persistence_barcode(st.persistence(), axes=axes[1])
axes[1].set_title("Barcode")
plt.tight_layout()
plt.savefig("circle_diagram_and_barcode.png")
```

Both panels show the same thing. In the diagram, the circle is the single $H_1$ point far above the diagonal; in the barcode, it is the single long $H_1$ bar.

## Key takeaways

- Barcodes and diagrams carry the same information; diagrams are better for many features and for theory.
- The distance of a point to the diagonal is the persistence of the feature.
- A diagram tells you that a feature exists and how robust it is. It does not tell you where the feature is; for that you need representative cycles.

## Exercises

1. Draw the persistence diagram of the barcode $\lbrace[0, \infty), [0, 1), [0.5, 0.7), [1.2, 3)\rbrace$ and read off $\beta^{0.6, 1.5}$ using the fundamental lemma.
2. Why must the diagonal be included with infinite multiplicity when comparing diagrams?
3. Sketch the $H_0$ diagram of a point cloud made of three well-separated clusters.
4. *(Coding)* Compute the $H_1$ diagram of a noisy circle for increasing noise levels. Track the persistence of the main point and of the largest noise point. At what noise level can they no longer be told apart?

## Related pages

- [Stability and distances between diagrams](stability-and-distances.md): compare two diagrams.
- [Vectorizations and machine learning](vectorizations-and-ml.md): feed diagrams into ML models.
- [Persistent homology](persistent-homology.md): where the diagrams come from.

## References

- R. Ghrist, "Barcodes: the persistent topology of data", *Bull. AMS* 45(1), 2008.
- H. Edelsbrunner, J. Harer, *Computational Topology: An Introduction*, AMS, 2010. Chapter VII.
- B. T. Fasy, F. Lecci, A. Rinaldo, L. Wasserman, S. Balakrishnan, A. Singh, "Confidence sets for persistence diagrams", *Ann. Statist.* 42(6), 2014.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- P. Bagchi, E. Bae, A. Mitra, A. D. Silberman et al., "Where Do Two Populations of Persistence Diagrams Differ? Calibrated Local Inference at a Fixed Budget", [arXiv:2610.08292](https://arxiv.org/abs/2610.08292), 2026 (locating the regions where two groups of diagrams differ).
