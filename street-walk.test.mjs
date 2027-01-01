import assert from 'node:assert/strict'
import {people,pose,sole,support} from './street-walk.js'
import {lots,street,civic} from './districts.js'
import {height} from './terrain.js'
import {paving,plazas,covers} from './streets.js'

assert.equal(people.length,160)
for(let district=0;district<5;district++){
 let clipped=0,floating=0,contact=0,reach=0
 for(const p of people.filter(p=>p.district===district)){
  const lot=lots[p.i>>1]
  let previous
  for(let j=0;j<2560;j++){
   const phase=j*Math.PI/1280
   if(j%4===0){
    const [x,z]=street(district,lot.a+.26*Math.sin(phase),p.i%2?.31:-.31)
    const delta=height(x,z)+.05+.045*Math.sin(phase*14)-support(x,z,0)
    if(delta<-.01)clipped++
    if(delta>.01)floating++
   }
   const step=pose(p,phase+Math.PI/2560)
   if(j%16)assert.deepEqual(step.plant,previous)
   previous=step.plant
   assert.equal(step.plant.y,support(step.plant.x,step.plant.z))
   for(const foot of [step.left,step.right]){
    assert.ok(foot.y>=support(foot.x,foot.z)-1e-9)
    reach=Math.max(reach,step.hem-foot.y)
   }
   if(j%16===0){
    // Cross-check the spatial index against all rendered road pieces.
    const {x,z,y}=step.plant
    for(const t of [...paving,...plazas]){
     if(t.top>y)assert.ok(!covers(t,x,z))
    }
    for(let k=0;k<24;k++)assert.ok(height(x+sole*Math.cos(k*Math.PI/12),z+sole*Math.sin(k*Math.PI/12))<=y)
   }
   contact++
  }
 }
 assert.ok(reach<.8)
 console.log(civic[district][0],{clipped,floating,contact,reach})
}
