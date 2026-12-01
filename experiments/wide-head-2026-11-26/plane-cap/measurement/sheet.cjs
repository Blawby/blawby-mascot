// Renders the viewer's art-matched cameras (artwork | model | artwork over model)
// and a row of model-only views, into one sheet.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const page_=process.argv[2]||'experiments/wide-head-2026-11-26/plane-cap/';
const out=process.argv[3]||__dirname+'/sheet.png';
(async()=>{
  const b=await chromium.launch({channel:'chrome'});
  const p=await b.newPage({viewport:{width:1300,height:900},deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await p.goto('http://127.0.0.1:8031/'+page_);
  const ok=await p.waitForFunction(()=>document.querySelector('#paper-helper-study').rig||!document.querySelector('[data-error]').hidden,{},{timeout:30000})
    .then(()=>p.evaluate(()=>!!document.querySelector('#paper-helper-study').rig));
  if(!ok){console.error('LOAD FAILED',await p.locator('[data-error]').textContent(),errors);await b.close();process.exit(1);}
  await p.locator('[data-focus]').selectOption('head');await p.locator('[data-headwear]').selectOption('coral');
  const seek=t=>p.evaluate(t=>{const s=document.querySelector('input[type=range]');s.value=t;s.dispatchEvent(new Event('input'));},t);
  const rows=[];
  for(const [view,t] of [['art_hero',2.2],['art_side',0],['back',0]]){
    await p.locator('[data-view]').selectOption(view);await seek(t);await p.waitForTimeout(300);
    rows.push([(await p.locator('[data-reference] img').screenshot()).toString('base64'),(await p.locator('.rig-stage canvas').screenshot()).toString('base64')]);
  }
  const extra=[];
  for(const [yaw,pitch] of [[.86,.08],[0,0],[Math.PI/2,0],[-.2,-.5]]){
    extra.push(await p.evaluate(({yaw,pitch})=>{
      const r=document.querySelector('#paper-helper-study').rig,T=r.THREE,renderer=r.renderer;
      renderer.setSize(400,300,false);r.camera.aspect=4/3;r.camera.fov=25;r.camera.updateProjectionMatrix();
      const target=new T.Vector3(0,2.3,.05),ray=new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
      r.camera.position.copy(target).addScaledVector(ray,4.6);r.camera.lookAt(target);r.camera.updateMatrixWorld(true);
      renderer.render(r.scene,r.camera);return renderer.domElement.toDataURL().split(',')[1];
    },{yaw,pitch}));
  }
  const img=s=>`data:image/png;base64,${s}`;
  const board=await b.newPage({viewport:{width:1480,height:900}});
  await board.setContent(`<style>body{margin:0;background:#f7efe3}.r{display:flex;gap:8px;margin:8px}.c{width:480px;height:340px;position:relative;background:#fff}.s{width:358px;height:260px}.c img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.o{opacity:.5}</style>
  ${rows.map(([a,m])=>`<div class=r><div class=c><img src="${img(a)}"></div><div class=c><img src="${img(m)}"></div><div class=c><img src="${img(m)}"><img class=o src="${img(a)}"></div></div>`).join('')}
  <div class=r>${extra.map(s=>`<div class="c s"><img src="${img(s)}"></div>`).join('')}</div>`);
  await board.screenshot({path:out,fullPage:true});
  console.log(errors.length?errors:'no browser errors',out);await b.close();
})();
