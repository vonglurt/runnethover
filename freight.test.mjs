import {freightDeck,freightBridges,deckTop,depotX,routes,position,step} from './freight.js'
import assert from 'node:assert/strict'
for(const r of routes()){
 const tick=(n,ok)=>{for(let i=0;i<n;i++)step(r,1/60,()=>ok)}
 tick(50,true);assert.equal(r.distance,0)
 r.active=true;tick(60,true);assert.equal(r.stock,2)
 const here=position(r);r.active=false;tick(120,true);assert.deepEqual(position(r),here)
 r.active=true;tick(1000,false);assert.deepEqual(position(r),[depotX,20]);assert.equal(r.load,1)
 tick(1,true);assert.equal(r.delivered,1);assert.equal(r.load,0)
 tick(2400,true);assert(r.delivered>=2);assert(r.stock>=0&&r.stock<=6)
 console.log(r.crop,'passed pause, full store, delivery and repeat')
}

import {height} from './terrain.js'
import {fields,depotBuildingX,barnOffset} from './freight.js'
const obstacles=[[depotBuildingX,20,2.3,2.25]]
for(const [,x] of fields){
 obstacles.push([x+barnOffset,29,2.25,1.95])
 for(const s of [-8,8])for(const z of [34,44])obstacles.push([x+s,z,6.4,4.225])
}
for(const r of routes()){
 let wet=0
 let clearance=Infinity,turn=0,previous
 for(let i=1;i<r.points.length;i++){
  const [x,z]=r.points[i-1],[X,Z]=r.points[i]
  const angle=Math.atan2(X-x,Z-z)
  if(previous!==undefined)turn=Math.max(turn,Math.acos(Math.cos(angle-previous)))
  previous=angle
 }
 for(let d=0;d<r.length;d+=.025){
  r.distance=d
  const [x,z]=position(r)
  r.distance=2*r.length-d
  const [u,v]=position(r)
  assert.ok(Math.hypot(x-u,z-v)<1e-9)
  for(const [a,b,w,h] of obstacles){
   clearance=Math.min(clearance,Math.hypot(Math.max(0,Math.abs(x-a)-w),Math.max(0,Math.abs(z-b)-h)))
  }
  if(height(x,z)<0){
   wet++
   assert.equal(freightDeck(x,z),freightBridges.find(b=>b.x===(r.crop==='Beans'?-25:-63)))
   assert.ok(deckTop-height(x,z)>=.5)
  }
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8
   const sx=x+1.25*Math.cos(a),sz=z+1.25*Math.sin(a)
   const ground=height(sx,sz)
   if(freightDeck(sx,sz))assert.ok(ground<=0)
   else assert.equal(ground,0,r.crop+' shoulder at '+sx+','+sz)
  }
 }
 assert.equal(wet>0,r.crop!=='Wheat')
 console.log(r.crop,'wet samples',wet,'length',r.length.toFixed(2),'clearance',clearance.toFixed(2),'max turn',Math.round(turn*180/Math.PI))
 // A 1.5 unit radius covers the wagon, wheels and driver including the hat.
 assert.ok(clearance>1.5)
 assert.ok(turn<Math.PI/18)
}
