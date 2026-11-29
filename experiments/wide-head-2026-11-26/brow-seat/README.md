# Temple point seated at the brow

The point moves 0.028 model units toward the forehead before the cap is pitched into its fitted position. The visible fold stays planar. Its silhouette sits much closer to the ivory edge from the illustrated side. From the opposite quarter the tip lands slightly farther right. [Previous cap](../forward-seat/README.md) · [Brim study](../../../references/proposed-wide-head-2026-11-26/cap-brim-fold-2026-11-27.md).

- [Four angles beside the artwork, public baseline, and previous cap](comparison.png)
- [Three close-ups including the illustrated side](temple-detail.png)
- [Detached shell and oval opening beside the construction art](reference-comparison.png)
- [Textured detached cap GLB](blawby-coral-cap.glb)
- [Cap removal and reattachment during the wave](wave-hat-swap.mp4)

In matched 640 × 520 illustrated-side captures, the measured space between the paper head edge and coral point averaged about seven pixels in the previous cap and about one pixel in this pass. The sample uses rows 300 through 315 and columns 410 through 480. Coral uses R − G above 45 and R − B above 50. The head edge uses B below 210, G above 130, and R − G below 40.

A swept-volume check against the convex skull found that a vertical lift catches the temple point. Lifting 0.72 units up and 0.15 units forward in head coordinates cleared the skull over the full path. The browser's normal swap remains a toggle. [Lift samples](lift-verification.json).

The single 232-triangle shell passed the proper edge-to-face crossing check and cleared the skull and mitten in all 201 sampled wave poses. The cap toggled off and back on during playback without head-pose drift. The textured GLB reloaded with matching bounds and no open or nonmanifold edges. [Crossings](crossing-verification.json) · [Fit](fit-verification.json) · [Export](export-verification.json) · [Playback](runtime.json). See [ASSETS.md](../../../ASSETS.md) for attribution and terms.
