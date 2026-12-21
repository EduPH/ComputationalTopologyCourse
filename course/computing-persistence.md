# Computing persistent homology

> **Prerequisites:** [Persistent homology](persistent-homology.md)  
> **Level:** intermediate  
> **Status:** stub

## Summary

The standard algorithm reduces the boundary matrix of a filtered complex by column operations and reads off birth–death pairs. Modern software adds clearing, cohomology and other optimizations to scale to large data.

## Content

*To be written. Planned sections:*

- The boundary matrix of a filtration
- Standard column reduction
- Pairing and reading off the barcode
- Optimizations: clearing, twist, cohomology, apparent pairs
- Complexity and what limits scale in practice

## Example

*To be written.*

## Exercises

*To be written.*

## Related pages

- [Software catalogue](../software/README.md): libraries that implement these algorithms
- [Discrete Morse theory](discrete-morse-theory.md): shrinking complexes before computing
- [Vines and vineyards](vineyards.md): updating persistence as the filtration changes

## References

- A. Zomorodian, G. Carlsson, "Computing persistent homology", *Discrete Comput. Geom.* 33, 2005.
- H. Edelsbrunner, J. Harer, *Computational Topology: An Introduction*, AMS, 2010.
- N. Otter et al., "A roadmap for the computation of persistent homology", *EPJ Data Science* 6, 2017.
- U. Bauer, "Ripser: efficient computation of Vietoris–Rips persistence barcodes", *J. Appl. Comput. Topol.* 5, 2021.
