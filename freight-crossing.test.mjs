import assert from 'node:assert/strict'
import {installStairs} from './stair-install.js'
import {throughFreight} from './parking-deck.js'
import {supportedRoad,postWidth} from './supported-road.js'
import {quartzBypass} from './quartz-bypass.js'
import {quartzTrip} from './quartz-trip.js'
import {switchbackWalk} from './switchback-walk.js'
import {routes,sample} from './walks.js'
installStairs()
const fit=throughFreight(), road=supportedRoad(fit),bypass=quartzBypass(road,fit)
const trip=quartzTrip(bypass,road,fit),climb=switchbackWalk(fit,road)
import {twoWay} from './two-way.js'
import {mountainNetwork} from './mountain-network.js'
const s=twoWay(fit,climb.route)
import {journey,depart} from './walks.js'
import {waitingForCarts,insideCrossing,advanceTrail} from './freight-crossing.js'
const {paths}=mountainNetwork(climb,trip,road)
const cells=new Map()
for(const [x,,z] of [...s.up.points,...s.down.points]){
 const key=Math.floor(x)*1000+Math.floor(z)
 if(!cells.has(key))cells.set(key,[])
 cells.get(key).push([x,z])
}
let gap=Infinity,gates=0
for(const r of paths){
 // Check every unreserved approach against both lanes, including the siding.
 for(let i=0;i<=Math.ceil(r.length*20);i++){
  const d=Math.min(r.length,i/20)
  if(insideCrossing({route:r,d}))continue
  const p=sample(r,d)
  for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
   const key=(Math.floor(p.x)+a)*1000+Math.floor(p.z)+b
   for(const [x,z] of cells.get(key)??[])gap=Math.min(gap,Math.hypot(x-p.x,z-p.z))
  }
 }
 for(const at of [r.from,r.to]){
  const w=journey(at),inside=insideCrossing(w)
  depart(w,r,paths)
  assert.equal(insideCrossing(w),inside)
  advanceTrail(w,1000,true)
  if(!w.route)continue
  gates++
  assert.ok(waitingForCarts(w,true)&&!insideCrossing(w))
  const stop=w.d
  w.fast=true
  advanceTrail(w,.083,true)
  assert.equal(w.d,stop)
  const retreat={...w,dir:-w.dir}
  advanceTrail(retreat,1000,true)
  assert.equal(retreat.at,at)
  assert.equal(retreat.route,null)
  advanceTrail(w,1000,false)
  assert.equal(w.route,null)
  assert.ok(insideCrossing(w))
 }
}
console.log({gates,gap})
assert.equal(gates,5)
assert.ok(gap>3.4)
