# Simplicial complexes

> **Prerequisites:** none beyond the [general prerequisites](../README.md#prerequisites)  
> **Level:** introductory  
> **Area:** foundations  
> **Status:** draft

## Summary

A simplicial complex is the basic way to represent a shape on a computer. It is a collection of vertices, edges, triangles and their higher-dimensional analogues, glued together along shared faces. Almost every construction in computational topology starts by building one.

## Content

### Simplices

A **$k$-simplex** is the convex hull of $k+1$ affinely independent points $v_0, \dots, v_k$ in $\mathbb{R}^d$:

| $k$ | Name | Picture |
|---|---|---|
| 0 | vertex | a point |
| 1 | edge | a segment |
| 2 | triangle | a filled triangle |
| 3 | tetrahedron | a solid tetrahedron |

The simplex spanned by a subset of the vertices is a **face**. For example, the faces of a triangle $[a,b,c]$ are the triangle itself, its three edges $[a,b], [a,c], [b,c]$, and its three vertices.

### Abstract simplicial complexes

For computation we usually forget the geometry and keep only the combinatorics.

> **Definition.** An **abstract simplicial complex** $K$ on a finite vertex set $V$ is a collection of non-empty subsets of $V$ that is closed under taking subsets. If $\sigma \in K$ and $\emptyset \neq \tau \subseteq \sigma$, then $\tau \in K$.

An element $\sigma \in K$ with $|\sigma| = k+1$ is a $k$-simplex. The **dimension** of $K$ is the largest dimension of its simplices.

*Example.* The hollow triangle is $K = \lbrace\lbrace a\rbrace,\lbrace b\rbrace,\lbrace c\rbrace,\lbrace a,b\rbrace,\lbrace a,c\rbrace,\lbrace b,c\rbrace\rbrace$. Adding $\lbrace a,b,c\rbrace$ fills it in.

Closure under subsets is the only rule. It guarantees that whenever a triangle is present, so are its edges and vertices. This is what makes the boundary operator in [homology](simplicial-homology.md) well defined.

### Geometric realization

Every abstract complex can be drawn as a topological space $|K|$, its **geometric realization**: put the vertices in general position in a large enough $\mathbb{R}^N$ and fill in the convex hull of each simplex. A space that is homeomorphic to some $|K|$ is called **triangulable**, and $K$ is a **triangulation** of it. Topology computed from $K$ (for example its homology) is a property of the space $|K|$, not of the chosen triangulation.

*Examples.*
- The boundary of a tetrahedron (4 vertices, 6 edges, 4 triangles) triangulates the 2-sphere.
- A circle can be triangulated by 3 vertices and 3 edges, but not by fewer.
- The torus needs at least 7 vertices.

### Useful vocabulary

- **Subcomplex:** a subset $L \subseteq K$ that is itself a simplicial complex.
- **$k$-skeleton** $K^{(k)}$: all simplices of dimension at most $k$. The 1-skeleton is a graph.
- **Star** of a simplex $\sigma$: all simplices that contain $\sigma$. It is usually not a subcomplex.
- **Closed star:** the smallest subcomplex containing the star.
- **Link** of $\sigma$: the simplices $\tau$ of the closed star with $\tau \cap \sigma = \emptyset$. For a vertex on a triangulated surface, the link is a circle.
- **Euler characteristic:** $\chi(K) = \sum_k (-1)^k n_k$, where $n_k$ is the number of $k$-simplices. It is a topological invariant; for the 2-sphere $\chi = 4 - 6 + 4 = 2$.

### Simplicial maps

A **simplicial map** $f: K \to L$ sends vertices to vertices so that every simplex of $K$ is mapped onto a simplex of $L$. It extends linearly to a continuous map $|K| \to |L|$. Simplicial maps are the combinatorial stand-in for continuous maps, and they induce maps on homology.

### The nerve of a cover

Data rarely comes as a complex, so we need ways to build one. The most important is the nerve.

> **Definition.** Let $\mathcal{U} = \lbrace U_i\rbrace_{i \in I}$ be a collection of sets. The **nerve** $N(\mathcal{U})$ is the simplicial complex with vertex set $I$, where $\lbrace i_0, \dots, i_k\rbrace$ is a simplex whenever $U_{i_0} \cap \dots \cap U_{i_k} \neq \emptyset$.

> **Nerve Lemma.** If every non-empty intersection of sets in $\mathcal{U}$ is contractible (for example, if the $U_i$ are closed convex sets in $\mathbb{R}^d$), then $N(\mathcal{U})$ is homotopy equivalent to the union $\bigcup_i U_i$.

The Nerve Lemma is why we can trust complexes built from data. Cover a point cloud by balls; their nerve (the [Čech complex](complexes-from-data.md)) has the same topology as the union of the balls. [Mapper](mapper.md) is also a nerve construction.

## Example

[GUDHI](https://gudhi.inria.fr) stores simplicial complexes in a `SimplexTree`. Inserting a simplex also inserts all its faces, so closure under subsets is automatic.

```python
import gudhi

st = gudhi.SimplexTree()
st.insert([0, 1, 2])      # a filled triangle, with all its edges and vertices
st.insert([2, 3])         # an extra edge
st.insert([3, 4])
st.insert([4, 2])         # a hollow triangle 2-3-4

print("dimension:", st.dimension())          # 2
print("number of simplices:", st.num_simplices())

for simplex, _ in st.get_skeleton(1):
    print(simplex)

# Euler characteristic
from collections import Counter
counts = Counter(len(s) - 1 for s, _ in st.get_simplices())
chi = sum((-1) ** k * n for k, n in counts.items())
print("Euler characteristic:", chi)          # 5 - 6 + 1 = 0
```

The complex is a filled triangle glued to a hollow triangle at a vertex, so it has one connected component and one hole: $\chi = 1 - 1 = 0$.

## Exercises

1. Write down all simplices of the closed star and of the link of vertex $a$ in the boundary of the tetrahedron $[a,b,c,d]$.
2. Show that the octahedron boundary (6 vertices, 12 edges, 8 triangles) has the same Euler characteristic as the tetrahedron boundary. Why is this expected?
3. Let $U_1, U_2, U_3$ be three arcs that cover a circle, where each pair overlaps but all three do not. Draw the nerve. Does the Nerve Lemma apply, and does the nerve have the topology of the circle?
4. Now let the circle be covered by two arcs that overlap at both ends. What is the nerve? Which hypothesis of the Nerve Lemma fails?
5. *(Coding)* Build a triangulation of the torus with `SimplexTree` and check that $\chi = 0$.

## Related pages

- [Simplicial homology over a field](simplicial-homology.md): count the holes in a complex.
- [Complexes from data: Vietoris–Rips, Čech and alpha](complexes-from-data.md): build complexes from point clouds.
- [Cubical complexes](cubical-complexes.md): an alternative for images and grids.
- [Filtrations](filtrations.md): grow a complex over a parameter.

## References

- H. Edelsbrunner, J. Harer, *Computational Topology: An Introduction*, AMS, 2010. Chapter III.
- A. Hatcher, *Algebraic Topology*, Cambridge University Press, 2002. Section 2.1 and Corollary 4G.3 (nerve theorem).
