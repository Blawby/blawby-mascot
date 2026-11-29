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

The current local pass is the [wide head and detachable cap](../experiments/wide-head-2026-11-26/README.md).
The closed, symmetric convex head has a bald crown, broad cheek planes, a short
flat chin and two small low navy buttons. Its separate thin coral shell has a
diagonal brim, pointed temple return and close rear wrap. The ivory body stays
on the existing 20-bone skeleton; the coat is separate clothing. The same wave
supports cap removal and replacement without changing the head pose.

[Earlier public artwork comparison](renders/rebuilt-art-comparison.jpg) and
[earlier orbit views](renders/rebuilt-orbit.jpg) preserve the public baseline.
The new [matched comparison](../experiments/wide-head-2026-11-26/cap-fit/comparison.png)
and [six-angle inspection](../experiments/wide-head-2026-11-26/cap-fit/inspection.png)
are captured from the local pass. The [latest likeness pass](../experiments/wide-head-2026-11-26/likeness/README.md)
captures the revised paper finish and the illustrated side with one eye visible.
The original turnaround has no underside or opposite three-quarter view.

The earlier [candidate 43 comparison](comparison.html) and
[recorded wave checks](headwear.html) document the recessed-face version.
