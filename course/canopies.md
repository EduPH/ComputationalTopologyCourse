# Canopies and persistence bundles

> **Prerequisites:** [Vines and vineyards](vineyards.md)  
> **Level:** advanced  
> **Area:** frontier  
> **Status:** draft

## Summary

**Persistence diagram bundles** generalize vineyards from one time parameter to any parameter space, such as a sphere of directions or a plane of parameters. **Canopies**, introduced in 2026, change what is tracked. Instead of following each point of the diagram, a canopy follows the *pair of simplices* that created the point. This gives a combinatorial description of parameterized persistence. It defines vines even where points collide, and it gives a clean language for monodromy. This is current research, so expect this page to change.

## Learning goals

This page generalises [vineyards](vineyards.md) from a time interval to an arbitrary parameter space, and presents a construction published in 2026. It is the most advanced page of the course and the one closest to current research.

After working through this page, you should be able to:

- define a fibered filtration and recognise vineyards, the persistent homology transform and fibered barcodes as special cases;
- describe the structure of a persistence diagram bundle: strata, templates, and the possible absence of global vines;
- explain the idea behind canopies (tracking simplex pairs instead of diagram points) and the difference between the A-canopy and the D-canopy;
- explain what monodromy is in this setting.

## Content

### Fibered filtrations

> **Definition.** A **fibered filtration function** is a family $\lbrace f_p : K \to \mathbb{R}\rbrace_{p \in B}$ of filtrations on a fixed complex $K$, parameterized by a topological space $B$ (the **base space**).

Special cases you have already met:
- **Vineyards:** $B = [0, 1]$, time.
- **Persistent homology transform:** $B = S^{d-1}$, the directions of height functions.
- **Fibered barcodes of a multiparameter module:** $B$ is the space of lines of positive slope in $\mathbb{R}^n$.

### Persistence diagram bundles

> **Definition (Hickok).** The **persistence diagram bundle** is the space
> $$E = \bigcup_{p \in B} \mathrm{Dgm}(f_p) \times \lbrace p\rbrace,$$
> together with the projection $E \to B$.

Its structure, for a generic fibered filtration on a smooth compact manifold $B$, is as follows:
- $B$ is divided into finitely many **strata**. Inside each stratum, the order of the simplices may change, but the **template** does not. The template is the list of (birth simplex, death simplex) pairs.
- So the whole bundle is determined by computing persistence at finitely many points of $B$, one per stratum.
- Unlike in a vineyard, a bundle is **not always a union of global vines**. A local section (a continuous choice of diagram point near $p$) may fail to extend to all of $B$. Hickok builds a cellular sheaf that records when sections extend.

### Canopies

Giunti and Munch make a simple but powerful change. Instead of tracking a *point* $(b, d)$ of the diagram, track the *pair of simplices* $(\sigma, \tau)$ that produces it, for some valid choice of pairing. This is a combinatorial version of tracking the chain complex rather than only the output of persistence. There are two versions:

- the **A-canopy** keeps *all* pairs, including those with zero persistence, which sit on the diagonal;
- the **D-canopy** keeps only the pairs that give the usual persistence diagram.

Key results from the paper:
- canopies can be built from any fibered filtration;
- different choices of pairings give **homeomorphic** canopies, so the construction is well defined (the proof uses the algebra of filtered chain complexes);
- canopies define **vines even when points have multiplicity**, which is exactly where ordinary vineyards break down;
- they give a framework for **monodromy**. For the persistent homology transform, non-trivial monodromy is linked to the existence of **non-Hausdorff points** in the canopy.

### Software

