# Proposed rear cap views

Built-in ImageGen, 2026-11-27. [Generated rear assembly and opening](cap-rear-visibility-2026-11-27.png).

The exact rear artwork shows both the projecting visor tip and a nearly symmetric lower skull. The [camera sweep](cap-rear-camera-sweep-2026-11-27.png) from the [verified shell](../../experiments/wide-head-2026-11-26/opposite-visor/README.md) shows that these details resolve differently under rotation. Raycasts toward the visor tip left it visible at 142° yaw and found it occluded from 149° through 180° in the sampled views. Yaw is measured from the front. [Visibility samples](cap-rear-camera-sweep-2026-11-27.json).

The proposed upper panels are rear-side views. Their exact yaw and amount of temple visibility remain approximate. The lower-left panel shows the inferred direct rear. It preserves the diagonal overlap across the rear wrap after the visor is occluded. The lower-right panel infers the underside of the same junction and the continuous wearing opening. The level center of the rear hem and its lowered corner are design cues. The image does not provide dimensions or establish shell or skull clearance.

Image inputs in order

1. [Exact original turnaround](../original-turnaround.png)
2. [Exact rear crop](../../meshy/inputs/back.png)
3. [Verified fitted shell beside original and approved opposite quarter](../../experiments/wide-head-2026-11-26/opposite-visor/comparison.png)
4. [Proposed detached shell construction](cap-construction-2026-11-27.png)
5. [Current shell camera sweep](cap-rear-camera-sweep-2026-11-27.png)

## Exact prompt

```text
Use case: stylized-concept. Make a focused new turnaround sheet for the rear half of the Blawby papercraft mascot head and its detachable bright coral cardstock cap. These views are for checking what can coexist as one physical 3D shell. Input 1 is the exact original character turnaround and input 2 is its exact rear crop. Preserve the design vocabulary, especially the rear diagonal overlap, low smooth wrap and wide low ivory skull. Input 3 shows the current validated 3D puppet beside the artwork, including the approved opposite quarter in its top right, which governs the visible visor and temple. Input 4 is the prior detached shell study, a guide to the oval opening and thin paper. Input 5 is a diagnostic camera sweep of the current model. It shows the visor visible at rear-side angles but hidden by the cap at direct rear. Use this as a physical visibility cue. Solve the transition as a single assembly with consistent geometry, rather than forcing a visible left visor point in the straight back view.
One landscape 2-by-2 sheet, one object repeated at matched scale, centered against soft warm ivory. Upper left: head with cap fitted, viewed from the right rear side at 115 degrees yaw measured back from the front, facing away with the visor pointing screen left. Upper right: same fitted head from 145 degrees yaw, farther around toward the back. Lower left: same fitted head from 180 degrees, perfectly centered direct rear, visor naturally hidden where occluded. All three fitted views use level orthographic cameras at the same elevation and scale. Lower right: same cap detached, viewed from the 145-degree direction and 25 degrees below its rim so the fold junction and broad oval opening are visible. Only these four views. Crop to heads and cap; no shoulders, neck, body, decorations, labels or text. Use the same neutral studio lighting in all four views.
Keep one sharp diagonal visor and one short pointed temple return where physically visible. In the original rear crop, separate the projected visor tip at the upper left from the diagonal back overlap across the rear wrap. The overlap runs continuously between two low corners, descending toward the screen right on the direct rear view, and remains visible even when the forward visor tip passes out of sight behind the skull. Preserve the peaked crown and very few broad planar exterior folds, with a shallow curvature at the lower wearing rim. Keep the thin cardstock rim in contact with the skull side; a thin paper edge with one restrained contact shadow. No gaps, floating edges, extra brim, double walls, extraneous seams, or disconnected pieces. The rear skull remains broad, warm ivory, and faceted with a short flat base. Let the actual simulated camera rotation change silhouette and occlusion visibly across the three fitted views, preserving the same paper panels, untouched opening proportions, fold edges, and scale. Keep clear distinctions between the visor edge, diagonal rear overlap and oval wearing edge.
```

See [ASSETS.md](../../ASSETS.md) for attribution and terms.
