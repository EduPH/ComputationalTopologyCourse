# Course

This course is a set of independent topic pages, not a sequence of lectures. Every page lists its prerequisites and links to related pages, so you can start wherever you like.

## What the course is for

By the end of the core pages you should be able to take a dataset (a point cloud, an image, a time series), build a filtration on it, compute its persistent homology with standard software, read the result, and judge how far it can be trusted. The later pages then show how these results feed statistics and machine learning, and where current research is heading.

The course is organised in five areas:

| Area | Question it answers | Pages |
|---|---|---|
| **Foundations** | How do we store a shape and count its holes? | [Simplicial complexes](simplicial-complexes.md), [Simplicial homology](simplicial-homology.md), [Cubical complexes](cubical-complexes.md), [Filtrations](filtrations.md) |
| **Persistence** | How do we measure shape across all scales, and why can we trust it? | [Persistent homology](persistent-homology.md), [Diagrams and barcodes](persistence-diagrams-and-barcodes.md), [Computing persistence](computing-persistence.md), [Stability and distances](stability-and-distances.md) |
| **Data and tools** | How do we get from raw data to a complex, and keep it small? | [Complexes from data](complexes-from-data.md), [Mapper](mapper.md), [Discrete Morse theory](discrete-morse-theory.md) |
| **Learning and applications** | How are the results used? | [Vectorizations and machine learning](vectorizations-and-ml.md), [Applications](applications.md) |
| **Research frontier** | What happens beyond a single filtration? | [Multiparameter persistence](multiparameter-persistence.md), [Vines and vineyards](vineyards.md), [Canopies and persistence bundles](canopies.md) |

## How to study with these pages

Every page has the same structure, and each part has a purpose:

1. **Summary**: what the topic is, in a few sentences.
2. **Learning goals**: where the page fits in the course, and what you should be able to do afterwards. Use the list to decide whether you need the page, and to test yourself at the end.
3. **Content**: definitions and results, each followed by intuition or a small example. A short list of common pitfalls closes the section.
4. **Example**: a short Python program you can run and modify. All examples were run with the libraries in the [software catalogue](../software/README.md).
5. **Key takeaways**: the three or four ideas to remember.
6. **Exercises**: first by hand, then with code. They follow the learning goals.
7. **Related pages** and **References**: where to go next.

Two devices tie the pages together:

- **A running example.** A noisy sample of a circle appears on most pages. You will see its complex being built, its one loop appear as a long bar, the bar survive noise, and the same loop reappear in Mapper, in a vectorization and in a vineyard. Seeing one dataset through every tool is the quickest way to understand what each tool adds.
- **Common notation.** Symbols and conventions are collected on the [Notation and conventions](notation.md) page. Consult it whenever two pages, or two programs, seem to disagree.

