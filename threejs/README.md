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

The head is one closed, symmetric mesh with a shallow front, full cheeks and
a short chin. Its two navy buttons follow the same front panel. The separate
coral cap uses a shorter temple fold and a fitted rim. The shared 20-bone rig
still plays the same wave with the coral cap, fit-test hat or bare head.

[Original artwork comparison](renders/rebuilt-art-comparison.jpg) and
[orbit views](renders/rebuilt-orbit.jpg) are captured from the current viewer.
The illustrated near-side still differs in eye visibility and cap contour.
The original turnaround has no underside or opposite three-quarter view.

The earlier [candidate 43 comparison](comparison.html) and
[recorded wave checks](headwear.html) document the recessed-face version.
