import assert from 'node:assert/strict'
import {stops,routes,choices,other,journey,depart,advanceWalk,walker,left} from './walks.js'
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
