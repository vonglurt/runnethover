import assert from 'node:assert/strict'
import {pose,stride} from './residents.js'
for(const build of [0,1]){
 const length=build?.46:.49
 let drift=0,previous=[]
 for(const mode of ['Walk','Bend','Saddle']){
  for(let j=0;j<=1200;j++){
   const distance=j*stride*4.5/1200
   const {legs,travel,pelvis}=pose(build,mode,distance,mode==='Bend'?j/1200:0,4.25)
   if(mode==='Walk'&&(j===0||j===1200)){
    assert.equal(travel,j===0?0:4.25)
    assert.equal(pelvis.y,pose(build,'Stand',0).pelvis.y)
   }
   legs.forEach(({hip,knee,ankle,planted},i)=>{
    for(const d of [hip.distanceTo(knee),knee.distanceTo(ankle)])assert.ok(Math.abs(d-length)<1e-10)
    assert.ok(knee.z>ankle.z||knee.z>hip.z)
    assert.ok(ankle.y>=.1)
    if(mode==='Walk'){
     const world=travel+ankle.z
     if(planted&&previous[i]!=null)drift=Math.max(drift,Math.abs(world-previous[i]))
     previous[i]=planted?world:null
     if(j===1200||j===0)assert.equal(ankle.z,0)
    }
    if(mode==='Saddle'){
     assert.ok(Math.abs(knee.x)-.10>.148)
     assert.ok(Math.abs(ankle.y-.1-.45)<1e-10)
    }
   })
  }
 }
 assert.ok(drift<1e-10)
 console.log({build,drift})
}
