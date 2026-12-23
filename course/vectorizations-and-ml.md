# Vectorizations and machine learning

> **Prerequisites:** [Persistence diagrams and barcodes](persistence-diagrams-and-barcodes.md), [Stability and distances between diagrams](stability-and-distances.md)  
> **Level:** intermediate  
> **Area:** learning  
> **Status:** draft

## Summary

Persistence diagrams are multisets of points, not vectors. You cannot average them, feed them to a standard classifier or put them in a neural network directly. **Vectorizations** map diagrams to vectors or functions, and **kernels** define similarities between them. Both are designed to stay stable, so that small changes in the data give small changes in the features. More recently, persistence has been built directly into deep learning as layers and loss functions.

## Learning goals

This page connects persistence to statistics and machine learning. It relies on [diagrams](persistence-diagrams-and-barcodes.md) as the object to be transformed, and on [stability](stability-and-distances.md) as the property a good transformation should keep.

After working through this page, you should be able to:

- explain why persistence diagrams cannot be used directly by standard learning methods;
- compute the persistence landscape of a small diagram, and describe how a persistence image is built;
- explain the role of stability, and of the weight function, in these constructions;
- choose a vectorization or kernel for a given task;
- describe the main ways persistence enters deep learning.

## Content

### Why diagrams need help

The space of persistence diagrams with the bottleneck or Wasserstein distance is a metric space, but it is not a vector space. Means are not unique (Fréchet means exist but are hard to compute), and most machine learning methods need vectors or a kernel. The goal is a map $\Phi$ from diagrams to a vector space that is:
- **stable**: $\Vert\Phi(D_1) - \Phi(D_2)\Vert \le C \cdot d(D_1, D_2)$;
- **informative**: it keeps enough information to tell different diagrams apart;
- **cheap** to compute.

### Simple summaries

- **Betti curve:** $t \mapsto$ number of bars alive at time $t$.
- **Total persistence:** $\sum_i (d_i - b_i)^p$.
- **Persistent entropy:** the Shannon entropy of the normalized bar lengths.
- **Statistics of bars:** mean, maximum and quantiles of births, deaths and lengths.

These are often surprisingly competitive, and they make good baselines.

### Persistence landscapes

For each point $(b, d)$, take the tent function $\Lambda_{(b,d)}(t) = \max\big(0, \min(t - b, d - t)\big)$. The **$k$-th landscape function** is

$$\lambda_k(t) = k\text{-th largest value of } \lbrace\Lambda_{(b_i, d_i)}(t)\rbrace_i.$$

The landscape $(\lambda_1, \lambda_2, \dots)$ lives in a Banach space of functions, so it can be averaged, and the law of large numbers and the central limit theorem apply (Bubenik). Landscapes are 1-Lipschitz with respect to the bottleneck distance in the sup norm. In practice they are sampled on a grid to get a vector.

### Persistence images

Change coordinates to $(b, d - b)$ (birth, persistence). Put a Gaussian at each point, weighted by a function $w$ that vanishes at the diagonal, such as $w(b, p) = p$. Then integrate over a grid of pixels. The result is a fixed-size image: a vector that any classifier can use. Persistence images are stable with respect to $W_1$ (Adams et al.).

### Kernels

Kernel methods (SVMs, Gaussian processes) only need a similarity $k(D_1, D_2)$ that is positive definite. Examples:
- the **persistence scale-space kernel** (Reininghaus et al.), based on heat diffusion;
- the **sliced Wasserstein kernel** (Carrière, Cuturi, Oudot), which projects diagrams onto lines;
- the **persistence Fisher kernel** and others.

### Deep learning with persistence

- **Learnable vectorizations.** PersLay and related layers learn the weight function and the point transformation end to end, generalizing images and landscapes.
- **Topological losses.** Persistence is differentiable almost everywhere with respect to the filtration values, so it can be used in a loss. Examples include enforcing a segmentation to have one connected component and one hole, or making a latent space preserve the topology of the input (topological autoencoders).
- **Topological deep learning.** A broader area that runs message-passing neural networks on simplicial, cell and combinatorial complexes rather than graphs. See the 2026 foundations book highlighted in the [literature updates](../literature/README.md).

### Choosing a method

For a systematic comparison, see the survey by Ali et al. (2023) in the references. It reviews the vectorization methods in the literature and benchmarks them on common classification tasks.

| Goal | Start with |
|---|---|
| Quick baseline | Betti curves or simple statistics |
| Statistics on samples of diagrams | Persistence landscapes |
| Classification with standard ML | Persistence images |
| SVM or Gaussian process | Sliced Wasserstein kernel |
| End-to-end neural network | PersLay layers or a topological loss |

### Common pitfalls

- Vectorizations have parameters (resolution, bandwidth, number of landscapes). Tune them by cross-validation, and fit any data-dependent ranges on the training set only.
- Infinite bars must be handled before vectorizing: remove them, or replace the death by a chosen maximum value.
- Always compare with a simple baseline. If Betti curves or bar statistics do as well, the extra machinery is not needed.

## Example

Classify point clouds as "circle" or "blob" using persistence images and landscapes from GUDHI.

