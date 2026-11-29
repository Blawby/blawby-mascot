# Proposed wide, low head references

LOCAL REVIEW ONLY. No geometry, rig, viewer, public deployment, or existing reference was changed.

Generated with built-in ImageGen on 2026-11-26. Exact model/version is not exposed by the tool. Base commit: `9176c7a9c58f956d0680cb30eb283f7d6a5b6f36`. Exact prompts, input order, settings and correction are in [prompts.json](prompts.json). No human image edits.

## Original and proposals

| Exact original — character authority | Generated proposal — inferred views |
| --- | --- |
| ![Original](../original-turnaround.png) | ![Bare head](bare-head.png) |
| ![Original](../original-turnaround.png) | ![Cap fit](cap-fit.png) |
| ![Original](../original-turnaround.png) | ![Cap contact](cap-contact.png) |

The original and its three exact full-body crops were supplied directly to ImageGen. The owner's external cartoon photo was a width/height proportion cue only, not a character source; it is not redistributed here. Existing cap-fit-study, reviewed-head-comparison, bare-head renders and head-shape-direction were inspected to understand previous work. They were not used as primary image-generation inputs.

## Selected proposal

- Bare head: straight front, right profile, opposite left three-quarter, rear, top and underside. Wide horizontal silhouette; low navy eyes; broad diagonal cheek planes; short flat chin; smooth bald crown.
- Cap fit: corresponding six views with original coral diagonal brim, pointed temple return and rear wrap.
- Cap contact: opposite profile, rear quarter and underside, with fitted head above and detached shell below.
- The first bare sheet's false top view was rejected. The selected correction replaces top and underside with axial plan studies.

## Follow-up cap construction study

The [new construction study](cap-construction-2026-11-27.md) pairs the exact exterior artwork with the validated shell to explore the visor turn-in, temple fold and oval wearing opening. The [rear cap study](cap-rear-visibility-2026-11-27.md) explores where the visor becomes occluded and how the rear overlap continues across the wrap. The [diagonal brim study](cap-brim-fold-2026-11-27.md) explores how to tuck the lining behind a straight exterior edge from both sides.

## Inferences and issues for owner/modeler review

The original never shows a bare crown, true front, exact profile, opposite side, top or underside. The crown curvature, front/back depth, symmetric bare cheeks, eye spacing, neck attachment, shell interior, paper thickness and hidden temple join are inferred.

These are concept images, not calibrated orthographic construction drawings. The intended same-scale level horizontal views are approximate. In particular:

- The selected bare front is about twice as wide as tall, wider than the prompt's 1.65 target. Judge that silhouette visually before choosing dimensions.
- The opposite three-quarter looks quite broad; its perspective and cheek extent do not establish a unique fore-aft depth. Profile and plan views need reconciliation into one solid.
- Top/underside use a front-at-bottom convention from the prompt. The images have no orientation arrows; the small neck attachment toward the top of the underside is inferred.
- The cap's opposite three-quarter and front resemble each other more than a strict 45-degree camera change would. Do not trace them independently.
- The cap top's projecting tip and underside's projecting tip do not unambiguously agree under the specified orientation. Resolve brim handedness from the ORIGINAL matching quarter, side and rear, then use one rigid shell.
- The contact sheet tilts shell-only views to reveal their interior despite the requested matched cameras. Use it for interior/contact intent, not measured fitted/shell overlays.
- The contact sheet's rear quarter shows a broader coral panel and different fold visibility than the main rear; the exact hidden return seam remains unresolved.
- Tiny fit clearance is illustrated, not proven. Skull intersection, cap thickness, neck pivot and wave clearance require actual 3D inspection after visual review.

No construction dimensions, watertightness or motion clearance are established by these images. The owner authorized the next stage after visual review on 2026-11-26. The resulting [bare-head geometry pass](../../experiments/wide-head-2026-11-26/README.md) records separate runtime evidence.

## Provenance

Blawby-generated proposed artwork derived from “Blawby paper mascot reference artwork”; changes: inferred bare skull and additional cap views. See [ASSETS.md](../../ASSETS.md) for the repository's CC BY 4.0 terms and brand notice. No third-party photo is included in this proposal directory.
