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

The [approved canonical head](../experiments/canonical-head/README.md) is
fixed to the existing neck bone. The coral origami cap attaches to the
separate headwear socket. Choose **Hat off** to remove it during the wave.
The 20-bone skeleton, animation and existing outfit options use the same
rig. The viewer applies the ivory paper grain in object space.

The [matched cap review](../experiments/canonical-head/cap-review.png)
shows the original turnaround beside the rig with the cap on and off. The
original turnaround has no straight-on front or underside view. The
[previous cap study](../experiments/wide-head-2026-11-26/plane-cap/README.md)
documents the earlier head and cap.

The earlier [candidate 43 comparison](comparison.html) and
[recorded wave checks](headwear.html) document the recessed-face version.
