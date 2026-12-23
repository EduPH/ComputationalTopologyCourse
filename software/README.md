# Software

A catalogue of libraries and tools for computational topology.

**Interactive version:** [`tools.csv`](tools.csv) holds the same data. GitHub shows it as a table you can search and filter, so use it to find tools by language, task or license.

> Release dates were checked against PyPI, CRAN and project sites on 2026-12-21. "not verified" means the date still needs checking at the source. Spotted something outdated, or a missing tool? [Propose software](../../../issues/new?template=propose-software.md).

## Where to start

| If you want to… | Try |
|---|---|
| Compute persistence on a point cloud in Python | [ripser.py](https://ripser.scikit-tda.org) + [persim](https://persim.scikit-tda.org), or [GUDHI](https://gudhi.inria.fr) |
| Use one library that does almost everything | [GUDHI](https://gudhi.inria.fr) |
| Work with images or 3D volumes | [CubicalRipser](https://github.com/shizuo-kaji/CubicalRipser), GUDHI cubical complexes |
| Explore a dataset with Mapper | [KeplerMapper](https://kepler-mapper.scikit-tda.org), GUDHI |
| Put topology into a deep learning model | [torch-topological](https://github.com/aidos-lab/pytorch-topological), [Oineus](https://github.com/anigmetov/oineus) |
| Use a scikit-learn style pipeline | [giotto-tda](https://github.com/giotto-ai/giotto-tda) |
| Go beyond one parameter (multiparameter persistence) | [multipers](https://github.com/DavidLapous/multipers), [RIVET](https://github.com/rivetTDA/rivet), [MPIntInv](https://github.com/Enhao-Liu/MPIntInv) |
| Track persistence as a filtration changes (vineyards) | [Dionysus 2](https://mrzv.org/software/dionysus2/) |
| Follow features over a parameter space (canopies) | [canopies](https://github.com/EduPH/Canopies) |
| Check whether the barcode depends on the coefficient field | [Perseus](https://people.maths.ox.ac.uk/nanda/perseus/) |
| Work in R | [TDA](https://cran.r-project.org/package=TDA), [TDAstats](https://cran.r-project.org/package=TDAstats) |
| Work in Julia | [Ripserer.jl](https://github.com/mtsch/Ripserer.jl) |
| Analyse scalar fields and simulations | [Topology ToolKit](https://topology-tool-kit.github.io) |

## Catalogue

| Tool | Language | Interface | Computes | License | Latest release | Notes |
|---|---|---|---|---|---|---|
| [GUDHI](https://gudhi.inria.fr) | C++ | Python | PH; Rips, alpha, Čech, witness, cubical complexes; Mapper; bottleneck/Wasserstein; representations | MIT (some modules GPL-3.0) | 3.13.0 (2026-07) | Most complete general-purpose library. |
| [Ripser](https://github.com/Ripser/ripser) | C++ | CLI | Vietoris–Rips PH, very fast | MIT | not verified | Reference implementation of fast Rips persistence. |
| [ripser.py](https://ripser.scikit-tda.org) | Python (C++ core) | Python | Vietoris–Rips PH, cocycles | MIT | 0.7.1 (2026-12) | Part of scikit-tda; easiest way to start in Python. |
| [persim](https://persim.scikit-tda.org) | Python | Python | Diagram distances, persistence images, landscapes, plotting | MIT | 0.4.3 (2026-12) | Part of scikit-tda. |
| [KeplerMapper](https://kepler-mapper.scikit-tda.org) | Python | Python | Mapper, interactive HTML visualizations | MIT | 2.1.0 (2024-07) | Part of scikit-tda. |
| [giotto-tda](https://github.com/giotto-ai/giotto-tda) | Python (C++ core) | Python | PH, Mapper, vectorizations; scikit-learn API | AGPL-3.0 | 0.6.2 (2024-05) | No release since 2024. |
| [giotto-ph](https://github.com/giotto-ai/giotto-ph) | Python (C++ core) | Python | Multicore Vietoris–Rips PH | AGPL-3.0 | 0.2.4 (2024-05) | Backend of giotto-tda. |
| [Dionysus 2](https://mrzv.org/software/dionysus2/) | C++ | Python | PH, zigzag, cohomology, vineyards | BSD-3-Clause-LBNL | 2.2.3 (2026-06) | Good for less common variants (zigzag). |
| [Oineus](https://github.com/anigmetov/oineus) | C++ | Python | PH, parallel reduction, differentiable persistence | BSD | 0.9.39 (2026-10) | Actively developed. |
| [PHAT](https://bitbucket.org/phat-code/phat) | C++ | Python | Boundary matrix reduction algorithms | LGPL | 1.5.0 (2017-01) | Mature, no recent releases. |
| [Perseus (perseus-tda)](https://people.maths.ox.ac.uk/nanda/perseus/) | C++ | Python, CLI | PH over Q with certified list of primes where the barcode differs, or over any prime field; Rips, cubical, simplicial input; integral homology and torsion; magnitude homology | MIT | 6.1.0 (2026-11) | Uses discrete Morse theory; `pip install perseus-tda`. |
| [CubicalRipser](https://github.com/shizuo-kaji/CubicalRipser) | C++ | Python (cripser) | Cubical PH for 2D/3D/4D images | LGPL-3.0 | 0.1.0 (2026-12) | For image and volume data. |
| [HomCloud](https://homcloud.dev) | Python/C++ | Python | PH, inverse analysis (optimal cycles), cubical and alpha | GPL-3.0 | 5.5.0 (2026-11) | Popular in materials science. |
| [teaspoon](https://github.com/TeaspoonTDA/teaspoon) | Python | Python | TDA for time series and signals | see repository | 1.6.3 (2026-11) | Time-series focus. |
| [torch-topological](https://github.com/aidos-lab/pytorch-topological) | Python | Python (PyTorch) | Topological layers and losses for deep learning | BSD-3-Clause | 0.1.9 (2025-10) | Differentiable TDA in PyTorch. |
| [Ripser++](https://github.com/simonzhang00/ripser-plusplus) | CUDA/C++ | Python | GPU-accelerated Vietoris–Rips PH | MIT | 1.1.2 (2021-05) | No release since 2021. |
| [multipers](https://github.com/DavidLapous/multipers) | Python (C++ core) | Python | Multiparameter persistence: signed barcodes, slicing, Hilbert functions, vectorizations, differentiable layers | GPL-3.0 | 2.7.2 (2026-12) | Main Python library for multiparameter persistence; builds on GUDHI. |
| [RIVET](https://github.com/rivetTDA/rivet) | C++ | GUI, CLI | 2-parameter persistence: fibered barcodes, Hilbert function, minimal presentations, interactive visualization | see repository | not verified | Reference tool for exploring 2-parameter modules. |
| [MPIntInv](https://github.com/Enhao-Liu/MPIntInv) | Python | Python scripts, Jupyter notebooks | Interval-based invariants of multiparameter persistence: interval multiplicities, interval ranks, signed interval multiplicities; 2-parameter bifiltrations on finite grids | MIT | no tagged release | Follows Asashiba–Liu and Asashiba–Gauthier–Liu; used from a clone of the repository. |
| [canopies](https://github.com/EduPH/Canopies) | Python | Python | Augmented canopies for 1-parameter fibered filtrations: exact detection of non-Hausdorff points, feature trajectories, 3D vineyard plots | MIT | 0.1.1 (2026-11) | Exact rational arithmetic; core has no dependencies. Cite via doi:10.5281/zenodo.24368500. |
| [Ripserer.jl](https://github.com/mtsch/Ripserer.jl) | Julia | Julia | Rips, cubical, alpha PH; representatives; plotting | see repository | not verified | Main Julia option. |
| [TDA (R)](https://cran.r-project.org/package=TDA) | R (C++ core) | R | PH via GUDHI/Dionysus/PHAT; landscapes; confidence sets | GPL-3.0 | 1.9.4.1 (2026-12) | Statistics-oriented. |
| [TDAstats](https://cran.r-project.org/package=TDAstats) | R (C++ core) | R | Rips PH via Ripser; plotting; hypothesis tests | GPL-3.0 | 0.4.2 (2026-02) | Lightweight R pipeline. |
| [Topology ToolKit (TTK)](https://topology-tool-kit.github.io) | C++ | ParaView, Python, VTK | Scalar field topology: Morse–Smale complexes, contour trees, PH | BSD | 1.4.0 | Scientific visualization focus. |

## Related course pages

- [Computing persistent homology](../course/computing-persistence.md): the algorithms these libraries implement.
- [Complexes from data](../course/complexes-from-data.md): which complex to build for your data.
- [Vectorizations and machine learning](../course/vectorizations-and-ml.md): turning diagrams into features.
- [Multiparameter persistence](../course/multiparameter-persistence.md) and [Vines and vineyards](../course/vineyards.md): beyond a single filtration.

## Further reading

- N. Otter et al., "A roadmap for the computation of persistent homology", *EPJ Data Science* 6, 2017. It benchmarks several of these libraries.
