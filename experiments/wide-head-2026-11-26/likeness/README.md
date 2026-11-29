# Paper mascot likeness pass

[Playable preview](preview.html) · [Cap comparison](cap-comparison.png) · [Bare-head comparison](bare-comparison.png) · [Cap angles](cap-angles.png) · [Bare-head angles](bare-angles.png) · [Hat-off turn](bare-turn.mp4) · [Wave and hat swap](wave-hat-swap.mp4)

The chin and cheeks define a shallow face bevel that hides the far navy eye in the illustrated side preset. Both eyes remain visible at the hero angle. The coral cap has a shorter temple point set closer to the face and a diagonal rear fold. Fine paper grain moves with each piece of the rig.

The middle column uses the public viewer from commit `9176c7a9c58f956d0680cb30eb283f7d6a5b6f36`. The baseline and revised mesh share camera, scale, pose and lighting within each comparison. The side camera moves from −1.20 to −1.40 radians for both models. The cap comparison uses a 640 × 520 render, a 25-degree field of view, target (0, 2.35, 0.04) and distance 4.3. The bare comparison uses target (0, 2.24, 0.04) and distance 3.6. The original artwork retains its illustrated pose. Crown, underside and opposite-side geometry are inferred.

Chromium exercised the local viewer and the portable preview. Across 201 sampled wave poses, the hand and cap bounding boxes stayed at least 0.0612 model units apart. The shell test found no skull penetration beyond 0.001 model units. Removing and replacing the cap during the wave preserved the head pose. See the [fit report](fit-verification.json), [wave runtime record](runtime.json) and [mobile capture](portable-mobile.png).

The rear wrap is squarer than the illustrated cap, and the model's crease shadows are softer than the artwork's.
