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
while(r.speed===sprint)advanceRace(r,1/60)
assert.equal(r.speed,4.6)
assert.ok(r.energy<4/60)
for(let i=0;i<601;i++)advanceRace(r,1/60)
assert.ok(r.energy>=40)
assert.equal(bests.size,3)
function trial(lake,reverse,start,hz){
 const r=newLap(lake,reverse)
 setPace(r,4.6)
 advanceRace(r,start/4.6)
 setPace(r,sprint)
 while(!r.result)advanceRace(r,1/hz)
 return r.seconds
}
for(const [lake,reverse] of [[false,false],[true,false],[true,true]]){
 const {length}=newLap(lake,reverse)
 const easy=lake?length/8:10
 const starts=[0,easy,length/2-easy,length-(32.5+easy)/2]
 const times=starts.map(d=>trial(lake,reverse,d,60))
 for(const [i,d] of starts.entries())for(const hz of [30,120])
  assert.ok(Math.abs(trial(lake,reverse,d,hz)-times[i])<1e-8)
 assert.ok(times[1]>times[0]&&times[2]<times[1])
 console.log({lake,reverse,starts,times})
}
