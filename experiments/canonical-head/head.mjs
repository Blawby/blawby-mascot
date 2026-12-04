// Neck-local coordinates, with +Y up and +Z facing forward. The head is 1.4
// rig units wide. Only the right half and the center-plane vertices are authored.
export const headWidth = 1.4;
export const eyeDiameter = 0.080;
export const eyeCenter = [0.14, 0.178];
const chinY = 0.035;
const faceZ = y => 0.33 + (y - chinY) * 0.16;

const headPoints = [
  [0, 0.755, 0.015],                                   // 0 crown
  [0, 0.696, 0.269], [0.209, 0.730, 0.177],             // 1–2 front shoulder
  [0.359, 0.645, 0.038], [0.222, 0.729, -0.166],        // 3–4 side and rear shoulder
  [0, 0.701, -0.238],                                   // 5 rear shoulder
  [0, 0.475, faceZ(0.475)], [0.315, 0.416, faceZ(0.416)], // 6–7 brow
  [0.500, 0.310, 0.028], [0.361, 0.412, -0.220],       // 8–9 temple and rear belt
  [0, 0.440, -0.340],                                   // 10 rear belt
  [0, chinY, faceZ(chinY)], [0.141, chinY, faceZ(chinY)], // 11–12 flat chin
  [0.241, 0.073, faceZ(0.073)],                          // 13 inner cheek
  [0.397, 0.160, 0.071], [0.258, 0.121, -0.188],        // 14–15 jaw turn
  [0, 0.114, -0.251],                                   // 16 rear jaw
  [0.155, chinY, -0.041], [0, chinY, -0.130],           // 17–18 underside
  [0.457, 0.462, 0.028],                                // 19 side shoulder
];

const headPanels = [
  [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 5],
  [1, 6, 7], [1, 7, 2], [2, 7, 19], [7, 8, 19], [2, 19, 3],
  [3, 19, 9], [19, 8, 9], [3, 9, 4], [4, 9, 10], [4, 10, 5],
  [6, 11, 12, 13, 7],                                  // broad, planar eye surface
  [7, 13, 8], [8, 13, 14], [8, 14, 15], [8, 15, 9],
  [9, 15, 10], [10, 15, 16], [16, 15, 18], [15, 17, 18],
  [15, 14, 17], [14, 13, 17], [13, 12, 17], [12, 11, 18, 17],
];

const neckPoints = [
  [0, -0.065, 0.087], [0.091, -0.065, 0.066], [0.113, -0.065, 0],
  [0.091, -0.065, -0.066], [0, -0.065, -0.087],
  [0, 0.064, 0.06177], [0.06461, 0.064, 0.04686], [0.08023, 0.064, 0],
  [0.06461, 0.064, -0.04686], [0, 0.064, -0.06177],
];
const neckPanels = [
  [1, 6, 5, 0], [2, 7, 6, 1], [3, 8, 7, 2], [4, 9, 8, 3],
  [4, 3, 2, 1, 0], [5, 6, 7, 8, 9],
];

const eyeSides = 24;
const eyeProfile = [[0.87, -0.002], [1, 0.002], [0.93, 0.007]];
const eyePoints = eyeProfile.flatMap(([radius, depth]) => Array.from({length: eyeSides}, (_, i) => {
  const a = 2 * Math.PI * i / eyeSides;
  const y = eyeCenter[1] + eyeDiameter * radius * Math.sin(a) / 2;
  return [eyeCenter[0] + eyeDiameter * radius * Math.cos(a) / 2, y, faceZ(y) + depth];
}));
const eyeRing = level => Array.from({length: eyeSides}, (_, i) => i + level * eyeSides);
const eyePanels = [eyeRing(0).reverse(), eyeRing(2)];
for (const level of [0, 1]) {
  for (let i = 0; i < eyeSides; i++) {
    const a = level * eyeSides + i;
    const b = level * eyeSides + (i + 1) % eyeSides;
    eyePanels.push([a, b, b + eyeSides, a + eyeSides]);
  }
}