Levels: *introductory* pages need only the [general prerequisites](../README.md#prerequisites); *intermediate* pages assume [persistent homology](persistent-homology.md); *advanced* pages are close to current research and are less settled.

## All topics

| Topic | Level | Prerequisites | Status |
|---|---|---|---|
| [Simplicial complexes](simplicial-complexes.md) | introductory | — | draft |
| [Simplicial homology over a field](simplicial-homology.md) | introductory | [Simplicial complexes](simplicial-complexes.md) | draft |
| [Cubical complexes](cubical-complexes.md) | introductory | [Simplicial complexes](simplicial-complexes.md) | draft |
| [Filtrations](filtrations.md) | introductory | [Simplicial complexes](simplicial-complexes.md), [Simplicial homology over a field](simplicial-homology.md) | draft |
| [Persistent homology](persistent-homology.md) | introductory | [Filtrations](filtrations.md), [Simplicial homology over a field](simplicial-homology.md) | draft |
| [Persistence diagrams and barcodes](persistence-diagrams-and-barcodes.md) | introductory | [Persistent homology](persistent-homology.md) | draft |
| [Computing persistent homology](computing-persistence.md) | intermediate | [Persistent homology](persistent-homology.md) | draft |
| [Stability and distances between diagrams](stability-and-distances.md) | intermediate | [Persistence diagrams and barcodes](persistence-diagrams-and-barcodes.md) | draft |
| [Complexes from data: Vietoris–Rips, Čech and alpha](complexes-from-data.md) | introductory | [Simplicial complexes](simplicial-complexes.md), [Filtrations](filtrations.md) | draft |
| [Mapper](mapper.md) | introductory | [Simplicial complexes](simplicial-complexes.md) | draft |
| [Discrete Morse theory](discrete-morse-theory.md) | intermediate | [Simplicial homology over a field](simplicial-homology.md) | draft |
| [Multiparameter persistence](multiparameter-persistence.md) | advanced | [Persistent homology](persistent-homology.md), [Filtrations](filtrations.md) | draft |
| [Vines and vineyards](vineyards.md) | intermediate | [Persistent homology](persistent-homology.md), [Computing persistent homology](computing-persistence.md), [Stability and distances between diagrams](stability-and-distances.md) | draft |
| [Canopies and persistence bundles](canopies.md) | advanced | [Vines and vineyards](vineyards.md) | draft |
| [Vectorizations and machine learning](vectorizations-and-ml.md) | intermediate | [Persistence diagrams and barcodes](persistence-diagrams-and-barcodes.md), [Stability and distances between diagrams](stability-and-distances.md) | draft |
| [Applications](applications.md) | introductory | [Persistent homology](persistent-homology.md) | draft |

## Map of topics

```mermaid
graph LR
  SC[Simplicial complexes] --> SH[Simplicial homology]
  SC --> CC[Cubical complexes]
  SC --> MA[Mapper]
  SC --> CD[Complexes from data]
  SH --> FI[Filtrations]
  SC --> FI
  FI --> CD
  FI --> PH[Persistent homology]
  SH --> PH
  PH --> PD[Diagrams and barcodes]
  PH --> CP[Computing persistence]
  SH --> DM[Discrete Morse theory]
  PD --> ST[Stability and distances]
  PD --> VM[Vectorizations and ML]
  ST --> VM
  PH --> AP[Applications]
  PH --> MP[Multiparameter persistence]
  CP --> VY[Vines and vineyards]
  ST --> VY
  VY --> CA[Canopies and persistence bundles]
  MP -.- CA
```

## Suggested reading paths

**First time here.** [Simplicial complexes](simplicial-complexes.md) → [Simplicial homology](simplicial-homology.md) → [Filtrations](filtrations.md) → [Persistent homology](persistent-homology.md) → [Persistence diagrams and barcodes](persistence-diagrams-and-barcodes.md).

**I want to analyse a point cloud.** [Complexes from data](complexes-from-data.md) → [Persistent homology](persistent-homology.md) → [Persistence diagrams and barcodes](persistence-diagrams-and-barcodes.md) → [Software](../software/README.md).

**I want to use TDA in machine learning.** [Persistence diagrams and barcodes](persistence-diagrams-and-barcodes.md) → [Stability and distances](stability-and-distances.md) → [Vectorizations and machine learning](vectorizations-and-ml.md).

**I want to explore a dataset visually.** [Simplicial complexes](simplicial-complexes.md) → [Mapper](mapper.md).

**I work with images.** [Cubical complexes](cubical-complexes.md) → [Filtrations](filtrations.md) → [Persistent homology](persistent-homology.md).

**Beyond one parameter (research frontier).** [Persistent homology](persistent-homology.md) → [Vines and vineyards](vineyards.md) → [Canopies and persistence bundles](canopies.md), and [Multiparameter persistence](multiparameter-persistence.md).

**I care about algorithms.** [Simplicial homology](simplicial-homology.md) → [Computing persistent homology](computing-persistence.md) → [Discrete Morse theory](discrete-morse-theory.md).

## Textbooks and surveys

- H. Edelsbrunner, J. Harer, *Computational Topology: An Introduction*, AMS, 2010.
- T. K. Dey, Y. Wang, *Computational Topology for Data Analysis*, Cambridge University Press, 2022.
- S. Oudot, *Persistence Theory: From Quiver Representations to Data Analysis*, AMS, 2015.
- M. B. Botnan, M. Lesnick, "An introduction to multiparameter persistence", arXiv:2203.14289, 2022.
- G. Carlsson, "Topology and data", *Bull. AMS* 46(2), 2009.
- R. Ghrist, "Barcodes: the persistent topology of data", *Bull. AMS* 45(1), 2008.
- F. Chazal, B. Michel, "An introduction to topological data analysis: fundamental and practical aspects for data scientists", *Frontiers in AI* 4, 2021.
- N. Otter et al., "A roadmap for the computation of persistent homology", *EPJ Data Science* 6, 2017.
