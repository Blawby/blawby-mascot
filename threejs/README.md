# Three.js paper mascot

Run from the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/threejs/` for the playable cap-23 iteration, or
`http://localhost:8000/threejs/comparison.html` for the original-versus-render
comparison. Three.js 0.170.0 and its SVG loader load from jsDelivr, so the viewer
requires internet access for those modules.

`index.html` is the editable viewer. It uses head proposal 24 on the existing shared
rig, with rigid clothing pieces, wave timeline, orbit controls and bones toggle.
The Headwear selector swaps Hat off, Coral cap draft, and Navy fit-test hat.
The original outfit uses the cream coat, coral sleeves, and navy shoes.
Both hats are rigid geometry presets equipped at the same permanent head slot;
the head, skeleton, and wave are reused. Headwear can change mid-wave without resetting the pose, timeline, zoom or framing. The
original ivory coat, coral sleeves and navy shoes remain on the same rig. Its shield is read from
`../references/blawby-shield.svg`; the original turnaround is the silhouette
reference. Viewer controls persist locally in the browser.

`cap-22-unapproved.html` is the unchanged rejected snapshot. Cap-23 is a new
iteration for review, separate from the Meshy experiment.

`renders/` contains crops from the original reference, the rejected cap-22
comparison, and captures from the running cap-23 viewer. The illustrated side
angle is approximate; true profiles remain available in the viewer.

## Shared-rig evidence

Open `http://localhost:8000/threejs/headwear.html` to play both recorded waves
side by side and inspect the complete bare head. The navy hat is only a fit test.
The full wave recordings and three phase captures per mode are in `renders/`.

`renders/headwear-verification.json` records checks against the running viewer:
one unchanged head, one unchanged skeleton and 20 unchanged bones in all three
modes; 129 matching bone poses; no head or hand intersections; and a hat swap
at 2.75 seconds with no timeline or bone-pose change. The bones toggle works
with either hat. Hat selection persists locally.

The cap draft's front, three-quarter, illustrated side-like angle, true profile
and back are captured as `renders/cap-23-*.png`. The original has no straight-on
cap view and hides the crown. See `../references/README.md` for the artwork
handoff. Paul still needs to approve the coral cap likeness, particularly the
front proposal, lower fold and rear wrap. This change demonstrates shared fit
and motion; it does not claim that visual approval.

## Shared-rig evidence

Open `http://localhost:8000/threejs/headwear.html` for both recorded full waves,
a live headwear swap during one wave, and the complete hat-off head.

The running viewer was checked at 129 timeline poses per mode. All modes kept
one head and the same 20-bone skeleton; the bone matrices matched exactly.
Both hats stayed rigid at the head attachment and had no head or mitten
intersections in those samples. See `renders/headwear-verification.json` for
the measured results and live-swap playhead times. The bones toggle and saved
headwear preference remain available in the interactive viewer.

The coral cap is the current draft. Front is a proposal because the original
artwork has no straight-on cap view; the artwork's side-like angle is not a
true profile. The earlier head remains available in commit `fe21949`. Paul owns visual approval of
the original-cap likeness; the navy hat is only an attachment and fit test.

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
