# Continuous paper at the rear corner

The rear-side corner triangle now shares smooth normals with the cheek-side wrap. The dark band at that join softens while the crown crease stays sharp. The [previous cap](../cheek-lining/README.md) supplies the geometry. Moving the corner itself made the silhouette wider and altered the diagonal overlap in the rear view. A small shade transition still shows where the wrap turns away from the light.

- [All four angles with original artwork, public baseline, and both local caps](comparison.png)
- [Corner close-up next to the approved art](corner-detail.png)
- [Detached cap and oval opening beside the construction study](reference-comparison.png)
- [Textured detachable cap GLB](blawby-coral-cap.glb)
- [Cap swap during the wave](wave-hat-swap.mp4)

Across one representative pair of 5 × 5-pixel samples centered at (499, 243) and (499, 259) in the 640 × 520 opposite three-quarter render, the difference in average 8-bit luma fell from about 19 to 9. The paired model renders use identical cameras and lighting.

The 232-triangle cap passed the edge-to-face crossing check, cleared the skull and mitten across all 201 sampled wave poses, and retained the continuous up-and-forward lift path. Live cap swaps left the head pose stable. The textured GLB retained the revised shading when reloaded and had no open or nonmanifold edges. [Crossings](crossing-verification.json) · [Fit](fit-verification.json) · [Lift](lift-verification.json) · [Export](export-verification.json) · [Playback](runtime.json). See [ASSETS.md](../../../ASSETS.md) for attribution and terms.
