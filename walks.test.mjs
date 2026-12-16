import assert from 'node:assert/strict'
import {stops,routes,choices,other,journey,depart,advanceWalk,walker,left} from './walks.js'
import {installStairs} from './stair-install.js'
const eastern=installStairs()
assert.equal(installStairs(),eastern)
assert.equal(routes.length,19)
const reached=new Set(['town'])
for(const id of reached)for(const r of choices(id))reached.add(other(r,id))
assert.equal(reached.size,Object.keys(stops).length)
for(const r of routes)for(const start of [r.from,r.to]){
 const w=journey(start)
 depart(w,r)
 advanceWalk(w,1)
 w.paused=true
 const p=walker(w)
 advanceWalk(w,2)
 assert.deepEqual(walker(w),p)
 w.paused=false
 w.dir*=-1
 advanceWalk(w,2)
 assert.equal(w.at,start)
 assert.equal(w.route,null)
 depart(w,r)
 let last=walker(w)
 for(let i=0;w.route&&i<10000;i++){
  assert.ok(left(w)>0)
  advanceWalk(w,.04)
  const next=walker(w)
  assert.ok(next.y>=0&&Math.abs(next.y-last.y)<.35,JSON.stringify({start,last,next}))
  last=next
 }
 assert.equal(w.at,other(r,start))
 assert.equal(w.seen.size,2)
 assert.deepEqual([last.x,last.z],stops[w.at].slice(1,3))
}
console.log(reached.size,'stops reached,',routes.length*2,'directed walks passed')

import {idx,caldera,reserve,road,height} from './terrain.js'
import {foundry,work,sites} from './geology.js'
assert.equal(caldera.size,1257)
for(const r of routes.filter(r=>r.kind==='mine')){
 for(let d=0;d<r.length;d+=.025){
  const w=journey(r.from)
  depart(w,r)
  w.d=d
  const {x,y,z}=walker(w)
  assert.ok(road[idx(x,z)]||reserve[idx(x,z)])
  assert.ok(Math.abs(height(x,z)-y)<=.26)
  for(const offset of [-.5,0,.5])for(const dz of [-.5,0,.5])assert.ok(!caldera.has(idx(x+offset,z+dz)))
  for(const site of sites)assert.ok(Math.hypot(x-site.x,z-site.z)>2.45)
 }
}
const s=foundry()
for(const i of [0,1,2]){
 const count=s.remaining[i]
 work(s,'pack',i)
 work(s,'pack',(i+1)%3)
 assert.equal(s.carried,i)
 assert.equal(s.remaining[i],count-1)
 assert.equal(s.ore[i],0)
 work(s,'unload')
 work(s,'unload')
 assert.equal(s.ore[i],1)
 assert.equal(s.carried,null)
}
assert.deepEqual(s.remaining,[5,3,2])
work(s,'pack',0)
work(s,'unload')
for(const action of ['trade','cast','smelt','repair','repair'])work(s,action)
assert.deepEqual(s.remaining,[4,3,2])
assert.deepEqual(s.ore,[0,0,0])
assert.equal(s.sluices,1)
assert.equal(s.tin+s.bronze+s.iron,0)
console.log('Three mine ledges and four-trip repair passed')

import {sample} from './walks.js'
import {sculpt,undo,stairCells} from './terrain.js'
const approach=eastern.route
for(const [i,p] of eastern.path.entries()){
 const q=sample(approach,approach.distances[i])
 assert.ok(Math.abs(q.y-p.y)<1e-6)
}
for(const dir of [1,-1]){
 let clearance=Infinity
 for(let d=0;d<approach.length;d+=.025){
  const p=sample(approach,d),u=Math.sin(p.yaw)*dir,v=Math.cos(p.yaw)*dir
  for(const w of [-.28,0,.28])for(const f of [-.49,-.26,-.04]){
   const ground=height(p.x+w*v+f*u,p.z+f*v-w*u)
   clearance=Math.min(clearance,p.y+1.075-ground)
  }
 }
 assert.ok(clearance>.73)
 console.log('Pack clearance',dir,clearance)
}
const edits=sculpt(-20,-32,1,6)
assert.ok(edits.length&&edits.every(([k])=>!stairCells.has(k)))
undo()
