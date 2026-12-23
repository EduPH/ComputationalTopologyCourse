# Persistent homology

> **Prerequisites:** [Filtrations](filtrations.md), [Simplicial homology over a field](simplicial-homology.md)  
> **Level:** introductory  
> **Area:** persistence  
> **Status:** draft

## Summary

Persistent homology tracks topological features (components, loops, voids) as a [filtration](filtrations.md) grows. It records when each feature is **born** and when it **dies**. Features that live for a long range of the parameter are treated as signal; short-lived ones are treated as noise. This is the central tool of topological data analysis.

## Learning goals

This is the central page of the course. It combines [homology](simplicial-homology.md), which measures one complex, with [filtrations](filtrations.md), which provide a family of complexes, into a single multi-scale invariant.

After working through this page, you should be able to:

- explain why homology at a single scale is not enough for data;
- define a persistence module, and the birth and death of a class, including the elder rule;
- state the structure theorem and explain what it means for the barcode to be a complete invariant;
- predict and read the barcode of a simple filtration or point cloud.

## Content

### The problem it solves

Take a sample of points from a circle. At a single scale $r$ the answer depends on luck. If $r$ is too small we see many separate points; if it is too large everything is filled in. Only for $r$ in some middle range does the complex look like a circle. Persistent homology avoids choosing $r$: it computes the homology at *every* scale and records how the classes relate from one scale to the next.

### Persistence modules

Let $K_{a_1} \subseteq K_{a_2} \subseteq \dots \subseteq K_{a_m}$ be a filtration. Taking homology in degree $k$ gives vector spaces connected by the linear maps induced by inclusion:

$$H_k(K_{a_1}) \to H_k(K_{a_2}) \to \dots \to H_k(K_{a_m}).$$

> **Definition.** A **persistence module** $V$ is a family of vector spaces $V_a$, for $a \in \mathbb{R}$, together with linear maps $v_{a,b}: V_a \to V_b$ for $a \le b$, such that $v_{a,a} = \mathrm{id}$ and $v_{b,c} \circ v_{a,b} = v_{a,c}$.

