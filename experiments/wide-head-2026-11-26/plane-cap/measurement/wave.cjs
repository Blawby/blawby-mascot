const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:1100,height:900}});
await p.goto('http://127.0.0.1:8031/experiments/wide-head-2026-11-26/plane-cap/');
await p.waitForFunction(()=>document.querySelector('#paper-helper-study').rig);
await p.locator('[data-headwear]').selectOption('coral');await p.locator('[data-focus]').selectOption('character');
const shots=[];for(const v of ['quarter','front','profile']){await p.locator('[data-view]').selectOption(v);
await p.evaluate(()=>{const s=document.querySelector('input[type=range]');s.value=2.2;s.dispatchEvent(new Event('input'));});await p.waitForTimeout(300);
shots.push(await p.evaluate(()=>{const r=document.querySelector('#paper-helper-study').rig,R=r.renderer;R.setPixelRatio(1);R.setSize(480,600,false);r.camera.aspect=.8;r.camera.updateProjectionMatrix();R.render(r.scene,r.camera);return R.domElement.toDataURL().split(',')[1];}));}
const bd=await b.newPage({viewport:{width:1500,height:600}});
await bd.setContent(`<body style="margin:0;background:#f7efe3;display:flex;gap:8px;padding:8px">${shots.map(s=>`<img style="width:490px;background:#fff" src="data:image/png;base64,${s}">`).join('')}</body>`);
await bd.screenshot({path:process.argv[2],fullPage:true});await b.close();})();
