# Blawby canonical head and coral cap

- [Before and after](before-and-after.png) with both exported GLBs rendered at the same six orthographic camera positions, scale and lighting.
- [Six-view review sheet](orthographic-review.png) with solid, hidden-line wireframe and silhouette passes at one orthographic scale.
- [Approved bare head GLB](blawby-canonical-head.glb) with the head shell, mirrored eyes, neck stub and empty `headwear` socket.
- [Coral cap GLB](blawby-coral-cap.glb) and [matched original, cap-on and cap-off renders](cap-review.png).
- [Same full-character wave pose with the cap on and off](wave-cap-toggle.png).
- [Modular character viewer](../../threejs/) and [bare head on the existing rig](../../threejs/?head=bare).

## Geometry and attachments

[The original three-quarter artwork](../../threejs/renders/original-quarter.webp)
shows the two low navy eyes, broad face and folded cheeks. The crown uses the
revised bare-head concept because the cap covers it in the artwork. The front
orthographic view uses a level eye line, with center separation of 28% and each
eye diameter of 8% of the maximum visible face width across the cheeks. The
eye line sits 14.3% of that width above the flattened chin. The head shell is
0.72 widths high, 0.7404 widths deep and 1.4 rig units wide. The refinement
raises the crown shoulders and fills the transitions around the temples.

[The mesh source](head.mjs) authors the right half. The opposite half reflects
X, reverses triangle winding, and mirrors U about 0.5. Coincident center-plane
positions share the same shape and use separate UV islands. The review
wireframe shows the authored panel boundaries and center seam.

The head group attaches at the existing `neck` bone origin. The existing
`headwear` socket is a sibling at the same origin and orientation, with +Y up
and +Z forward. The GLB includes an empty socket at this same transform. Fit
future headwear to the approved head in that space. The approved GLB retains
the exact bytes of the refined asset, and verification pins its SHA-256 and
compares the viewer source against its geometry.

The coral cap has a raised diagonal visor fold, broad triangular roof faces,
a low temple tab and a recessed return fitted inside the opening. It mounts
as a rigid accessory. The viewer keeps the ivory paper grain in object space
and renders the head and cap with flat shading. The GLBs carry geometry and
material colors. The paper-grain shader, bones and animation run in the
viewer.

The turnaround provides three-quarter, illustrated side and rear references.
The front render is a straight-on model view.

## Verification

The GLB matches the source mesh buffers. The head shell, neck stub and eyes
pass exact reflection checks for positions, normals, triangle winding and UVs.
All four solids have outward winding and two incident faces per welded edge.
The head shell has 32 unique positions and 60 triangles. Comparing it with
the [previous GLB](blawby-head-before-refinement.glb) confirmed identical
head bounds, triangle indices, face plane, chin, eyes, neck and socket.

The cap GLB matches the socket-local accessory geometry. Its triangles
cleared the head, eyes and neck at the seated position and 120 sampled
positions along a vertical lift.

The browser check compared the previous rig and modular viewer at five wave
times. All 20 bone transforms, the headwear socket and the sampled coat,
mitten and shoe transforms matched. The head parts retained the same
geometry and transforms during cap removal, remounting and outfit changes.
The cap and right mitten did not intersect at 129 sampled wave times.

To regenerate the review sheets, run `python3 -m http.server 8017` from
the repository root. Run `node experiments/canonical-head/capture.cjs`
for the bare head sheets and `node experiments/canonical-head/capture-cap.cjs`
for the cap comparison and cap GLB, with Playwright and Chrome available. Set `PLAYWRIGHT_MODULE` for a separate Playwright install and
`THREE_PACKAGE` to a local Three.js 0.170.0 package to avoid CDN loading.
Run `node experiments/canonical-head/verify.mjs` with the same Three.js version
installed or supplied through `THREE_PACKAGE`.
