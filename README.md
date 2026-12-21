# Computational Topology: an open, modular course

A living, wiki-style introduction to **computational topology** and **applied algebraic topology** (often called Topological Data Analysis, or TDA).

> **About this repository.** The content was generated with AI assistance. It will be checked and updated manually, little by little, so please read it critically and [report anything that looks wrong](../../issues/new/choose). The goal is a living repository that grows with the needs of the community and is useful to anyone interested in the field.

🌐 **Read it on the website:** <https://eduph.github.io/ComputationalTopologyCourse/>. The site shows these same pages in a clean reading layout, with rendered math, light and dark mode and navigation, and includes an [interactive 3D map](https://eduph.github.io/ComputationalTopologyCourse/map/) of the course.

There is no fixed syllabus or timeline. Every page is self-contained, lists its prerequisites, and links to related pages, so you can enter wherever your interest takes you.

## Start here

| I want to… | Go to |
|---|---|
| **Learn** the ideas from the ground up | [Course](https://eduph.github.io/ComputationalTopologyCourse/?p=course/README.md) |
| **Use** TDA software in my own work | [Software](https://eduph.github.io/ComputationalTopologyCourse/?p=software/README.md) |
| **Follow** recent papers and trends | [Literature](https://eduph.github.io/ComputationalTopologyCourse/?p=literature/README.md) |
| **Explore** everything as an interactive 3D map | [Course map](https://eduph.github.io/ComputationalTopologyCourse/map/) ([how it works](map/README.md)) |

## Prerequisites

We assume:

- **Linear algebra**: vector spaces, matrices, rank, kernels and images.
- **Basic topology**: topological spaces, continuity, homeomorphism, connectedness.
- **Python**: enough to run a script or a notebook and install packages.

Anything beyond that is introduced on the page that needs it.

## How this repository is organized

```
course/       Topic pages (concepts, examples, exercises)
software/     Catalogue of TDA libraries and tools
literature/   Regular updates on new papers and trends
map/          Interactive 3D map of the course, built from these files
site/         Reading view of the website (styles and scripts); index.html loads it
_templates/   Templates used to write new pages
```

Every course page follows the same template ([`_templates/topic-page.md`](_templates/topic-page.md)): prerequisites, summary, learning goals, content with common pitfalls, a runnable example, key takeaways, exercises, related pages and references. See [how to study with these pages](course/README.md#how-to-study-with-these-pages).

## Give feedback

This project is maintained by its author, but feedback is very welcome. Please [open an issue](../../issues/new/choose) to:

- suggest a new topic or improvement,
- report a mistake,
- propose a software tool for the catalogue,
- point to a paper worth highlighting.

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.
