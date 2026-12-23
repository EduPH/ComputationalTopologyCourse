# Filtrations

> **Prerequisites:** [Simplicial complexes](simplicial-complexes.md), [Simplicial homology over a field](simplicial-homology.md)  
> **Level:** introductory  
> **Area:** foundations  
> **Status:** draft

## Summary

A filtration is a nested sequence of complexes that grows over a parameter, such as scale or a function value. Instead of choosing one scale, we look at all of them at once and watch the topology change. Filtrations are the input to [persistent homology](persistent-homology.md).

## Learning goals

[Homology](simplicial-homology.md) describes one complex. A filtration is the step from one complex to a whole family of them, and it is the input of [persistent homology](persistent-homology.md).

After working through this page, you should be able to:

- define a filtration in two equivalent ways (nested subcomplexes, monotone function) and check monotonicity;
- build the lower-star filtration of a function given on the vertices;
- refine a filtration into a simplex-wise one, and decide whether each simplex creates or destroys a homology class;
- recognise the filtrations most often used in practice and the kind of data each one fits.

## Content

Data rarely gives us a single complex. A point cloud looks different at every scale, and an image looks different at every brightness threshold. Rather than choosing one scale or one threshold, we keep them all, arranged in one growing family.

### Definition

> **Definition.** A **filtration** of a simplicial complex $K$ is a nested sequence of subcomplexes
> $$\emptyset = K_0 \subseteq K_1 \subseteq \dots \subseteq K_m = K.$$

Equivalently, a filtration is given by a **filtration function** $f: K \to \mathbb{R}$ that is *monotone*: if $\sigma$ is a face of $\tau$, then $f(\sigma) \le f(\tau)$. Each sublevel set

$$K_a = \lbrace\sigma \in K : f(\sigma) \le a\rbrace$$

is then a subcomplex, because a simplex never appears before its faces. As $a$ increases, $K_a$ grows, and $f(\sigma)$ is the time at which $\sigma$ enters.

Monotonicity is the one rule to check whenever you build a filtration by hand. Software generally assumes it and may give wrong results if it fails.

### Sublevel-set filtrations of a function

Often we have a function $g$ on the vertices only, such as a height, a temperature or a density estimate. The **lower-star filtration** extends it to all simplices by taking the maximum over the vertices:

$$f(\sigma) = \max_{v \in \sigma} g(v).$$

This is monotone, and $K_a$ is a combinatorial version of the sublevel set $g^{-1}(-\infty, a]$. The topology of sublevel sets changes only at critical values of $g$:
- a new component appears at each local minimum;
- two components merge, or a loop closes, at a saddle;
- a loop is filled in at a local maximum (for a function on a surface).

Tracking exactly these events is what persistent homology does.

Replacing $\max$ by $\min$ and reversing the order gives the **upper-star** (superlevel-set) filtration.

### Filtrations from distances

For a point cloud $X$, we can let the scale $r$ be the parameter. An edge $[x, y]$ enters at time $d(x, y)$, a triangle enters when its longest edge does, and so on. This is the **Vietoris–Rips filtration**, the most widely used filtration in TDA. It and its relatives are discussed on [Complexes from data](complexes-from-data.md).

### Simplex-wise filtrations

Several simplices can enter at the same time. Algorithms usually refine a filtration into a **simplex-wise** one, adding exactly one simplex per step. To do this, sort by filtration value, break ties by dimension (faces first), and then break the remaining ties arbitrarily. Adding one $k$-simplex changes homology in exactly one way. Either it **creates** a new $k$-dimensional class (its boundary was already a boundary, or it is a vertex), or it **destroys** a $(k-1)$-dimensional class (it fills in a cycle). This dichotomy is the basis of the [persistence algorithm](computing-persistence.md).

*Example.* Take the hollow triangle with the simplex-wise order $a, b, c, ab, bc, ac$. The vertices $a$, $b$, $c$ each create a component. The edge $ab$ joins two components, so it destroys one; so does $bc$. When $ac$ arrives, its endpoints are already connected, so it destroys nothing: it closes a loop and creates a 1-dimensional class.

### Other filtrations you will meet

| Filtration | Input | Typical use |
|---|---|---|
| Lower-star | function on vertices of a mesh | terrains, scalar fields |
| Cubical sublevel set | image or volume | [images](cubical-complexes.md) |
| Vietoris–Rips | distance matrix | point clouds, metric data |
| Alpha | points in low dimension | geometry, molecules |
| Graph filtrations | weighted graph | networks |
| Height in direction $v$ | embedded shape | shape analysis (persistent homology transform) |

### Common pitfalls

- A function on simplices that is not monotone does not define a filtration: some sublevel set would contain a simplex without one of its faces.
- The filtration value of a simplex is the time it *enters*. It is not a property of the simplex alone; it depends on the construction (for example, the longest edge for Vietoris–Rips).

## Example

Build a lower-star filtration of a triangulated "terrain" with GUDHI and look at the filtration values.

```python
import gudhi

# a path graph with heights: two valleys (vertices 0 and 4) separated by a hill
heights = [0.0, 2.0, 3.0, 1.5, 0.5]
st = gudhi.SimplexTree()
for i, h in enumerate(heights):
    st.insert([i], filtration=h)
for i in range(len(heights) - 1):
    st.insert([i, i + 1], filtration=max(heights[i], heights[i + 1]))

for simplex, value in st.get_filtration():   # sorted by entry time
    print(value, simplex)

st.compute_persistence()
print(st.persistence_intervals_in_dimension(0))
# two valleys: one class lives forever (born at 0.0),
# the other is born at 0.5 and dies at 3.0, when the two valleys merge
```

`get_filtration()` lists the simplices in the order the algorithm will add them. You can see the second valley appear at height 0.5 and merge with the first one at the top of the hill (3.0).

## Key takeaways

- A filtration is a complex together with an entry time for each simplex, such that faces enter no later than the simplices they belong to.
- Any function on the vertices gives a filtration (lower star), and any distance gives one too (Vietoris–Rips).
- When simplices are added one at a time, each one either creates a class or destroys one. Persistence is the bookkeeping of these events.

## Exercises

1. Show that $f(\sigma) = \max_{v \in \sigma} g(v)$ is monotone for any vertex function $g$.
2. Give an example of a function on the simplices of a triangle that is *not* monotone. What goes wrong with the sublevel sets?
3. For the lower-star filtration of the path graph above, refine it into a simplex-wise filtration. For each step, decide whether the simplex creates or destroys a class.
4. *(Coding)* Build the lower-star filtration of a $5 \times 5$ grid graph with random heights. Check that `st.persistence_intervals_in_dimension(0)` has one interval per local minimum.

## Related pages

- [Persistent homology](persistent-homology.md): track features across the filtration.
- [Complexes from data: Vietoris–Rips, Čech and alpha](complexes-from-data.md): the most common filtrations on point clouds.
- [Cubical complexes](cubical-complexes.md): filtrations of images.
- [Multiparameter persistence](multiparameter-persistence.md): filtering by more than one parameter.

## References

- H. Edelsbrunner, J. Harer, *Computational Topology: An Introduction*, AMS, 2010. Chapters VII and VIII.
- S. Oudot, *Persistence Theory: From Quiver Representations to Data Analysis*, AMS, 2015. Chapter 2.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- P. Frosini, U. Fugacci, N. Quercioli, F. Tombari, "Persistent Homology and Equivariance in Data Analysis: A Topological Introduction", [arXiv:2606.21084](https://arxiv.org/abs/2606.21084), 2026 (an introductory book that starts from filtrations given by functions).
