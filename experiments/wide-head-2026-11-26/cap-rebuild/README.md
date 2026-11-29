# Cap rebuild on the new head

The crown has broad panels and a straight run from the peak to each rear shoulder. The visor projects farther, pitches forward, and runs into a reseated temple fold. The rear follows the existing oval, with a shallow diagonal overlap. The cap stays detachable on the shared neck slot. This local experiment takes a snapshot of the parallel bare head.

[Four-angle comparison with the exact and approved artwork, public baseline, previous cap on the same head, and hat-off views](comparison.png).

The opposite three-quarter is closer around the leading edge. A dark wedge remains above the temple in the illustrated three-quarter, and a light strip of the head still shows under the side brim. The selected cap keeps the existing continuous turn-in topology with rebuilt outer panels. A separate construction from scratch gave the visor a strong silhouette but produced more visible underside and paper crossings.

- [Interactive comparison viewer](http://127.0.0.1:8000/experiments/wide-head-2026-11-26/cap-rebuild/)
- [Detached cap](detached.png) and [wearing opening from below](opening.png)
- [Hat-off turn](hat-off-turn.mp4)
- [Cap fit](fit-verification.json), [crossings and edge incidence](crossing-verification.json) and [live browser wave](runtime.json)
- [Original artwork](../../../references/original-turnaround.png), [cap construction sheet](../../../references/proposed-wide-head-2026-11-26/cap-fit-model-sheet-2026-11-28.png) and [head source](../../parallel-bare-head/README.md)

The shell has 224 triangles. The browser found zero proper edge-to-face crossings and zero nonmanifold edges. The skull and mitten's oriented bounding box cleared the cap in all 201 sampled wave poses. The live wave completed after two headwear swaps with no measured change to the head transform at either swap. In fixed crops, dark coral pixels fell from 866 to 609 opposite the illustrated side and from 1,793 to 1,664 at the illustrated three-quarter. These measurements include the visible fold in the selected areas.

Serve the repo root with `python3 -m http.server 8000 --bind 127.0.0.1` to view the interactive experiment. See [ASSETS.md](../../../ASSETS.md) for attribution and terms.
