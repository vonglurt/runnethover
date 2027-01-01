import {lots} from './districts.js'
import {doorPaths} from './terrain.js'
import {people,coatWidth,support} from './street-walk.js'
import assert from 'node:assert/strict'

// Check a waiting spot centered on the path, just outside the door.
// Reserve one coat width plus a margin from both continuous lanes.
const samples=2048
const candidates=[]
for(const [i,lot] of lots.entries()){
 const path=doorPaths[i],a=path[0],b=path.at(-1)
 const length=Math.hypot(b.x-a.x,b.z-a.z)
 if(length<.35)continue
 const x=a.x+.35*(b.x-a.x)/length,z=a.z+.35*(b.z-a.z)/length
 const top=support(x,z,coatWidth/2)
 if(top-support(x,z)>.26)continue
 let gap=Infinity
 for(const lane of people.slice(lot.i*32,lot.i*32+2)){
  for(let j=0;j<samples;j++){
   const [u,v]=lane.track(2*Math.PI*j/samples)
   gap=Math.min(gap,Math.hypot(u-x,v-z))
  }
 }
 // Street tangent magnitude stays below 10 units per radian.
 gap-=10*Math.PI/samples
 if(gap>coatWidth+.05)candidates.push({i,x,z,gap})
}
console.log(candidates.length,candidates.sort((a,b)=>b.gap-a.gap).slice(0,3))
assert.ok(candidates.some(c=>c.i<16))
