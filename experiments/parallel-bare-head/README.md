# Blawby bare-head likeness

The head keeps the existing neck attachment and measures 1.4 units wide at a 2.06:1 width-to-height ratio. The crown rounds into a wide temple line, with a continuous brow and a tapered rear jaw. A broad cheek plane runs from temple to chin. The head’s warm ivory material follows the original cardstock more closely under the viewer lighting. A shallow paper bevel makes the low navy dots more legible from the side.

- [Paper tone beside the artwork](paper-tone-comparison.jpg) with identical cameras, lights and the latest rebuilt cap for both model renders
- [Previous cheek-fold viewer](cheek-fold-pass/index.html)
- [Cheek fold beside the artwork](cheek-fold-comparison.jpg) with the previous bare head, revised bare head, and latest rebuilt temple cap
- [Previous brow-pass viewer](brow-pass/index.html)
- [Brow close-up](brow-comparison.jpg) with the same rebuilt cap on both browser renders
- [Previous eye-pass viewer](eye-pass/index.html)
- [Eyes beside the artwork](eye-comparison.jpg) with the same camera and crop for both browser renders
- [Previous jaw-pass viewer](jaw-pass/index.html)
- [Jaw close-up](jaw-comparison.jpg) with the original artwork and the two most recent hat-off renders
- [Previous modeling-sheet viewer](model-sheet-pass/index.html)
- [New modeling-sheet comparison](model-sheet-comparison.jpg) with matched bare and fitted views and true axial browser renders
- [Previous face-refinement viewer](face-refinement/index.html)
- [Face comparison](face-comparison.jpg) with the original artwork and both hat-off renders
- [First-pass viewer](first-pass/index.html)
- [Five-angle comparison](comparison.jpg) with the exact artwork, owner-approved opposite artwork, public fitted baseline, reviewed bare-head studies, and candidate with and without the coral cap
- [Hat-off turn](hat-off-turn.mp4) captured from the same browser geometry
- [Interactive viewer](index.html) with the existing wave and headwear controls
- [Head-only integration patch](head-only.patch) and [fit measurements](fit-verification.json)
- [Browser and motion checks](motion-verification.json)

## Open locally

From the repository root, run `python3 -m http.server 8017 --bind 127.0.0.1` and open [the experiment viewer](http://127.0.0.1:8017/experiments/parallel-bare-head/). The initial view is straight-on and hat off. Select **Coral cap** for the fitted check. The viewer loads pinned Three.js 0.170.0 modules from jsDelivr.

The patch is for the local cap-enabled viewer. Check it from the repository root with `git apply --check experiments/parallel-bare-head/head-only.patch`. The cap builder reads its prior forehead anchor before the candidate mesh replaces the original fit mesh. This preserves the exact cap placement and geometry, including the temple tab. The candidate remains on the same neck joint.

## Likeness and fit

The straight-on head, shaved crown and rear contour above the cap are inferred. The revised crown shoulder tucks in beside the illustrated-side cap lining. An earlier, rounder shoulder entered the verified shell by up to 0.012 model units on the convex head's face-plane measure. The selected shoulder clears the pinned export at its original seat by at least 0.00835 model units on the same face-plane measure. The working viewer’s [shallower rear overlap](../wide-head-2026-11-26/shallow-rear-overlap/README.md) also clears the head. The revised head sits entirely inside the previous head envelope, preserving the measured lower bound of 0.01047 units for the [rebuilt cheek-fit cap](../wide-head-2026-11-26/cap-rebuild-cheek-fit/README.md). It also clears the [newer temple-fit cap](../wide-head-2026-11-26/cap-rebuild-temple-fit/README.md) by at least 0.01268 units. The tighter [temple-seat cap](../wide-head-2026-11-26/cap-rebuild-temple-seat/README.md) also clears, with a lower bound of 0.00074 units at the fixed seat.

The revised illustrated-side view shows one visible eye. Its oval is still narrower than the original artwork’s dot. At the established illustrated-side camera the revised dot measured 10 × 18 pixels in the 480 × 380 capture. The preceding dot covered 7 × 17 pixels. The overhead outline retains clipped temple corners. Both eyes are visible edge-on from directly below because of the front face rake. The generated underside omits them. The lower cheek shows a more visible bevel in the illustrated three-quarter than in the artwork. A crown-to-face band and the cap’s cast shadow remain visible beneath the brim in some views.

## Run record

- **Date and method** · November 28, 2026. Hand-authored convex head with smooth crown normals and hard lower paper folds. Rendered in Chrome with Three.js 0.170.0.
- **Baselines** · The public viewer is commit `9176c7a9c58f956d0680cb30eb283f7d6a5b6f36`. The local viewport and cap were taken from the working viewer at SHA-256 `5b7b5a1f363053846194da84da94feac204ca426421c51409068a82412a06ead`. The evaluated cap is [upright-rear-edge](../wide-head-2026-11-26/upright-rear-edge/README.md).
- **Inputs** · [Original turnaround](../../references/original-turnaround.png) and [exact crops](../../meshy/inputs/), [reviewed bare-head sheet](../../references/proposed-wide-head-2026-11-26/bare-head.png), [opposite head study](../../references/proposed-wide-head-2026-11-26/opposite-head-detail.png), and the approved top-right artwork panel from the [cap comparison](../wide-head-2026-11-26/upright-rear-edge/comparison.png). The brief was to capture the sideways-football silhouette, clean cheek folds, short chin, and ivory cardstock with low navy eyes. The reviewed studies supplied the covered-crown interpretation.
- **New modeling sheets** · The [four usable bare views](../../references/proposed-wide-head-2026-11-26/bare-head-model-sheet-2026-11-28.png), [dedicated axial pair](../../references/proposed-wide-head-2026-11-26/bare-head-axial-2026-11-28.png), and [fitted head sheet](../../references/proposed-wide-head-2026-11-26/cap-fit-model-sheet-2026-11-28.png) guided the latest comparison. The overhead and underside renders use orthographic cameras on the vertical axis with the face pointing down in both tiles. The original and approved art still guide the visible face.
- **Capture** · The five views use matched model cameras, scale and neutral pose within each hat state. The artwork retains its illustrated pose. The axial bare-head reference in the side column and the mirrored hero concept are labeled on the board.
- **Browser check** · Opened the local viewer at desktop and mobile sizes and swapped the coral cap during wave playback. The sampled head-to-mitten bounding boxes were separated at all 201 wave poses. The mesh is closed after coincident positions are welded. Fit uses triangle clipping against the convex head in the shared neck space.
- **Attribution** · Artwork and derivative terms are in [ASSETS.md](../../ASSETS.md). No new reference art was generated for this run.

To reproduce the captures, serve the repository at port 8017 and run `TURN=1 node experiments/parallel-bare-head/capture.cjs` with Playwright and Chrome available. Use `PLAYWRIGHT_MODULE` to point to an existing Playwright installation if needed. The script reverses the integration patch in memory for the previous local row. `make-board.py`, `make-face-comparison.py`, `make-model-sheet-comparison.py`, and `make-eye-comparison.py` use Pillow and Arial. The jaw comparison is preserved in [the jaw-pass archive](jaw-pass/jaw-comparison.jpg). `check-fit.py` reads the captured mesh data and the pinned GLB.
