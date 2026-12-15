import assert from 'node:assert/strict'
import {advanceRace,sprint,bests,course} from './pace.js'
import {newLap} from './oval.js'
import {setPace} from './riding.js'
for(const [lake,reverse] of [[false,false],[true,false],[true,true]]){
 const run=speed=>{
  const r=newLap(lake,reverse)
  setPace(r,speed)
  while(!r.result)advanceRace(r,1/60)
  assert.equal(r.splits.length,4)
  return r
 }
 const base=run(4.6),fast=run(sprint),slow=run(4.6)
 assert.ok(fast.seconds<base.seconds&&fast.delta<0&&slow.delta>0)
 assert.equal(bests.get(course(fast))[3],fast.seconds)
 console.log(course(fast),base.seconds,fast.seconds)
}
const r=newLap()
setPace(r,sprint)
for(let i=0;i<300;i++)advanceRace(r,1/60)
assert.equal(r.speed,4.6)
assert.ok(r.energy<.001)
for(let i=0;i<601;i++)advanceRace(r,1/60)
assert.ok(r.energy>=40)
assert.equal(bests.size,3)
