# Brim, temple, and cheek outline

[Playable preview](preview.html) · [Original and public baseline comparison](comparison.png) · [Landmark traces](trace.html) · [Inferred angles and detached shell](inspection.png)

The [original traces](../../../references/cap-and-head-correction.html) guided the outer shoulder height, the low fold junction, the brim tip, the temple return, and the cheek into the chin. The brim now extends forward from a narrower tip, the main fold meets the brim farther back, and the short temple return starts underneath. The lower cheek is fuller. The left wall was moved slightly outward to clear that cheek.

The model comparison uses the public viewer from commit `9176c7a9c58f956d0680cb30eb283f7d6a5b6f36`. Both models use the same camera, scale, pose, and lighting. The illustrated-side yaw moved from −1.40 to −1.33 radians for both to turn slightly toward the face. The trace page draws each projection independently and is not an image registration. The cap still has a small exposed rim at the rear corner and the side eye is narrower than the illustrated dot.

The [fit report](fit-verification.json) records a closed shell with no non-manifold edges and no detected penetration into the skull beyond 0.001 model units. Across 201 sampled wave poses no cap triangle entered the oriented mitten box. The [wave recording](wave-hat-swap.mp4) shows the cap removed and reseated without changing the head pose. The updated [hat-off turn](bare-turn.mp4) shows the fuller cheek.
