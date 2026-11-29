const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');

const origin=process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:8017';
const preview=origin+'/experiments/parallel-bare-head/';
const output=path.join(__dirname,'.renders');
const publicCommit='9176c7a9c58f956d0680cb30eb283f7d6a5b6f36';
const views={
  front:[0,0,0], hero:[-.59,.03,-.05], side:[-1.34,.06,-.05],
  opposite:[.86,.08,.07], rear:[3.04,.02,.02], profile:[-Math.PI/2,0,0],
  under:[-.20,-.56,0], top_axial:[0,Math.PI/2,0],
  bottom_axial:[0,-Math.PI/2,0], rear_axial:[Math.PI,0,0]
};
fs.mkdirSync(output,{recursive:true});
function save(filename,url){
  fs.writeFileSync(path.join(output,filename),Buffer.from(url.split(',')[1],'base64'));
}
async function render(page,angle,capped,keepSize=false) {
  return page.evaluate(({angle,capped,keepSize})=>{
    const r=document.querySelector('#paper-helper-study').rig,T=r.THREE;
    const renderer=r.renderer || r.captureRenderer;
    const [yaw,pitch,roll]=angle;
    const height=keepSize?320:380,width=keepSize?400:480;
    renderer.setPixelRatio(1);
    renderer.setSize(width,height,false);
    renderer.setClearColor(0xf7efe3,1);
    const visible=o=>o.name==='head'||o.name.startsWith('eye_')||(capped&&(o.name==='hat'||o.name==='cap'||o.name==='badge_mark'));
    r.clerk.traverse(o=>{if(o.isMesh)o.visible=visible(o);});
    for(const o of r.scene.children){if(o.isMesh)o.visible=false;}
    if(Math.abs(pitch)===Math.PI/2){
      const halfHeight=.86,halfWidth=halfHeight*width/height;
      const axialCamera=new T.OrthographicCamera(-halfWidth,halfWidth,halfHeight,-halfHeight,.1,40);
      const center=new T.Vector3(0,2.07,.02);
      axialCamera.position.copy(center).add(new T.Vector3(0,Math.sign(pitch)*4,0));
      axialCamera.up.set(0,0,-1);
      axialCamera.lookAt(center);
      renderer.render(r.scene,axialCamera);
      return renderer.domElement.toDataURL();
    }
    r.camera.aspect=width/height;
    r.camera.fov=25;
    r.camera.updateProjectionMatrix();
    const target=new T.Vector3(0,capped?2.33:2.22,capped?.04:.015);
    const ray=new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
    r.camera.position.copy(target).addScaledVector(ray,capped?4.95:4.00);
    r.camera.lookAt(target);
    r.camera.rotateZ(roll);
    r.camera.updateMatrixWorld(true);
    renderer.render(r.scene,r.camera);
    return renderer.domElement.toDataURL();
  },{angle,capped,keepSize});
}
async function main(){
  const browser=await chromium.launch({headless:true, channel:'chrome'});
  try{
    for(const version of (process.argv.slice(2).length?process.argv.slice(2):['candidate','snapshot','public','first','previous'])){
      const page=await browser.newPage({viewport:{width:1365,height:920}});
      const errors=[];
      page.on('pageerror',error=>errors.push(error.message));
      page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
      if(process.env.THREE_MODULE)await page.route('**/three@0.170.0/build/three.module.js',route=>route.fulfill({path:process.env.THREE_MODULE,contentType:'text/javascript'}));
      if(process.env.THREE_EXAMPLES)await page.route('**/three@0.170.0/examples/jsm/**/*.js',route=>{
        const relative=new URL(route.request().url()).pathname.split('/examples/jsm/')[1];
        return route.fulfill({path:path.join(process.env.THREE_EXAMPLES,relative),contentType:'text/javascript'});
      });
      if(version==='snapshot'){
        const source=execFileSync('patch',['--reverse','--silent','-o','-','index.html','head-only.patch'],
          {cwd:__dirname, encoding:'utf8'});
        await page.route('**/parallel-bare-head/',route=>route.fulfill({contentType:'text/html',body:source}));
      }
      if(version==='public'){
        const source=execFileSync('git',['show',publicCommit+':threejs/index.html'],{cwd:__dirname,encoding:'utf8'})
          .replace('root.rig={THREE,','root.rig={captureRenderer:renderer,THREE,');
        await page.route('**/threejs/',route=>route.fulfill({contentType:'text/html',body:source}));
      }
      const targets={public:origin+'/threejs/',first:preview+'first-pass/',previous:preview+'cheek-fold-pass/',eye_baseline:preview+'jaw-pass/',
        jaw_baseline:preview+'model-sheet-pass/'};
      await page.goto(targets[version]||preview);
      try{
        await page.waitForFunction(()=>document.querySelector('#paper-helper-study').rig,{},{timeout:10000});
      }catch(error){throw new Error(await page.locator('[data-error]').textContent()+' '+errors.join(', '),{cause:error});}
      await page.locator('[data-headwear]').selectOption('none');
      await page.locator('[data-view]').selectOption('front');
      if(version==='candidate'){
        await page.locator('#paper-helper-study').screenshot({path:path.join(output,'viewer.png')});
        await page.setViewportSize({width:390,height:890});
        await page.locator('#paper-helper-study').screenshot({path:path.join(output,'mobile.png')});
        await page.setViewportSize({width:1365,height:920});
        await page.getByRole('button',{name:'Play wave'}).click();
        await page.waitForFunction(()=>document.querySelector('#paper-helper-study').rig.time>.25);
        await page.locator('[data-headwear]').selectOption('coral');
        await page.waitForFunction(()=>document.querySelector('#paper-helper-study').rig.parts.hat);
        await page.locator('[data-headwear]').selectOption('none');
        await page.waitForFunction(()=>!document.querySelector('#paper-helper-study').rig.parts.hat);
        await page.reload();
        await page.waitForFunction(()=>document.querySelector('#paper-helper-study').rig);
        const slider=page.locator('input[type=range]');
        await slider.fill('0');
        const motion=await page.evaluate(()=>{
          const r=document.querySelector('#paper-helper-study').rig,T=r.THREE;
          const head=r.parts.head,hand=r.parts.right_mitten;
          const slider=document.querySelector('input[type=range]');
          function seek(t){slider.value=t;slider.dispatchEvent(new Event('input'));}
          const box=(mesh)=>new T.Box3().setFromObject(mesh,true);
          const atHead=new T.Box3(),atHand=new T.Box3();
          const oldRender=r.renderer.render;
          r.renderer.render=()=>{};
          let distance=Infinity,worstTime=null;
          for(let i=0;i<=200;i++){
            const t=i*6.4/200;
            seek(t);atHead.copy(box(head));atHand.copy(box(hand));
            const separation=(axis)=>Math.max(0,atHead.min[axis]-atHand.max[axis],atHand.min[axis]-atHead.max[axis]);
            const gap=Math.hypot(separation('x'),separation('y'),separation('z'));
            if(gap<distance){distance=gap;worstTime=t;}
          }
          r.renderer.render=oldRender;
          seek(0);
          return {sampled_poses:201,minimum_head_mitten_aabb_gap:distance,minimum_time:worstTime};
        });
        fs.writeFileSync(path.join(output,'motion.json'),JSON.stringify({...motion, live_wave_coral_swap:true, desktop_viewport:[1365,920], mobile_viewport:[390,890], browser_errors:errors},null,2)+'\n');
      }
      for(const [name,angle] of Object.entries(views)){
        save(version+'-bare-'+name+'.png',await render(page,angle,false));
      }
      if(version==='candidate' && process.env.TURN==='1'){
        fs.mkdirSync(path.join(output,'turn'),{recursive:true});
        for(let i=0;i<120;i++){
          const angle=i/120*2*Math.PI;
          save('turn/'+String(i).padStart(3,'0')+'.png',await render(page,[angle,.08+.12*Math.sin(angle),0],false,true));
        }
      }
      await page.locator('[data-headwear]').selectOption('coral');
      await page.locator('[data-badge]').uncheck();
      for(const [name,angle] of Object.entries(views)){
        if(name==='under'||name==='profile'||name==='top_axial'||name==='bottom_axial')continue;
        save(version+'-cap-'+name+'.png',await render(page,angle,true));
      }
      if(version!=='public'){
        const meshes=await page.evaluate(()=>{
          const rig=document.querySelector('#paper-helper-study').rig;
          function triangles(mesh){
            const p=mesh.geometry.getAttribute('position'),i=mesh.geometry.index;
            return Array.from({length:(i?.count??p.count)/3},(_,face)=>
              [0,1,2].map(offset=>new rig.THREE.Vector3().fromBufferAttribute(p,i?i.getX(face*3+offset):face*3+offset).toArray()));
          }
          return {head:triangles(rig.parts.head),cap:triangles(rig.parts.hat),
                  eyes:[triangles(rig.parts.eye_0),triangles(rig.parts.eye_1)]};
        });
        fs.writeFileSync(path.join(output,version+'-geometry.json'),JSON.stringify(meshes));
      }
      if(errors.length)throw new Error(errors.join('\n'));
      await page.close();
    }
  }finally{await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
