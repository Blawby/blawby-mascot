const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:8017';
const threeBase = 'https://cdn.jsdelivr.net/npm/three@0.170.0/';
const modulePath = '/experiments/canonical-head/head.mjs';

function save(name, data) {
  fs.writeFileSync(path.join(__dirname, name), Buffer.from(data.split(',')[1], 'base64'));
}

async function capture(page) {
  await page.route(origin + '/canonical-head-capture', route => route.fulfill({
    contentType: 'text/html',
    body: `<link rel="icon" href="data:,"><script type="importmap">{"imports":{"three":"${threeBase}build/three.module.js"}}</script>`,
  }));
  await page.goto(origin + '/canonical-head-capture');
  return page.evaluate(async ({threeBase, modulePath}) => {
    const T = await import(threeBase + 'build/three.module.js');
    const {GLTFLoader} = await import(threeBase + 'examples/jsm/loaders/GLTFLoader.js');
    const {createHead} = await import(modulePath);
    const model = createHead(T);
    const scene = new T.Scene();
    scene.add(model, new T.HemisphereLight(0xfff1df, 0xe0c2a3, 2.4));
    for (const [color, intensity, xyz] of [
      [0xfff8ef, 1.75, [-3, 5, 5]], [0xfff4e8, 1.1, [3, 4, -5]],
      [0xe4efff, 0.42, [3, 1, 3]],
    ]) {
      const light = new T.DirectionalLight(color, intensity);
      light.position.set(...xyz);
      scene.add(light);
    }
    const renderer = new T.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
    renderer.setSize(300, 236);
    renderer.setClearColor(0xfaf4ea);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.87;
    const board = document.createElement('canvas');
    board.width = 1872;
    board.height = 1000;
    const ctx = board.getContext('2d');
    ctx.fillStyle = '#faf4ea';
    ctx.fillRect(0, 0, board.width, board.height);
    ctx.fillStyle = '#172b40';
    ctx.font = '600 46px Arial';
    ctx.fillText('Blawby · bare head', 44, 68);
    ctx.fillStyle = '#566170';
    ctx.font = '22px Arial';
    ctx.fillText('Approval candidate   /   Six orthographic views at a common scale', 45, 106);

    const views = [
      ['Front', '0°', 0], ['Three-quarter', '+32°', 32], ['Opposite three-quarter', '−32°', -32],
      ['Side', '90°', 90], ['Rear', '180°', 180], ['Top', '90° elevation', null],
    ];
    const wireMask = new T.MeshBasicMaterial({
      color: 0xfaf4ea, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    });
    const silhouette = new T.MeshBasicMaterial({color: 0x172b40});
    const ink = new T.LineBasicMaterial({color: 0x38516a});
    const materials = model.children.map(mesh => mesh.material);
    const wire = new T.Group();
    for (const mesh of model.children) {
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(mesh.userData.panelEdges, 3));
      wire.add(new T.LineSegments(geo, ink));
    }
    scene.add(wire);
    const scale = 0.67;
    const halfWidth = scale * 300 / 236;
    const camera = new T.OrthographicCamera(-halfWidth, halfWidth, scale, -scale, 0.1, 10);
    const target = new T.Vector3(0, 0.483, 0.038);
    function setCamera(yaw) {
      if (yaw === null) {
        camera.position.copy(target).add(new T.Vector3(0, 4, 0));
        camera.up.set(0, 0, -1);
      } else {
        const radians = T.MathUtils.degToRad(yaw);
        camera.position.copy(target).add(new T.Vector3(Math.sin(radians), 0, Math.cos(radians)).multiplyScalar(4));
        camera.up.set(0, 1, 0);
      }
      camera.lookAt(target);
    }
    function drawColumnLabel(context, x, name, angle) {
      context.textAlign = 'center';
      context.fillStyle = '#172b40';
      context.font = '600 19px Arial';
      context.fillText(name, x + 150, 136);
      context.fillStyle = '#566170';
      context.font = '16px Arial';
      context.fillText(angle, x + 150, 155);
      context.textAlign = 'left';
    }
    for (const [row, label] of ['Solid', 'Wireframe', 'Silhouette'].entries()) {
      const y = 162 + row * 264;
      ctx.strokeStyle = '#d7c9b9';
      ctx.beginPath();
      ctx.moveTo(44, y);
      ctx.lineTo(board.width - 44, y);
      ctx.stroke();
      ctx.fillStyle = '#172b40';
      ctx.font = '600 19px Arial';
      ctx.fillText(label, 44, y + 24);
      model.children.forEach((mesh, i) => {
        mesh.material = row === 0 ? materials[i] : row === 1 ? wireMask : silhouette;
      });
      wire.visible = row === 1;
      for (const [col, [name, angle, yaw]] of views.entries()) {
        const x = 36 + col * 300;
        setCamera(yaw);
        renderer.render(scene, camera);
        ctx.drawImage(renderer.domElement, x, y + 26);
        if (row === 0) drawColumnLabel(ctx, x, name, angle);
      }
    }

    scene.remove(model);
    const loader = new GLTFLoader();
    const moduleUrl = new URL(modulePath, location.href);
    const [before, after] = await Promise.all(['blawby-head-before-refinement.glb', 'blawby-canonical-head.glb']
      .map(name => loader.loadAsync(new URL(name, moduleUrl).href)));
    const comparison = document.createElement('canvas');
    comparison.width = board.width;
    comparison.height = 710;
    const compare = comparison.getContext('2d');
    compare.fillStyle = '#faf4ea';
    compare.fillRect(0, 0, comparison.width, comparison.height);
    compare.fillStyle = '#172b40';
    compare.font = '600 46px Arial';
    compare.fillText('Blawby · temple and crown refinement', 44, 68);
    compare.fillStyle = '#566170';
    compare.font = '22px Arial';
    compare.fillText('Exported GLBs   /   Identical orthographic cameras, scale and lighting', 45, 106);
    for (const [row, [label, gltf]] of [['Before', before], ['Refined', after]].entries()) {
      const y = 162 + row * 264;
      compare.strokeStyle = '#d7c9b9';
      compare.beginPath();
      compare.moveTo(44, y);
      compare.lineTo(comparison.width - 44, y);
      compare.stroke();
      compare.fillStyle = '#172b40';
      compare.font = '600 19px Arial';
      compare.fillText(label, 44, y + 24);
      scene.add(gltf.scene);
      for (const [col, [name, angle, yaw]] of views.entries()) {
        const x = 36 + col * 300;
        setCamera(yaw);
        renderer.render(scene, camera);
        compare.drawImage(renderer.domElement, x, y + 26);
        if (row === 0) drawColumnLabel(compare, x, name, angle);
      }
      scene.remove(gltf.scene);
    }
    return {board: board.toDataURL(), comparison: comparison.toDataURL()};
  }, {threeBase, modulePath});
}

async function main() {
  const browser = await chromium.launch({headless: true, channel: 'chrome'});
  try {
    const page = await browser.newPage();
    if (process.env.THREE_PACKAGE) {
      await page.route(threeBase + '**', route => {
        const relative = route.request().url().slice(threeBase.length);
        return route.fulfill({path: path.join(process.env.THREE_PACKAGE, relative), contentType: 'text/javascript'});
      });
    }
    const artifacts = await capture(page);
    assert(artifacts.board.startsWith('data:image/png'));
    assert(artifacts.comparison.startsWith('data:image/png'));
    save('orthographic-review.png', artifacts.board);
    save('before-and-after.png', artifacts.comparison);
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
