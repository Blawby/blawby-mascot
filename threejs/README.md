# Three.js paper mascot

Run `python3 -m http.server 8000` from the repository root, then open
`http://localhost:8000/threejs/`. The viewer uses pinned Three.js 0.170.0 and
SVGLoader from jsDelivr and the canonical shield in `references/`.

The viewer opens on the hero artwork angle. Hero, illustrated side, and rear
presets load their matching original crops. Orbit and full-character inspection
use the full canvas. Head framing keeps the cap in view during inspection.

To export the same viewer as a single HTML file:

```sh
python3 threejs/export-preview.py /path/to/mascot-preview.html
```

The export embeds the artwork, shield, and styles. Three.js loads from the
pinned CDN.

## Current model

The coral cap is the [landmark cap](../experiments/wide-head-2026-11-26/plane-cap/README.md):
each hem edge is tangent to the head, so the cap sits snug all the way round, and a
short wall rises from each hem corner to a roof peaked forward over the near cheek.
The front edge runs from the brow corner to the brim tip, with a flap hanging beside
the face. The convex head, 20-bone skeleton, separate coat and wave are unchanged, and
the cap still comes off and goes back on mid-wave.

[Earlier public artwork comparison](renders/rebuilt-art-comparison.jpg) and
[earlier orbit views](renders/rebuilt-orbit.jpg) preserve the public baseline.
The [current comparison](../experiments/wide-head-2026-11-26/plane-cap/comparison.png)
and [mid-wave views](../experiments/wide-head-2026-11-26/plane-cap/wave.png) are captured
from this viewer. The [latest likeness pass](../experiments/wide-head-2026-11-26/likeness/README.md)
captures the revised paper finish and the illustrated side with one eye visible.
The original turnaround has no underside or opposite three-quarter view.

The earlier [candidate 43 comparison](comparison.html) and
[recorded wave checks](headwear.html) document the recessed-face version.
