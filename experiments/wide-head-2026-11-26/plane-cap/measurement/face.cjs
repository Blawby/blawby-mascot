// Eye-anchored comparison: the artwork is scaled and moved so its navy eyes sit on the model's eyes.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs=require('node:fs');
const cameraPath=process.env.CAMERA_FILE;
const fixedCameras=cameraPath&&fs.existsSync(cameraPath)?JSON.parse(fs.readFileSync(cameraPath,'utf8')):null;
const page_=process.argv[2]||'experiments/wide-head-2026-11-26/plane-cap/';
const out=process.argv[3]||__dirname+'/face.png';
const W=+(process.env.W||560),H=Math.round(W*.793);
(async()=>{
  const b=await chromium.launch({channel:'chrome'});
  const p=await b.newPage({viewport:{width:1300,height:900},deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await p.goto('http://127.0.0.1:8031/'+page_);
  const ok=await p.waitForFunction(()=>document.querySelector('#paper-helper-study').rig||!document.querySelector('[data-error]').hidden,{},{timeout:30000})
    .then(()=>p.evaluate(()=>!!document.querySelector('#paper-helper-study').rig));
  if(!ok){console.error('LOAD FAILED',await p.locator('[data-error]').textContent(),errors);await b.close();process.exit(1);}
  await p.locator('[data-focus]').selectOption('head');await p.locator('[data-headwear]').selectOption(process.env.HAT||'coral');
  const seek=t=>p.evaluate(t=>{const s=document.querySelector('input[type=range]');s.value=t;s.dispatchEvent(new Event('input'));},t);
  const shots=[];
  for(const [view,t] of [['art_hero',2.2],['art_side',0],['back',0]]){
    await p.locator('[data-view]').selectOption(view);await seek(t);await p.waitForTimeout(300);
    shots.push(await p.evaluate(async({W,H,view,fixedCamera})=>{
      const r=document.querySelector('#paper-helper-study').rig,T=r.THREE,renderer=r.renderer;
      renderer.setPixelRatio(1);renderer.setSize(W,H,false);
      if(fixedCamera){
        r.camera.position.fromArray(fixedCamera.position);
        r.camera.quaternion.fromArray(fixedCamera.quaternion);
        r.camera.fov=fixedCamera.fov;
      }
      r.camera.aspect=W/H;r.camera.updateProjectionMatrix();r.camera.updateMatrixWorld(true);
      const camera={position:r.camera.position.toArray(),quaternion:r.camera.quaternion.toArray(),fov:r.camera.fov};
      const hy=new T.Box3().setFromObject(r.parts.head).min.y;const hidden=view==='back'?Object.values(r.parts).filter(m=>m.visible&&new T.Box3().setFromObject(m).max.y<hy+.08):[];hidden.forEach(m=>m.visible=false);
      renderer.render(r.scene,r.camera);
      const toPx=v=>{const n=v.clone().project(r.camera);return [(n.x+1)/2*W,(1-n.y)/2*H];};
      const eyes=[r.parts.eye_0,r.parts.eye_1].map(e=>new T.Box3().setFromObject(e).getCenter(new T.Vector3()));
      const near=Math.min(...eyes.map(e=>e.distanceTo(r.camera.position)));const visible=eyes.map(e=>e.distanceTo(r.camera.position)===near);
      // pixels per world unit at the eye, perpendicular to the view
      const right=new T.Vector3(1,0,0).applyQuaternion(r.camera.quaternion);
      const at=view==='back'?new T.Box3().setFromObject(r.parts.head).getCenter(new T.Vector3()):eyes[0];const a=toPx(at),b2=toPx(at.clone().addScaledVector(right,.1));
      const model=renderer.domElement.toDataURL();hidden.forEach(m=>m.visible=true);
      const lowest=(d,w,h,iv)=>{for(let y=h-1;y>0;y--){let a=-1,b=-1,n=0;for(let x=0;x<w;x++)if(iv(d,(y*w+x)*4)){if(a<0)a=x;b=x;n++;}if(n>40)return [(a+b)/2,y];}};
      const md=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(renderer.domElement,0,0);return g.getImageData(0,0,W,H).data;})();
      const img=document.querySelector('[data-reference] img');await img.decode();
      const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const g=c.getContext('2d');g.drawImage(img,0,0);
      const d=g.getImageData(0,0,c.width,c.height).data,pts=[];
      for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const i=(y*c.width+x)*4;if(d[i+2]>70&&d[i]<60&&d[i+1]<90&&d[i+2]>d[i]+30)pts.push([x,y]);}
      pts.sort((u,v)=>u[0]-v[0]);let gap=0,split=0;for(let i=1;i<pts.length;i++)if(pts[i][0]-pts[i-1][0]>gap){gap=pts[i][0]-pts[i-1][0];split=i;}
      const mean=s=>[s.reduce((t,q)=>t+q[0],0)/s.length,s.reduce((t,q)=>t+q[1],0)/s.length];
      const artEyes=gap>8?[mean(pts.slice(0,split)),mean(pts.slice(split))]:[mean(pts)];
      const iv=(d,i)=>d[i+3]>200&&d[i]>150&&d[i+1]>120&&d[i]-d[i+2]>20&&d[i]-d[i+1]<60;
      return {view,camera,artBottom:view==='back'&&lowest(d,c.width,c.height,iv),modelBottom:view==='back'&&lowest(md,W,H,iv),model,art:c.toDataURL(),artSize:[c.width,c.height],artEyes,modelEyes:eyes.map(toPx),visible,pxPerUnit:Math.hypot(b2[0]-a[0],b2[1]-a[1])/.1};
    },{W,H,view,fixedCamera:fixedCameras?.[view]}));
  }
  if(cameraPath&&!fixedCameras){
    fs.writeFileSync(cameraPath,JSON.stringify(Object.fromEntries(shots.map(s=>[s.view,s.camera])),null,2)+'\n');
  }
  // hero: two eyes on both sides; scale from them, carry the art scale to the side view
  const [hero,side,back]=shots;
  const mEyes=hero.modelEyes.slice().sort((u,v)=>u[0]-v[0]);
  const dist=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1]);
  hero.scale=dist(mEyes[0],mEyes[1])/dist(hero.artEyes[0],hero.artEyes[1]);
  const mid=(u,v)=>[(u[0]+v[0])/2,(u[1]+v[1])/2];
  hero.anchorArt=mid(...hero.artEyes);hero.anchorModel=mid(...mEyes);
  const artPerUnit=hero.pxPerUnit/hero.scale;
  side.scale=side.pxPerUnit/artPerUnit;
  const sideEye=side.modelEyes[side.visible.indexOf(true)]||side.modelEyes[0];
  side.anchorArt=side.artEyes[0];side.anchorModel=sideEye;
  // back: no eyes; same art scale, the bottom edge of the head lined up
  back.scale=back.pxPerUnit/artPerUnit;back.anchorArt=back.artBottom;back.anchorModel=back.modelBottom;
  const place=s=>`left:${s.anchorModel[0]-s.anchorArt[0]*s.scale}px;top:${s.anchorModel[1]-s.anchorArt[1]*s.scale}px;width:${s.artSize[0]*s.scale}px;height:${s.artSize[1]*s.scale}px`;
  const board=await b.newPage({viewport:{width:3*W+40,height:1400}});
  await board.setContent(`<style>body{margin:0;background:#f7efe3}.r{display:flex;gap:8px;margin:8px}.c{width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#fff}.c img{position:absolute}.m{inset:0}.o{opacity:.5}</style>
  ${shots.map(s=>`<div class=r><div class=c><img style="${place(s)}" src="${s.art}"></div><div class=c><img class=m src="${s.model}"></div><div class=c><img class=m src="${s.model}"><img class=o style="${place(s)}" src="${s.art}"></div></div>`).join('')}`);
  await board.screenshot({path:out,fullPage:true});
  // Leftmost coral pixel per 20px row band, art (placed) vs model, in board pixels.
  const edges=await board.evaluate(async({shots,W,H})=>{
    const coral=(d,i)=>d[i]>170&&d[i+1]<140&&d[i+2]<120&&d[i]-d[i+1]>70;
    const load=src=>new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.src=src;});
    const out=[];
    for(const s of shots){
      const draw=async(src,place)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const im=await load(src);
        if(place)g.drawImage(im,s.anchorModel[0]-s.anchorArt[0]*s.scale,s.anchorModel[1]-s.anchorArt[1]*s.scale,s.artSize[0]*s.scale,s.artSize[1]*s.scale);else g.drawImage(im,0,0,W,H);
        const d=g.getImageData(0,0,W,H).data;return y=>{let a=-1,b=-1;for(let x=0;x<W;x++)if(coral(d,(y*W+x)*4)){if(a<0)a=x;b=x;}return [a,b];};};
      const art=await draw(s.art,true),model=await draw(s.model,false);
      const apex=f=>{for(let y=0;y<H;y++){const [a,b]=f(y);if(a>=0)return `${Math.round((a+b)/2)},${y}`;}};
      const rows=[`apex art ${apex(art)} model ${apex(model)}`];for(let y=0;y<H;y+=Math.round(H/24)){const A=art(y),M=model(y);if(A[0]>=0||M[0]>=0)rows.push(`${String(y).padStart(4)} art ${String(A[0]).padStart(4)}-${String(A[1]).padStart(4)}  model ${String(M[0]).padStart(4)}-${String(M[1]).padStart(4)}  left ${A[0]>=0&&M[0]>=0?M[0]-A[0]:'-'}`);}
      out.push(rows.join('\n'));
    }
    return out;
  },{shots,W,H});
  if(process.env.EDGES)console.log(edges.join('\n---\n'));
  console.log(JSON.stringify(shots.map(s=>({artEyes:s.artEyes,modelEyes:s.modelEyes,scale:s.scale,visible:s.visible}))));
  console.log(errors.length?errors:'no browser errors',out);await b.close();
})();
