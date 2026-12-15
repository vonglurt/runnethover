import assert from 'node:assert/strict'
import {stableState,act,tick} from './stable.js'
import {pose} from './residents.js'
const s=stableState()
const wait=n=>{for(let j=0;j<n*60;j++)tick(s,1/60)}
for(const label of ['Groom','Fit bridle','Mount','Walk'])act(s,label)
wait(10)
assert.equal(s.bond,0)
act(s,'Pet');wait(5)
assert.equal(s.bond,1)
act(s,'Groom');wait(2)
assert.equal(s.phase,'Space')
act(s,'Fit bridle')
assert.equal(s.phase,'Space')
wait(3)
assert.equal(s.phase,'Return')
wait(2)
assert.equal(s.bond,3)
for(const label of ['Fit bridle','Fit saddle'])act(s,label)
for(let i=0;i<2;i++){
 assert.equal(s.build,i)
 act(s,'Mount');act(s,'Walk')
 assert.equal(s.phase,'Mounting')
 wait(2.5)
 act(s,'Walk');act(s,'Dismount')
 assert.equal(s.phase,'Walking')
 const before=s.distance
 wait(3)
 assert.ok(s.distance>before)
 for(const {knee,ankle} of pose(i,'Saddle',0,0,Infinity,.414).legs){
  assert.ok(Math.abs(knee.x)-.1>.305)
  assert.ok(Math.abs(ankle.y+.59-.1-1.04)<1e-10)
  assert.equal(Math.abs(ankle.x),.414)
 }
 act(s,'Halt');act(s,'Dismount')
 assert.equal(s.phase,'Dismounting')
 wait(2.5)
 assert.equal(s.phase,'Ready')
 act(s,'Switch rider')
}
console.log('Care gates, return, mounted motion and both stirrup heights passed')
