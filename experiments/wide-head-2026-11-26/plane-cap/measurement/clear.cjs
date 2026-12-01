const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const viewer=process.argv[2] || 'experiments/wide-head-2026-11-26/plane-cap/';

async function main(){
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const page=await browser.newPage();
    const url='http://127.0.0.1:8031/'+viewer;
    await page.route(url,async route=>{
      const response=await route.fetch();
      const source=await response.text();
      const entry='root.rig={THREE,';
      if(!source.includes(entry))throw new Error('Viewer inspection entry missing');
      await route.fulfill({response,body:source.replace(entry,
        entry+'fitInspection:{headWorld,above,crown,wallEase:high},')});
    });
    await page.goto(url);
    await page.waitForFunction(()=>document.querySelector('#paper-helper-study').rig);
    await page.locator('[data-headwear]').selectOption('coral');
    const result=await page.evaluate(()=>{
      const rig=document.querySelector('#paper-helper-study').rig;
      const {THREE:T,fitInspection:fit,renderer}=rig;
      const planes=fit.crown.map(tri=>new T.Plane().setFromCoplanarPoints(...tri));
      const aboveBand=fit.headWorld.filter(fit.above);
      const interferingVertices=aboveBand.filter(point=>planes.some(plane=>plane.distanceToPoint(point)>1e-5)).length;
      const slider=document.querySelector('input[type=range]');
      const box=(mesh)=>new T.Box3().setFromObject(mesh,true);
      const positions=(mesh)=>{
        const attribute=mesh.geometry.getAttribute('position');
        return Array.from({length:attribute.count},(_,i)=>
          new T.Vector3().fromBufferAttribute(attribute,i).applyMatrix4(mesh.matrixWorld));
      };
      const render=renderer.render;
      renderer.render=()=>{};
      let minAabbGap=Infinity, minVertexGap=Infinity;
      let nearestPose=null;
      const sampleCount=201;
      try{
        for(let i=0;i<sampleCount;i++){
          const time=i*6.4/(sampleCount-1);
          slider.value=time;
          slider.dispatchEvent(new Event('input'));
          const parts=rig.parts;
          const hat=box(parts.hat), hatPositions=positions(parts.hat);
          for(const name of ['right_mitten','left_mitten']){
            const mitten=parts[name], hand=box(mitten);
            const separation=axis=>Math.max(0,hat.min[axis]-hand.max[axis],hand.min[axis]-hat.max[axis]);
            const gap=Math.hypot(separation('x'),separation('y'),separation('z'));
            if(gap<minAabbGap){
              minAabbGap=gap;
              nearestPose={time,hand:name};
            }
            for(const vertex of positions(mitten))for(const corner of hatPositions){
              minVertexGap=Math.min(minVertexGap,vertex.distanceTo(corner));
            }
          }
        }
      }finally{renderer.render=render;}
      return {aboveBandHeadVertices:aboveBand.length,interferingVertices,wallEase:fit.wallEase,
        sampleCount,minAabbGap,minVertexGap,nearestPose};
    });
    console.log(JSON.stringify(result,null,2));
    if(result.interferingVertices||result.minAabbGap<=0)process.exitCode=1;
  } finally {await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
