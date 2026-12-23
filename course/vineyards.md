# Vines and vineyards

> **Prerequisites:** [Persistent homology](persistent-homology.md), [Computing persistent homology](computing-persistence.md), [Stability and distances between diagrams](stability-and-distances.md)  
> **Level:** intermediate  
> **Area:** frontier  
> **Status:** draft

## Summary

When a filtration changes continuously over time, its persistence diagram moves too. A **vineyard** stacks these diagrams over time, and each point traces a curve called a **vine**. Thanks to stability, the vines are continuous. They can be updated cheaply each time two simplices swap places in the filtration order, so there is no need to recompute persistence from scratch.

## Learning goals

Until now the filtration was fixed. This page lets it move in time. It uses [stability](stability-and-distances.md) to show that the diagram moves continuously, and the [matrix reduction](computing-persistence.md) to follow it efficiently.

After working through this page, you should be able to:

- define a vineyard and a vine, and explain why vines are continuous;
- explain why the pairing can change only when two simplices swap order, and what a transposition update does;
- give examples of time-varying filtrations, including the persistent homology transform;
- describe the situations in which individual vines are not well defined.

## Content

### Time-varying filtrations

Fix a simplicial complex $K$ and let $f_t : K \to \mathbb{R}$, for $t \in [0, 1]$, be a family of monotone filtration functions that depends continuously on $t$. Examples:
- a point cloud whose points move over time (Rips filtrations);
- a function on a mesh that changes, such as temperature over a day;
- the height function of a shape in a rotating direction $v(t)$.

### Vineyards

> **Definition.** The **vineyard** of $(f_t)$ is the set
> $$\bigcup_{t \in [0,1]} \mathrm{Dgm}_k(f_t) \times \lbrace t\rbrace \subset \mathbb{R}^2 \times [0, 1].$$
> A **vine** is a continuous curve $t \mapsto (b(t), d(t))$ in the vineyard.

