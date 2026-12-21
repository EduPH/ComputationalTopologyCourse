# Stability and distances between diagrams

> **Prerequisites:** [Persistence diagrams and barcodes](persistence-diagrams-and-barcodes.md)  
> **Level:** intermediate  
> **Area:** persistence  
> **Status:** draft

## Summary

The bottleneck and Wasserstein distances measure how different two persistence diagrams are. The **stability theorem** says that a small change in the input causes only a small change in the diagram. This is the mathematical reason persistent homology can be trusted on noisy, real-world data.

## Content

### Matchings

To compare two diagrams $D_1$ and $D_2$, we pair up their points. Recall that each diagram also contains every point of the diagonal, with infinite multiplicity. A **matching** is a bijection $\gamma : D_1 \to D_2$, where any point may be matched to the diagonal. Matching a point $(b, d)$ to the diagonal costs its distance to the diagonal, $(d - b)/2$ in the $\ell^\infty$ norm. Without the diagonal, diagrams with different numbers of points could not be compared at all.

### Bottleneck distance

> **Definition.** The **bottleneck distance** is
> $$d_B(D_1, D_2) = \inf_{\gamma} \ \sup_{p \in D_1} \Vert p - \gamma(p) \Vert_\infty.$$

It is the cost of the worst-matched pair in the best matching. It only sees the largest discrepancy, so it ignores the many small points near the diagonal.

### Wasserstein distances

> **Definition.** For $1 \le q < \infty$, the **$q$-Wasserstein distance** is
> $$W_q(D_1, D_2) = \Big( \inf_{\gamma} \sum_{p \in D_1} \Vert p - \gamma(p) \Vert_\infty^q \Big)^{1/q}.$$

Wasserstein distances add up all discrepancies. They are more sensitive to many small differences, and they are the natural choice for statistics on diagrams. As $q \to \infty$, $W_q \to d_B$. Some authors use the Euclidean norm instead of $\ell^\infty$ inside; always check the convention.

Essential points (with death $= \infty$) can only be matched to each other, so they are usually compared separately or removed.

### The stability theorem

> **Theorem (Cohen-Steiner, Edelsbrunner, Harer, 2007).** Let $X$ be a triangulable space and let $f, g : X \to \mathbb{R}$ be tame continuous functions. Then, for every $k$,
> $$d_B\big(\mathrm{Dgm}_k(f), \mathrm{Dgm}_k(g)\big) \le \Vert f - g \Vert_\infty.$$

In words: if you perturb a function by at most $\varepsilon$ everywhere, every point of its diagram moves by at most $\varepsilon$, or is a point of persistence at most $2\varepsilon$ that appears or disappears at the diagonal. Features with persistence greater than $2\varepsilon$ cannot be destroyed by noise of size $\varepsilon$.

> **Theorem (Rips stability, Chazal et al., 2009).** For finite metric spaces $X$ and $Y$,
> $$d_B\big(\mathrm{Dgm}_k(\mathrm{Rips}(X)), \mathrm{Dgm}_k(\mathrm{Rips}(Y))\big) \le 2\ d_{GH}(X, Y),$$
> where $d_{GH}$ is the Gromov–Hausdorff distance. In particular, if $Y$ is $X$ with each point moved by at most $\varepsilon$, the diagrams are within $2\varepsilon$. (With the convention that Rips filtration values are edge lengths.)

For Wasserstein distances, stability holds under extra assumptions, for example with cellular $p$-Wasserstein stability (Skraba and Turner).

### Interleavings and the isometry theorem

There is a purely algebraic version. Two persistence modules $V$ and $W$ are **$\varepsilon$-interleaved** if there are maps $V_a \to W_{a+\varepsilon}$ and $W_a \to V_{a+\varepsilon}$ that commute with the structure maps. The **interleaving distance** $d_I$ is the smallest such $\varepsilon$.

