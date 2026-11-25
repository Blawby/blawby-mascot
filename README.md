# Blawby paper mascot

Standalone workspace for the folded-paper mascot used in Blawby marketing
prototypes.

- [Original turnaround](references/original-turnaround.png) is the likeness
  reference.
- [Reviewed bare head](references/reviewed-head-comparison.png) shows the
  geometry used to fit the cap.
- [Cap fit study](references/cap-fit-study.png) illustrates the cap and shield
  relationship.
- [Three.js prototype](threejs/) contains the procedural rig and hat studies.
  The cap-22 snapshot is archived as an unapproved iteration.
- [Meshy CLI experiment](meshy/README.md) records the input views and reproduction commands.

To preview the Three.js snapshot, run `python3 -m http.server 8000` from
this directory and open `http://localhost:8000/threejs/cap-22-unapproved.html`.
The prototype loads its pinned Three.js module from jsDelivr.

The [Blawby shield](references/blawby-shield.svg) was copied from the platform
repository. Decide on the code license and artwork and trademark terms before
public release.
