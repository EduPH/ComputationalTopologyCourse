# Cubical complexes

> **Prerequisites:** [Simplicial complexes](simplicial-complexes.md)  
> **Level:** introductory  
> **Area:** foundations  
> **Status:** draft

## Summary

Cubical complexes are built from squares, cubes and their higher-dimensional analogues instead of triangles. They are the natural structure for images, volumes and other data on a grid. Computing their homology works the same way as for simplicial complexes.

## Learning goals

This page is a parallel track to [simplicial complexes](simplicial-complexes.md), for data that lives on a grid. Read it if you work with images or volumes; otherwise you can skip it on a first pass.

After working through this page, you should be able to:

- describe elementary cubes and their faces, and compute the dimension of a cube;
- explain why cubical complexes are preferred to triangulations for grid data;
- turn a grayscale image into a filtered cubical complex, under both the T-construction and the V-construction, and say how the two differ;
- interpret the $H_0$ and $H_1$ features of an image.

## Content

### Elementary cubes

An **elementary interval** is either a point $[k, k]$ or a unit segment $[k, k+1]$, with $k \in \mathbb{Z}$. An **elementary cube** in $\mathbb{R}^d$ is a product of $d$ elementary intervals,

$$Q = I_1 \times I_2 \times \dots \times I_d.$$

Its **dimension** is the number of non-degenerate factors (segments). In $\mathbb{R}^2$:

| Dimension | Example | Shape |
|---|---|---|
| 0 | $[1,1] \times [2,2]$ | vertex |
| 1 | $[1,2] \times [2,2]$ | horizontal edge |
| 2 | $[1,2] \times [2,3]$ | unit square (pixel) |

The **faces** of $Q$ are obtained by replacing a segment $[k,k+1]$ with one of its endpoints $[k,k]$ or $[k+1,k+1]$.

### Cubical complexes and their homology

A **cubical complex** is a finite set of elementary cubes that is closed under taking faces. Chains, boundaries, cycles and homology are defined just like in the [simplicial case](simplicial-homology.md). Over $\mathbb{F}_2$, the boundary of a cube is the sum of its codimension-1 faces. For a unit square, that is its four edges. Again $\partial \circ \partial = 0$, and $\beta_k = \dim H_k$ counts components, loops and voids.

Why not just triangulate? You could split every pixel into two triangles, but a $d$-cube needs $d!$ simplices. Cubical complexes keep the grid structure, which makes them smaller and much faster for images and volumes.

### From images to filtered cubical complexes

The rest of this page uses [filtrations](filtrations.md) and, lightly, [persistent homology](persistent-homology.md). On a first reading you can stop here and come back after those pages.

A grayscale image is a function $f$ on pixels. To study its topology across all intensity thresholds, we build a [filtration](filtrations.md) of cubical complexes, $K_a = \lbrace\text{cells with value} \le a\rbrace$. There are two standard conventions:

- **T-construction (top cells):** each pixel is a 2-cube (a 3-cube for voxels) carrying its intensity. A lower-dimensional cell gets the *minimum* value among the pixels that contain it, so it appears as soon as one neighbouring pixel appears. Pixels touching only at a corner are connected.
- **V-construction (vertices):** each pixel is a vertex carrying its intensity. A higher-dimensional cell gets the *maximum* value of its vertices. Diagonal neighbours are not directly connected.

The two conventions can give different answers on the same image, because they use different connectivity. They are dual to each other, so always check which one your software uses.

### What the topology of an image means

For a sublevel-set filtration of a 2D image:
- $H_0$ classes are dark blobs. They are born at a local minimum and die when they merge with an older blob at a saddle.
- $H_1$ classes are bright regions surrounded by darker pixels. They are born when a ring closes and die when the region is filled.

The [persistence](persistent-homology.md) of these classes measures contrast. Small noisy blobs have short bars; real structures have long ones.

### Common pitfalls

- Always check which construction (T or V) your software uses. The two can give different diagrams for the same image.
- A sublevel-set filtration sees dark features first. To study bright features, filter by the negated image, or use a superlevel-set filtration.

## Example

[GUDHI](https://gudhi.inria.fr) builds a cubical complex directly from an array, using the T-construction for `top_dimensional_cells`. Here we compute the persistence of a synthetic image with two dark disks and a dark ring around one of them.

```python
import numpy as np
import gudhi

n = 64
y, x = np.mgrid[0:n, 0:n] / n
img = np.ones((n, n))
img -= np.exp(-((x - 0.5)**2 + (y - 0.5)**2) / 0.005)   # dark disk in the centre
img -= np.exp(-((x - 0.1)**2 + (y - 0.1)**2) / 0.005)   # dark disk in a corner
r = np.sqrt((x - 0.5)**2 + (y - 0.5)**2)
img -= 0.8 * np.exp(-((r - 0.35)**2) / 0.0005)            # dark ring
img += 0.02 * np.random.default_rng(0).standard_normal((n, n))  # noise

cc = gudhi.CubicalComplex(top_dimensional_cells=img)
diagram = cc.persistence()

for dim, (birth, death) in diagram:
    if death - birth > 0.2:            # keep only prominent features
        print(dim, round(birth, 2), round(death, 2))
```

The output shows three long-lived $H_0$ classes, one for each dark disk and one for the ring. There is also one $H_1$ class: it is born when the dark ring closes up, and it dies only when the bright region between the ring and the centre disk is filled in. All the short-lived classes caused by noise are filtered out by the threshold.

## Key takeaways

- Cubes replace simplices, and everything else (chains, boundary, homology) is unchanged.
- An image becomes a filtration by thresholding its intensity. The persistence of a feature then measures its contrast.
- The connectivity convention (T or V) is part of the definition, not an implementation detail.

## Exercises

1. List all faces of the elementary cube $[0,1] \times [0,1] \times [2,2]$ in $\mathbb{R}^3$. What is its dimension?
2. Compute by hand the Betti numbers of the cubical complex made of the 8 unit squares around the centre of a $3 \times 3$ grid, with the centre square removed.
3. Two dark pixels touch only at a corner. How many $H_0$ classes do they form under the T-construction and under the V-construction?
4. *(Coding)* Use the example above and plot the persistence diagram with `gudhi.plot_persistence_diagram`. Increase the noise level and see how the diagram changes.

## Related pages

- [Filtrations](filtrations.md): filter an image by intensity.
- [Persistent homology](persistent-homology.md): measure how prominent each feature is.
- [Applications](applications.md): images, medical imaging and materials science.
- [Software catalogue](../software/README.md): GUDHI and CubicalRipser handle large images and volumes.

## References

- T. Kaczynski, K. Mischaikow, M. Mrozek, *Computational Homology*, Springer, 2004. Chapters 2 and 4.
- S. Kaji, T. Sudo, K. Ahara, "Cubical Ripser: software for computing persistent homology of image and volume data", arXiv:2005.12692, 2020.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- F. Wang, H. Wagner, R. Chowdhury, C. Chen, "GPU-Accelerated Computation of Persistent Homology for Topological Analysis of Image Data", [arXiv:2610.10959](https://arxiv.org/abs/2610.10959), 2026 (persistence of 2D and 3D images on the GPU, with open-source code).
- A. H. Berger, M. Fontana, D. Rueckert, J. C. Paetzold et al., "Sparse cubical complexes for efficient topology-preservation in image data", [arXiv:2609.37177](https://arxiv.org/abs/2609.37177), 2026 (cheaper cubical persistence for segmentation losses).
