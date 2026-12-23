# Mind map of trends

Every highlighted paper, grouped by theme. It is updated each week. Click through to the [weekly entries](README.md) for the problem each paper solves and why it matters. *Key earlier work* marks landmark papers that the weekly entries build on.

```mermaid
mindmap
  root((Computational topology))
    Multiparameter persistence
      Degree-Rips made smaller · W52 2026
      Norms and image morphology · W52 2026
      Boundary invariant · W52 2026
      Sublevel Flood bifiltration · Oct 2026
      3-parameter presentations · Dec 2026
      Faster module decomposition · Nov 2026
      Inference with degree-Čech · Nov 2026
      Landscape intervals · Oct 2026
      COMPLEX embedding · Sep 2026
      3-parameter persistence for trajectories · W51 2026
      Shared matrix reduction for 1-parameter slices · W51 2026
      Key earlier work
        Carlsson–Zomorodian 2009
        Botnan–Lesnick survey 2022
    Vineyards and parameterized persistence
      Source of monodromy · Jul 2026
      Reidemeister moves · Nov 2026
      Vineyards have vines · Oct 2026
      Bouquet vineyard viewers · Dec 2026
      Morse updates for vineyards · Sep 2026
      Vineyards for the Ohio overdose epidemic · Jul 2026
      Shared matrix reduction for filtration families · W51 2026
      Key earlier work
        Vines and vineyards 2006
        Persistence diagram bundles 2022
        Canopies 2026
    Scalable computation
      RedZeD algorithm · Jun 2026
      Veločech for Čech persistence · Dec 2026
      TopoGPU for images · Oct 2026
      Sparse cubical complexes · Sep 2026
      Zigzag for binary video · Jun 2026
      Combinatorial sparsification · Dec 2026
      Lower bounds for Rips approximation · Jul 2026
      Worst case for Rips reduction · Dec 2026
      Integral persistence · Nov 2026
      Full Flood complexes · Dec 2026
      Flood complex
        Sharper guarantees · W51 2026
        Random landmarks · W51 2026
      Scalable topological clustering PCSR · W51 2026
    New invariants and theory
      Bottleneck distance explained · W52 2026
      Book on persistence and equivariance · Jun 2026
      Isometry theorem by matrix reduction · Aug 2026
      Interpretable circular coordinates · Jul 2026
      Morse height · Dec 2026
      Where diagrams differ · Oct 2026
      Persistence and imputed data · Dec 2026
      Chromatic persistence six-pack · W51 2026
      RG flow on persistence diagrams · W51 2026
      Signature varieties of persistence paths · W51 2026
    Machine learning
      Persistence positional encoding · Oct 2026
      Encoding the ECT · Jun 2026
      Differentiable zigzag · Sep 2026
      TDL Challenge 2026 · Nov 2026
      TopoExplorer · Aug 2026
      CodeTD for code LLMs · Sep 2026
      Topology of LLM fine-tuning · Jun 2026
      Topological deep learning foundations book · W51 2026
      Backdoor detection in federated learning · W51 2026
    Applications
      Pancreatic organoids · Sep 2026
      Mapper and breast cancer survival · Jul 2026
      Rearrangements in silica glass · Nov 2026
      Reionization with Betti-0 curves · Sep 2026
      Bus service deserts · Nov 2026
      Fingerprints · Jun 2026
      Medical imaging
        Cardiac MRI topological priors · W51 2026
      Cosmology
        Betti curves for reionization · W51 2026
    Mapper and Reeb graphs
      Comparing Mapper graphs · Dec 2026
      Evaluating Mapper · Jun 2026
      Inverse Mapper problem · Oct 2026
      Adaptive Mapper · Jun 2026
      Reeb transform · Oct 2026
    Quantum algorithms
      Hardness of Betti numbers · Sep 2026
      Quantum Mayer homology · Sep 2026
```

## By theme

