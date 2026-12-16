import {surveyWidth,stairWidth} from './stair-width.js'
import assert from 'node:assert/strict'
import {accessTrial,schedule,eastWalk,stairProfile} from './mountain-access.js'
import {alignment} from './mountain-deck.js'
import {routes,sample} from './walks.js'
import {idx,beds,caldera,minePaths,trail,height,road,reserve} from './terrain.js'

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
for(const [separate,contour] of [[false,false],[true,false],[true,true]]){
 const foot=route(separate?eastWalk(contour):trail)
 const result=accessTrial(separate,contour)
 const {gates,C,F}=result
 assert.equal(result.n,328)
 assert.equal(result.conflicts,0)
 assert.equal(gates.length,separate?2:1)
 assert.equal(result.initial,contour?24:separate?35:328)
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

const curve=stairProfile(true)
assert.equal(curve.length,991)
assert.deepEqual(curve[0],stairs[0])
assert.deepEqual(curve.at(-1),stairs.at(-1))
assert.deepEqual([curve[720].x,curve[720].z,curve[720].rise],[...minePaths[2][270],0])
assert.ok(Math.max(...curve.map(p=>p.rise))<1.68)
assert.ok(accessTrial(true,true).mean<accessTrial(true).mean)
for(const [i,p] of curve.entries()){
 assert.ok(!beds[idx(p.x,p.z)]&&!caldera.has(idx(p.x,p.z)))
 let along=0
 for(let j=i+1;j<curve.length;j++){
  const a=curve[j-1],b=curve[j],step=Math.hypot(a.x-b.x,a.z-b.z)
  along+=step
  if(j===i+1)assert.ok(Math.abs(a.y-b.y)<=.75*step+1e-8)
  if(along>2)assert.ok(Math.hypot(p.x-b.x,p.z-b.z)>stairWidth)
 }
}

const width=surveyWidth(curve)
assert.ok(width.every(p=>p.cells.length&&!p.protected))
assert.ok(Math.max(...width.map(p=>p.rise))<2.59)
assert.ok(Math.max(...width.map(p=>p.cut))<2.01)
assert.ok(Math.max(...width.slice(720).map(p=>p.rise))<.27)
const quartz=minePaths[2].map(([x,z])=>({x,z,y:height(x,z)}))
for(const points of [quartz,[...quartz].reverse()]){
 const survey=surveyWidth(points)
 const cells=new Set(survey.flatMap(s=>s.cells))
 assert.ok(cells.has(idx(-32,-42))&&cells.has(idx(-33,-41)))
 assert.ok(survey.every(s=>s.rise<.28&&s.cut<.28&&!s.protected))
 assert.ok([...cells].every(k=>road[k]||reserve[k]))
 console.log('Quartz width',cells.size,'cells, maximum gap',Math.max(...survey.map(p=>p.rise)))
}
