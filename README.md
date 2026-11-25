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

To preview either prototype, run `python3 -m http.server 8000` from this
directory. Open [the Three.js viewer](http://localhost:8000/threejs/), its
[comparison](http://localhost:8000/threejs/comparison.html), or the
[Meshy viewer](http://localhost:8000/meshy/viewer.html). Both load pinned
Three.js modules from jsDelivr.

The [Blawby shield](references/blawby-shield.svg) was copied from the platform
repository. Decide on the code license and artwork and trademark terms before
public release.
