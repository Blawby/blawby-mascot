const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:8017';
const threeBase = 'https://cdn.jsdelivr.net/npm/three@0.170.0/';

function save(name, url) {
  fs.writeFileSync(path.join(__dirname, name), Buffer.from(url.split(',')[1], 'base64'));
}

async function main() {
  const browser = await chromium.launch({headless: true, channel: 'chrome'});
  try {
    const page = await browser.newPage();
    if (process.env.THREE_PACKAGE) {
      await page.route(threeBase + '**', route => route.fulfill({
        path: path.join(process.env.THREE_PACKAGE, route.request().url().slice(threeBase.length)),
        contentType: 'text/javascript',
      }));
    }
    await page.goto(origin + '/threejs/');
    await page.waitForFunction(() => document.querySelector('#paper-helper-study').rig);
    const result = await page.evaluate(async threeBase => {
      const {GLTFExporter} = await import(threeBase + 'examples/jsm/exporters/GLTFExporter.js');
      const root = document.querySelector('#paper-helper-study');
      const rig = root.rig, T = rig.THREE;
      const view = root.querySelector('[data-headwear]');
      function wear(value) {
        view.value = value;
        view.dispatchEvent(new Event('change'));
      }
      const original = async name => {
        if (!name) return null;
        const img = new Image();
        img.src = 'renders/' + name;
        await img.decode();
        return img;
      };
      const views = [
        ['Front', '0°', [0, 0, 0], null],
        ['Three-quarter', 'Artwork angle', [-.59, .16, -.05], 'original-quarter.webp'],
        ['Side', 'Illustrated side angle', [-1.34, .16, -.05], 'original-art_side.webp'],
        ['Rear', 'Artwork angle', [3.04, .16, .02], 'original-back.webp'],
      ];
      const references = await Promise.all(views.map(view => original(view[3])));
      const board = document.createElement('canvas');
      const tileW = 396, tileH = 304;
      board.width = 56 + views.length * tileW;
      board.height = 1160;
      const ctx = board.getContext('2d');
      ctx.fillStyle = '#faf4eb';
      ctx.fillRect(0, 0, board.width, board.height);
      ctx.fillStyle = '#192c40';
      ctx.font = '600 43px Arial';
      ctx.fillText('Blawby · coral origami cap', 40, 61);
      ctx.fillStyle = '#58616d';
      ctx.font = '21px Arial';
      ctx.fillText('Original turnaround  /  Same rig and cameras with the cap on and off', 40, 97);
      views.forEach(([label, angle], i) => {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#192c40';
        ctx.font = '600 20px Arial';
        ctx.fillText(label, 28 + (i + .5) * tileW, 133);
        ctx.fillStyle = '#58616d';
        ctx.font = '17px Arial';
        ctx.fillText(angle, 28 + (i + .5) * tileW, 156);
      });
      ctx.textAlign = 'left';

      const renderer = new T.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
      renderer.setSize(tileW, tileH);
      renderer.setClearColor(0xfaf4eb);
      renderer.toneMapping = rig.renderer.toneMapping;
      renderer.toneMappingExposure = rig.renderer.toneMappingExposure;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = rig.renderer.shadowMap.type;
      const halfY = 1.14, halfX = halfY * tileW / tileH;
      const camera = new T.OrthographicCamera(-halfX, halfX, halfY, -halfY, .1, 22);
      const neck = rig.bones.find(bone => bone.name === 'neck');
      const aim = neck.localToWorld(new T.Vector3(0, .64, .09));
      const headParts = new Set(['head', 'neck_peg', 'eye_0', 'eye_1', 'hat']);
      const eyeCenters = ['eye_0', 'eye_1'].map(name => {
        const mesh = rig.parts[name];
        mesh.geometry.computeBoundingBox();
        return mesh.localToWorld(mesh.geometry.boundingBox.getCenter(new T.Vector3()));
      });
      function cameraFor([yaw, pitch, roll]) {
        camera.position.copy(aim).addScaledVector(new T.Vector3(
          Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch),
        ), 6);
        camera.lookAt(aim);
        camera.rotateZ(roll);
        camera.updateMatrixWorld();
      }
      function toPixel(point) {
        const p = point.clone().project(camera);
        return [(p.x + 1) * tileW / 2, (1 - p.y) * tileH / 2];
      }
      function rowTitle(y, label) {
        ctx.strokeStyle = '#d9cdbf';
        ctx.beginPath();
        ctx.moveTo(38, y);
        ctx.lineTo(board.width - 38, y);
        ctx.stroke();
        ctx.font = '600 20px Arial';
        ctx.fillStyle = '#192c40';
        ctx.fillText(label, 40, y + 24);
      }
      rowTitle(170, 'Original artwork');
      const artScales = [0, .72, .72, .72];
      for (const [i, ref] of references.entries()) {
        const x = 28 + i * tileW, y = 206;
        if (!ref) {
          ctx.font = '19px Arial';
          ctx.fillStyle = '#58616d';
          ctx.textAlign = 'center';
          ctx.fillText('Front view absent from the turnaround', x + tileW / 2, y + 139);
          ctx.textAlign = 'left';
          continue;
        }
        cameraFor(views[i][2]);
        const [a, b] = eyeCenters.map(toPixel);
        const eyes = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        const chin = toPixel(neck.localToWorld(new T.Vector3(0, .049, .462)));
        const [artX, artY, renderX, renderY] = [
          [],
          [227, 266, eyes[0], eyes[1]],
          [234, 254, b[0], b[1]],
          [188, 308, tileW / 2, chin[1]],
        ][i];
        const scale = artScales[i];
        ctx.drawImage(ref, x + renderX - artX * scale, y + renderY - artY * scale,
          ref.width * scale, ref.height * scale);
      }

      const visibility = new Map();
      rig.scene.traverse(node => {
        if (node.isMesh) visibility.set(node, node.visible);
      });
      for (const node of rig.scene.children) if (node.isMesh) node.visible = false;
      for (const [row, [label, selection]] of [['Cap on', 'coral'], ['Cap off', 'none']].entries()) {
        const y = 506 + row * 320;
        rowTitle(y, label);
        wear(selection);
        rig.clerk.traverse(node => {
          if (node.isMesh) node.visible = headParts.has(node.name);
        });
        for (const [i, view] of views.entries()) {
          cameraFor(view[2]);
          renderer.render(rig.scene, camera);
          ctx.drawImage(renderer.domElement, 28 + i * tileW, y + 27);
        }
      }

      for (const [mesh, visible] of visibility) mesh.visible = visible;
      const slider = root.querySelector('[aria-label="Wave time"]');
      slider.value = '2.3';
      slider.dispatchEvent(new Event('input'));
      const toggle = document.createElement('canvas');
      toggle.width = 920;
      toggle.height = 584;
      const tctx = toggle.getContext('2d');
      tctx.fillStyle = '#faf4eb';
      tctx.fillRect(0, 0, toggle.width, toggle.height);
      tctx.fillStyle = '#192c40';
      tctx.font = '600 33px Arial';
      tctx.fillText('Blawby · same wave pose', 34, 51);
      tctx.fillStyle = '#58616d';
      tctx.font = '19px Arial';
      tctx.fillText('At 2.3 seconds, with the coral cap attached and removed', 35, 81);
      renderer.setSize(440, 435);
      const fullCamera = new T.OrthographicCamera(-1.95, 1.95, 1.93, -1.93, .1, 22);
      const fullTarget = new T.Vector3(.13, 1.55, .04);
      fullCamera.position.copy(fullTarget).add(new T.Vector3(-2.25, 1.12, 5.4));
      fullCamera.lookAt(fullTarget);
      for (const [i, [label, selection]] of [['Cap on', 'coral'], ['Cap off', 'none']].entries()) {
        wear(selection);
        renderer.render(rig.scene, fullCamera);
        tctx.drawImage(renderer.domElement, 20 + i * 440, 98);
        tctx.fillStyle = '#192c40';
        tctx.font = '600 21px Arial';
        tctx.textAlign = 'center';
        tctx.fillText(label, 240 + i * 440, 543);
      }

      wear('coral');
      const cap = rig.slots.headwear.children[0].clone(true);
      const binary = await new GLTFExporter().parseAsync(cap, {binary: true});
      const capUrl = await new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(new Blob([binary], {type:'model/gltf-binary'}));
      });
      return {comparison: board.toDataURL(), toggle: toggle.toDataURL(), cap: capUrl};
    }, threeBase);
    assert(result.comparison.startsWith('data:image/png'));
    assert(result.toggle.startsWith('data:image/png'));
    assert(result.cap.startsWith('data:model/gltf-binary'));
    save('cap-review.png', result.comparison);
    save('wave-cap-toggle.png', result.toggle);
    save('blawby-coral-cap.glb', result.cap);
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
