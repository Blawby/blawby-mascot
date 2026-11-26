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

The export embeds the artwork, shield, and styles. Three.js still loads from
the pinned CDN. The saved candidate 43 comparisons show the preceding cut of
the cap; the current viewer also joins the brim and temple underside.

Candidate 43 resolves the near-side eye-visibility correction with a recessed,
angled rigid paper panel. The cheek occludes one eye naturally; both eye meshes
remain visible in the scene. Hero and face-front retain two eyes. Shaped rigid
navy button backs sit on the panel, with flat round fronts. The eye pair stays
low and level in face-front. No per-view eye visibility or material switch is
used. The face-front camera follows the panel's normal; rig-front is also
available. Saved preset views resolve through the current camera definitions,
so an older saved near-side angle cannot replace the revised one.

The head and separate hat stay attached to the same 20-bone rig. The original
projecting brim, short temple return and rear hem remain; the return's root is
fitted to the new face. Coral cap, navy fit-test hat and hat off share the same
6.4-second wave and permanent clothing slots. Mid-wave swaps preserve head,
skeleton, camera and playhead. Bones toggle remains available. No skin
stretching, cloth physics or animation changes were introduced.

`comparison.html` shows exact original crops at left and native viewer
captures at right. Its matched-camera pair isolates the geometry/attachment
change: pass 40 shows two eyes at yaw -1.20, while 43 shows one. Eye checks and
pixel components are in `renders/eye-43-verification.json`; all-angle captures,
face-front, rig-front and bare-head inspections are linked from the comparison.
The deeper folded face is a proposed interpretation, without an authoritative
straight-on reference or final owner likeness approval. Cap crest, lighting and
paper texture still differ from the art.

`headwear.html` plays both complete recorded waves and a live swap. Measured
checks at 129 poses per mode include matching bone poses, rigid attachment,
zero detected head/hand–hat intersections and zero head–coat/mitten intersections.
`renders/headwear-verification.json` holds those results. The cap-22 archive and
all previously committed captures remain unchanged. Trials 41/42 are saved
beside the source; 41's intersecting temple attachment was superseded.

The in-chat review is generated from the canonical viewer with exact original
crops beside it. Its verification records the source hash, complete wave,
restored preset state, swaps, bones and unclipped framing at 320, 736 and
1056 px. The current review supersedes the old embedded revision 22. This work
stays in the mascot artifact repository and makes no server/iOS or release
changes. No linked issue was supplied or closed.
