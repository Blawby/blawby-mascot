# Blawby paper mascot

Standalone workspace for the folded-paper mascot used in Blawby marketing
prototypes.

- [Original turnaround](references/original-turnaround.png) is the likeness
  reference.
- [Reviewed bare head](references/reviewed-head-comparison.png) shows the
  geometry used to fit the cap.
- [Three.js prototype](threejs/README.md) includes a playable rig and an
  original-versus-render comparison. The cap-22 snapshot is archived as an
  unapproved iteration.
- [Meshy experiment](meshy/README.md) contains the original-art crops, CLI
  reproduction commands, and a static GLB exported through the web app.

## Shared mascot milestone

Build one reusable character with a complete short ivory head, a simple body,
and one skeleton. The original coat and cap fit over that base. The cap
attaches rigidly to the head joint, and later outfits can use the same body
and joints.

| Work | Location | Handoff |
| --- | --- | --- |
| Artwork | [Reference index](references/README.md) | Neutral views with the cap on and off. Identify proposed angles and the inferred area under the cap. |
| Browser rig | [threejs/](threejs/) | One head and wave with the original cap, a simple second hat, and a hat-off view. |
| Meshy study and coordination | [meshy/](meshy/) | Side-by-side shape evidence and targeted experiments as questions arise. |

Start with the [traced head and cap corrections](references/cap-and-head-correction.html).
Compare the three-quarter, illustrated near-side, and rear captures against the
original artwork. Use a neutral front view to check head and eye symmetry. Keep
the broad cheek-to-chin sweep, sharp diagonal brim, pointed temple fold, and
close rear wrap with a broad ivory panel underneath. Run the same short wave with both hats and
check that each holds its shape and clears the head and hand. The second hat
tests fit and reuse. Paul reviews the original cap likeness.

Start likeness reviews with the [original artwork beside the current draft](http://localhost:8000/threejs/comparison.html).
The [rejected proposal comparison](threejs/renders/cap-23-comparison.png) and
[fixed-camera head trial](http://localhost:8000/threejs/head-comparison.html)
record earlier work. The [artwork handoff](references/head-shape-direction.md)
identifies the visible outline and the areas the cap conceals.

To preview either prototype, run `python3 -m http.server 8000` from this
directory. Open [the Three.js viewer](http://localhost:8000/threejs/), its
[comparison](http://localhost:8000/threejs/comparison.html), or the
[Meshy viewer](http://localhost:8000/meshy/viewer.html). Both load pinned
Three.js modules from jsDelivr.

The [Blawby shield](references/blawby-shield.svg) was copied from the platform
repository. Decide on the code license and artwork and trademark terms before
public release.
