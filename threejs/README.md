# Three.js paper mascot

From the repository root, run `python3 -m http.server 8000`, then open
`http://localhost:8000/threejs/`. The viewer loads Three.js 0.170.0 and SVGLoader
from jsDelivr and the exact shield from `references/blawby-shield.svg`.

Candidate 40 corrects the visible face plane: the lower face recedes beneath
the brim, rather than projecting forward in an upward tilt. The low brim turn
and cheek fold are aligned together; the chin remains short. The covered crown
and temple return are fitted to that face. The rear lower cheek is fuller and
its broad visible side uses one continuous paper plane, removing a chopped
internal diagonal. A soft front fill and adjusted cream/coral/navy materials
bring the paper appearance closer to the original.

The rigid head and separate, interchangeable caps remain on the same 20-bone
rig. Coral cap, navy fit-test hat and hat off share the same 6.4-second wave.
Hat changes retain the head, skeleton, camera and playhead. Bones toggle and
modular coat/plain outfit remain available. No skin deformation or cloth
physics was added.

`comparison.html` places the exact original crops at left and actual current
viewer captures at right, at equal overall head-and-cap height. It links the
full-body comparison, previous passes and `headwear.html` recorded wave proof.
Approximate artwork cameras stay fixed through this geometry pass. Current
captures use `cap-40-*`; all committed earlier captures remain untouched.

`renders/headwear-verification.json` records 129 sampled poses per mode,
matching bone poses, rigid head attachment, zero detected head/hand–hat
intersections, visible bones toggle, mid-wave swaps and playable local videos.
The cap-22 archive retains its original SHA-256.

Remaining likeness differences include two visible near-side eyes instead of
one round eye, cap crest, lighting and paper texture. The covered crown and
neutral straight-on view are proposals. Candidate 40 is not final visual
approval. Trial 36's unfitted crown intersected the cap; 37 fitted that crown,
38 tested the front fill, and 39 tested the broader cheek before 40 removed the
extra diagonal and adjusted the palette. Their source-left sheets are saved.
Earlier face-fold trials 33/34 and eye trial 35 remain documented in their saved
comparison images, JSON and Git. No rejected head is a second live code path.

The current in-chat review is generated from this canonical viewer, with exact
original artwork beside it. `renders/inline-current-40-verification.json`
checks the actual sandbox: complete wave, hat swaps, bones, reference images,
and unclipped head framing at 320, 736 and 1056 px. The old embedded revision 22
is not the current review. No server/iOS application code or release paths are
changed by this isolated mascot work.