The Python package [canopies](https://github.com/EduPH/Canopies) (Paluzo-Hidalgo, 2026) implements augmented canopies for 1-parameter fibered filtrations. It detects non-Hausdorff (structural) points exactly and computes the trajectories of features, recording every valid continuation at such a point. It is an independent implementation that builds on the canopies of Giunti and Munch and on the linear-time [vineyard updates](vineyards.md#the-transposition-algorithm) of Cohen-Steiner, Edelsbrunner and Morozov. All core arithmetic is exact rational arithmetic, so event times and ties are never decided by floating-point comparison. Install it with `pip install canopies`.

### Why this matters

Parameterized families of filtrations appear everywhere: in shape analysis (the PHT), in time-varying data, and in slicing multiparameter modules. Canopies and bundles explain the global structure of these families. In particular, they show when you can consistently follow a feature across the whole parameter space, and when you cannot. They also connect to computation: since templates are constant on strata, [shared matrix reductions](../literature/2026/2026-W51.md#shared-matrix-reduction-for-filtration-families) and vineyard updates can be reused across a stratum.

### Common pitfalls

- The pairing of simplices is not unique when several simplices enter at the same time. A central result of the canopy paper is that the construction does not depend on this choice, up to homeomorphism.
- The example below computes templates, which is the first step only. It does not build the canopy as a topological space.

## Example

The persistent homology transform of a triangulated annulus. The base space is the circle of directions. We compute the template of simplex pairs in many directions and count how often it changes. Using all pairs corresponds to the A-canopy view; using only positive-persistence pairs corresponds to the D-canopy view.

```python
import numpy as np, gudhi

# a triangulated annulus: 16 inner and 16 outer vertices, slightly perturbed
n = 16
rng = np.random.default_rng(0)
angles = 2 * np.pi * np.arange(n) / n
inner = np.c_[np.cos(angles), np.sin(angles)]
outer = 1.5 * np.c_[np.cos(angles + np.pi / n), np.sin(angles + np.pi / n)]
X = np.r_[inner, outer] + 0.02 * rng.standard_normal((2 * n, 2))
triangles = []
for k in range(n):
    i, i1, o, o1 = k, (k + 1) % n, n + k, n + (k + 1) % n
    triangles += [(i, i1, o), (i1, o1, o)]

def pairs_in_direction(phi, min_persistence):
    """Lower-star filtration by height in direction phi; return the simplex pairs."""
    height = X @ np.array([np.cos(phi), np.sin(phi)])
    st = gudhi.SimplexTree()
    for t in triangles:
        st.insert(list(t))
    for s, _ in st.get_simplices():
        st.assign_filtration(s, height[s].max())
    st.make_filtration_non_decreasing()
    st.compute_persistence(min_persistence=min_persistence, persistence_dim_max=True)
    return frozenset((tuple(sorted(b)), tuple(sorted(d))) for b, d in st.persistence_pairs())

directions = np.linspace(0, 2 * np.pi, 1440, endpoint=False)
for label, min_persistence in [("all pairs (A-canopy view)", -1.0),
                               ("positive persistence (D-canopy view)", 0.0)]:
    templates = [pairs_in_direction(phi, min_persistence) for phi in directions]
    changes = [directions[i] for i in range(len(templates)) if templates[i] != templates[i - 1]]
    print(f"{label}: {len(set(templates))} distinct templates, "
          f"{len(changes)} changes around the circle of directions")
```

There are only finitely many distinct templates, as Hickok's theorem predicts. Between changes, the diagram in every direction is obtained by evaluating the same simplex pairs. Many template changes only affect zero-persistence pairs, so the D-canopy changes far less often than the A-canopy. A full canopy would also record *how* the pairs connect across each change; see the paper for the construction.

## Key takeaways

- Families of filtrations over a parameter space generalise vineyards, and include the persistent homology transform and fibered barcodes.
- The parameter space splits into finitely many regions on which the list of simplex pairs is constant.
- Tracking simplex pairs rather than diagram points keeps more information, and makes it possible to follow features through collisions and around loops.

## Exercises

1. Show that for a vineyard ($B = [0,1]$), every local section of the persistence diagram bundle extends to a global one, as long as no two points of a diagram coincide.
2. Explain why the template (the list of simplex pairs) is constant on regions of $B$ where the order of simplices does not change.
3. For the PHT of a convex polygon, what is the $H_0$ part of the bundle over the circle of directions? Is there any monodromy?
4. Read Section 1 of Giunti and Munch. Explain in your own words the difference between the A-canopy and the D-canopy.
5. *(Coding)* Modify the example to record, for each template change, which pairs were exchanged. Do any changes involve only zero-persistence pairs?

## Related pages

- [Vines and vineyards](vineyards.md): the 1-parameter case.
- [Multiparameter persistence](multiparameter-persistence.md): the algebraic approach to several parameters.
- [Computing persistent homology](computing-persistence.md): simplex pairs come from the matrix reduction.
- [Software catalogue](../software/README.md): the canopies package.
- [Literature updates](../literature/README.md): new work on parameterized persistence.

## References

- B. Giunti, E. Munch, "Canopies: a generalization of vines and vineyards for parameterized persistence", arXiv:2606.23859, 2026.
- E. Paluzo-Hidalgo, *canopies: augmented canopies for 1-parameter fibered filtrations* (software), version 0.1.1, Zenodo, 2026. [doi:10.5281/zenodo.24368500](https://doi.org/10.5281/zenodo.24368500).
- M. Hickok, "Persistence diagram bundles: a multidimensional generalization of vineyards", arXiv:2210.05124, 2022.
- D. Cohen-Steiner, H. Edelsbrunner, D. Morozov, "Vines and vineyards by updating persistence in linear time", *SoCG*, 2006.
- K. Turner, S. Mukherjee, D. M. Boyer, "Persistent homology transform for modeling shapes and surfaces", *Information and Inference* 3(4), 2014.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- E. W. Chambers, C. Fillmore, S. S. Mukherjee, R. Roy et al., "The Singular Source of Vineyard Monodromy", [arXiv:2607.01046](https://arxiv.org/abs/2607.01046), 2026 (what causes monodromy in the plane).
- E. Chambers, S. S. Mukherjee, R. Roy, M. Wintraecken, "Visualising persistence transforms and bifurcation sets: Bouquet2D and BouquetPHT", [arXiv:2612.03893](https://arxiv.org/abs/2612.03893), 2026 (interactive web tools that show monodromy).