function makeHalf(THREE, points, panels) {
  const position = [], normal = [], uv = [], index = [], edges = new Map();
  const columns = Math.ceil(Math.sqrt(panels.length / 2));
  const rows = Math.ceil(panels.length / columns);
  const quantizeUV = value => Math.round(value * 2 ** 20) / 2 ** 20;
  const corners = points.map(point => new THREE.Vector3(...point).multiplyScalar(headWidth));

  panels.forEach((panel, i) => {
    const vertices = panel.map(key => corners[key]);
    const origin = vertices[0];
    const uAxis = vertices[1].clone().sub(origin).normalize();
    const n = uAxis.clone().cross(vertices[2].clone().sub(origin)).normalize();
    const vAxis = n.clone().cross(uAxis);
    const local = vertices.map(vertex => {
      const delta = vertex.clone().sub(origin);
      return new THREE.Vector2(delta.dot(uAxis), delta.dot(vAxis));
    });
    // Pack one panel per tile. The reflected half uses the opposite atlas half.
    const bounds = new THREE.Box2().setFromPoints(local);
    const size = bounds.getSize(new THREE.Vector2());
    const scale = 0.86 * Math.min(0.5 / columns / size.x, 1 / rows / size.y);
    const tileU = 0.5 + (i % columns + 0.5) * 0.5 / columns;
    const tileV = (Math.floor(i / columns) + 0.5) / rows;
    const center = bounds.getCenter(new THREE.Vector2());
    const first = position.length / 3;
    vertices.forEach((vertex, j) => {
      position.push(...vertex);
      normal.push(...n);
      uv.push(quantizeUV(tileU + (local[j].x - center.x) * scale),
        quantizeUV(tileV + (local[j].y - center.y) * scale));

      const a = panel[j], b = panel[(j + 1) % panel.length];
      edges.set(a < b ? `${a}:${b}` : `${b}:${a}`, [a, b]);
    });
    for (let j = 1; j < vertices.length - 1; j++) index.push(first, first + j, first + j + 1);
  });

  return {position, normal, uv, index, edges: [...edges.values()].map(([a, b]) => [...corners[a], ...corners[b]])};
}

function mirrorHalf(half) {
  const reflect = data => data.map((value, i) => i % 3 === 0 ? -value : value);
  const index = [];
  for (let i = 0; i < half.index.length; i += 3) {
    index.push(half.index[i], half.index[i + 2], half.index[i + 1]);
  }
  return {
    position: reflect(half.position),
    normal: reflect(half.normal),
    uv: half.uv.map((value, i) => i % 2 === 0 ? 1 - value : value),
    index,
    edges: half.edges.map(reflect),
  };
}

function makeMesh(THREE, name, halves, material) {
  const geometry = new THREE.BufferGeometry();
  const offset = halves[0].position.length / 3;
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(halves.flatMap(half => half.position), 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(halves.flatMap(half => half.normal), 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(halves.flatMap(half => half.uv), 2));
  geometry.setIndex(halves.flatMap((half, i) => half.index.map(index => index + i * offset)));
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.castShadow = mesh.receiveShadow = true;
  const edges = halves.flatMap((half, i) => half.edges.filter(edge => !i || edge[0] !== 0 || edge[3] !== 0));
  mesh.userData.panelEdges = edges.flat();
  return mesh;
}

// The existing rig owns the neck joint and the sibling headwear socket.
// The standalone export includes the same socket at its neck-local origin.
export function createHead(THREE, {paper, ink} = {}) {
  paper ??= new THREE.MeshStandardMaterial({color: 0xffdfb6, roughness: 0.96});
  ink ??= new THREE.MeshStandardMaterial({color: 0x214477, roughness: 0.88});
  const group = new THREE.Group();
  group.name = 'blawby_head_candidate';
  for (const [name, points, panels] of [['head', headPoints, headPanels], ['neck_peg', neckPoints, neckPanels]]) {
    const half = makeHalf(THREE, points, panels);
    group.add(makeMesh(THREE, name, [half, mirrorHalf(half)], paper));
  }
  const eye = makeHalf(THREE, eyePoints, eyePanels);
  group.add(makeMesh(THREE, 'eye_0', [mirrorHalf(eye)], ink), makeMesh(THREE, 'eye_1', [eye], ink));
  return group;
}
