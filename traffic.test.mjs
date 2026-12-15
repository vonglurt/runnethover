import assert from 'node:assert/strict'
import {routes,position,step,fleetStep} from './freight.js'

function trial(managed,blocked){
 const lines=routes(),order=[]
 for(const r of lines)r.active=true
 let closest=Infinity,overlaps=0
 for(let i=0;i<7200;i++){
  const receive=r=>{
   if(i<blocked*60)return false
   order.push(r.worker)
   return true
  }
  if(managed)fleetStep(lines,1/60,receive)
  else for(const r of lines)step(r,1/60,()=>receive(r))
  const points=lines.map(position)
  for(const [j,[x,z]] of points.entries()){
   const [u,v]=points[(j+1)%3],gap=Math.hypot(u-x,v-z)
   closest=Math.min(closest,gap)
   if(gap<3)overlaps++
  }
  assert.ok(lines.filter(r=>r.inside).length<=1)
  if(managed&&blocked&&i===1799){
   assert.equal(lines.filter(r=>r.waiting).length,2)
   assert.ok(lines.every(r=>r.load===1&&r.delivered===0))
  }
 }
 const deliveries=lines.map(r=>r.delivered)
 assert.ok(deliveries.every(n=>n>0))
 if(managed){
  assert.ok(closest>=3)
  assert.equal(overlaps,0)
  assert.deepEqual(order.slice(0,3),['Ira','Sol','Mae'])
 }else assert.ok(overlaps>0)
 console.log({managed,blocked,closest,overlaps,deliveries})
}
for(const blocked of [0,30])for(const managed of [false,true])trial(managed,blocked)

const lines=routes()
for(const r of lines)r.active=true
function run(seconds){
 for(let i=0;i<seconds*60;i++)fleetStep(lines,1/60,()=>true)
}
run(2)
const ira=lines[0]
assert.ok(ira.inside)
ira.active=false
const stopped=position(ira)
run(12)
assert.deepEqual(position(ira),stopped)
assert.ok(lines[1].waiting&&lines[2].waiting)
lines[1].active=false
ira.active=true
run(10)
assert.equal(lines[1].delivered,0)
assert.equal(lines[2].delivered,1)
lines[1].active=true
run(30)
assert.ok(lines.every(r=>r.delivered>0))
console.log('Paused owner and paused waiter recovered')
