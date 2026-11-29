# Level rear hem

The [new rear study](../../../references/proposed-wide-head-2026-11-26/cap-rear-visibility-2026-11-27.md) shows how the rear overlap continues across the wrap after the front visor disappears from view. This pass lifts the low center of the rear hem slightly. The rear of the wearing opening follows that lift and retains the same oval in plan. The front and outside corners are inherited from the [previous cap](../opposite-visor/README.md).

- [Exact artwork and public baseline beside both local caps, in four angles](comparison.png)
- [Inferred rear art and matching camera sweep of both local caps](rear.png)
- [Detached cap beside the earlier opening and construction studies](reference-comparison.png)
- [Textured detached cap GLB](blawby-coral-cap.glb)
- [Cap swap during the wave](wave-hat-swap.mp4)

At 180° yaw, the visible coral hem varies by five vertical pixels across the 223-pixel center span. The previous cap varied by eight. Both 640 × 520 captures count the lowest coral pixel at each X from 205 to 427 and Y from 330 to 390 using R − G > 45 and R − B > 50. Larger lifts at the corners crossed the interior paper. The inferred rear quarter exposes more visor than the fitted model at a similar angle, so the generated art guides the fold and hem rather than camera alignment.

The 232-triangle cap passed the proper edge-to-face crossing check. Browser tests found no skull or mitten contact through 201 sampled poses and no head-pose drift through both live cap swaps. The GLB reloaded with matching bounds and no open or nonmanifold edges. [Crossings](crossing-verification.json) · [Fit](fit-verification.json) · [Export](export-verification.json) · [Playback](runtime.json). See [ASSETS.md](../../../ASSETS.md) for attribution and terms.
