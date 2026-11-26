# Contribute a mascot run

Open a pull request with one reproducible run. Hand modeling, LLM-generated
geometry, image-to-3D tools, and mixed approaches are welcome. Claude, Codex
and any other model can use the same brief.

## Use the shared inputs

Start with the [original turnaround](references/original-turnaround.png).
Most image-to-3D tools accept individual images, so ZIP archives and image
regeneration are unnecessary:

- [Three-quarter](meshy/inputs/three-quarter.png) has the raised hand and both eyes.
- [Illustrated side](meshy/inputs/side.png) shows the brim projection and one eye.
- [Rear](meshy/inputs/back.png) shows how the cap wraps the head.
- [Traced head and cap landmarks](references/cap-and-head-correction.html)
  clarify the brim, temple and cheek edges.
- [Blawby shield](references/blawby-shield.svg) is available for the outfit.
  The original silhouette is easier to compare without the shield in the way.

These full-body crops are exact crops of the same generated image. The raised
hand appears only in the three-quarter illustration. For rigging, use a neutral
pose or an A-pose and record the pose choice. Add new generated references only
as clearly labeled proposals, with their prompt and model.

## Common brief

> Using the attached original turnaround, make a single 3D folded-paper mascot.
> Match the short ivory head, broad cheek fold into a short flat chin, and low
> navy eyes. Fit a separate rigid coral cap with one sharp diagonal brim, a
> short pointed temple return, and a close rear wrap. Preserve the simple
> ivory coat, coral sleeves, and navy shoes. The model should read coherently
> from the front, both sides, rear, above and below. Keep the cap detachable
> and support a short friendly wave on a reusable rig. Use the original artwork
> beside your renders in the three illustrated views. Label assumptions about
> the covered crown and angles the art does not show.

Record any additions or changes to this prompt. For a focused trial, say which
piece or workflow you changed and which baseline you started with.

## Compare and submit

1. Choose an existing commit or saved run as the **before**. State its commit.
2. Capture before and after at the same camera, crop, scale, pose and lighting.
   Shoot three-quarter, illustrated side and rear. Use a separate neutral
   front and true profile for geometry checks. Include the opposite
   three-quarter and underside if you changed cap or head geometry.
3. Put the exact original beside each matching capture. Use the
   [browser comparison](https://blawby.github.io/blawby-mascot/) to inspect a
   run locally. It never uploads the files you choose.
4. If your result is rigged, include the full wave and a hat-off or mid-wave
   hat swap. Check head, cap and hand clearance while it moves.
5. Put the smallest usable source or export and your captures under
   `experiments/<short-run-name>/`, or link the accessible artifact in the PR.
   Include the format and how to open it. If an asset is from an external tool,
   include its applicable license and attribution.

Copy this run record into the PR description or your experiment's README:

```md
Tool, model, version, and effort:
Date:
Base commit or previous run:
Exact prompt and input files:
Settings and human edits:
Playable source or model export:
Before/after captures:
What improved:
What still differs:
License and attribution:
```

Evaluate the visible cheek and chin, eye placement, temple fold, brim and rear
wrap from the illustrated angles. For the unseen angles, evaluate whether the
head and cap remain complete, separate shapes. Capture a failure as evidence
when it explains a tradeoff.
