# Applications

> **Prerequisites:** [Persistent homology](persistent-homology.md)  
> **Level:** introductory  
> **Area:** learning  
> **Status:** draft

## Summary

This page is an overview of where computational topology is used. Each section names a concrete problem, the tool that was used, and why topology helped, with pointers to the relevant topic pages. It is not a complete survey. For the latest work, see the [literature updates](../literature/README.md).

## Learning goals

This page looks back over the whole course from the point of view of use. Each application combines several earlier pages, so it is also a good place to check how the pieces fit together.

After working through this page, you should be able to:

- judge whether a problem is a good candidate for topological methods;
- describe the typical TDA pipeline and name the choice to be made at each stage;
- match a type of data (point cloud, image, time series, network) with a suitable construction and summary;
- read an applied TDA paper critically: what was computed, on what filtration, and what the topology added.

## Content

### When is topology the right tool?

TDA tends to help when:
- the **shape** of the data carries meaning: loops, branches, voids, connectivity;
- you need features that are **robust to noise** and to the choice of coordinates;
- the data has **no natural coordinates**, only distances or similarities;
- you want a **multi-scale** summary instead of committing to one scale.

It is less helpful when the signal is a simple linear trend, or when there is too little data to estimate shape.

### A typical pipeline

Almost every application below follows the same five stages. Each stage corresponds to pages of this course.

| Stage | Choice to make | Course pages |
|---|---|---|
| 1. Represent the data | point cloud, distance matrix, image, graph, time series (delay embedding) | [Complexes from data](complexes-from-data.md), [Cubical complexes](cubical-complexes.md) |
| 2. Build a filtration | Rips, alpha, sublevel sets, or several parameters | [Filtrations](filtrations.md), [Multiparameter persistence](multiparameter-persistence.md) |
| 3. Compute | persistent homology (which degrees, which software) or a Mapper graph | [Computing persistent homology](computing-persistence.md), [Mapper](mapper.md) |
| 4. Summarise | diagrams, distances between them, vectorizations | [Diagrams and barcodes](persistence-diagrams-and-barcodes.md), [Stability and distances](stability-and-distances.md), [Vectorizations](vectorizations-and-ml.md) |
| 5. Conclude | statistics, a learning model, or a visual interpretation, always compared with a non-topological baseline | this page |

When you read the tables below, try to identify these stages in each row.

### Biology and medicine

| Problem | Tool | Why topology helped |
|---|---|---|
| Finding cancer subtypes (Nicolau, Levine, Carlsson, 2011) | [Mapper](mapper.md) | A flare in the Mapper graph revealed a breast cancer subgroup with excellent survival that clustering had missed. |
| Detecting recombination in viral evolution (Chan, Carlsson, Rabadán, 2013) | [Persistent $H_1$](persistent-homology.md) | Tree-like evolution has no loops, so persistent $H_1$ signals recombination and reassortment. |
| Protein structure and flexibility (Xia and Wei, 2014) | Persistence of atomic coordinates | Barcodes capture rings, tunnels and cavities across scales. |
| Cell cycle and differentiation in single-cell data | Persistent $H_1$, Mapper | Cyclic and branching biological processes appear as loops and branches. |
| Segmentation with correct topology (e.g. cardiac MRI) | Topological losses on [cubical complexes](cubical-complexes.md) | Loss functions penalize segmentations with the wrong number of components or holes. |

### Materials science and chemistry

| Problem | Tool | Why topology helped |
|---|---|---|
| Structure of glasses and amorphous solids (Hiraoka et al., 2016) | Persistence diagrams of atomic configurations, HomCloud | Diagrams separate liquid, glass and crystal states and reveal medium-range order that pair-distribution functions miss. |
| Comparing nanoporous materials (Lee et al., 2017) | Persistence of pore geometry | A geometry-based similarity finds materials with similar gas adsorption properties. |
| Microstructure of images of materials | [Cubical persistence](cubical-complexes.md) | It quantifies grains, pores and connectivity directly from 2D and 3D images. |

### Images and shapes

