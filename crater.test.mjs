import assert from 'node:assert/strict'
import {crater,refill,divert} from './crater.js'
import {cascade,release,harvest} from './irrigation.js'
import {humidity} from './highlands.js'
for(const hz of [10,60]){
 const c=crater(),beds=cascade()
 assert.equal(divert(c),false)
 for(const [mode,seconds] of [['Rain',15],['Clear',45]]){
  for(let i=0;i<hz*seconds;i++){
   refill(c,humidity({mode}),1/hz)
   assert.ok(Math.abs(c.input-c.storage-c.spill-c.loss)<1e-8)
   assert.ok(Math.abs(c.spill-c.ditch-c.used-c.bypass)<1e-8)
  }
  console.log(hz,mode,c.storage,c.spill,c.ditch,c.bypass)
  assert.equal(c.storage,mode==='Rain'?4:0)
  assert.equal(c.ditch,12)
  assert.ok(c.bypass>0)
 }
 while(divert(c))release(beds,3)
 let meals=0
 harvest(beds,()=>++meals)
 assert.deepEqual([c.used,beds.inflow,beds.spill,meals],[12,12,3,3])
}

import {conduit,sump,lip,pump,startLift,advanceLift} from './water-lift.js'
import {height,caldera,road,beds,idx} from './terrain.js'

let crossings=0
for(const [i,{x,y,z}] of conduit.entries()){
 const k=idx(x,z)
 if(!i){
  assert.ok(caldera.has(k)&&height(x,z)<y)
  continue
 }
 assert.ok(y<conduit[i-1].y)
 assert.ok(height(x,z)-y>.5)
 if(road[k]){
  crossings++
  assert.ok(height(x,z)-y>5)
 }
}
assert.equal(crossings,2)
assert.equal(beds[idx(sump.x,sump.z)],2)
assert.ok(lip>height(sump.x,sump.z)+.2)
for(const closed of [false,true]){
 const c=crater(),p=pump(),plots=cascade()
 plots.closed=closed
 assert.equal(startLift(p,c,3),false)
 refill(c,1,15)
 assert.equal(startLift(p,c,0),false)
 for(let batch=0;batch<3;batch++){
  assert.ok(startLift(p,c,3))
  assert.equal(startLift(p,c,3),false)
  assert.equal(advanceLift(p,1.99,plots,3),false)
  assert.equal(c.used,plots.inflow+p.load)
  assert.equal(advanceLift(p,.02,plots,3),true)
  assert.equal(advanceLift(p,2,plots,3),false)
  assert.equal(c.used,plots.inflow)
  assert.equal(c.spill,c.ditch+c.bypass+c.used)
 }
 assert.equal(plots.spill,closed?9:3)
 assert.equal(plots.returned,closed?0:3)
 assert.equal(startLift(p,c,3),false)
}
