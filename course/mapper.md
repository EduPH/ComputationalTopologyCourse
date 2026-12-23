# Mapper

> **Prerequisites:** [Simplicial complexes](simplicial-complexes.md)  
> **Level:** introductory  
> **Area:** data  
> **Status:** draft

## Summary

Mapper builds a small graph that summarizes the shape of a high-dimensional dataset. It does this by covering the range of a **filter** (or lens) function, clustering the data points that fall in each piece of the cover, and connecting clusters that share points. The resulting graph shows branches, loops and flares that are hard to see in other ways. Mapper is widely used for exploratory data analysis, especially in biology and medicine.

## Learning goals

Mapper is independent of persistent homology: it needs only [simplicial complexes](simplicial-complexes.md) and the nerve. Where persistence gives a numerical summary of shape, Mapper gives a picture of it, which makes the two complementary.

After working through this page, you should be able to:

- describe the four inputs and three steps of the Mapper construction;
- explain why Mapper is a nerve, and how it relates to the Reeb graph;
- predict the Mapper graph of a simple shape for a given filter function;
- discuss how the parameters affect the output, and how to guard against artefacts;
- explain how a tower of covers extends Mapper to all resolutions, and how the same idea is used to follow data through the layers of a neural network.

## Content

### The construction

Mapper takes four inputs:
1. a dataset $X$, with a distance or a feature representation;
2. a **filter function** $f : X \to \mathbb{R}^m$, usually with $m = 1$ or $2$;
3. a **cover** $\mathcal{U} = \lbrace U_1, \dots, U_n\rbrace$ of the image $f(X)$ by overlapping sets (for example, overlapping intervals);
4. a **clustering algorithm**.

Then:
1. For each $U_j$, take the **preimage** $f^{-1}(U_j) \subseteq X$.
2. **Cluster** each preimage. Each cluster becomes a **node** of the Mapper graph.
3. Connect two nodes with an **edge** if their clusters share at least one data point. (More generally, add a $k$-simplex when $k+1$ clusters share a point.)

