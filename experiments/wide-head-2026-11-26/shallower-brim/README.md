# Shallower visor overhang

The visor tip moves 0.040 units back, 0.030 down and 0.020 sideways in the head's rest space. This reduces the exposed paper beneath the brim while keeping the existing diagonal and wearing oval. The dark strip beside the temple is still deeper than the artwork. [Previous cap](../clean-brim/README.md) · [Brim construction study](../../../references/proposed-wide-head-2026-11-26/cap-brim-fold-2026-11-27.md).

- [Four angles beside the artwork, public baseline, and previous cap](comparison.png)
- [Both three-quarter close-ups beside their artwork](temple-detail.png)
- [Detached shell beside the construction and opening studies](reference-comparison.png)
- [Textured detached cap GLB](blawby-coral-cap.glb)
- [Cap swap during the wave](wave-hat-swap.mp4)

In matching 640 × 520 renders, dark coral pixels in the selected strip fell from 1,534 to 1,232 in the opposite three-quarter view and from 2,977 to 2,743 in the illustrated three-quarter. The fixed crop bounds are (122, 209, 65, 50) and (365, 210, 143, 48), respectively. Counts use R below 192, R − G above 45 and R − B above 50. A shorter trial pulled the point too far back from the side, and raising the two underside junctions made an obvious notch in the diagonal.

The 232-triangle shell passed the proper edge-to-face crossing check and cleared the head and mitten in all 201 sampled wave poses. Live playback detached and reattached the cap with no head-pose drift. The textured GLB reloaded with matching bounds and no open or nonmanifold edges. [Crossings](crossing-verification.json) · [Fit](fit-verification.json) · [Export](export-verification.json) · [Playback](runtime.json). See [ASSETS.md](../../../ASSETS.md) for attribution and terms.