| Theme | Papers | Course pages |
|---|---|---|
| Multiparameter persistence | [Degree-Rips made smaller](2026/2026-W52.md#compressed-and-approximate-degree-rips-bifiltrations), [Norms and image morphology](2026/2026-W52.md#norms-on-multiparameter-persistence-modules-with-applications-to-morphological-image-analysis), [Boundary invariant](2026/2026-W52.md#boundary-invariant-for-two-parameter-persistence-and-the-kissing-phenomenon), [Sublevel Flood bifiltration](2026/2026-catch-up.md#the-sublevel-flood-bifiltration-towards-scalable-2-parameter-persistent-homology), [3-parameter presentations](2026/2026-catch-up.md#computing-homology-presentations-from-3-parameter-filtrations-efficiently), [Faster module decomposition](2026/2026-catch-up.md#decomposing-persistence-modules-efficiently-in-theory-and-practice), [Inference with degree-Čech](2026/2026-catch-up.md#topological-inference-for-degree-cech-complexes), [Landscape intervals](2026/2026-catch-up.md#landscape-intervals-a-geometric-framework-for-multiparameter-persistence-landscapes), [COMPLEX embedding](2026/2026-catch-up.md#complex-a-closed-form-certified-embedding-of-multiparameter-persistence-modules), [Spatiotemporal trajectories](2026/2026-W51.md#topology-of-spatiotemporal-trajectories), [Shared matrix reduction](2026/2026-W51.md#shared-matrix-reduction-for-filtration-families) | [Multiparameter persistence](../course/multiparameter-persistence.md) |
| Vineyards and parameterized persistence | [Source of monodromy](2026/2026-catch-up.md#the-singular-source-of-vineyard-monodromy), [Reidemeister moves](2026/2026-catch-up.md#a-reidemeister-type-theorem-for-vineyards), [Vineyards have vines](2026/2026-catch-up.md#real-tree-vineyards-have-vines), [Bouquet vineyard viewers](2026/2026-catch-up.md#visualising-persistence-transforms-and-bifurcation-sets-bouquet2d-and-bouquetpht), [Morse updates for vineyards](2026/2026-catch-up.md#updating-a-discrete-morse-vector-field-for-a-lower-star-filtration-vineyard), [Vineyards for the Ohio overdose epidemic](2026/2026-catch-up.md#visualizing-local-maxima-of-the-ohio-overdose-epidemic-with-vineyards), [Shared matrix reduction](2026/2026-W51.md#shared-matrix-reduction-for-filtration-families) | [Vines and vineyards](../course/vineyards.md), [Canopies and persistence bundles](../course/canopies.md) |
| Scalable computation | [RedZeD algorithm](2026/2026-catch-up.md#redzed-computing-persistent-homology-by-reduction-to-zero-differentials), [Veločech for Čech persistence](2026/2026-catch-up.md#veločech-fast-computation-of-čech-persistent-homology-in-high-dimension), [TopoGPU for images](2026/2026-catch-up.md#gpu-accelerated-computation-of-persistent-homology-for-topological-analysis-of-image-data), [Sparse cubical complexes](2026/2026-catch-up.md#sparse-cubical-complexes-for-efficient-topology-preservation-in-image-data), [Zigzag for binary video](2026/2026-catch-up.md#from-frames-to-features-scalable-zigzag-persistence-for-binary-video), [Combinatorial sparsification](2026/2026-catch-up.md#combinatorial-sparsification-of-vietoris-rips-filtrations), [Lower bounds for Rips approximation](2026/2026-catch-up.md#lower-bounds-for-approximating-the-vietoris-rips-filtration), [Worst case for Rips reduction](2026/2026-catch-up.md#realizing-the-worst-case-complexity-for-barcode-reduction-of-vietoris-rips-filtrations), [Integral persistence](2026/2026-catch-up.md#computing-integral-persistence-efficiently), [Full Flood complexes](2026/2026-catch-up.md#persistent-homology-of-full-flood-complexes), [Flood complex guarantees](2026/2026-W51.md#the-flood-complex-sharper-guarantees-and-faster-computation), [Flood with random landmarks](2026/2026-W51.md#homology-inference-via-the-flood-complex-with-random-landmarks), [PCSR clustering](2026/2026-W51.md#scalable-topological-clustering-through-the-lens-of-persistent-distributions) | [Complexes from data](../course/complexes-from-data.md), [Computing persistence](../course/computing-persistence.md) |
| New invariants and theory | [Bottleneck distance explained](2026/2026-W52.md#the-bottleneck-distance-clarifications-examples-and-limitations), [Book on persistence and equivariance](2026/2026-catch-up.md#persistent-homology-and-equivariance-in-data-analysis-a-topological-introduction), [Isometry theorem by matrix reduction](2026/2026-catch-up.md#matrix-algebra-for-persistence-modules-yields-a-proof-of-the-isometry-theorem), [Interpretable circular coordinates](2026/2026-catch-up.md#selecting-interpretable-circular-coordinates-from-data), [Morse height](2026/2026-catch-up.md#how-far-is-a-complex-from-admitting-a-perfect-discrete-morse-function), [Where diagrams differ](2026/2026-catch-up.md#where-do-two-populations-of-persistence-diagrams-differ-calibrated-local-inference-at-a-fixed-budget), [Persistence and imputed data](2026/2026-catch-up.md#the-robustness-of-persistent-homology-under-imputation-induced-perturbations), [Chromatic six-pack](2026/2026-W51.md#on-the-value-of-chromatic-information-in-persistent-homology), [RG flow](2026/2026-W51.md#renormalization-group-flow-in-persistent-homology), [Signature varieties](2026/2026-W51.md#signature-varieties-of-persistence-paths) | [Persistent homology](../course/persistent-homology.md), [Vectorizations and ML](../course/vectorizations-and-ml.md) |
| Machine learning | [Persistence positional encoding](2026/2026-catch-up.md#persistence-positional-encoding-a-minimal-transformer-recipe-for-persistence-diagrams), [Encoding the ECT](2026/2026-catch-up.md#encoding-the-euler-characteristic-transform), [Differentiable zigzag](2026/2026-catch-up.md#a-differentiability-framework-for-zigzag-persistent-homology-via-linear-interpolation), [TDL Challenge 2026](2026/2026-catch-up.md#topological-deep-learning-challenge-2026-bridging-the-gap), [TopoExplorer](2026/2026-catch-up.md#look-before-you-lift-visual-and-quantitative-diagnostics-for-topological-deep-learning), [CodeTD for code LLMs](2026/2026-catch-up.md#codetd-topology-of-attention-detects-hallucinations-in-code-llms), [Topology of LLM fine-tuning](2026/2026-catch-up.md#tracking-representation-dynamics-in-large-language-models-with-persistent-homology), [TDL foundations](2026/2026-W51.md#fundamentals-of-topological-deep-learning-domains-operators-and-architectures), [FL backdoor detection](2026/2026-W51.md#federated-learning-backdoor-attack-detection-with-persistence-diagram) | [Vectorizations and ML](../course/vectorizations-and-ml.md) |
| Applications | [Pancreatic organoids](2026/2026-catch-up.md#topological-inference-for-organoids), [Mapper and breast cancer survival](2026/2026-catch-up.md#topology-informed-survival-analysis-of-breast-cancer-patients-using-the-mapper-algorithm), [Rearrangements in silica glass](2026/2026-catch-up.md#unveiling-plastic-rearrangements-in-silica-glass-through-persistent-homology), [Reionization with Betti-0 curves](2026/2026-catch-up.md#constraining-reionization-with-persistent-homology-a-novel-summary-statistic-for-wide-field-lyman-α-emitter-observations), [Bus service deserts](2026/2026-catch-up.md#cutting-bus-service-without-cutting-access-persistent-homology-of-service-deserts-and-timetable-reductions), [Fingerprints](2026/2026-catch-up.md#topological-summaries-of-fingerprint-ridge-patterns-carry-identity-information), [Cardiac MRI](2026/2026-W51.md#slice-aware-topological-priors-for-myocardium-segmentation-in-cardiac-mri), [Reionization](2026/2026-W51.md#lyman-α-emitter-clustering-in-3d-during-reionization-forecasts-for-the-roman-space-telescope) | [Applications](../course/applications.md) |
| Mapper and Reeb graphs | [Comparing Mapper graphs](2026/2026-catch-up.md#constructing-functional-distortion-maps-from-mapper-graph-interleavings), [Evaluating Mapper](2026/2026-catch-up.md#a-three-axis-evaluation-framework-for-mapper-algorithms), [Inverse Mapper problem](2026/2026-catch-up.md#the-inverse-mapper-problem-for-two-dimensional-data), [Adaptive Mapper](2026/2026-catch-up.md#homology-preserving-dimensionality-reduction-via-adaptive-mapper-and-landmark-isomap), [Reeb transform](2026/2026-catch-up.md#the-reeb-transform) | [Mapper](../course/mapper.md) |
| Quantum algorithms | [Hardness of Betti numbers](2026/2026-catch-up.md#average-case-hardness-of-betti-number-estimation), [Quantum Mayer homology](2026/2026-catch-up.md#quantum-advantage-in-topological-data-analysis-via-mayer-homology) | [Simplicial homology](../course/simplicial-homology.md), [Computing persistence](../course/computing-persistence.md) |

## Key earlier work

- **Multiparameter persistence:** G. Carlsson, A. Zomorodian, "The theory of multidimensional persistence", 2009. M. B. Botnan, M. Lesnick, "An introduction to multiparameter persistence", [arXiv:2203.14289](https://arxiv.org/abs/2203.14289), 2022.
- **Vineyards:** D. Cohen-Steiner, H. Edelsbrunner, D. Morozov, "Vines and vineyards by updating persistence in linear time", SoCG 2006.
- **Persistence bundles:** M. Hickok, "Persistence diagram bundles: a multidimensional generalization of vineyards", [arXiv:2210.05124](https://arxiv.org/abs/2210.05124), 2022.
- **Canopies:** B. Giunti, E. Munch, "Canopies: a generalization of vines and vineyards for parameterized persistence", [arXiv:2606.23859](https://arxiv.org/abs/2606.23859), 2026.
