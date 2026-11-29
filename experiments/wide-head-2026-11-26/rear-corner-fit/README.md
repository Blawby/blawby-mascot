# Lower rear corner fit

The lower rear rim tucks forward where it flared behind the side silhouette. The transition is smoother in the illustrated side view. The lower diagonal from the rear corner toward the cheek is still shallower than in the exact artwork. [Previous cap](../continuous-corner/README.md) · [Inferred rear construction](../../../references/proposed-wide-head-2026-11-26/cap-rear-visibility-2026-11-27.md).

- [Four angles beside the artwork, public baseline, and two local caps](comparison.png)
- [Side close-up alongside the exact artwork](heel-detail.png)
- [Detached shell and opening beside the construction art](reference-comparison.png)
- [Textured detached cap GLB](blawby-coral-cap.glb)
- [Cap swap during the wave](wave-hat-swap.mp4)

An image-space raycast tested each pixel from x 150 through 168 and y 330 through 360 in matched 640 × 520 illustrated-side renders. Hits on the shell fell from 92 to 1 in this crop. A stronger tuck crossed the paper inside the shell.

The 232-triangle cap passed the proper edge-to-face crossing check and cleared the skull and mitten in all 201 sampled wave poses. The continuous up-and-forward removal path still clears the skull. The browser reattached the cap with no head-pose drift. The textured GLB reloaded with matching bounds and no open or nonmanifold edges. [Crossings](crossing-verification.json) · [Fit](fit-verification.json) · [Lift](lift-verification.json) · [Export](export-verification.json) · [Playback](runtime.json). See [ASSETS.md](../../../ASSETS.md) for attribution and terms.