| Problem | Tool | Why topology helped |
|---|---|---|
| Shape statistics (bones, leaves, tumours) | [Persistent homology transform](vineyards.md#where-vineyards-are-used) | It is a complete, stable description of shapes in $\mathbb{R}^2$ and $\mathbb{R}^3$ that needs no landmarks. |
| Image classification and texture | [Cubical persistence](cubical-complexes.md) and [vectorizations](vectorizations-and-ml.md) | The features are robust to small deformations and to illumination. |
| Scientific visualization of simulations | Morse–Smale complexes and contour trees (TTK) | Topology segments scalar fields into meaningful regions. |

### Time series and dynamical systems

| Problem | Tool | Why topology helped |
|---|---|---|
| Detecting periodicity (Perea and Harer, 2015) | Sliding-window embeddings plus persistent $H_1$ | A periodic signal becomes a loop in the delay embedding, and the persistence of the loop measures how periodic it is. |
| Early warning of market crashes (Gidea and Katz, 2018) | Norms of persistence landscapes over time | Topological summaries change before crashes. |
| Collective motion: flocks and swarms (Topaz et al., 2015) | CROCKER plots, [vineyards](vineyards.md) | They capture the formation and break-up of groups over time. |

### Neuroscience

| Problem | Tool | Why topology helped |
|---|---|---|
| Hidden geometry in neural correlations (Giusti et al., 2015) | Clique topology (Betti curves of correlation matrices) | Betti curves distinguish geometric from random organization, independently of nonlinear transformations of the correlations. |
| Grid cells (Gardner et al., 2022) | Persistent homology of population activity | The activity of grid cell modules lies on a torus, which confirms a theoretical prediction. |
| Brain networks | Persistence of weighted graphs | It summarizes connectivity across all thresholds instead of one arbitrary threshold. |

### Machine learning and deep learning

| Problem | Tool | Why topology helped |
|---|---|---|
| Classification with topological features | [Vectorizations](vectorizations-and-ml.md) (images, landscapes, PersLay) | Stable features complement standard ones, especially for graphs, shapes and point clouds. |
| Topology-preserving representation learning | Topological autoencoders | The latent space keeps the loops and clusters of the input. |
| Understanding trained networks | Persistence of activations and weights | It tracks how networks simplify the topology of the data layer by layer. |
| Interpreting the layers of an MLP (Paluzo-Hidalgo, 2025) | Simplicial towers of nerve complexes across layers ([Mapper extensions](mapper.md#extensions-from-one-mapper-to-a-tower)) | Layer and MLP persistence identify redundant layers and critical topological transitions. |
| Learning on higher-order structures | Topological deep learning | Message passing on simplicial and cell complexes rather than graphs. |

### Astronomy and cosmology

| Problem | Tool | Why topology helped |
|---|---|---|
| The cosmic web (filaments, walls, voids) | Discrete Morse theory (DisPerSE), persistent homology | It identifies filaments and voids in galaxy surveys. |
| Constraining reionization | Betti curves of galaxy positions | These summary statistics compete with standard clustering statistics ([see week 51, 2026](../literature/2026/2026-W51.md#lyman-α-emitter-clustering-in-3d-during-reionization-forecasts-for-the-roman-space-telescope)). |

### Common pitfalls

- Using topology because it is available, not because the question is about shape. Start from the question.
- Skipping the baseline. A topological feature is convincing when it adds something to standard descriptors, or explains something they cannot.
- Over-interpreting a single diagram. Check robustness with subsampling, with noise, and with other parameter choices.

## Example

Detect periodicity in a time series with a sliding-window embedding.

```python
import numpy as np
from ripser import ripser

def sliding_window(signal, dim, tau):
    """Delay embedding: each point is (x[i], x[i + tau], ..., x[i + (dim - 1) tau])."""
    n = len(signal) - (dim - 1) * tau
    return np.array([signal[i:i + dim * tau:tau] for i in range(n)])

rng = np.random.default_rng(0)
t = np.linspace(0, 20 * np.pi, 600)
periodic = np.sin(t) + 0.5 * np.sin(3 * t) + 0.1 * rng.standard_normal(len(t))
noise = rng.standard_normal(len(t))

for name, signal in [("periodic", periodic), ("noise", noise)]:
    cloud = sliding_window(signal, dim=10, tau=3)
    h1 = ripser(cloud, maxdim=1, n_perm=300)["dgms"][1]   # n_perm: subsample for speed
    print(f"{name}: max H1 persistence = {(h1[:, 1] - h1[:, 0]).max():.2f}")
```

The periodic signal produces one prominent $H_1$ class (a loop in the embedding). The noise has only small ones. The ratio between the largest persistence and the size of the cloud is a simple periodicity score.

## Key takeaways

- Topology is useful when shape (connectivity, loops, voids, branches) carries the signal and robustness to noise and coordinates matters.
- Applications share one pipeline: represent, filter, compute, summarise, conclude.
- The contribution of topology should be stated explicitly and tested against a baseline.

## Exercises

1. Pick one application above and read the original paper. Write two lines in the style of the [literature updates](../literature/README.md): the problem solved, and why topology mattered.
2. For the sliding-window example, what happens if the window length `dim * tau` is much shorter than the period? Much longer?
3. Propose a dataset from your own field where you would expect a loop or a void to be meaningful. Which construction from [Complexes from data](complexes-from-data.md) would you use?
4. *(Coding)* Apply the sliding-window method to a real signal, such as a recording of your own heartbeat or a temperature series, and compute its periodicity score.

## Related pages

- [Literature updates](../literature/README.md): recent applied papers, every week.
- [Mapper](mapper.md), [Cubical complexes](cubical-complexes.md), [Vectorizations and machine learning](vectorizations-and-ml.md): the tools used most often in applications.
- [Software catalogue](../software/README.md): what to install.

## References

- M. Nicolau, A. J. Levine, G. Carlsson, "Topology based data analysis identifies a subgroup of breast cancers with a unique mutational profile and excellent survival", *PNAS* 108(17), 2011.
- J. M. Chan, G. Carlsson, R. Rabadán, "Topology of viral evolution", *PNAS* 110(46), 2013.
- K. Xia, G.-W. Wei, "Persistent homology analysis of protein structure, flexibility, and folding", *Int. J. Numer. Methods Biomed. Eng.* 30(8), 2014.
- Y. Hiraoka et al., "Hierarchical structures of amorphous solids characterized by persistent homology", *PNAS* 113(26), 2016.
- Y. Lee et al., "Quantifying similarity of pore-geometry in nanoporous materials", *Nature Communications* 8, 2017.
- J. A. Perea, J. Harer, "Sliding windows and persistence: an application of topological methods to signal analysis", *Found. Comput. Math.* 15, 2015.
- M. Gidea, Y. Katz, "Topological data analysis of financial time series: landscapes of crashes", *Physica A* 491, 2018.
- C. Giusti, E. Pastalkova, C. Curto, V. Itskov, "Clique topology reveals intrinsic geometric structure in neural correlations", *PNAS* 112(44), 2015.
- R. J. Gardner et al., "Toroidal topology of population activity in grid cells", *Nature* 602, 2022.
- T. Sousbie, "The persistent cosmic web and its filamentary structure I", *MNRAS* 414(1), 2011.
- E. Paluzo-Hidalgo, "Latent space topology evolution in multilayer perceptrons", arXiv:2506.01569, 2025.
- R. Rabadán, A. J. Blumberg, *Topological Data Analysis for Genomics and Evolution*, Cambridge University Press, 2019.
- G. Carlsson, "Topology and data", *Bull. AMS* 46(2), 2009.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- H. Yang, B. H. Lee, A. Grapin-Botton, H. A. Harrington et al., "Topological Inference for Organoids", [arXiv:2609.27668](https://arxiv.org/abs/2609.27668), 2026 (biology: inferring physical parameters from images).
- E. Kibisi, O. Abawonse, D. Woukeng, "Topology-Informed Survival Analysis of Breast Cancer Patients Using the Mapper Algorithm", [arXiv:2607.15022](https://arxiv.org/abs/2607.15022), 2026 (medicine: Mapper and survival analysis).
- M. M. Wyatt, N. Triantafyllou, S. R. Furlanetto, H. Umeda et al., "Constraining reionization with persistent homology: a novel summary statistic for wide-field Lyman-α emitter observations", [arXiv:2609.36092](https://arxiv.org/abs/2609.36092), 2026 (cosmology: Betti-0 curves of galaxy positions).
