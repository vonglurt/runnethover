import {calls,offset,visitPose} from './house-call.js'
import {people,support} from './street-walk.js'
import {lots} from './districts.js'
import assert from 'node:assert/strict'
for(const [district,{visitors}] of calls){
 const base=district*32
 let reach=0,gap=Infinity,wall=Infinity,jump=0
 for(const p of visitors){
  const center=60-offset(p,60)
  let last
  for(let j=-240;j<=240;j++){
   const t=center+j/120,q=visitPose(p,t)
   if(last)jump=Math.max(jump,Math.hypot(q.x-last.x,q.z-last.z))
   last=q
   for(const b of people.slice(base,base+32))if(b!==p){
    const [x,z]=b.track(b.phase+t*b.speed)
    gap=Math.min(gap,Math.hypot(q.x-x,q.z-z))
   }
   for(const b of lots.slice(base/2,base/2+16)){
    const x=q.x-b.x,z=q.z-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw)
    wall=Math.min(wall,Math.hypot(Math.max(0,Math.abs(c*x-s*z)-1.22),Math.max(0,Math.abs(s*x+c*z)-1.16)))
   }
   reach=Math.max(reach,q.hem-Math.min(q.left.y,q.right.y))
   for(const f of [q.left,q.right])assert.ok(f.y>=support(f.x,f.z)-1e-7)
   if(!j)assert.equal(q.visit,'At the door')
  }
 }
 console.log({district,gap,wall,jump,reach})
 assert.ok(reach<.8&&gap>.74&&wall>.33&&jump<.025)
 // The other lane runs at a different speed. Cover every opposing
 // phase, independent of how many laps have elapsed since reset.
 const inner=people[base]
 const ring=Array.from({length:2048},(_,j)=>inner.track(j*Math.PI/1024))
 let opposite=Infinity
 for(const p of visitors){
  const center=60-offset(p,60)
  for(let j=-228;j<=228;j++){
   const q=visitPose(p,center+j/120)
   for(const [x,z] of ring)opposite=Math.min(opposite,Math.hypot(q.x-x,q.z-z))
  }
 }
 console.log({opposite})
 assert.ok(opposite>.74)
}
