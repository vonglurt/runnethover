import assert from 'node:assert/strict'
import {people,walkAt,sole,coatWidth} from './street-walk.js'
import {civic} from './districts.js'
import {routes,position} from './freight.js'
const {hypot,min,max}=Math
// Both streams complete a lap within 60 s. At 120 Hz subtract
// a conservative bound for relative motion between samples.
const dt=1/120,speed=1.1
let shoeRadius=0
for(let district=0;district<5;district++){
 const locals=people.filter(p=>p.district===district)
 let nearest=Infinity
 for(let tick=0;tick<=7200;tick++){
  const poses=locals.map(p=>walkAt(p,tick*dt))
  for(const [i,q] of poses.entries()){
   for(const f of [q.left,q.right])shoeRadius=max(shoeRadius,hypot(q.x-f.x,q.z-f.z)+sole)
   for(let j=0;j<i;j++){
    const b=poses[j]
    nearest=min(nearest,hypot(q.x-b.x,q.z-b.z))
   }
  }
 }
 console.log(civic[district][0],nearest,shoeRadius)
 assert.ok(nearest-speed*dt>coatWidth+.05)
}
assert.ok(shoeRadius<=coatWidth/2)
// Depot carts stay west of every ring, including the outer lane.
const west=min(...civic.slice(0,5).map(([,x])=>x-9))
for(const r of routes())for(let d=0;d<2*r.length;d+=.1){
 r.distance=d
 assert.ok(position(r)[0]<west-4)
}
// Conservative horizontal radius encloses the coach roof at any yaw.
const {coachAt,coachDistance}=await import('./coast-road.js')
let clearance=Infinity,old=Infinity
for(let i=0;i<3600;i++){
 const [x,z]=people[129].track(i*Math.PI/1800)
 for(const t of [0,.1,.2,.3,.4,.5,1]){
  const q=coachAt(coachDistance(t))
  clearance=min(clearance,hypot(x-q.x,z-q.z)-1.36-coatWidth/2)
 }
 old=min(old,hypot(x-128,z+1))
}
console.log({old,clearance})
assert.ok(clearance>.2)
