# Three.js paper mascot

Run from the repository root:

```sh
python3 -m http.server 8000
```

Open [the playable mascot](http://localhost:8000/threejs/) or the
[original-art comparison](http://localhost:8000/threejs/comparison.html).
The viewer uses Three.js 0.170.0 and SVGLoader from jsDelivr.

`index.html` uses original-art candidate 35, the shared rig, and the original ivory
coat, coral sleeves, and navy shoes. The Headwear selector offers Hat off,
Coral cap draft, and Navy fit-test hat. Both hats use the same rigid head
attachment and can change mid-wave while the pose, playhead, zoom, and framing
stay in place. The viewer saves headwear preferences locally. The coral cap
uses the [exact Blawby shield](../references/blawby-shield.svg).

[Shared-wave proof](http://localhost:8000/threejs/headwear.html) shows both
recorded waves, a mid-wave swap, and the complete bare head.
[Verification](renders/headwear-verification.json) records identical poses
on the same 20-bone skeleton at 129 points per mode, with zero head or hand
intersections. The rejected `cap-22-unapproved.html` remains archived.
See the [artwork handoff](../references/README.md) for the original angles
and current cap proposals.

## Original-art candidate 35

The visible head and coral cap were rebuilt together from the original artwork
and `references/cap-and-head-correction.html`, as separate rigid meshes. The head
uses 24 authored vertices, a long cheek-to-chin diagonal, lower eyes, and a short
chin. The cap has a sweeping brim, a shorter temple return, and a raised rear
wearing edge exposing a broad ivory panel. Its shield stays on the cap.
The skeleton, body and wave are unchanged.

`comparison.html` puts exact original-art crops on the left and current runtime
captures on the right, aligned by overall head-and-cap height. First two cameras
include roll to approximate the illustration; neutral front/profile/back views
remain available in the viewer. New captures use `cap-35-*`; rejected `cap-23-*`
files are untouched. Bare-head inspection captures include front, quarter,
profile and back. The covered crown and straight-on shape remain proposals.

The return now sits close to the face with its own under-brim attachment. The
cheek fold begins at the low brim turn. The crown uses a short diagonal ridge
instead of separated front/rear peaks, and the rear wearing edge runs level
before one short low turn. Its center height remains near candidate 27's.
The rear panel is planar through the lower jaw. All 129 sampled poses pass
without detected head or hand intersections with either hat.

The peak and projecting brim tip are separated farther in depth, with opposing
horizontal shifts keeping their hero projection close to pass 30. The tip is
raised 0.08 scene units, and the temple triangle now starts inboard of the
outermost tip at 84% along the brim, retaining its seated cheek point. The near-side
camera is opened toward the face (yaw -0.95) so the eye reads as a dot;
two eyes remain visible, unlike the source. Cap side volume, rear crest,
cheek fullness, fold lighting and paper texture still differ. This is a fitted
candidate, not final likeness approval. Existing candidate 25/27/30 captures are
unchanged. Trials 28/29 are saved beside the original; their intersecting shell
geometry is superseded in the sole live implementation.

Proposal 24 and its fixed-camera study remain historical evidence in
`head-comparison.html` and Git (`6cd3908`). They are not the current fit target.

## Face and eye trials

Pass 35 preserves pass 32's head/cap geometry and artwork cameras. Eye centers
move from ±0.14 to ±0.165 head-width units; radius moves from 0.033 to 0.0396.
The low, level neutral attachment stays on the same head bone. Saved pixel
measurements in `renders/face-eye-measurements.json` normalize by crop height:
hero eye spacing is about 75 px against source 70 px and baseline 64 px, at a
326 px crop height. Eye height also approaches the original. Two side eyes
remain visible rather than the illustrated single round dot.

Trial 33 split the face around a 0.18-unit projecting center fold, with eye
spacing ±0.16. The near eye became rounder, but the far hero eye became a sliver,
the chin projected at center, and the head crossed the cap (258 directed edge
crossings across 129 poses). Trial 34 reduced the fold to 0.06 units and used
pass 35's eye size/spacing: both side eyes stayed visible, with a center ridge
and 516 cap edge crossings across 129 poses. Neither shape is retained in the
runtime. Their source-left screenshots and trial 34's full measured checks are
saved. These are tested tradeoffs, not proof that no plausible shape can match
the artwork. The retained model passes both hats and all shared-wave checks.
