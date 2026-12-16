import assert from 'node:assert/strict'
import {accessTrial,schedule,eastWalk,stairProfile} from './mountain-access.js'
import {alignment} from './mountain-deck.js'
import {routes,sample} from './walks.js'
import {idx,beds,caldera,minePaths,trail} from './terrain.js'

const stairs=stairProfile()
assert.deepEqual([stairs[0].x,stairs[0].z],[-36,-12])
assert.deepEqual([stairs.at(-1).x,stairs.at(-1).z],minePaths[0][0])
assert.deepEqual([stairs[480].x,stairs[480].z],minePaths[2][150])
for(const i of [0,480,stairs.length-1])assert.equal(stairs[i].rise,0)
for(const [i,p] of stairs.entries()){
 assert.ok(!beds[idx(p.x,p.z)]&&!caldera.has(idx(p.x,p.z)))
 if(i){
  const q=stairs[i-1]
  assert.ok(Math.abs(p.y-q.y)<=.75*Math.hypot(p.x-q.x,p.z-q.z)+1e-8)
 }
}
for(const to of ['iron','quartz']){
 const r=routes.find(r=>r.from==='peak'&&r.to===to)
 assert.deepEqual(r.points[0],[-50,-33])
}
function route(points){
 const distances=[0]
 for(let i=1;i<points.length;i++){
  const [x,,z]=points[i],a=points[i-1]
  distances.push(distances[i-1]+Math.hypot(x-a[0],z-a[2]))
 }
 return {points:points.map(([x,,z])=>[x,z]),distances}
}
const cart=route(alignment(true))
for(const separate of [false,true]){
 const foot=route(separate?eastWalk():trail)
 const result=accessTrial(separate)
 const {gates,C,F}=result
 assert.equal(result.n,328)
 assert.equal(result.conflicts,0)
 assert.equal(gates.length,separate?2:1)
 assert.equal(result.initial,separate?35:328)
 let nearest=Infinity
 // Independently replay the two centerlines at 20 Hz during joint occupancy.
 for(const a of [-1,1])for(const b of [-1,1])for(const pace of [1.85,4.5]){
  for(let d=-20;d<=20;d++){
   const t=schedule(gates,C,F,a,b,pace,d)
   assert.ok(t.cart>=0&&t.foot>=d)
   for(let now=Math.max(t.cart,t.foot);now<Math.min(t.cart+C/6,t.foot+F/pace);now+=.05){
    const c=(now-t.cart)*6,f=(now-t.foot)*pace
    const u=sample(cart,a>0?c:C-c),v=sample(foot,b>0?f:F-f)
    nearest=Math.min(nearest,Math.hypot(u.x-v.x,u.z-v.z))
   }
  }
 }
 assert.ok(separate?nearest>2.6&&Number.isFinite(nearest):nearest===Infinity)
 console.log({separate,...result,nearest})
}