> **Isometry theorem.** For pointwise finite-dimensional persistence modules, $d_I(V, W) = d_B(\mathrm{Dgm}(V), \mathrm{Dgm}(W))$.

This explains *why* stability holds: an $\varepsilon$-perturbation of the input gives an $\varepsilon$-interleaving of homology. It is also how stability is generalized to [multiparameter persistence](multiparameter-persistence.md), where barcodes are no longer available.

### Computing distances

Both distances are solved as assignment problems on a bipartite graph that includes the diagonal. Exact bottleneck computation uses geometric matching in roughly $O(n^{1.5} \log n)$ time. Wasserstein distances are computed with the Hungarian algorithm, auction algorithms or optimal transport solvers. GUDHI (`bottleneck_distance`, `wasserstein_distance`), persim (`bottleneck`, `wasserstein`) and Hera provide implementations.

## Example

Check stability empirically: perturb a point cloud and compare diagrams.

```python
import numpy as np
from ripser import ripser
import gudhi
import persim

rng = np.random.default_rng(0)
theta = rng.uniform(0, 2 * np.pi, 150)
X = np.c_[np.cos(theta), np.sin(theta)]

for eps in [0.01, 0.05, 0.1, 0.2]:
    noise = rng.uniform(-eps, eps, X.shape)       # each coordinate moves at most eps
    Y = X + noise
    h1_X = ripser(X)["dgms"][1]
    h1_Y = ripser(Y)["dgms"][1]
    dB = gudhi.bottleneck_distance(h1_X, h1_Y)
    W1 = persim.wasserstein(h1_X, h1_Y)
    print(f"eps={eps:.2f}  bottleneck={dB:.3f}  W1={W1:.3f}")
```

The bottleneck distance stays below a small multiple of `eps`, as the Rips stability theorem predicts. $W_1$ grows faster, because it adds up all the small noise points.

## Exercises

1. Compute $d_B$ between $D_1 = \lbrace(0, 4)\rbrace$ and $D_2 = \lbrace(0, 3), (1, 1.5)\rbrace$ by hand. Then compute $W_1$.
2. Show that $d_B$ satisfies the triangle inequality.
3. Give two different point clouds with the same persistence diagrams. Is $d_B$ a metric on point clouds?
4. Use the stability theorem to explain why points with persistence below $2\varepsilon$ cannot be trusted when the data has noise of size $\varepsilon$.
5. *(Coding)* Extend the example to plot `bottleneck / eps` against `eps`. Is the bound tight?

## Related pages

- [Vectorizations and machine learning](vectorizations-and-ml.md): statistics and learning with diagrams.
- [Vines and vineyards](vineyards.md): stability makes vines continuous.
- [Multiparameter persistence](multiparameter-persistence.md): interleaving distance beyond one parameter.

## References

- D. Cohen-Steiner, H. Edelsbrunner, J. Harer, "Stability of persistence diagrams", *Discrete Comput. Geom.* 37, 2007.
- F. Chazal, D. Cohen-Steiner, L. J. Guibas, F. Mémoli, S. Y. Oudot, "Gromov–Hausdorff stable signatures for shapes using persistence", *Comput. Graph. Forum* 28(5), 2009.
- F. Chazal, D. Cohen-Steiner, M. Glisse, L. J. Guibas, S. Y. Oudot, "Proximity of persistence modules and their diagrams", *SoCG*, 2009.
- U. Bauer, M. Lesnick, "Induced matchings and the algebraic stability of persistence barcodes", *J. Comput. Geom.* 6(2), 2015.
- P. Skraba, K. Turner, "Wasserstein stability for persistence diagrams", arXiv:2006.16824, 2020.
- M. Kerber, D. Morozov, A. Nigmetov, "Geometry helps to compare persistence diagrams", *J. Exp. Algorithmics* 22, 2017.
- S. Oudot, *Persistence Theory: From Quiver Representations to Data Analysis*, AMS, 2015.
