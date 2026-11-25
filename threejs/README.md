# Three.js paper mascot

Run from the repository root:

```sh
python3 -m http.server 8000
```

Open [the playable mascot](http://localhost:8000/threejs/) or the
[original-art comparison](http://localhost:8000/threejs/comparison.html).
The viewer uses Three.js 0.170.0 and SVGLoader from jsDelivr.

`index.html` uses head proposal 24, the shared rig, and the original ivory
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

## Head proposal 24

Open `http://localhost:8000/threejs/head-comparison.html` to compare the baseline,
a crown-only compression, and the shorter, shallower proposal. These are saved
captures; `index.html` contains one live head implementation. The baseline
geometry is preserved by commit `fe21949`, not a second runtime head path.

The initial front, hero three-quarter, true profile and back captures hold the
camera, projection, pixel crop, cap geometry and cap attachment fixed. Width is
unchanged; height is 89% and depth is 78% of the baseline. The front chin anchor,
neck pivot and level eye placement are retained. The full affine compression
keeps the large paper panels planar. Measurements and capture settings are in
`renders/head-24-verification.json`.

After those captures, the coral preset was lowered 0.08 scene units and the
navy fit-test preset 0.10 at their existing head attachment. Neither hat's
geometry changed. The comparison page shows this attachment step separately.
Both hats were then checked through the same wave on the new head.

The shorter, shallower proposal reads less boxy in the side and three-quarter
views while retaining full cheeks and a short flat chin. The depth is a
proposal: the original's off-axis side illustration does not establish it.
The fixed cap overhang is more apparent on the shallower head. Its broad rear
shell and blunt temple return still differ from the original's snug wrap and
dominant off-center fold. This head change does not resolve or approve that
cap likeness. Crown, depth and cap appearance remain for Paul to judge.
