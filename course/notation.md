# Notation and conventions

A reference for the symbols used across the [course](README.md). It is not a topic page; consult it when needed.

## Symbols

| Symbol | Meaning | Introduced in |
|---|---|---|
| $K$, $L$ | simplicial (or cubical) complexes | [Simplicial complexes](simplicial-complexes.md) |
| $\sigma$, $\tau$ | simplices; $[v_0, \dots, v_k]$ is the simplex with these vertices | [Simplicial complexes](simplicial-complexes.md) |
| $\vert K \vert$ | geometric realization of $K$ | [Simplicial complexes](simplicial-complexes.md) |
| $N(\mathcal{U})$ | nerve of the cover $\mathcal{U}$ | [Simplicial complexes](simplicial-complexes.md) |
| $\chi(K)$ | Euler characteristic | [Simplicial complexes](simplicial-complexes.md) |
| $\mathbb{F}$, $\mathbb{F}_2$ | coefficient field; the field with two elements | [Simplicial homology](simplicial-homology.md) |
| $C_k$, $Z_k$, $B_k$ | chains, cycles, boundaries in degree $k$ | [Simplicial homology](simplicial-homology.md) |
| $\partial_k$, $D_k$ | boundary operator and its matrix | [Simplicial homology](simplicial-homology.md) |
| $H_k(K)$, $\beta_k$ | homology in degree $k$ and its dimension, the Betti number | [Simplicial homology](simplicial-homology.md) |
| $n_k$ | number of $k$-simplices | [Simplicial homology](simplicial-homology.md) |
| $K_a$ | the complex at filtration value $a$ | [Filtrations](filtrations.md) |
| $f(\sigma)$ | filtration value (entry time) of $\sigma$ | [Filtrations](filtrations.md) |
| $V$, $V_a$, $v_{a,b}$ | persistence module, its vector spaces and maps | [Persistent homology](persistent-homology.md) |
| $[b, d)$ | a bar: a class born at $b$ that dies at $d$ | [Persistent homology](persistent-homology.md) |
| $\beta_k^{a,b}$ | persistent Betti number | [Persistent homology](persistent-homology.md) |
| $\mathrm{Dgm}_k$ | persistence diagram in degree $k$ | [Diagrams and barcodes](persistence-diagrams-and-barcodes.md) |
| $D$, $R$, $V$, $\mathrm{low}(j)$ | boundary matrix of a filtration, its reduction $R = DV$, lowest entry of column $j$ | [Computing persistence](computing-persistence.md) |
| $d_B$, $W_q$, $d_I$ | bottleneck, Wasserstein and interleaving distances | [Stability and distances](stability-and-distances.md) |
| $\check{C}(X, r)$, $\mathrm{Rips}(X, r)$ | Čech and Vietoris–Rips complexes at radius $r$ | [Complexes from data](complexes-from-data.md) |
| $m_k$ | number of critical $k$-cells of a discrete gradient | [Discrete Morse theory](discrete-morse-theory.md) |
| $\lambda_k$ | $k$-th persistence landscape function | [Vectorizations](vectorizations-and-ml.md) |

The letter $V$ is used both for a persistence module and for the matrix in $R = DV$; the context always makes clear which is meant.

## Conventions

- **Coefficients.** Homology is taken over a field, $\mathbb{F}_2$ unless stated otherwise.
- **Bars.** Intervals are half-open, $[b, d)$: the class exists at $b$ and no longer exists at $d$.
- **Degree and dimension.** "$H_1$", "degree 1" and "1-dimensional homology" mean the same thing: loops.
- **Sublevel sets.** Filtrations grow with the parameter. For a function, that means sublevel sets $f \le a$.

## Filtration values in software

The same feature can be reported with different numbers. In this course, $\mathrm{Rips}(X, r)$ contains a simplex when its diameter is at most $2r$, so that $r$ is the radius of the balls.

| Library and construction | Reported value for a ball radius $r$ |
|---|---|
| GUDHI `RipsComplex`, Ripser, ripser.py | edge length, $2r$ |
| GUDHI `AlphaComplex` | squared radius, $r^2$ |
| GUDHI `CubicalComplex` | the pixel or voxel value |

Before comparing two diagrams, convert both to the same convention.
