# Cap planes fitted to the illustrated folds

Both comparison rows use a frozen snapshot of the latest parallel head, including its paper tone. The cap moves the apex, visor point, and rear triangle together. The front tapers toward the point so less of the far edge projects beneath the visible brim. The temple fold is shaped around that narrower canopy.

| View | Artwork | Previous cap | Revised cap |
| --- | ---: | ---: | ---: |
| Illustrated three-quarter | 22° | 16° | 19° |
| Illustrated side | 25° | 20° | 24° |
| Approved opposite three-quarter | 17° | 13° | 17° |

The angles use the projected line from the visor to the lower crown corner. The artwork and model cameras are approximate matches. The rear triangle gains visible width in the illustrated three-quarter, but remains narrower than the exact art. The brim still shows a dark band above the temple. The section shows the thin paper and depth under the overhang.

- [Four angles beside the artwork, public baseline, previous cap, and hat-off views](comparison.png)
- [Interactive local viewer](http://127.0.0.1:8000/experiments/wide-head-2026-11-26/cap-plane-fit/)
- [Cross-section through the visor and temple](mesh-section.png)
- [Detached cap](detached.png) and [wearing opening](opening.png)
- [Landmark traces](../cap-art-landmarks/README.md) and [previous temple fit](../cap-rebuild-temple-seat/README.md)

The 216-triangle shell passed the browser's proper edge-to-face crossing and edge-incidence checks. It cleared the head and hand through all 201 sampled wave poses. The live wave finished after two cap swaps with zero measured head-pose drift. Straight upward removal catches at the temple. The swept-volume check clears a translation of 0.72 units up and 0.075 units forward.

[Fit](fit-verification.json) · [Crossings](crossing-verification.json) · [Live wave](runtime.json) · [Lift](lift-verification.json) · [Attribution](../../../ASSETS.md).
