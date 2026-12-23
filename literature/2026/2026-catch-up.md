# Catch-up, June to December 2026

The weekly updates started in [week 51](2026-W51.md). This page looks back at the months before, and collects 48 arXiv preprints from 1 June to 19 December 2026 that are most relevant to the course. It is a selection, not a complete list: the search returned about 450 papers. The summaries are based on each paper's abstract.

**The period in one line:** exact computations get much faster (Rips, Čech, images on GPUs), tools for two- and three-parameter persistence become more practical, and several papers clarify the geometry of vineyards.

**Where to start:** the [introductory book by Frosini and coauthors](#persistent-homology-and-equivariance-in-data-analysis-a-topological-introduction) for the foundations, the [Mapper evaluation](#a-three-axis-evaluation-framework-for-mapper-algorithms) if you use Mapper, and the [interactive vineyard viewers](#visualising-persistence-transforms-and-bifurcation-sets-bouquet2d-and-bouquetpht) for something to play with.

## Multiparameter persistence

### The sublevel Flood bifiltration: towards scalable 2-parameter persistent homology
M. Clémot, J. Digne, J. Tierny · [arXiv:2610.05441](https://arxiv.org/abs/2610.05441) · math.AT · 4 Oct 2026
- **Problem solved:** Two-parameter persistence handles outliers better than one parameter, but it does not scale. This paper extends the Flood filtration to a bifiltration that approximates the sublevel offset bifiltration, with stability guarantees and an efficient computation.
- **Why it matters:** It brings the landmark idea behind the Flood complex to two parameters, and is tested on classification tasks where density matters.
- **Course link:** [Multiparameter persistence](../../course/multiparameter-persistence.md), [Complexes from data](../../course/complexes-from-data.md)

### Computing Homology Presentations from 3-parameter Filtrations Efficiently
T. K. Dey, S. Varshney · [arXiv:2612.15321](https://arxiv.org/abs/2612.15321) · math.AT · 9 Dec 2026
- **Problem solved:** Computing a presentation (generators and relations) is the first step in most multiparameter pipelines. Good algorithms existed for two parameters, but three were much less settled. The authors propose and implement an efficient algorithm for three.
- **Why it matters:** In their experiments it significantly outperforms the general algebra systems Macaulay2 and Singular.
- **Course link:** [Multiparameter persistence](../../course/multiparameter-persistence.md), [Computing persistent homology](../../course/computing-persistence.md)

### Decomposing Persistence Modules Efficiently in Theory and Practice
T. K. Dey, M. Lavrenko · [arXiv:2612.00575](https://arxiv.org/abs/2612.00575) · math.AT · 30 Nov 2026
- **Problem solved:** Splitting a multiparameter module into indecomposable pieces was either polynomial but slow in practice, or fast in practice but exponential in the worst case. New preprocessing steps make the whole pipeline polynomial over a fixed finite field.
- **Why it matters:** The authors report that it beats the state of the art severalfold, so theory and practice now point to the same method.
- **Course link:** [Multiparameter persistence](../../course/multiparameter-persistence.md), [Computing persistent homology](../../course/computing-persistence.md)

### Topological Inference for degree-Cech complexes
M. Kerber, B. Razanaparany · [arXiv:2611.31505](https://arxiv.org/abs/2611.31505) · math.AT · 23 Nov 2026
- **Problem solved:** It is often said that density-aware bifiltrations cope well with noise. This paper gives a proof in a concrete model: it shows that, for uniform samples of a manifold mixed with uniform noise, suitable radius and degree parameters recover the homotopy type with high probability.
- **Why it matters:** It gives theoretical support for using degree bifiltrations on data with outliers.
- **Course link:** [Multiparameter persistence](../../course/multiparameter-persistence.md), [Complexes from data](../../course/complexes-from-data.md)

### Landscape Intervals: A Geometric Framework for Multiparameter Persistence Landscapes
P. Fang, W. Mio, T. Needham · [arXiv:2610.42090](https://arxiv.org/abs/2610.42090) · math.AT · 30 Oct 2026
- **Problem solved:** In several parameters, the rank function changes by different amounts in different directions, so persistence landscapes do not extend in a single obvious way. The landscape interval records all directions at once and leads to two new stable landscape invariants.
- **Why it matters:** It recovers both the classical landscapes and an earlier multiparameter version, and comes with a numerical framework for machine learning.
- **Course link:** [Multiparameter persistence](../../course/multiparameter-persistence.md), [Vectorizations and ML](../../course/vectorizations-and-ml.md)

### COMPLEX: A Closed-Form Certified Embedding of Multiparameter Persistence Modules
S. Majhi, A. Mitra, Ž. Virk, P. Bagchi · [arXiv:2609.22012](https://arxiv.org/abs/2609.22012) · cs.LG · 18 Sep 2026
- **Problem solved:** Vectorizations of multiparameter modules usually guarantee that similar modules get similar features, but not that different modules stay apart. COMPLEX is a training-free embedding that also gives a lower bound, under a condition that can be checked on the data.
- **Why it matters:** It makes the faithfulness of multiparameter features measurable. The authors report state-of-the-art accuracy on the Orbit benchmarks.
- **Course link:** [Multiparameter persistence](../../course/multiparameter-persistence.md), [Vectorizations and ML](../../course/vectorizations-and-ml.md)

## Vineyards and parameterized persistence

### The Singular Source of Vineyard Monodromy
E. W. Chambers, C. Fillmore, S. S. Mukherjee, R. Roy et al. · [arXiv:2607.01046](https://arxiv.org/abs/2607.01046) · cs.CG · 1 Jul 2026
- **Problem solved:** Following a vineyard around a closed loop can bring the points of the diagram back in a different order (monodromy), which breaks feature tracking. For curves in the plane, this paper proves that a small loop can only show monodromy if it encloses a specific singularity of the distance function.
- **Why it matters:** It explains geometrically when tracking features around a loop is safe, and opens the way to algorithms that detect the problem.
- **Course link:** [Vines and vineyards](../../course/vineyards.md), [Canopies and persistence bundles](../../course/canopies.md)

### A Reidemeister-type theorem for vineyards
E. Chambers, C. Fillmore, S. S. Mukherjee, R. Roy et al. · [arXiv:2611.23099](https://arxiv.org/abs/2611.23099) · cs.CG · 17 Nov 2026
- **Problem solved:** The global shape of a closed vineyard can be very complicated, and every link can occur in one. For radial persistence of plane curves, this paper shows that every change in the vineyard's topology, as the loop is deformed, comes from a finite list of local moves.
- **Why it matters:** It does for vineyards what Reidemeister moves do for knots: it reduces global complexity to a short list of local events.
- **Course link:** [Vines and vineyards](../../course/vineyards.md), [Canopies and persistence bundles](../../course/canopies.md)

### Real Tree Vineyards have Vines
M. Hull, T. Payne, T. Weighill · [arXiv:2610.20046](https://arxiv.org/abs/2610.20046) · math.AT · 14 Oct 2026
- **Problem solved:** Is a continuous path of persistence diagrams always a union of individual vines? This paper proves that it is, and characterizes the parameter spaces for which the same decomposition always works.
- **Why it matters:** It settles a basic question behind the name "vineyard", and clarifies what can go wrong over more general parameter spaces.
- **Course link:** [Vines and vineyards](../../course/vineyards.md), [Canopies and persistence bundles](../../course/canopies.md)

### Visualising persistence transforms and bifurcation sets: Bouquet2D and BouquetPHT
E. Chambers, S. S. Mukherjee, R. Roy, M. Wintraecken · [arXiv:2612.03893](https://arxiv.org/abs/2612.03893) · cs.CG · 2 Dec 2026
- **Problem solved:** Vineyards with monodromy or knotting are hard to picture. Bouquet2D and BouquetPHT are interactive web tools that draw them next to the bifurcation set, where the diagrams change structure, and let the user edit the loop.
- **Why it matters:** It is a hands-on way to build intuition for vineyards and for the persistent homology transform.
- **Course link:** [Vines and vineyards](../../course/vineyards.md), [Canopies and persistence bundles](../../course/canopies.md)

### Updating a Discrete Morse Vector Field for a Lower Star Filtration Vineyard
K. Woytowich, N. Nnadi, E. Munch · [arXiv:2609.31954](https://arxiv.org/abs/2609.31954) · math.AT · 25 Sep 2026
- **Problem solved:** When a filtration changes slightly, the usual approach updates a matrix reduction. This paper updates a discrete Morse vector field instead, for lower star filtrations whose vertex order changes by swaps.
- **Why it matters:** It links two topics of this course. On the persistent homology transform, the proof-of-concept code runs in a time comparable to a standard matrix reduction.
- **Course link:** [Vines and vineyards](../../course/vineyards.md), [Discrete Morse theory](../../course/discrete-morse-theory.md)

### Visualizing Local Maxima of the Ohio overdose epidemic with Vineyards
N. Bermingham, D. White, N. Willey · [arXiv:2607.05710](https://arxiv.org/abs/2607.05710) · math.AT · 7 Jul 2026
- **Problem solved:** It asks whether vineyards are a reasonable tool for a given space–time dataset, proposes statistical tests to decide, and applies them to drug overdose deaths in Ohio to follow local maxima of the death rate.
- **Why it matters:** It is a rare worked example of vineyards on public health data, including the significance and uncertainty of the vines.
- **Course link:** [Vines and vineyards](../../course/vineyards.md), [Applications](../../course/applications.md)

## Scalable computation

### RedZeD: Computing persistent homology by Reduction to Zero Differentials
C. Kapulkin, N. Kershaw · [arXiv:2606.06310](https://arxiv.org/abs/2606.06310) · cs.CG · 4 Jun 2026
- **Problem solved:** Vietoris–Rips persistence is limited by time and memory. RedZeD is a new algorithm built on a framework called reduction to zero differentials, whose key step is "active enumeration".
- **Why it matters:** The authors report considerable improvements in both time and memory over existing implementations of the pairing algorithm.
- **Course link:** [Computing persistent homology](../../course/computing-persistence.md)

### Veločech: Fast computation of Čech persistent homology in high dimension
H. B. Bjerkevik, B. Giunti, A. Schenfisch, M. Scolamiero · [arXiv:2612.07128](https://arxiv.org/abs/2612.07128) · cs.CG · 4 Dec 2026
- **Problem solved:** Exact Čech persistence is notoriously expensive, so people usually approximate it. Veločech computes it exactly, using only simplices whose minimum enclosing ball has no points in its interior.
- **Why it matters:** Above ambient dimension four, the authors find it better than earlier software in both time and memory, usually by two orders of magnitude.
- **Course link:** [Complexes from data](../../course/complexes-from-data.md), [Computing persistent homology](../../course/computing-persistence.md)

### GPU-Accelerated Computation of Persistent Homology for Topological Analysis of Image Data
F. Wang, H. Wagner, R. Chowdhury, C. Chen · [arXiv:2610.10959](https://arxiv.org/abs/2610.10959) · cs.CV · 7 Oct 2026
- **Problem solved:** Computing persistence is a bottleneck when it is used inside neural network training. TopoGPU streams 2D and 3D images through the GPU and shrinks the problem with a discrete Morse matching that preserves persistence.
- **Why it matters:** The authors report an average speedup of about 53 times over Cubical Ripser. The code is open source.
- **Course link:** [Cubical complexes](../../course/cubical-complexes.md), [Discrete Morse theory](../../course/discrete-morse-theory.md), [Computing persistent homology](../../course/computing-persistence.md)

### Sparse cubical complexes for efficient topology-preservation in image data
A. H. Berger, M. Fontana, D. Rueckert, J. C. Paetzold et al. · [arXiv:2609.37177](https://arxiv.org/abs/2609.37177) · cs.CV · 29 Sep 2026
- **Problem solved:** Topological losses for image segmentation are often too slow for large 3D volumes. This paper observes that most of the cost goes into information the loss does not need, and computes persistence on a sparse cubical filtration instead.
- **Why it matters:** It cuts the cost by up to 100 times on real datasets while staying close to the signal of the dense version.
- **Course link:** [Cubical complexes](../../course/cubical-complexes.md), [Vectorizations and ML](../../course/vectorizations-and-ml.md)

### From Frames to Features: Scalable Zigzag Persistence for Binary Video
D. Lanners · [arXiv:2606.30490](https://arxiv.org/abs/2606.30490) · math.AT · 29 Jun 2026
- **Problem solved:** Zigzag persistence can follow components and holes through a video, but the complexes involved are huge. For binary videos, this paper reads the $H_0$ and $H_1$ barcodes directly from how connected components change between frames.
- **Why it matters:** It makes zigzag persistence possible on 4K video at real-time rates on consumer hardware.
- **Course link:** [Cubical complexes](../../course/cubical-complexes.md), [Computing persistent homology](../../course/computing-persistence.md)

### Combinatorial Sparsification of Vietoris-Rips Filtrations
O. Chubet, S. Raghvendra, D. R. Sheehy · [arXiv:2612.27430](https://arxiv.org/abs/2612.27430) · cs.CG · 16 Dec 2026
- **Problem solved:** Sparse versions of the Vietoris–Rips filtration usually assume low-dimensional data. This paper gives a combinatorial framework that works for any metric, for example a $2\sqrt{3}$-approximation with $O(n^{4/3})$ edges.
- **Why it matters:** It gives provable savings even without a dimension assumption, and also covers the degree-Rips filtration.
- **Course link:** [Complexes from data](../../course/complexes-from-data.md), [Computing persistent homology](../../course/computing-persistence.md)

### Lower Bounds for Approximating the Vietoris-Rips Filtration
K. McCabe · [arXiv:2607.06524](https://arxiv.org/abs/2607.06524) · math.AT · 7 Jul 2026
- **Problem solved:** Can every Vietoris–Rips filtration be approximated by one of linear size? This paper proves that it cannot: for arbitrary finite metric spaces and any fixed approximation factor, linear size is not always possible.
- **Why it matters:** It shows that the low-dimension assumptions in the well-known sparsification results are there for a reason. It pairs well with the paper above.
- **Course link:** [Complexes from data](../../course/complexes-from-data.md), [Stability and distances](../../course/stability-and-distances.md)

### Realizing the worst-case complexity for barcode reduction of Vietoris-Rips filtrations
B. Giunti, E. Wright · [arXiv:2612.02255](https://arxiv.org/abs/2612.02255) · math.AT · 1 Dec 2026
- **Problem solved:** Matrix reduction is cubic in the worst case, but it was unclear whether a genuine Vietoris–Rips filtration could be that bad. The authors build the first ones they know of that are, in dimension 1.
- **Why it matters:** They also bound the probability of such constructions and show that it goes to zero as the number of vertices grows, which fits the good behaviour seen in practice.
- **Course link:** [Computing persistent homology](../../course/computing-persistence.md)

### Computing Integral Persistence Efficiently
T. K. Dey, R. Tinarrage · [arXiv:2611.35324](https://arxiv.org/abs/2611.35324) · cs.CG · 25 Nov 2026
- **Problem solved:** Barcodes are computed over a field, and the choice of field can change the answer when there is torsion. This paper computes the barcodes over all fields at once, in cubic time for fixed dimension.
- **Why it matters:** It makes it feasible to check whether a barcode depends on the field, and explains the three ways torsion can alter it.
- **Course link:** [Computing persistent homology](../../course/computing-persistence.md), [Simplicial homology](../../course/simplicial-homology.md)

### Persistent Homology of Full Flood Complexes
M. Campos, W. Ott · [arXiv:2612.05455](https://arxiv.org/abs/2612.05455) · math.AT · 3 Dec 2026
- **Problem solved:** In the plane, the Flood complex that uses every point as a landmark is equivalent to the alpha complex. This paper shows that this fails in 3D, but that Flood persistence is always alpha persistence plus some extra intervals, and it says in which degrees they can appear.
- **Why it matters:** It explains exactly what the Flood complex adds to the alpha complex. It complements the two Flood papers of [week 51](2026-W51.md#scalable-computation).
- **Course link:** [Complexes from data](../../course/complexes-from-data.md), [Discrete Morse theory](../../course/discrete-morse-theory.md)

## Mapper and Reeb graphs

### Constructing Functional Distortion Maps from Mapper Graph Interleavings
I. Ghosh, E. Munch, S. Percival, B. Wang · [arXiv:2612.06797](https://arxiv.org/abs/2612.06797) · cs.CG · 4 Dec 2026
- **Problem solved:** Comparing two Mapper or Reeb graphs with the functional distortion distance is NP-hard. This paper builds explicit maps between two Mapper graphs from an interleaving, and computes the distortion of those maps exactly.
- **Why it matters:** It gives a computable upper bound on the distance and shows which part of one graph matches which part of the other.
- **Course link:** [Mapper](../../course/mapper.md), [Stability and distances](../../course/stability-and-distances.md)

### A Three Axis Evaluation Framework for Mapper Algorithms
A. Sen, S. Singh, S. P. Tiwari · [arXiv:2606.21688](https://arxiv.org/abs/2606.21688) · math.AT · 19 Jun 2026
- **Problem solved:** Mapper depends on many choices, and its output is usually judged by eye. This review evaluates Mapper and its variants on three axes: stability, cluster quality and preservation of shape.
- **Why it matters:** It finds that the three are often in tension and that no variant wins on all of them, and gives practical guidelines for choosing one.
- **Course link:** [Mapper](../../course/mapper.md)

### The Inverse Mapper Problem for Two-Dimensional Data
R. Belton, P. Schnider · [arXiv:2610.30380](https://arxiv.org/abs/2610.30380) · cs.CG · 21 Oct 2026
- **Problem solved:** Which graphs can Mapper produce? For data in the plane with a real-valued filter, this paper characterizes the possible outputs in several settings, both when the data varies and when the parameters vary.
- **Why it matters:** It shows how much of a Mapper graph may come from the parameters rather than the data.
- **Course link:** [Mapper](../../course/mapper.md)

### Homology-Preserving Dimensionality Reduction via Adaptive Mapper and Landmark Isomap
S. Khourashahi, I. Jahanshahi, B. Wang, L. Yan · [arXiv:2606.04464](https://arxiv.org/abs/2606.04464) · cs.CG · 3 Jun 2026
- **Problem solved:** Dimensionality reduction often destroys loops and components. AdaMapper uses persistence diagrams to refine the Mapper cover where loops appear, and AdaHIsomap uses the resulting landmarks to build a projection.
- **Why it matters:** It is a practical way of choosing the Mapper cover from the data, and shows Mapper and persistence working together. Published in IEEE TVCG.
- **Course link:** [Mapper](../../course/mapper.md), [Persistent homology](../../course/persistent-homology.md)

### The Reeb Transform
E. Chambers, S. S. Mukherjee, K. Turner · [arXiv:2610.03126](https://arxiv.org/abs/2610.03126) · cs.CG · 2 Oct 2026
- **Problem solved:** The persistent homology transform records a shape from every direction using diagrams. The Reeb transform does the same with Reeb graphs. This paper proves that it determines a compact surface in 3D completely, but that this fails in dimensions above three.
- **Why it matters:** It adds a new shape descriptor to the family of directional transforms, with clear limits.
- **Course link:** [Mapper](../../course/mapper.md), [Vines and vineyards](../../course/vineyards.md)

## Theory, statistics and exposition

### Persistent Homology and Equivariance in Data Analysis: A Topological Introduction
P. Frosini, U. Fugacci, N. Quercioli, F. Tombari · [arXiv:2606.21084](https://arxiv.org/abs/2606.21084) · math.AT · 19 Jun 2026
- **Problem solved:** Most introductions to TDA start from point clouds. This new book starts from functions on a space, and builds persistent homology and equivariance from there, for undergraduate and early graduate students.
- **Why it matters:** It is a self-contained text at the level of this course, with a bridge to machine learning through group equivariant operators (GENEOs).
- **Course link:** [Persistent homology](../../course/persistent-homology.md), [Filtrations](../../course/filtrations.md)

### Matrix Algebra for Persistence Modules Yields a Proof of the Isometry Theorem
M. Moy · [arXiv:2608.18517](https://arxiv.org/abs/2608.18517) · math.AT · 19 Aug 2026
- **Problem solved:** The isometry theorem says that the interleaving distance between modules equals the bottleneck distance between their barcodes. This paper gives a simple proof by reducing a matrix, close in spirit to the persistence algorithm.
- **Why it matters:** It connects the theory of stability to a computation that readers of the course already know, and shows how to compute induced maps between barcodes.
- **Course link:** [Stability and distances](../../course/stability-and-distances.md), [Computing persistent homology](../../course/computing-persistence.md)

### Selecting Interpretable Circular Coordinates from Data
V. P. Grande, M. Meila · [arXiv:2607.08230](https://arxiv.org/abs/2607.08230) · math.AT · 9 Jul 2026
- **Problem solved:** Persistent cohomology can detect a loop and turn it into an angle, but does not say what the angle means. CIRCOL picks, from a list of meaningful candidates supplied by the user, those that explain the detected loops.
- **Why it matters:** It makes topological coordinates interpretable, and is tested on molecular simulations and on recordings of head-direction cells.
- **Course link:** [Persistent homology](../../course/persistent-homology.md), [Applications](../../course/applications.md)

### How far is a complex from admitting a perfect discrete Morse function?
B. Furmanek, J. Mazur, M. Soriano-Trigueros · [arXiv:2612.07313](https://arxiv.org/abs/2612.07313) · math.AT · 4 Dec 2026
- **Problem solved:** Some complexes have no perfect discrete Morse function, meaning one with as few critical cells as the homology allows. The Morse height measures how far a complex is from having one, by counting the rounds of reduction needed.
- **Why it matters:** It turns a yes/no question into a number, and links it to the apparent pairs used in persistence software. The dunce hat, for example, has height two.
- **Course link:** [Discrete Morse theory](../../course/discrete-morse-theory.md)

### Where Do Two Populations of Persistence Diagrams Differ? Calibrated Local Inference at a Fixed Budget
P. Bagchi, E. Bae, A. Mitra, A. D. Silberman et al. · [arXiv:2610.08292](https://arxiv.org/abs/2610.08292) · stat.ME · 6 Oct 2026
- **Problem solved:** Many tests can say that two groups of persistence diagrams differ, but not where. This paper gives simultaneous confidence intervals for regions of the birth–death plane, calibrated for a fixed number of diagrams.
- **Why it matters:** It tells you which features drive a difference between groups, which is usually the question in applications.
- **Course link:** [Persistence diagrams and barcodes](../../course/persistence-diagrams-and-barcodes.md), [Stability and distances](../../course/stability-and-distances.md)

### The Robustness of Persistent Homology Under Imputation-Induced Perturbations
M. Nöhre, T. Hanika · [arXiv:2612.07257](https://arxiv.org/abs/2612.07257) · cs.LG · 4 Dec 2026
- **Problem solved:** Real datasets have missing values that are filled in (imputed) before the analysis. This paper measures how much this changes persistent homology, across imputation methods, filtrations and distances.
- **Why it matters:** On real data, the bottleneck distance barely separates good imputation from naive imputation, while the Wasserstein distance separates them clearly. This is useful advice for practitioners.
- **Course link:** [Stability and distances](../../course/stability-and-distances.md), [Applications](../../course/applications.md)

## Machine learning and deep learning

### Persistence Positional Encoding: A Minimal Transformer Recipe for Persistence Diagrams
E. Heo, G. Kim, J. Yoo · [arXiv:2610.17848](https://arxiv.org/abs/2610.17848) · cs.LG · 13 Oct 2026
- **Problem solved:** There are many specialized ways to feed diagrams to Transformers, and their results are hard to compare. This paper encodes each birth–death pair with fixed random Fourier features, leaves the Transformer unchanged, and compares methods under one shared protocol.
- **Why it matters:** It is a simple and strong baseline. In the authors' tests, how the points are represented matters more than the network that follows.
- **Course link:** [Vectorizations and ML](../../course/vectorizations-and-ml.md)

### Encoding the Euler Characteristic Transform
N. Blaser, O. H. Gardaa, L. M. Salbu, E. X. Wang et al. · [arXiv:2606.10824](https://arxiv.org/abs/2606.10824) · cs.LG · 9 Jun 2026
- **Problem solved:** The Euler characteristic transform is usually discretized before it enters a neural network. This paper proposes a continuous encoding that records how much each vertex contributes in each direction.
- **Why it matters:** It improves accuracy on all six benchmarks tested, which cover point clouds, graphs, cubical complexes and meshes.
- **Course link:** [Vectorizations and ML](../../course/vectorizations-and-ml.md)

### A differentiability framework for zigzag persistent homology via linear interpolation
E. M. Ferrari, C. Bannwart, M. Biagetti · [arXiv:2609.39242](https://arxiv.org/abs/2609.39242) · cs.LG · 30 Sep 2026
- **Problem solved:** Ordinary persistence can be used inside gradient-based training, but zigzag persistence had no such framework. This paper builds one for time-dependent values on a fixed complex, by interpolating between time steps.
- **Why it matters:** It opens zigzag persistence to optimization, with experiments on sensor coverage and dynamic graphs. The usual convergence guarantees do not apply directly, as the authors point out.
- **Course link:** [Vectorizations and ML](../../course/vectorizations-and-ml.md)

### Topological Deep Learning Challenge 2026: Bridging the Gap
G. Bernárdez, L. Telyatnikov, M. Papillon, M. Montagna et al. · [arXiv:2611.10046](https://arxiv.org/abs/2611.10046) · cs.LG · 5 Nov 2026
- **Problem solved:** Graph and topological neural networks are rarely compared under the same conditions. The 2026 challenge evaluated 68 submissions from 34 teams with a single pipeline.
- **Why it matters:** The gap between the two families depends strongly on the task: modest for community detection, large for counting triangles. It is a balanced view of when higher-order structure helps.
- **Course link:** [Vectorizations and ML](../../course/vectorizations-and-ml.md), [Simplicial complexes](../../course/simplicial-complexes.md)

### Look Before You Lift: Visual and Quantitative Diagnostics for Topological Deep Learning
M. Papillon, G. Bernárdez, Á. B. Barreiro, M. Montagna et al. · [arXiv:2608.15388](https://arxiv.org/abs/2608.15388) · cs.LG · 15 Aug 2026
- **Problem solved:** Topological deep learning first "lifts" data to a complex, and this step is often a black box. TopoExplorer visualizes the lifted data and computes metrics that describe it.
- **Why it matters:** Several of the metrics correlate with model performance, so they can help choose a lifting before training. The tool is open source.
- **Course link:** [Vectorizations and ML](../../course/vectorizations-and-ml.md), [Simplicial complexes](../../course/simplicial-complexes.md)

### CodeTD: Topology of Attention Detects Hallucinations in Code LLMs
D. Voronkova, I. Trofimov, A. Dmitriev, E. Tulchinskii et al. · [arXiv:2609.07779](https://arxiv.org/abs/2609.07779) · cs.SE · 7 Sep 2026
- **Problem solved:** Code generated by language models can look right and be wrong. CodeTD estimates whether it is correct before running it, from topological patterns in the model's attention maps.
- **Why it matters:** The authors report that it outperforms recent baselines on common benchmarks and transfers between them. Presented at EMNLP 2026.
- **Course link:** [Vectorizations and ML](../../course/vectorizations-and-ml.md), [Applications](../../course/applications.md)

### Tracking Representation Dynamics in Large Language Models with Persistent Homology
N. Malhotra, J. Ambadkar, A. Gupta, K. Kasivel et al. · [arXiv:2606.19542](https://arxiv.org/abs/2606.19542) · cs.LG · 17 Jun 2026
- **Problem solved:** Little is known about how the internal representations of a language model change during alignment. This paper follows the persistent homology of the activations through fine-tuning, for models of 1B to 7B parameters.
- **Why it matters:** Most of the topological change happens very early in training, and different alignment objectives leave different traces.
- **Course link:** [Vectorizations and ML](../../course/vectorizations-and-ml.md), [Applications](../../course/applications.md)

## Applications

### Topological Inference for Organoids
H. Yang, B. H. Lee, A. Grapin-Botton, H. A. Harrington et al. · [arXiv:2609.27668](https://arxiv.org/abs/2609.27668) · q-bio.QM · 23 Sep 2026
- **Problem solved:** Physical quantities such as the pressure inside a growing organoid are hard to measure. This paper infers them from images, by comparing simulations and experiments through a descriptor based on the Euler characteristic transform.
- **Why it matters:** It uses topology to connect images to a mechanistic model, without destroying the sample.
- **Course link:** [Applications](../../course/applications.md), [Vectorizations and ML](../../course/vectorizations-and-ml.md)

### Topology-Informed Survival Analysis of Breast Cancer Patients Using the Mapper Algorithm
E. Kibisi, O. Abawonse, D. Woukeng · [arXiv:2607.15022](https://arxiv.org/abs/2607.15022) · q-bio.GN · 16 Jul 2026
- **Problem solved:** It applies Mapper to gene expression data from more than 1,000 breast cancer patients to find groups with different survival, including patients whose outcome does not match their subtype.
- **Why it matters:** It revisits a classic application of Mapper with survival analysis and validation on unseen patients.
- **Course link:** [Mapper](../../course/mapper.md), [Applications](../../course/applications.md)

### Unveiling plastic rearrangements in silica glass through persistent homology
F. Katsuyama, K. Shiraishi, E. Minamitani · [arXiv:2611.26970](https://arxiv.org/abs/2611.26970) · cond-mat.soft · 20 Nov 2026
- **Problem solved:** When glass deforms, atoms rearrange locally, but it is hard to say how the structure changes. This paper links changes in the persistence diagram to individual rings of atoms.
- **Why it matters:** It separates distortion inside the tetrahedra from deformation of the network that connects them, in a single framework.
- **Course link:** [Applications](../../course/applications.md), [Persistence diagrams and barcodes](../../course/persistence-diagrams-and-barcodes.md)

### Constraining reionization with persistent homology: a novel summary statistic for wide-field Lyman-α emitter observations
M. M. Wyatt, N. Triantafyllou, S. R. Furlanetto, H. Umeda et al. · [arXiv:2609.36092](https://arxiv.org/abs/2609.36092) · astro-ph.CO · 28 Sep 2026
- **Problem solved:** It introduces the Betti-0 curve as a summary of how Lyman-α emitting galaxies cluster, and compares it with the standard statistics for constraining reionization.
- **Why it matters:** The curve performs as well as or better than the standard ones and carries complementary information. The Roman telescope forecast in [week 51](2026-W51.md#applications) uses the same statistic.
- **Course link:** [Applications](../../course/applications.md), [Persistent homology](../../course/persistent-homology.md)

### Cutting Bus Service Without Cutting Access: Persistent Homology of Service Deserts and Timetable Reductions
F. Ferracina, A. Nakmura, B. Krishnamoorthy, H. Ando · [arXiv:2611.33659](https://arxiv.org/abs/2611.33659) · stat.AP · 25 Nov 2026
- **Problem solved:** Bus operators in Japan are cutting trips for lack of drivers. This paper uses persistent homology of walking and waiting times to find pockets without service that are surrounded by service, and compares timetable cuts around Tsukuba.
- **Why it matters:** It turns "holes" in coverage into a concrete planning tool, and shows that some cuts could have been made with less harm.
- **Course link:** [Applications](../../course/applications.md), [Persistent homology](../../course/persistent-homology.md)

### Topological summaries of fingerprint ridge patterns carry identity information
C. M. Topaz, N. Arcila-Maya, E. Munch, Z. Stanley et al. · [arXiv:2606.22029](https://arxiv.org/abs/2606.22029) · cs.CV · 20 Jun 2026
- **Problem solved:** Fingerprint matching usually relies on small landmarks found by a long processing pipeline. This paper uses persistent homology of the whole ridge pattern instead.
- **Why it matters:** A trained method reaches an AUC of 0.91 on a standard benchmark. It is a clear example of topological summaries carrying real information, as a complement to existing systems.
- **Course link:** [Applications](../../course/applications.md), [Cubical complexes](../../course/cubical-complexes.md)

## Quantum algorithms

### Average-case hardness of Betti number estimation
S. Strelchuk, S. Subramanian, A. Wesołowski · [arXiv:2609.12777](https://arxiv.org/abs/2609.12777) · quant-ph · 11 Sep 2026
- **Problem solved:** Quantum computers were hoped to give large speedups for Betti numbers. This paper shows that estimating them on random clique complexes is hard on average, assuming the planted clique conjecture, and extends this to quantum algorithms under a new conjecture.
- **Why it matters:** It narrows down where a quantum advantage in TDA could exist.
- **Course link:** [Simplicial homology](../../course/simplicial-homology.md), [Computing persistent homology](../../course/computing-persistence.md)

### Quantum Advantage in Topological Data Analysis via Mayer Homology
N. A. Nghiem, R. Babbush, A. Zalcman, D. W. Berry et al. · [arXiv:2609.28058](https://arxiv.org/abs/2609.28058) · quant-ph · 23 Sep 2026
- **Problem solved:** Quantum speedups for ordinary Betti numbers need these numbers to be exponentially large, which is rare. This paper moves to Mayer homology, a generalization in which large Betti numbers are common, and gives a quantum algorithm for it.
- **Why it matters:** It proposes a more promising target for quantum TDA, with an estimate of the hardware needed. Read it together with the paper above.
- **Course link:** [Simplicial homology](../../course/simplicial-homology.md), [Computing persistent homology](../../course/computing-persistence.md)

---
*Search: arXiv abstracts mentioning persistent homology, topological data analysis, persistence diagrams, modules or barcodes, Mapper, Reeb graphs, merge trees, multiparameter or zigzag persistence, bifiltrations, vineyards, persistence bundles, discrete Morse theory, the Euler characteristic transform, Vietoris–Rips complexes, persistent Laplacians, persistent cohomology, or topological deep learning, submitted 1 Jun – 19 Dec 2026. Missed something? [Suggest a paper](../../../../issues/new?template=suggest-paper.md).*
