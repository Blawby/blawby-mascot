# Skull-fitted paper cap

[Playable preview](preview.html) · [Three illustrated views](comparison.png) · [Inferred angles and detached shell](inspection.png) · [Wave and cap swap](wave-hat-swap.mp4)

The cap now has an opening that follows the skull all the way around. The temple return and rear wrap are part of the same folded paper shell. The brim extends from that shell and casts a shadow on the face. A raised diagonal fold crosses the rear wrap.

Each wall is positioned using a support plane of the bare head. Adjacent planes establish the corners of the opening and shoulder. The inner faces and rim give the shell thickness. The cap remains one rigid piece attached to the neck joint.

The comparison uses the exact existing artwork crops and the public baseline from commit `9176c7a9c58f956d0680cb30eb283f7d6a5b6f36`. Both models use identical cameras, scale, pose, and revised lighting. The rear comparison takes its camera from the existing viewer. The detached shell uses the same camera as the fitted underside. The [hat-off turn](../likeness/bare-turn.mp4) shows the bare geometry used for this fit.

The colored shell has 104 triangles with no non-manifold edges. The skull test found no penetration beyond 0.001 model units. The hand and cap bounds stayed at least 0.0202 model units apart in 201 sampled wave poses. The actual viewer played the wave with cap removal and replacement, and the head pose stayed fixed at each swap. See the [fit check](fit-verification.json) and [browser record](runtime.json).

The side brim is shorter in projection than in the artwork, and the rear fold runs across more visible facets. The underside and exact wearing line were inferred from the approved concept sheets. The review files are local.
