import assert from 'node:assert/strict'
import {people,walkAt,support} from './street-walk.js'
import {cleanup,pickup,drop} from './cleanup.js'
for(const p of people.filter(p=>p.i%32===0)){
 const start=19.75,at=t=>cleanup(start+t,start,p)
 const a=pickup(p.district),b=drop(p.district)
 assert.ok(at(a-.01).leaves)
 assert.ok(at(a).carrying&&!at(a).leaves)
 assert.deepEqual(at(b),{completed:1,carrying:false,leaves:false})
 assert.equal(at(b+2*Math.PI/p.speed+.01).completed,2)
 const [x,z]=p.track(p.phase+b*p.speed,.72)
 const q=walkAt(p,b)
 assert.ok(Math.abs(q.hem-.24-support(x,z,.22))<.16)
 for(let i=0;i<1000;i++){
  const [u,v]=p.track(i*Math.PI/500)
  assert.ok(Math.hypot(x-u,z-v)>.64)
 }
}
console.log('Five pickups, two circuits and bin clearance passed')