The homology of a filtration is a persistence module with $V_a = H_k(K_a)$. Functoriality of homology ([see here](simplicial-homology.md#induced-maps)) gives the composition rule.

### Birth, death and persistence

Let $\gamma$ be a homology class in $V_a$.
- $\gamma$ is **born** at $a$ if it is not in the image of $v_{a',a}$ for any $a' < a$. It is new at time $a$.
- $\gamma$ **dies** at $b > a$ if its image becomes zero at $b$, or merges with the image of a class born earlier.

The rule that, when two classes merge, the *younger* one dies is called the **elder rule**. It makes the pairing well defined. The **persistence** of the class is $b - a$. A class that never dies has death $= \infty$; it is called an **essential** class.

*Example.* Let vertices $a$, $b$, $c$ enter at times 0, 1 and 2, the edge $ab$ at time 3 and the edge $bc$ at time 4. In degree 0, three classes are born, at times 0, 1 and 2. At time 3 the components of $a$ and $b$ merge; $b$ is younger, so its class dies and we record the interval $[1, 3)$. At time 4 the component of $c$ (born at 2) merges with the component that contains $a$ (born at 0); the younger class dies and we record $[2, 4)$. The class of $a$ never dies: $[0, \infty)$.

The **persistent homology groups** are the images

$$H_k^{a,b} = \mathrm{im}\big(H_k(K_a) \to H_k(K_b)\big),$$

and $\beta_k^{a,b} = \dim H_k^{a,b}$ are the **persistent Betti numbers**. They count the classes that exist at time $a$ and are still alive at time $b$.

### The structure theorem

> **Theorem (interval decomposition).** Every persistence module coming from a finite filtration (more generally, every pointwise finite-dimensional module) decomposes uniquely, up to reordering, as a direct sum of **interval modules**:
> $$V \cong \bigoplus_{i} \mathbb{I}[b_i, d_i).$$
> Here $\mathbb{I}[b, d)$ is the module that is the field $\mathbb{F}$ on $[b, d)$ and $0$ elsewhere, with identity maps inside the interval.

The multiset of intervals $\lbrace[b_i, d_i)\rbrace$ is the **barcode** of the module. Each interval is one topological feature, born at $b_i$ and dying at $d_i$. The theorem says the barcode loses no information: it is a *complete* invariant of the persistence module. It is shown as a barcode or a [persistence diagram](persistence-diagrams-and-barcodes.md).

This uniqueness is special to filtrations with *one* parameter. With two or more parameters, no complete discrete invariant exists (see [multiparameter persistence](multiparameter-persistence.md)).

### Reading the result

For a point cloud sampled from a circle, the Vietoris–Rips barcode has:
- in $H_0$, many short bars (points joining up quickly) and one infinite bar (the single component);
- in $H_1$, one long bar (the circle) and possibly a few short bars from noise.

The length of a bar measures how robust the feature is. The [stability theorem](stability-and-distances.md) makes this precise: a small perturbation of the data moves the endpoints of each bar by a correspondingly small amount, so long bars cannot be created or destroyed by small noise.

### Common pitfalls

- A bar is a homology *class*, not a particular cycle. Many different loops can represent the same bar.
- "Long" is relative to the scale of the data. Rescaling the point cloud rescales every bar, so compare bars with each other, not with a fixed number.
- In a Vietoris–Rips filtration every point is present from the start, so all $H_0$ bars are born at 0. Their deaths are the merge scales, exactly as in single-linkage clustering.
- Filtration values follow conventions (radius, diameter, squared radius). Check them before comparing the output of two programs; see [Complexes from data](complexes-from-data.md).

## Example

Compute the Vietoris–Rips persistence of a noisy circle with [ripser.py](https://ripser.scikit-tda.org).

```python
import numpy as np
from ripser import ripser

rng = np.random.default_rng(0)
theta = rng.uniform(0, 2 * np.pi, 200)
X = np.c_[np.cos(theta), np.sin(theta)] + 0.1 * rng.standard_normal((200, 2))

dgms = ripser(X, maxdim=1)["dgms"]
h1 = dgms[1]
persistence = h1[:, 1] - h1[:, 0]
print("number of H1 bars:", len(h1))
print("longest H1 bar:", h1[persistence.argmax()])
print("second longest persistence:", np.sort(persistence)[-2])
```

There is one $H_1$ bar that is much longer than all the others: the circle. The second longest is short, which means it is noise.

The same computation in GUDHI:

```python
import gudhi
st = gudhi.RipsComplex(points=X, max_edge_length=2.0).create_simplex_tree(max_dimension=2)
st.compute_persistence()
h1_gudhi = st.persistence_intervals_in_dimension(1)
print("longest H1 bar:", h1_gudhi[np.argmax(h1_gudhi[:, 1] - h1_gudhi[:, 0])])
```

Note the convention: ripser.py uses the edge length as the filtration value, as does GUDHI's `RipsComplex`, so the two outputs agree.

## Key takeaways

- Persistent homology is the homology of a filtration together with the maps induced by the inclusions.
- Each feature has a birth and a death, and the elder rule decides which class dies when two merge.
- With one parameter and field coefficients, the barcode describes the persistence module completely. This is what makes the theory so usable, and it is what fails for [several parameters](multiparameter-persistence.md).

## Exercises

1. For the filtration "vertex $a$ at time 0, vertex $b$ at time 1, edge $ab$ at time 3", write down the persistence module in degree 0 and its barcode.
2. Explain why the elder rule is needed. What would go wrong if the older class died when two components merge?
3. Show that $\beta_k^{a,b}$ equals the number of bars $[b_i, d_i)$ with $b_i \le a$ and $d_i > b$.
4. *(Coding)* Sample points from two circles that touch at one point (a figure eight). How many long $H_1$ bars do you expect? Check with ripser.py.
5. *(Coding)* Sample points from a sphere in $\mathbb{R}^3$ and compute persistence up to `maxdim=2`. Find the $H_2$ class.

## Related pages

- [Persistence diagrams and barcodes](persistence-diagrams-and-barcodes.md): how the results are shown.
- [Computing persistent homology](computing-persistence.md): how it is computed.
- [Stability and distances between diagrams](stability-and-distances.md): why it is robust to noise.
- [Multiparameter persistence](multiparameter-persistence.md): filtering by several parameters at once.
- [Vines and vineyards](vineyards.md): what happens when the filtration itself changes over time.

## References

- A. Zomorodian, G. Carlsson, "Computing persistent homology", *Discrete Comput. Geom.* 33, 2005.
- H. Edelsbrunner, D. Letscher, A. Zomorodian, "Topological persistence and simplification", *Discrete Comput. Geom.* 28, 2002.
- R. Ghrist, "Barcodes: the persistent topology of data", *Bull. AMS* 45(1), 2008.
- W. Crawley-Boevey, "Decomposition of pointwise finite-dimensional persistence modules", *J. Algebra Appl.* 14, 2015.
- S. Oudot, *Persistence Theory: From Quiver Representations to Data Analysis*, AMS, 2015.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- P. Frosini, U. Fugacci, N. Quercioli, F. Tombari, "Persistent Homology and Equivariance in Data Analysis: A Topological Introduction", [arXiv:2606.21084](https://arxiv.org/abs/2606.21084), 2026 (an introductory book that builds the theory from functions rather than point clouds).
- V. P. Grande, M. Meila, "Selecting Interpretable Circular Coordinates from Data", [arXiv:2607.08230](https://arxiv.org/abs/2607.08230), 2026 (how to find out what a detected loop means).
