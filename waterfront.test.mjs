import assert from 'node:assert/strict'
import {promenade,cycle,waterfrontWalk,pierDistance} from './waterfront.js'
import {coastal,cottages,coachAt,coastLength} from './coast-road.js'
import {haul} from './harbor.js'
import {height} from './terrain.js'
const rails=[]
for(let i=0;i<coastal.length-2;i+=8){
 const a=coastal[i],b=coastal[i+2]
 if(!a.bridge)continue
 const yaw=Math.atan2(b.x-a.x,b.z-a.z)
 for(const side of [-1,1])rails.push({x:a.x+side*.96*Math.cos(yaw),z:a.z-side*.96*Math.sin(yaw),yaw})
}
function clearance(p,q,w,d){
 const x=p.x-q.x,z=p.z-q.z,s=Math.sin(q.yaw),c=Math.cos(q.yaw)
 return Math.hypot(Math.max(0,Math.abs(x*c-z*s)-w),Math.max(0,Math.abs(x*s+z*c)-d))
}
const carts=Array.from({length:151},(_,i)=>{
 const t=i/150,[x,,z]=haul(t)
 return {x,z,yaw:Math.atan2(11,2.2*Math.PI*Math.cos(t*Math.PI))}
})
const coaches=coastal.map(p=>coachAt(p.length))
let rail=Infinity,coach=Infinity,cart=Infinity,door=Infinity,meeting=Infinity,legs=0,last=false
for(let t=0;t<cycle;t+=.025){
 const p=waterfrontWalk(t)
 assert.ok(p.y>=height(p.x,p.z))
 const bridge=p.status==='Crossing Cloudwater'
 if(bridge&&!last)legs++
 last=bridge
 const run=coastLength-2.6
 if(bridge)meeting=Math.min(meeting,clearance(p,coachAt(run-Math.abs(run-t*4.2%(2*run))),.72,1.11))
 for(const q of coaches)coach=Math.min(coach,clearance(p,q,.72,1.11))
 for(const q of carts)cart=Math.min(cart,clearance(p,q,.67,1.08))
 for(const q of rails)rail=Math.min(rail,clearance(p,q,.075,.78))
 for(const q of cottages)door=Math.min(door,clearance(p,{...q,yaw:0},1.15,1.45))
}
console.log({rail,coach,cart,door,meeting,legs,pierDistance,cycle})
assert.equal(legs,2)
assert.ok(meeting<1.5&&Math.min(rail,coach,cart,door)>.4)
assert.equal(waterfrontWalk(cycle/2).status,'At the pier')
assert.equal(waterfrontWalk(cycle-1).status,'At home')
assert.deepEqual(waterfrontWalk(cycle),waterfrontWalk(0))
assert.equal(promenade.at(-1).x,154)
