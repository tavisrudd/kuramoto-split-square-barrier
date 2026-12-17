# The Energy Barrier to Synchrony in a Split Square of Kuramoto Oscillators

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25317096-blue.svg)](https://doi.org/10.5281/zenodo.25317096) · Originally published 2026-12-17 ([10.5281/zenodo.25317097](https://doi.org/10.5281/zenodo.25317097))

Tavis Rudd · December 2026

[Manuscript (PDF)](https://tavisrudd.github.io/kuramoto-split-square-barrier/main.pdf) · [Visual guide (PDF)](https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf) · [TeX source](main.tex) · [Build](#build)

**Does reaching synchrony cost more energy than escaping a stable nonsynchronous state?**

We prove that the two barriers agree to leading order for O’Keeffe’s path-corrected family of seven weighted clusters. Escape here means reaching any state of lower energy.

Let s > 0 be the angular splitting and t ≥ 0 the shortfall in the baseline crossed-link density from its critical value. We determine the leading term of the barrier uniformly in both parameters. It has order s⁶(s + t)² as s + t → 0. At t = 0 the barrier vanishes to eighth order in s.

Allowing a third, stiffer rotation to adjust produces a negative quartic term in the energy of the two soft rotations. Every asymptotically optimal path to either target must pass near one of four limiting saddles in rescaled coordinates.

## Visual companion

[The energy barrier to synchrony](https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf) follows the seven groups of oscillators from the split square to synchrony. Plate 3 shows why every escape path in the limiting model must cross a circle and how a diagonal attains the lower bound. Plate 5 explains the eighth power at t = 0. Section 3 of the manuscript controls the approximation and the continuation to synchrony.

[![Cover. Contours of the reduced potential approach a square inside a circle.](visual_proof/pages/page-1.png)](https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf)

<p>
<a id="proof-thumbnails" name="proof-thumbnails"></a><a name="user-content-proof-thumbnails"></a>
<a href="https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf#page=2"><img src="visual_proof/pages/page-2.png" width="150" alt="Go to proof plate 1"></a>
<a href="https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf#page=3"><img src="visual_proof/pages/page-3.png" width="150" alt="Go to proof plate 2"></a>
<a href="https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf#page=4"><img src="visual_proof/pages/page-4.png" width="150" alt="Go to proof plate 3"></a>
<a href="https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf#page=5"><img src="visual_proof/pages/page-5.png" width="150" alt="Go to proof plate 4"></a>
<a href="https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf#page=6"><img src="visual_proof/pages/page-6.png" width="150" alt="Go to proof plate 5"></a>
</p>

<details>
<summary><strong>Show or hide all 5 plates</strong></summary>

<a id="proof-plate-1" name="proof-plate-1"></a><a name="user-content-proof-plate-1"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 1. Splitting three of four phase groups creates seven clusters.](visual_proof/pages/page-2.png)](https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf#page=2)

<a id="proof-plate-2" name="proof-plate-2"></a><a name="user-content-proof-plate-2"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 2. The product of three rotations lowers the optimized cost by u²v².](visual_proof/pages/page-3.png)](https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf#page=3)

<a id="proof-plate-3" name="proof-plate-3"></a><a name="user-content-proof-plate-3"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 3. Four corners minimize the energy on the circle of squared radius two.](visual_proof/pages/page-4.png)](https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf#page=4)

<a id="proof-plate-4" name="proof-plate-4"></a><a name="user-content-proof-plate-4"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 4. Four saddle directions become six-entry sign partitions keeping the last pair together.](visual_proof/pages/page-5.png)](https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf#page=5)

<a id="proof-plate-5" name="proof-plate-5"></a><a name="user-content-proof-plate-5"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 5. Three shrinking gaps lead to synchrony and each quadratic term has eight powers of s.](visual_proof/pages/page-6.png)](https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf#page=6)

</details>

## Why the two barriers agree

Two collective rotations are much easier than the third. Fixing the third would erase the cubic term that lets the system escape. In the scaled limit, minimizing over that rotation leaves

$$
f(u,v)=1-(1-u^2)(1-v^2).
$$

Every path from the origin to negative energy crosses the circle $u^2+v^2=2$, where $f$ is at least one. The diagonal reaches one at $(1,1)$ and then descends. Every asymptotically optimal path must come close to one of the four passes in the rescaled coordinates. For the seven phases, the proof bounds the energy in the other directions and continues the path to synchrony below the starting energy after the initial descent. The result concerns the weighted branch in [O’Keeffe’s construction](https://arxiv.org/abs/2610.21271v2).

## What skewness measures at the four passes

In the unsplit square, the four changes in successive angular differences sum to zero. With the orientation in Section 2, the skewness of these changes has the same sign as the energy change for small rigid rotations. Splitting the square adds a restoring cost.

The four angular minima of [O’Keeffe’s cubic](https://arxiv.org/abs/2612.02130v1) give the least expensive crossings of the sphere $u^2+v^2+w^2=3$ in the rescaled model. These crossings have the most negative skewness. One difference is −3 and the other three are +1. Any of the four differences can be the exceptional one. In the original angular coordinates, the skewness at the saddles tends to zero as the splitting and density shortfall vanish.

Section 5 gives one explicit orbit of the unsplit square with the inverse-displacement escape time seen in [Townsend, Stillman and Strogatz’s simulations](https://doi.org/10.1063/5.0018322). Its departure direction differs from the direction of extremal skewness. On a general network, the third moment weighted by equilibrium flows describes the cubic energy term. An eight-cycle illustrates the limit of this test. The energy can decrease at fifth order even when the skewness is zero.

Appendix A identifies the four limiting saddles with four nodes of the Segre cubic studied in [A K3 Period for the Density of Sample Skewness at Zero](https://github.com/tavisrudd/skewness-k3). The same four sign partitions label the oscillators on which two binary states agree in [Noise Chooses Six States: Barrierless Switching of Ten Kuramoto Oscillators](https://github.com/tavisrudd/conference-noise-metastability).

## Build

Run `make check` with TeX Live 2025 (full), latexmk and Poppler 26.09.0. Use `make update` to regenerate both PDFs and the plate images. Byte comparisons depend on tool versions.

## AI assistance

This project was developed with extensive assistance from OpenAI Codex and
Anthropic Claude. Under the author's direction, the systems assisted with
proof exploration, literature research, exact computation, verification,
and manuscript drafting and revision. The author checked the resulting
arguments, computations, code, and cited sources, reviewed and edited all
AI-assisted material, and assumes responsibility for all content.

## Citation

Tavis Rudd, *The Energy Barrier to Synchrony in a Split Square of Kuramoto Oscillators*, December 2026, DOI [10.5281/zenodo.25317096](https://doi.org/10.5281/zenodo.25317096).

## License

Creative Commons Attribution 4.0 International. [License text](LICENSE)
