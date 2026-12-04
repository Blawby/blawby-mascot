import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHead, eyeDiameter, headWidth} from './head.mjs';
import {createCoralCap} from './coral-cap.mjs';

const three = process.env.THREE_PACKAGE
  ? pathToFileURL(resolve(process.env.THREE_PACKAGE)).href + '/'
  : 'three/';
const T = await import(three + 'build/three.module.js');
const {GLTFLoader} = await import(three + 'examples/jsm/loaders/GLTFLoader.js');

function verifyReflection(a, b, offset = 0) {
  for (const attribute of ['position', 'normal', 'uv']) {
    const src = a.getAttribute(attribute), dst = b.getAttribute(attribute);
    const count = offset || src.count;
    for (let i = 0; i < count; i++) {
      // Use numeric equality so ±0 count as the same coordinate.
      assert((attribute === 'uv' ? 1 - src.getX(i) : -src.getX(i)) === dst.getX(i + offset));
      assert(src.getY(i) === dst.getY(i + offset));
      if (attribute !== 'uv') assert(src.getZ(i) === dst.getZ(i + offset));
    }
  }
  const count = offset ? a.index.count / 2 : a.index.count;
  const start = offset ? count : 0;
  for (let i = 0; i < count; i += 3) {
    assert.equal(a.index.getX(i) + offset, b.index.getX(start + i));
    assert.equal(a.index.getX(i + 2) + offset, b.index.getX(start + i + 1));
    assert.equal(a.index.getX(i + 1) + offset, b.index.getX(start + i + 2));
  }
}

function verifySolid(geometry) {
  const p = geometry.getAttribute('position'), n = geometry.getAttribute('normal'), edges = new Map();
  let volume = 0;
  for (let i = 0; i < geometry.index.count; i += 3) {
    const [ia, ib, ic] = geometry.index.array.slice(i, i + 3);
    const [a, b, c] = [ia, ib, ic].map(index => new T.Vector3().fromBufferAttribute(p, index));
    const cross = b.clone().sub(a).cross(c.clone().sub(a));
    assert(cross.lengthSq() > 0, 'Degenerate face');
    assert(cross.normalize().dot(new T.Vector3().fromBufferAttribute(n, ia)) > 0.99999);
    volume += a.dot(b.clone().cross(c)) / 6;
    for (const [u, v] of [[a, b], [b, c], [c, a]]) {
      const x = u.toArray().join(','), y = v.toArray().join(',');
      const key = [x, y].sort().join('|');
      const edge = edges.get(key) ?? {count: 0, direction: 0};
      edge.count++;
      edge.direction += x < y ? 1 : -1;
      edges.set(key, edge);
    }
  }
  assert(volume > 0, 'Mesh faces must point outward');
  for (const {count, direction} of edges.values()) {
    assert.equal(count, 2, 'Each welded edge must have exactly two faces');
    assert.equal(direction, 0, 'Faces on a shared edge must have opposite edge directions');
  }
}

async function loadGLB(name, sha256) {
  const bytes = await readFile(new URL(name, import.meta.url));
  if (sha256) assert.equal(createHash('sha256').update(bytes).digest('hex'), sha256, 'Approved GLB bytes must remain intact');
  return new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '');
}

const {scene, animations} = await loadGLB('./blawby-canonical-head.glb',
  'ad6c48d172f9e866c6620381b12a768341c3e53b6bbda48ee72d65ddb6e0e45a');
assert.equal(animations.length, 0);
const source = createHead(T);
const exported = scene.getObjectByName(source.name);
assert(exported);
assert.deepEqual(exported.children.map(node => node.name), [...source.children.map(node => node.name), 'headwear']);
assert.deepEqual(exported.getObjectByName('headwear').matrix.elements, new T.Matrix4().elements);
for (const mesh of source.children) {
  const geometry = exported.getObjectByName(mesh.name).geometry;
  verifySolid(geometry);
  for (const attribute of ['position', 'normal', 'uv']) {
    assert.deepEqual(geometry.getAttribute(attribute).array, mesh.geometry.getAttribute(attribute).array);
  }
  assert.deepEqual(geometry.index.array, mesh.geometry.index.array);
}

const [head, neck, left, right] = source.children.map(mesh => mesh.geometry);
verifyReflection(head, head, head.getAttribute('position').count / 2);
verifyReflection(neck, neck, neck.getAttribute('position').count / 2);
verifyReflection(right, left);
for (const geometry of [head, left, right]) geometry.computeBoundingBox();
const width = head.boundingBox.getSize(new T.Vector3()).x;
assert(Math.abs(width - headWidth) < 1e-6);
assert(Math.abs(head.boundingBox.getSize(new T.Vector3()).y / width - 0.72) < 1e-6);
const center = geometry => geometry.boundingBox.getCenter(new T.Vector3());
assert(Math.abs((center(right).x - center(left).x) / width - 0.28) < 1e-6);
assert.equal(center(left).y, center(right).y);
assert(Math.abs(right.boundingBox.getSize(new T.Vector3()).x / width - eyeDiameter) < 1e-6);

