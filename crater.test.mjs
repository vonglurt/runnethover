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