By the [stability theorem](stability-and-distances.md#the-stability-theorem), $d_B(\mathrm{Dgm}(f_s), \mathrm{Dgm}(f_t)) \le \Vert f_s - f_t\Vert_\infty$. So the diagrams move continuously, and the vineyard can be decomposed into vines. A vine can start or end on the diagonal, when a feature appears or disappears.

### The transposition algorithm

As $t$ changes, the filtration *values* change continuously, but the persistence *pairing* only changes when the **order** of simplices changes. Generically, this happens one adjacent swap (**transposition**) at a time, when $f_t(\sigma_i) = f_t(\sigma_{i+1})$.

Cohen-Steiner, Edelsbrunner and Morozov showed how to update the reduced decomposition $R = DV$ after a transposition in $O(n)$ time, where $n$ is the number of simplices. There are a few cases, depending on whether the two simplices are positive (creators) or negative (destroyers), and on the entries of $R$ and $V$. In each case, at most a constant number of column operations restore a valid reduction. The pairing either stays the same or the two simplices exchange partners. The total cost is $O(n)$ per transposition, compared with up to $O(n^3)$ for a full recomputation.

Between transpositions, the pairing is fixed, so each vine is simply $(f_t(\sigma_{\text{birth}}), f_t(\sigma_{\text{death}}))$, which is easy to evaluate.

### Where vineyards are used

- **Time series of point clouds:** flocking, swarming, moving cells. A related summary is the **CROCKER plot**, a contour plot of Betti numbers over scale and time.
- **The persistent homology transform (PHT):** for a shape in $\mathbb{R}^d$, take the height filtration in every direction $v \in S^{d-1}$. For $d = 2$, this is a vineyard over a circle of directions. The PHT is injective for nice shapes in $\mathbb{R}^2$ and $\mathbb{R}^3$: the shape can be recovered from it. It is used in shape statistics, for example for bones, leaves and tumours.
- **Fibered barcodes** in [multiparameter persistence](multiparameter-persistence.md): moving a line through the parameter space gives a family of 1-parameter filtrations, and RIVET uses related updates.
- **Optimization:** gradient descent on a loss that depends on persistence follows the vines.

### When vines are not well defined

- If two points of the diagram coincide at some $t$, there are several ways to continue the vines through that point. The vineyard is still well defined, but the individual vines are not.
- If the parameter space is a circle (as in the PHT for $d = 2$), going once around the circle can **permute** the vines. This is called **monodromy**.

These problems motivate [persistence bundles and canopies](canopies.md), which track pairs of simplices instead of points.

### Common pitfalls

- A vineyard is not the same as computing diagrams at many times and plotting them together. The vines require knowing *which* point at one time continues as which point at the next.
- Matching consecutive diagrams by bottleneck distance approximates the vines, but it can connect the wrong points when two points are close. The transposition algorithm follows the simplex pairs and does not have this problem.

## Example

A circle that is squashed into a segment. We follow the main $H_1$ point over time, and check that the diagram moves no faster than stability allows.

```python
import numpy as np
from ripser import ripser
import gudhi

rng = np.random.default_rng(0)
theta = rng.uniform(0, 2 * np.pi, 100)
times = np.linspace(0, 1, 21)

previous = None
for t in times:
    X = np.c_[np.cos(theta), (1 - t) * np.sin(theta)]      # ellipse squashed over time
    h1 = ripser(X)["dgms"][1]
    main = h1[np.argmax(h1[:, 1] - h1[:, 0])] if len(h1) else None
    if previous is not None:
        jump = gudhi.bottleneck_distance(h1, previous)
        # each point moves by at most 0.05 between steps -> Rips stability bound is 2 * 0.05
        assert jump <= 2 * 0.05 + 1e-9
    print(f"t={t:.2f}  main H1 point: {main}")
    previous = h1
```

The main vine moves downwards, towards the diagonal. Its death time shrinks as the ellipse gets flatter, and it disappears at the end, when the shape becomes a segment. Every step respects the stability bound.

## Key takeaways

- A continuously changing filtration gives a continuously changing diagram; stacking the diagrams over time gives the vineyard.
- Between two changes of simplex order the pairing is constant, and each change can be handled in linear time.
- Vines can fail to be well defined when points collide or when the parameter space is a loop, which motivates [canopies](canopies.md).

## Exercises

1. For the filtration $a, b, ab$ on an edge, let $f_t(a) = t$ and $f_t(b) = 1 - t$. Draw the vineyard of $H_0$ for $t \in [0, 1]$. What happens at $t = 1/2$?
2. Explain why the pairing can only change when two simplices swap order.
3. For two simplices that are adjacent in the order and of different dimensions, show that swapping them never changes the pairing if neither is a face of the other.
4. Give an example of a family over the circle $S^1$ where following the vines once around the circle swaps two points of the diagram.
5. *(Coding)* Compute the persistent homology transform of a star-shaped polygon for 360 directions. Plot the birth and death of the $H_0$ points as functions of the angle.

## Related pages

- [Canopies and persistence bundles](canopies.md): a generalization to parameter spaces of any dimension.
- [Multiparameter persistence](multiparameter-persistence.md): a related way to handle several parameters.
- [Computing persistent homology](computing-persistence.md): the reduction that vineyards update.
- [Software catalogue](../software/README.md): [Dionysus 2](https://mrzv.org/software/dionysus2/) implements vineyards.

## References

- D. Cohen-Steiner, H. Edelsbrunner, D. Morozov, "Vines and vineyards by updating persistence in linear time", *SoCG*, 2006.
- K. Turner, S. Mukherjee, D. M. Boyer, "Persistent homology transform for modeling shapes and surfaces", *Information and Inference* 3(4), 2014.
- C. M. Topaz, L. Ziegelmeier, T. Halverson, "Topological data analysis of biological aggregation models", *PLoS ONE* 10(5), 2015.
- M. Hickok, "Persistence diagram bundles: a multidimensional generalization of vineyards", arXiv:2210.05124, 2022.
- H. Edelsbrunner, J. Harer, *Computational Topology: An Introduction*, AMS, 2010. Chapter VIII.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- E. W. Chambers, C. Fillmore, S. S. Mukherjee, R. Roy et al., "The Singular Source of Vineyard Monodromy", [arXiv:2607.01046](https://arxiv.org/abs/2607.01046), 2026 (what causes monodromy in the plane).
- E. Chambers, C. Fillmore, S. S. Mukherjee, R. Roy et al., "A Reidemeister-type theorem for vineyards", [arXiv:2611.23099](https://arxiv.org/abs/2611.23099), 2026 (the local moves that change a closed vineyard).
- M. Hull, T. Payne, T. Weighill, "Real Tree Vineyards have Vines", [arXiv:2610.20046](https://arxiv.org/abs/2610.20046), 2026 (a proof that every vineyard splits into vines).
- E. Chambers, S. S. Mukherjee, R. Roy, M. Wintraecken, "Visualising persistence transforms and bifurcation sets: Bouquet2D and BouquetPHT", [arXiv:2612.03893](https://arxiv.org/abs/2612.03893), 2026 (interactive web tools for exploring vineyards).