```python
import numpy as np
import gudhi
from gudhi.representations import DiagramSelector, PersistenceImage, Landscape
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(0)

def sample(kind, n=100):
    if kind == 0:                                   # noisy circle
        t = rng.uniform(0, 2 * np.pi, n)
        return np.c_[np.cos(t), np.sin(t)] + 0.15 * rng.standard_normal((n, 2))
    return 0.6 * rng.standard_normal((n, 2))        # Gaussian blob

labels = np.repeat([0, 1], 50)
diagrams = []
for y in labels:
    st = gudhi.AlphaComplex(points=sample(y)).create_simplex_tree()
    st.compute_persistence()
    diagrams.append(np.sqrt(st.persistence_intervals_in_dimension(1)))   # radii

for name, vectorizer in [
    ("persistence image", PersistenceImage(bandwidth=0.05, resolution=[20, 20])),
    ("landscape", Landscape(num_landscapes=3, resolution=50)),
]:
    model = make_pipeline(DiagramSelector(use=True, point_type="finite"),
                          vectorizer, RandomForestClassifier(random_state=0))
    scores = cross_val_score(model, diagrams, labels, cv=5)
    print(f"{name}: accuracy {scores.mean():.2f}")
```

Both vectorizations separate the classes easily, because the circle has one prominent $H_1$ point and the blob does not. Try making the task harder by adding more noise.

## Key takeaways

- Diagrams form a metric space, not a vector space, so they must be mapped to vectors or compared through kernels.
- Landscapes and images are stable, fixed-size summaries; landscapes are suited to statistics, images to general classifiers.
- Persistence is differentiable almost everywhere, which allows topological layers and topological loss functions in neural networks.

## Exercises

1. Compute and sketch the persistence landscape $\lambda_1, \lambda_2$ of the diagram $\lbrace(0, 4), (1, 3), (2, 6)\rbrace$.
2. Show that $\lambda_1$ is 1-Lipschitz in $t$.
3. Why does the persistence image use a weight that vanishes on the diagonal? What would happen with $w \equiv 1$?
4. Explain why averaging diagrams pointwise does not make sense, but averaging landscapes does.
5. *(Coding)* Replace the random forest with an SVM using `gudhi.representations.SlicedWassersteinKernel`, and compare accuracy and running time.

## Related pages

- [Stability and distances between diagrams](stability-and-distances.md): the stability that vectorizations try to preserve.
- [Applications](applications.md): TDA in practical pipelines.
- [Software catalogue](../software/README.md): GUDHI, giotto-tda, persim and torch-topological provide vectorizations.
- [Multiparameter persistence](multiparameter-persistence.md): vectorizations beyond one parameter.

## References

- D. Ali, A. Asaad, M.-J. Jimenez, V. Nanda, E. Paluzo-Hidalgo, M. Soriano-Trigueros, "A survey of vectorization methods in topological data analysis", *IEEE Trans. Pattern Anal. Mach. Intell.* 45(12), 14069–14080, 2023. [doi:10.1109/TPAMI.2023.3308391](https://doi.org/10.1109/TPAMI.2023.3308391), [arXiv:2212.09703](https://arxiv.org/abs/2212.09703).
- P. Bubenik, "Statistical topological data analysis using persistence landscapes", *JMLR* 16, 2015.
- H. Adams et al., "Persistence images: a stable vector representation of persistent homology", *JMLR* 18, 2017.
- J. Reininghaus, S. Huber, U. Bauer, R. Kwitt, "A stable multi-scale kernel for topological machine learning", *CVPR*, 2015.
- M. Carrière, M. Cuturi, S. Oudot, "Sliced Wasserstein kernel for persistence diagrams", *ICML*, 2017.
- M. Carrière, F. Chazal, Y. Ike, T. Lacombe, M. Royer, Y. Umeda, "PersLay: a neural network layer for persistence diagrams and new graph topological signatures", *AISTATS*, 2020.
- M. Moor, M. Horn, B. Rieck, K. Borgwardt, "Topological autoencoders", *ICML*, 2020.
- F. Chazal, B. Michel, "An introduction to topological data analysis: fundamental and practical aspects for data scientists", *Frontiers in AI* 4, 2021.

**Recent preprints (2026).** New work related to this page, not yet part of the settled material. More in the [literature updates](../literature/README.md).

- E. Heo, G. Kim, J. Yoo, "Persistence Positional Encoding: A Minimal Transformer Recipe for Persistence Diagrams", [arXiv:2610.17848](https://arxiv.org/abs/2610.17848), 2026 (a simple Transformer baseline, with a shared comparison protocol).
- N. Blaser, O. H. Gardaa, L. M. Salbu, E. X. Wang et al., "Encoding the Euler Characteristic Transform", [arXiv:2606.10824](https://arxiv.org/abs/2606.10824), 2026 (a continuous encoding of the Euler characteristic transform).
- M. Hajij, V. P. Grande, T. Papamarkou, T. Birdal et al., "Fundamentals of Topological Deep Learning: Domains, Operators, and Architectures", [arXiv:2612.26624](https://arxiv.org/abs/2612.26624), 2026 (a book-length foundation for topological deep learning).
