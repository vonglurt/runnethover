import assert from 'node:assert/strict'
import {advanceLap,cross,lapLength,newLap,ovalPoint} from './oval.js'
import {hoof} from './riding.js'
import {height} from './terrain.js'
for(const sequence of [[2],[1,3],[1,2,4],[1,1],[4]]){
 const lap=newLap()
 for(const n of sequence)cross(lap,n)
 assert.equal(lap.result,'Missed gate')
}
assert.deepEqual(ovalPoint(0),ovalPoint(lapLength))
for(const speed of [1.65,4.6]){
 const lap=newLap()
 advanceLap(lap,5)
 assert.equal(lap.seconds,0)
 lap.speed=speed
 advanceLap(lap,.25)
 lap.speed=0
 advanceLap(lap,2)
 lap.speed=speed
 const previous=new Map()
 let slip=0
 while(!lap.result){
  for(const side of [-1,1])for(const front of [-1,1]){
   const h=hoof(lap,side,front),id=side+front*3,last=previous.get(id)
   assert.equal(height(h.x,h.z),0)
   if(last?.planted&&h.planted)slip=Math.max(slip,Math.hypot(h.x-last.x,h.z-last.z))
   previous.set(id,h)
  }
  advanceLap(lap,1/60)
 }
 assert.equal(lap.result,'Lap complete')
 assert.equal(lap.gates,3)
 assert.ok(Math.abs(lap.seconds-lapLength/speed-2)<1e-8)
 assert.ok(slip<1e-8)
 console.log({speed,slip,seconds:lap.seconds})
}