const {scene: baseline} = await loadGLB('./blawby-head-before-refinement.glb');
const baseHead = baseline.getObjectByName('head').geometry;
baseHead.computeBoundingBox();
assert(baseHead.boundingBox.equals(head.boundingBox), 'Head width, height and depth must match the baseline');
assert.deepEqual(baseHead.index.array, head.index.array);
assert(baseline.getObjectByName('headwear').matrix.equals(exported.getObjectByName('headwear').matrix));
for (const name of ['neck_peg', 'eye_0', 'eye_1']) {
  const before = baseline.getObjectByName(name).geometry;
  const after = exported.getObjectByName(name).geometry;
  assert.deepEqual(before.index.array, after.index.array);
  for (const attribute of ['position', 'uv', 'normal']) {
    assert.deepEqual(before.getAttribute(attribute).array, after.getAttribute(attribute).array);
  }
}
const beforePositions = baseHead.getAttribute('position'), afterPositions = head.getAttribute('position');
const unique = new Set(), moved = new Set();
for (let i = 0; i < beforePositions.count; i++) {
  const [x, y, z] = [beforePositions.getX(i), beforePositions.getY(i), beforePositions.getZ(i)];
  const oldVertex = [x, y, z].join(',');
  const newVertex = [afterPositions.getX(i), afterPositions.getY(i), afterPositions.getZ(i)].join(',');
  unique.add(newVertex);
  if (oldVertex === newVertex) continue;
  moved.add(oldVertex);
  assert(y / width > 0.075, 'Chin and underside vertices must be preserved');
  assert(Math.abs(z / width - (0.33 + (y / width - 0.035) * 0.16)) > 1e-6,
    'Eye plane vertices must be preserved');
}
assert.equal(unique.size, 32);
assert(moved.size > 0, 'Refinement must move shell vertices');
console.log('Passed exact position, normal, topology and UV reflection for the head, neck and eyes.');
console.log('Passed outward, watertight topology and source-to-GLB geometry and socket checks.');
console.log('Compared both GLBs. Head bounds, face plane, chin, topology, eyes, neck and socket match.');
console.log(`Head shell: ${unique.size} unique positions, ${head.index.count / 3} triangles. Eye centers: 28% of front head width.`);

function triangles(mesh) {
  const {index, attributes: {position}} = mesh.geometry;
  return Array.from({length: (index?.count ?? position.count) / 3}, (_, i) => [0, 1, 2].map(k => {
    const vertex = 3 * i + k;
    return new T.Vector3().fromBufferAttribute(position, index ? index.getX(vertex) : vertex);
  }));
}

function segmentCrossesTriangle(from, to, triangle) {
  const direction = to.clone().sub(from);
  const length = direction.length();
  const hit = new T.Ray(from, direction.divideScalar(length)).intersectTriangle(...triangle, false, new T.Vector3());
  return hit && hit.distanceToSquared(from) <= length * length + 1e-12;
}

function intersects(a, b) {
  return a.some((p, i) => segmentCrossesTriangle(p, a[(i + 1) % 3], b)) ||
    b.some((p, i) => segmentCrossesTriangle(p, b[(i + 1) % 3], a));
}

const capSource = triangles(createCoralCap(T).getObjectByName('hat'));
const {scene: accessoryScene, animations: accessoryAnimations} = await loadGLB('./blawby-coral-cap.glb');
assert.equal(accessoryAnimations.length, 0);
assert.equal(accessoryScene.children[0].name, 'coral_origami_cap');
assert(accessoryScene.children[0].matrix.equals(new T.Matrix4()));
const capExport = [];
accessoryScene.traverse(node => {
  assert(!node.isBone && !node.isSkinnedMesh, 'The accessory must be independent of the skeleton');
  if (node.isMesh) capExport.push(...triangles(node));
});
const signature = faces => faces.map(triangle => triangle.flatMap(p => p.toArray()).join(',')).sort();
assert.deepEqual(signature(capExport), signature(capSource));
const anatomy = source.children.flatMap(triangles);
for (let step = 0; step <= 120; step++) {
  const y = step / 100;
  for (const triangle of capExport) {
    const lifted = triangle.map(p => new T.Vector3(p.x, p.y + y, p.z));
    assert(!anatomy.some(face => intersects(face, lifted)), `Cap crosses the anatomy at lift ${y}`);
  }
}
console.log('Cap GLB matches rig geometry. No cap-to-anatomy intersections at the seated pose or 120 lift samples.');
