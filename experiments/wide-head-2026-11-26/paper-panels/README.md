# Cap rebuilt from the original paper folds

[Playable preview](preview.html) · [Artwork and public baseline comparison](comparison.png) · [Inferred angles and detached shell](inspection.png) · [Wave and cap swap](wave-hat-swap.mp4)

The three-quarter and illustrated side are based on the four large exterior panels and pointed return visible in the [original panel count](../../../references/cap-panel-count.md). The rear has a broad wrap and a long diagonal overlap. The small corners needed to follow the skull belong to the underside turn-in. Subdivisions along a panel edge stay in that panel's plane.

The [inferred opening study](../../../references/proposed-wide-head-2026-11-26/cap-hidden-opening.png) guided the underside turn-in and short temple return. See the [exact generation prompt](../../../references/proposed-wide-head-2026-11-26/cap-hidden-opening-prompt.md). The 3D cavity is polygonal and its rear underside is squarer than the generated study. A short folded lip remains visible near the low rear corner from the hero camera.

The original artwork retains its illustrated pose. The public model from commit `9176c7a9c58f956d0680cb30eb283f7d6a5b6f36` and the new model share camera, scale, pose and lighting in each comparison. The [hat-off turn](../likeness/bare-turn.mp4) shows the bare head used for this fit.

The [fit check](fit-verification.json) found no non-manifold edges or skull penetration beyond 0.001 model units. Across 201 sampled wave poses no cap triangle entered the mitten's local bounding box. The looser world-aligned boxes overlapped briefly, which is why the check uses the oriented mitten box. The [browser record](runtime.json) captures a cap removal and replacement during playback and reports no change to the head pose at either swap.
