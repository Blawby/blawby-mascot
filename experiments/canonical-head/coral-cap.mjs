// Fold junctions in the headwear socket's rest space (+Y up, +Z forward).
// The top and overhang stay fixed while the recessed return fits the head.
const peak = [-.15, 1.42, -.018];
const visorFold = [.464, .890, 1.032];
const eave = [
  [-.57, .648, .551], [.96, 1.01, 1.17], [.72, .841, .400],
  [.747, .837, -.132], [.497, .875, -.548], [.012, .760, -.590],
  [-.454, .652, -.548], [-.708, .840, -.289], [-.788, .508, .120],
];
const hem = [
  [-.593, .588, .535], [.143, .745, .621], [.613, .739, .487],
  [.752, .440, -.095], [.535, .365, -.481], [.025, .341, -.535],
  [-.521, .349, -.468], [-.745, .336, -.239], [-.788, .278, .120],
];
// Fitted lip under the outer paper. Its slight recess leaves the visor free.
const lining = [
  [-.582, .608, .533], [.145, .757, .606], [.608, .750, .476],
  [.739, .448, -.092], [.527, .380, -.467], [.025, .356, -.520],
  [-.512, .363, -.455], [-.734, .349, -.232], [-.783, .291, .117],
];

const colors = [0xf05a4c, 0xeb5142, 0xe95442, 0xc9483a];

export function createCoralCap(THREE, paperShader) {
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  function fold(material, ...triangles) {
    geometry.addGroup(positions.length / 3, triangles.length * 3, material);
    for (const triangle of triangles) positions.push(...triangle.flat());
  }
  for (let i = 0; i < eave.length; i++) {
    const next = (i + 1) % eave.length;
    if (i === 0) {
      // The raised crease crosses the broad face of the roof to the visor edge.
      fold(0, [peak, eave[i], visorFold]);
      fold(1, [peak, visorFold, eave[next]]);
      fold(3, [eave[i], hem[i], hem[next]], [eave[i], hem[next], visorFold],
        [visorFold, hem[next], eave[next]]);
    } else {
      fold(i === 1 ? 0 : 1, [peak, eave[i], eave[next]]);
      fold(i === 1 ? 3 : i === 8 ? 1 : 2,
        [eave[i], hem[i], hem[next]], [eave[i], hem[next], eave[next]]);
    }
    fold(3, [hem[i], lining[i], lining[next]], [hem[i], lining[next], hem[next]]);
  }

  // The tucked temple triangle follows the high-side opening beside the visor.
  const tabTip = [.661, .369, .253];
  fold(2, [hem[2], hem[3], tabTip]);

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  const materials = colors.map(color => {
    const material = new THREE.MeshStandardMaterial({
      color, roughness: .96, side: THREE.DoubleSide, flatShading: true,
    });
    if (paperShader) material.onBeforeCompile = paperShader;
    return material;
  });
  const mesh = new THREE.Mesh(geometry, materials);
  mesh.name = 'hat';
  mesh.castShadow = mesh.receiveShadow = true;
  const group = new THREE.Group();
  group.name = 'coral_origami_cap';
  group.add(mesh);
  return group;
}
