# Filtrations

> **Prerequisites:** [Simplicial complexes](simplicial-complexes.md), [Simplicial homology over a field](simplicial-homology.md)  
> **Level:** introductory  
> **Area:** foundations  
> **Status:** draft

## Summary

A filtration is a nested sequence of complexes that grows over a parameter, such as scale or a function value. Instead of choosing one scale, we look at all of them at once and watch the topology change. Filtrations are the input to [persistent homology](persistent-homology.md).

## Content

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
- a void is filled at a local maximum.

Replacing $\max$ by $\min$ and reversing the order gives the **upper-star** (superlevel-set) filtration.

### Filtrations from distances

For a point cloud $X$, we can let the scale $r$ be the parameter. An edge $[x, y]$ enters at time $d(x, y)$, a triangle enters when its longest edge does, and so on. This is the **Vietoris–Rips filtration**, the most widely used filtration in TDA. It and its relatives are discussed on [Complexes from data](complexes-from-data.md).

### Simplex-wise filtrations

Several simplices can enter at the same time. Algorithms usually refine a filtration into a **simplex-wise** one, adding exactly one simplex per step. To do this, sort by filtration value, break ties by dimension (faces first), and then break the remaining ties arbitrarily. Adding one $k$-simplex changes homology in exactly one way. Either it **creates** a new $k$-dimensional class (its boundary was already a boundary, or it is a vertex), or it **destroys** a $(k-1)$-dimensional class (it fills in a cycle). This dichotomy is the basis of the [persistence algorithm](computing-persistence.md).

### Other filtrations you will meet

| Filtration | Input | Typical use |
|---|---|---|
| Lower-star | function on vertices of a mesh | terrains, scalar fields |
| Cubical sublevel set | image or volume | [images](cubical-complexes.md) |
| Vietoris–Rips | distance matrix | point clouds, metric data |
| Alpha | points in low dimension | geometry, molecules |
| Graph filtrations | weighted graph | networks |
| Height in direction $v$ | embedded shape | shape analysis (persistent homology transform) |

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