> **Mapper is a nerve.** The clusters form a cover of $X$ (the pullback cover, refined by clustering). The Mapper graph is the [nerve](simplicial-complexes.md#the-nerve-of-a-cover) of this cover.

### Why it works: the Reeb graph

For a continuous function $f : M \to \mathbb{R}$ on a space $M$, the **Reeb graph** is obtained by collapsing each connected component of each level set $f^{-1}(t)$ to a point. It records how level sets split and merge. Mapper is a discrete, multi-scale approximation of the Reeb graph. Its intervals play the role of level sets, and clustering plays the role of connected components. Under suitable conditions, Mapper converges to the Reeb graph as the cover gets finer.

### Choosing the parameters

| Parameter | Effect | Typical choice |
|---|---|---|
| Filter $f$ | Decides what the graph "looks along" | A coordinate, PCA or UMAP projection, density, eccentricity, a variable of interest (e.g. a clinical outcome) |
| Resolution (number of intervals) | More intervals give more nodes and finer detail | 10–30 |
| Overlap (gain) | More overlap gives more edges, and can merge features | 20–50 % |
| Clustering | Decides what counts as connected | DBSCAN, single linkage |

Mapper graphs can change a lot with these parameters. Good practice is to vary them and keep only features that persist across a range of choices. There is theory behind this: features of the 1D Mapper graph can be described with persistence diagrams (Carrière and Oudot), and there are statistical methods to choose parameters and assess significance.

### Reading a Mapper graph

- **Branches (flares)** often correspond to subpopulations, such as cell types or disease subgroups.
- **Loops** can indicate cyclic processes, such as the cell cycle or periodic dynamics.
- **Colouring nodes** by a variable (average outcome, cluster label) shows how that variable changes across the shape.

A famous application found a subgroup of breast cancers with excellent survival, invisible to standard clustering, as a flare in a Mapper graph (Nicolau, Levine, Carlsson, 2011).

### Extensions: from one Mapper to a tower

A Mapper graph is a view of the data at one fixed resolution of the cover. The extensions below replace the single cover by a sequence of covers, which brings Mapper close to [persistent homology](persistent-homology.md).

**Multiscale Mapper** (Dey, Mémoli, Wang). Take a **tower of covers** $\mathcal{U}_1 \to \mathcal{U}_2 \to \dots$ of the filter range, in which each cover is coarser than the previous one and each set is assigned to a set of the next cover that contains it. Pulling every cover back to the data and taking nerves gives a **tower of simplicial complexes** connected by [simplicial maps](simplicial-complexes.md#simplicial-maps),

$$N(f^{\ast}\mathcal{U}_1) \to N(f^{\ast}\mathcal{U}_2) \to \dots$$

These maps are not inclusions, so the tower is not a filtration in the sense of the [Filtrations](filtrations.md) page. Homology still gives a persistence module, and so a persistence diagram, which summarises the Mapper construction across all resolutions at once. The authors study the stability of this structure and give practical algorithms for it. The benefit is the same as in persistent homology: the resolution no longer has to be chosen.

**Latent space topology evolution in multilayer perceptrons** (Paluzo-Hidalgo). The same idea is applied along the layers of a neural network. The paper builds a simplicial tower, with nerve complexes connected by simplicial maps, that captures how the topology of the data changes from one layer of an MLP to the next. This allows a **bi-persistence** analysis: *layer persistence* tracks topological features inside one layer across scales, and *MLP persistence* tracks how these features are transformed through the network. The paper proves stability theorems for these descriptors, relates linear separability in a latent space to disconnected components of the nerve complexes, gives a combinatorial algorithm for MLP persistence, and proposes trajectory-based visualisations of how data flows through the network. In experiments on synthetic and medical data it is used to identify redundant layers and critical topological transitions.

### Common pitfalls

- Reading too much into one graph. A branch or loop that appears for a single choice of parameters may be an artefact of the cover.
- Forgetting the filter. Mapper can only show structure that the filter function separates; two different filters can give very different graphs of the same data.
- Treating node positions as meaningful. Only the connectivity of the graph is defined; the layout is chosen by the drawing software.

## Example

Mapper of a noisy circle, using the $x$ coordinate as the filter, with [KeplerMapper](https://kepler-mapper.scikit-tda.org). The graph should be a cycle.

```python
import numpy as np
import kmapper as km
from sklearn.cluster import DBSCAN

rng = np.random.default_rng(0)
theta = rng.uniform(0, 2 * np.pi, 1000)
X = np.c_[np.cos(theta), np.sin(theta)] + 0.05 * rng.standard_normal((1000, 2))

mapper = km.KeplerMapper(verbose=0)
lens = mapper.fit_transform(X, projection=[0])          # filter: x coordinate
graph = mapper.map(lens, X,
                   cover=km.Cover(n_cubes=10, perc_overlap=0.3),
                   clusterer=DBSCAN(eps=0.2, min_samples=5))

n_nodes = len(graph["nodes"])
n_edges = sum(len(v) for v in graph["links"].values())
print("nodes:", n_nodes, "edges:", n_edges)
print("independent loops (edges - nodes + 1):", n_edges - n_nodes + 1)

mapper.visualize(graph, path_html="circle_mapper.html", title="Mapper of a circle")
```

Open `circle_mapper.html` in a browser for an interactive view. Each interval of $x$ in the middle of the range contains two clusters (top and bottom of the circle), and the two ends close the loop.

## Key takeaways

- Mapper = cover the filter values, pull the cover back to the data, cluster, take the nerve.
- It is a discrete approximation of the Reeb graph of the filter function.
- It is an exploratory tool: vary the parameters and trust only what persists across them.
- Replacing one cover by a tower of covers gives a tower of complexes and a persistence diagram: Mapper at all resolutions, or across all layers of a network.

## Exercises

1. Describe the Mapper graph of a figure-eight curve, with the $x$ coordinate as filter. Then do the same with the $y$ coordinate as filter.
2. What happens to the Mapper graph of the circle when the overlap is 0? When it is close to 100 %?
3. Explain why Mapper with a constant filter function is just clustering.
4. *(Coding)* Run Mapper on the scikit-learn digits dataset, with a 2D PCA projection as the filter. Colour the nodes by digit label using `color_values` in `visualize`.

## Related pages

- [Simplicial complexes](simplicial-complexes.md): Mapper is a nerve.
- [Applications](applications.md): Mapper in biology and medicine.
- [Software catalogue](../software/README.md): KeplerMapper, giotto-tda and GUDHI implement Mapper.
- [Persistent homology](persistent-homology.md): a complementary way to summarize shape.
- [Multiparameter persistence](multiparameter-persistence.md): the setting of the bi-persistence analysis of neural networks.

## References

- G. Singh, F. Mémoli, G. Carlsson, "Topological methods for the analysis of high dimensional data sets and 3D object recognition", *SPBG*, 2007.
- M. Nicolau, A. J. Levine, G. Carlsson, "Topology based data analysis identifies a subgroup of breast cancers with a unique mutational profile and excellent survival", *PNAS* 108(17), 2011.
- P. Y. Lum et al., "Extracting insights from the shape of complex data using topology", *Scientific Reports* 3, 2013.
- T. K. Dey, F. Mémoli, Y. Wang, "Multiscale Mapper: a framework for topological summarization of data and maps", *SODA*, 2016. [arXiv:1504.03763](https://arxiv.org/abs/1504.03763).
- T. K. Dey, F. Mémoli, Y. Wang, "Topological analysis of nerves, Reeb spaces, Mappers, and multiscale Mappers", *SoCG*, 2017. [arXiv:1703.07387](https://arxiv.org/abs/1703.07387).
- E. Paluzo-Hidalgo, "Latent space topology evolution in multilayer perceptrons", [arXiv:2506.01569](https://arxiv.org/abs/2506.01569), 2025.
- M. Carrière, S. Oudot, "Structure and stability of the one-dimensional Mapper", *Found. Comput. Math.* 18, 2018.
- T. K. Dey, Y. Wang, *Computational Topology for Data Analysis*, Cambridge University Press, 2022. Chapter 9.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- A. Sen, S. Singh, S. P. Tiwari, "A Three Axis Evaluation Framework for Mapper Algorithms", [arXiv:2606.21688](https://arxiv.org/abs/2606.21688), 2026 (a comparison of Mapper variants, with practical guidelines).
- I. Ghosh, E. Munch, S. Percival, B. Wang, "Constructing Functional Distortion Maps from Mapper Graph Interleavings", [arXiv:2612.06797](https://arxiv.org/abs/2612.06797), 2026 (comparing two Mapper graphs).
- R. Belton, P. Schnider, "The Inverse Mapper Problem for Two-Dimensional Data", [arXiv:2610.30380](https://arxiv.org/abs/2610.30380), 2026 (which graphs Mapper can produce).
