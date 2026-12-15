import assert from 'node:assert/strict'
import {lakePoint,lakeLength} from './lake.js'
import {newLap,advanceLap,cross} from './oval.js'
import {hoof,position} from './riding.js'
import {height} from './terrain.js'
for(const reverse of [false,true]){
 const order=reverse?[3,2,1]:[1,2,3]
 for(const invalid of [[order[1]],[order[0],order[0]],[...order.slice(0,2),4],[4]]){
  const race=newLap(true,reverse)
  for(const gate of invalid)cross(race,gate)
  assert.equal(race.result,'Missed gate')
 }
 const r=newLap(true,reverse)
 r.speed=4.6
 const seen=[]
 let slip=0
 const last=new Map()
 while(!r.result){
  for(const s of [-1,1])for(const f of [-1,1]){
   const h=hoof(r,s,f),prev=last.get(s+f*3)
   assert.equal(height(h.x,h.z),0)
   if(prev?.planted&&h.planted)slip=Math.max(slip,Math.hypot(h.x-prev.x,h.z-prev.z))
   last.set(s+f*3,h)
  }
  const before=r.gates
  advanceLap(r,1/60)
  if(r.gates!==before){
   const p=position(r)
   const gate=[1,2,3].find(i=>{
    const g=lakePoint(i*lakeLength/4)
    return Math.hypot(g.x-p.x,g.z-p.z)<.08
   })
   seen.push(gate)
  }
 }
 assert.deepEqual(seen,order)
 assert.equal(r.result,'Lap complete')
 assert.ok(Math.abs(r.seconds-lakeLength/4.6)<1e-8)
 assert.deepEqual(position(r),lakePoint(0,reverse))
 assert.ok(slip<1e-8)
 console.log({reverse,seen,seconds:r.seconds,slip})
}
