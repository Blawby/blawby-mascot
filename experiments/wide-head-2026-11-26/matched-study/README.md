# Detached cap study camera alignment

This sheet uses the [current corrected hat GLB](../shell-clearance/blawby-coral-cap.glb) reloaded in the browser. The [previous comparison](../shell-clearance/reference-comparison.png) used hand-set approximate angles. The new camera choices maximize overlap between the rendered silhouette and the four loose cap studies within bounded camera ranges. The comparison shows the same mesh at both sets of angles.

- [Camera-aligned four-angle comparison](reference-comparison.png)
- [Camera parameters and per-view overlap scores](camera-fit.json)
- [Exact original and approved opposite view beside the fitted cap](../shell-clearance/comparison.png)
- [Fit and motion evidence](../shell-clearance/README.md)

The overlap score is the intersection divided by the union of normalized 160 × 160 silhouettes. The mean rises from 81.2% to 91.5% under the selected cameras. These scores fit the views shown and do not validate the hidden opening or the inside planes. The model still shows a different cavity and fold arrangement beneath the brim. A trial that moved the rear shoulder farther back had a negligible effect on mean overlap, so the verified cap geometry was retained.

See [ASSETS.md](../../../ASSETS.md) for the reference attribution and terms.
