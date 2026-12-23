# Complexes from data: Vietoris–Rips, Čech and alpha

> **Prerequisites:** [Simplicial complexes](simplicial-complexes.md), [Filtrations](filtrations.md)  
> **Level:** introductory  
> **Area:** data  
> **Status:** draft

## Summary

To use topology on a point cloud, we connect nearby points into a complex at each scale and get a filtration. The Čech, Vietoris–Rips, alpha and witness complexes, and their sparse variants, trade off theoretical guarantees, size and computational cost. Choosing among them is often the most important practical decision in a TDA pipeline.

## Learning goals

So far, complexes and filtrations were given. This page answers the practical question of where they come from when the data is a set of points. It applies the [nerve](simplicial-complexes.md#the-nerve-of-a-cover) from the first page and produces the [filtrations](filtrations.md) that [persistent homology](persistent-homology.md) consumes.

After working through this page, you should be able to:

- define the Čech, Vietoris–Rips and alpha complexes of a point cloud;
- explain how they are related (Nerve Lemma, interleaving) and what each one guarantees;
- convert between the conventions used for filtration values (radius, edge length, squared radius);
- choose a suitable construction for a given dataset, taking size and dimension into account.

## Content

Throughout, $X = \lbrace x_1, \dots, x_N\rbrace$ is a finite set of points in a metric space, and $B(x, r)$ is the closed ball of radius $r$.

### The idea: thicken the points

The union of balls $X_r = \bigcup_i B(x_i, r)$ is a good approximation of the shape the points were sampled from, if $r$ is chosen well. As $r$ grows, $X_r$ goes from $N$ separate points to one blob. We want a combinatorial model of $X_r$ for every $r$.

### Čech complex

> **Definition.** The **Čech complex** $\check{C}(X, r)$ is the [nerve](simplicial-complexes.md#the-nerve-of-a-cover) of the balls $\lbrace B(x_i, r)\rbrace$. A set $\sigma \subseteq X$ is a simplex if $\bigcap_{x \in \sigma} B(x, r) \neq \emptyset$.

In Euclidean space, balls are convex, so the **Nerve Lemma** gives $\check{C}(X, r) \simeq X_r$. The Čech complex is exactly right topologically. However, testing whether many balls intersect is expensive (a minimum enclosing ball problem), and the complex is large.

### Vietoris–Rips complex

> **Definition.** The **Vietoris–Rips complex** $\mathrm{Rips}(X, r)$ contains $\sigma$ whenever all pairwise distances in $\sigma$ are at most $2r$, that is, the diameter of $\sigma$ is at most $2r$.

The Rips complex is the **clique complex** of the graph of short edges, so it is determined by its 1-skeleton. It needs only a distance matrix, which means it works in any metric space: genomic distances, graph distances, edit distances and so on. These properties make it the default choice in TDA.

The two complexes are interleaved:

$$\check{C}(X, r) \subseteq \mathrm{Rips}(X, r) \subseteq \check{C}(X, \sqrt{2}\ r) \quad \text{in } \mathbb{R}^d,$$

and $\mathrm{Rips}(X, r) \subseteq \check{C}(X, 2r)$ in any metric space. So the Rips filtration approximates the Čech filtration up to a constant factor in scale. Rips complexes can have homology that the union of balls does not have at the same scale, but only at short-lived scales.

> **Convention warning.** Many libraries (GUDHI, Ripser) use the edge length $2r$ as the filtration value, not the radius $r$. Read the documentation before comparing numbers.

The cost of the Rips complex is its size: up to $\binom{N}{k+1}$ simplices in dimension $k$. Almost always, you should limit both the maximum dimension and the maximum edge length.

### Alpha complex

For points in $\mathbb{R}^d$ with small $d$ (2 or 3, sometimes up to about 5), the **alpha complex** is the best choice. Intersect each ball $B(x_i, r)$ with the Voronoi cell of $x_i$, and take the nerve of these pieces. The result:

- is a subcomplex of the **Delaunay triangulation**, so it has few simplices (roughly linear in $N$ for points in $\mathbb{R}^2$ and $\mathbb{R}^3$);
- is homotopy equivalent to $X_r$ at every scale, just like Čech;
- requires computing the Delaunay triangulation, which becomes impractical in high dimensions.

GUDHI's alpha filtration values are **squared radii** $r^2$.

### Witness and landmark complexes

For large $N$, pick a small set of **landmarks** $L \subset X$. The other points act as **witnesses**: a simplex on landmarks is included when some point of $X$ is close to all its vertices. Witness complexes (de Silva and Carlsson) keep the complex size proportional to $|L|$, at the cost of weaker guarantees. The recent **Flood complex** also works with landmarks, using a GPU-friendly construction; see the [literature updates](../literature/README.md).

### Making Rips smaller

- **Sparse Rips** (Sheehy) gives a $(1+\varepsilon)$-approximate filtration of linear size.
- **Edge collapse** (Boissonnat and Pritam) removes edges that cannot change persistence before building higher simplices. It is available in GUDHI.
- **Subsampling** (farthest-point sampling) reduces $N$ while preserving shape at coarse scales.

### Choosing a construction

| Situation | Recommended |
|---|---|
| Points in $\mathbb{R}^2$ or $\mathbb{R}^3$ | Alpha complex |
| High-dimensional points or only a distance matrix | Vietoris–Rips (Ripser), with limited dimension |
| Many points (more than ~10⁴) | Subsample, witness or sparse Rips, or Flood |
| Weighted points (molecules, varying radii) | Weighted alpha complex |
| Grid data (images) | [Cubical complex](cubical-complexes.md) instead |

### Common pitfalls

- Mixing conventions. A feature that dies at 1.74 in one library and at 0.87 in another may be the same feature, measured as an edge length and as a radius.
- Building a Rips complex with no limit on dimension or edge length. The number of simplices explodes; set both limits explicitly.
- Using the alpha complex in high dimension. The Delaunay triangulation grows exponentially with the ambient dimension.

## Example

Compare the size of the Rips and alpha complexes on the same data, and check that they find the same circle.

```python
import numpy as np
import gudhi

rng = np.random.default_rng(0)
theta = rng.uniform(0, 2 * np.pi, 300)
X = np.c_[np.cos(theta), np.sin(theta)] + 0.05 * rng.standard_normal((300, 2))

rips = gudhi.RipsComplex(points=X, max_edge_length=2.0).create_simplex_tree(max_dimension=2)
alpha = gudhi.AlphaComplex(points=X).create_simplex_tree()
print("Rips simplices: ", rips.num_simplices())
print("Alpha simplices:", alpha.num_simplices())

def longest_h1(st, transform=lambda v: v):
    st.compute_persistence()
    h1 = st.persistence_intervals_in_dimension(1)
    b, d = h1[np.argmax(h1[:, 1] - h1[:, 0])]
    return transform(b), transform(d)

# Rips values are edge lengths (= 2r); alpha values are squared radii (= r^2)
print("Rips  circle, as radii:", longest_h1(rips, lambda v: v / 2))
print("Alpha circle, as radii:", longest_h1(alpha, np.sqrt))
```

The alpha complex has under two thousand simplices against several million for Rips, and it finds the same main feature. Both circles are born at the same radius. Their deaths differ, as the interleaving predicts. The alpha circle dies when the balls cover the centre of the circle, which happens at the distance from the centre to the nearest sample point: here about $0.87$, or $1$ for a perfect unit circle. The Rips circle dies earlier, at about $0.78$ here, or $\sqrt{3}/2 \approx 0.87$ for a perfect circle. This is because Rips fills in a triangle as soon as its three edges are short enough, before the balls actually cover its interior.

## Key takeaways

- All these complexes approximate the union of balls around the data, at every radius.
- Čech and alpha are exact (by the Nerve Lemma); Rips is an approximation that needs only distances and is easy to compute.
- Alpha for low-dimensional point clouds, Rips for everything else, and landmark or sparse constructions when the data is large.

## Exercises

1. Find three points in the plane where $\mathrm{Rips}(X, r)$ contains a triangle that $\check{C}(X, r)$ does not.
2. Prove $\check{C}(X, r) \subseteq \mathrm{Rips}(X, r)$.
3. Prove $\mathrm{Rips}(X, r) \subseteq \check{C}(X, 2r)$ in any metric space. *Hint:* use one vertex of the simplex as the common point.
4. How many triangles does the Rips complex on $N = 10^4$ points have if every pair is within the maximum edge length?
5. *(Coding)* Repeat the example with points on a sphere in $\mathbb{R}^3$ and compare running times as $N$ grows.

## Related pages

- [Persistent homology](persistent-homology.md): compute persistence on these filtrations.
- [Computing persistent homology](computing-persistence.md): why the size of the complex matters.
- [Software catalogue](../software/README.md): which libraries build which complexes.
- [Cubical complexes](cubical-complexes.md): the alternative for grid data.

## References

- H. Edelsbrunner, J. Harer, *Computational Topology: An Introduction*, AMS, 2010. Chapter III.
- G. Carlsson, "Topology and data", *Bull. AMS* 46(2), 2009.
- V. de Silva, G. Carlsson, "Topological estimation using witness complexes", *SPBG*, 2004.
- D. R. Sheehy, "Linear-size approximations to the Vietoris–Rips filtration", *Discrete Comput. Geom.* 49, 2013.
- J.-D. Boissonnat, S. Pritam, "Edge collapse and persistence of flag complexes", *SoCG*, 2020.
- F. Chazal, B. Michel, "An introduction to topological data analysis: fundamental and practical aspects for data scientists", *Frontiers in AI* 4, 2021.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- H. B. Bjerkevik, B. Giunti, A. Schenfisch, M. Scolamiero, "Veločech: Fast computation of Čech persistent homology in high dimension", [arXiv:2612.07128](https://arxiv.org/abs/2612.07128), 2026 (exact and fast Čech persistence).
- F. Graf, P. Pellizzoni, "The Flood Complex: Sharper Guarantees and Faster Computation", [arXiv:2612.22594](https://arxiv.org/abs/2612.22594), 2026 (guarantees for the Flood complex).
- O. Chubet, S. Raghvendra, D. R. Sheehy, "Combinatorial Sparsification of Vietoris-Rips Filtrations", [arXiv:2612.27430](https://arxiv.org/abs/2612.27430), 2026 (sparse Vietoris–Rips filtrations for any metric).
- K. McCabe, "Lower Bounds for Approximating the Vietoris-Rips Filtration", [arXiv:2607.06524](https://arxiv.org/abs/2607.06524), 2026 (why linear-size approximations need assumptions on the data).
