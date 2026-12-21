# Mind map of trends

Every highlighted paper, grouped by theme. It is updated each week. Click through to the [weekly entries](README.md) for the problem each paper solves and why it matters. *Key earlier work* marks landmark papers that the weekly entries build on.

```mermaid
mindmap
  root((Computational topology))
    Multiparameter persistence
      3-parameter persistence for trajectories · W51 2026
      Shared matrix reduction for 1-parameter slices · W51 2026
      Key earlier work
        Carlsson–Zomorodian 2009
        Botnan–Lesnick survey 2022
    Vineyards and parameterized persistence
      Shared matrix reduction for filtration families · W51 2026
      Key earlier work
        Vines and vineyards 2006
        Persistence diagram bundles 2022
        Canopies 2026
    Scalable computation
      Flood complex
        Sharper guarantees · W51 2026
        Random landmarks · W51 2026
      Scalable topological clustering PCSR · W51 2026
    New invariants and theory
      Chromatic persistence six-pack · W51 2026
      RG flow on persistence diagrams · W51 2026
      Signature varieties of persistence paths · W51 2026
    Machine learning
      Topological deep learning foundations book · W51 2026
      Backdoor detection in federated learning · W51 2026
    Applications
      Medical imaging
        Cardiac MRI topological priors · W51 2026
      Cosmology
        Betti curves for reionization · W51 2026
```

## By theme

| Theme | Papers | Course pages |
|---|---|---|
| Multiparameter persistence | [Spatiotemporal trajectories](2026/2026-W51.md#topology-of-spatiotemporal-trajectories), [Shared matrix reduction](2026/2026-W51.md#shared-matrix-reduction-for-filtration-families) | [Multiparameter persistence](../course/multiparameter-persistence.md) |
| Vineyards and parameterized persistence | [Shared matrix reduction](2026/2026-W51.md#shared-matrix-reduction-for-filtration-families) | [Vines and vineyards](../course/vineyards.md), [Canopies and persistence bundles](../course/canopies.md) |
| Scalable computation | [Flood complex guarantees](2026/2026-W51.md#the-flood-complex-sharper-guarantees-and-faster-computation), [Flood with random landmarks](2026/2026-W51.md#homology-inference-via-the-flood-complex-with-random-landmarks), [PCSR clustering](2026/2026-W51.md#scalable-topological-clustering-through-the-lens-of-persistent-distributions) | [Complexes from data](../course/complexes-from-data.md), [Computing persistence](../course/computing-persistence.md) |
| New invariants and theory | [Chromatic six-pack](2026/2026-W51.md#on-the-value-of-chromatic-information-in-persistent-homology), [RG flow](2026/2026-W51.md#renormalization-group-flow-in-persistent-homology), [Signature varieties](2026/2026-W51.md#signature-varieties-of-persistence-paths) | [Persistent homology](../course/persistent-homology.md), [Vectorizations and ML](../course/vectorizations-and-ml.md) |
| Machine learning | [TDL foundations](2026/2026-W51.md#fundamentals-of-topological-deep-learning-domains-operators-and-architectures), [FL backdoor detection](2026/2026-W51.md#federated-learning-backdoor-attack-detection-with-persistence-diagram) | [Vectorizations and ML](../course/vectorizations-and-ml.md) |
| Applications | [Cardiac MRI](2026/2026-W51.md#slice-aware-topological-priors-for-myocardium-segmentation-in-cardiac-mri), [Reionization](2026/2026-W51.md#lyman-α-emitter-clustering-in-3d-during-reionization-forecasts-for-the-roman-space-telescope) | [Applications](../course/applications.md) |

## Key earlier work

- **Multiparameter persistence:** G. Carlsson, A. Zomorodian, "The theory of multidimensional persistence", 2009. M. B. Botnan, M. Lesnick, "An introduction to multiparameter persistence", [arXiv:2203.14289](https://arxiv.org/abs/2203.14289), 2022.
- **Vineyards:** D. Cohen-Steiner, H. Edelsbrunner, D. Morozov, "Vines and vineyards by updating persistence in linear time", SoCG 2006.
- **Persistence bundles:** M. Hickok, "Persistence diagram bundles: a multidimensional generalization of vineyards", [arXiv:2210.05124](https://arxiv.org/abs/2210.05124), 2022.
- **Canopies:** B. Giunti, E. Munch, "Canopies: a generalization of vines and vineyards for parameterized persistence", [arXiv:2606.23859](https://arxiv.org/abs/2606.23859), 2026.
