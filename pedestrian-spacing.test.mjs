import assert from 'node:assert/strict'
import {people,pose,sole,coatWidth} from './street-walk.js'
import {civic} from './districts.js'
const {hypot,min,max,PI,asin}=Math

// Compare independently chosen phases, including both ends of every arc.
// For street() the radius is at most 7.3+.54+.4+.43 and |dr/da| <= 2.42.
// Bound displacement to the nearest sample on either side of each pair.
const divisions=48,speedBound=hypot(7.3+.54+.4+.43,3*.54+2*.4)
const arcs=people.map(p=>{
 const samples=Array.from({length:divisions+1},(_,i)=>p.track(asin(2*i/divisions-1)))
 const [x,z]=p.track(0)
 assert.ok(hypot(samples[0][0]-samples.at(-1)[0],samples[0][1]-samples.at(-1)[1])>.4)
 return {samples,x,z,r:speedBound*p.span}
})
const nearest=civic.slice(0,5).map(()=>Infinity)
let pairs=0,shoeRadius=0
for(const p of people){
 const a=arcs[p.i]
 for(let i=0;i<p.i;i++){
  const b=arcs[i]
  let gap=hypot(a.x-b.x,a.z-b.z)-a.r-b.r
  if(gap<1){
   let d2=Infinity
   for(const [x,z] of a.samples)for(const [u,v] of b.samples)d2=min(d2,(x-u)**2+(z-v)**2)
   gap=Math.sqrt(d2)-(a.r+b.r)/divisions
  }
  for(const k of [p.district,people[i].district])nearest[k]=min(nearest[k],gap)
  assert.ok(gap>coatWidth+.05,'Residents '+i+' and '+p.i+' too close: '+gap)
  pairs++
 }
 // The animated legs join the hips to the shoes. Check that each shoe
 // stays within the horizontal body envelope through both turnarounds.
 for(let j=0;j<448;j++){
  const q=pose(p,2*PI*j/448)
  for(const f of [q.left,q.right])shoeRadius=max(shoeRadius,hypot(q.x-f.x,q.z-f.z)+sole)
 }
}
assert.ok(shoeRadius<=coatWidth/2)
assert.equal(pairs,12720)
nearest.forEach((d,i)=>console.log(civic[i][0],'center distance lower bound',d.toFixed(4)))
console.log({pairs,shoeRadius})
