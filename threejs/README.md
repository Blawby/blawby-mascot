# Three.js paper mascot

Run from the repository root:

```sh
python3 -m http.server 8000
```

Open [the playable mascot](http://localhost:8000/threejs/) or the
[original-art comparison](http://localhost:8000/threejs/comparison.html).
The viewer uses Three.js 0.170.0 and SVGLoader from jsDelivr.

`index.html` uses original-art candidate 27, the shared rig, and the original ivory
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

## Original-art candidate 27

The visible head and coral cap were rebuilt together from the original artwork
and `references/cap-and-head-correction.html`, as separate rigid meshes. The head
uses 24 authored vertices, a long cheek-to-chin diagonal, lower eyes, and a short
chin. The cap has a sweeping brim, a shorter temple return, and a raised rear
wearing edge exposing a broad ivory panel. Its shield stays on the cap.
The skeleton, body and wave are unchanged.

`comparison.html` puts exact original-art crops on the left and current runtime
captures on the right, aligned by overall head-and-cap height. First two cameras
include roll to approximate the illustration; neutral front/profile/back views
remain available in the viewer. New captures use `cap-27-*`; rejected `cap-23-*`
files are untouched. Bare-head inspection captures include front, quarter,
profile and back. The covered crown and straight-on shape remain proposals.

The temple return now ends in one downward triangular point close to the face,
with a separate supporting roof outside the covered head. The rear panel is
planar through the lower jaw, tapering into a shorter flat chin. Both hats still
pass all 129 sampled poses without detected head or hand intersections.

The near-side camera is turned toward profile to occlude the far eye; it still
does not match the illustrated camera. Cap side volume, rear crown silhouette,
cheek fullness, texture and lighting remain different. Candidate 27 needs
Paul's visual approval. Candidate 25 captures are retained unchanged. Pass 26's
first triangular return and its original-left sheet are retained as evidence;
its intersecting shell was superseded. Neither historical pass is a live path.

Proposal 24 and its fixed-camera study remain historical evidence in
`head-comparison.html` and Git (`6cd3908`). They are not the current fit target.
