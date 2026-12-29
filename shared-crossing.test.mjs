import assert from 'node:assert/strict'
import {installStairs} from './stair-install.js'
import {throughFreight} from './parking-deck.js'
import {supportedRoad} from './supported-road.js'
import {quartzBypass} from './quartz-bypass.js'
import {quartzTrip} from './quartz-trip.js'
import {switchbackWalk,connectedHike,startLeg,advanceSwitchback} from './switchback-walk.js'
import {convoy} from './shared-crossing.js'
installStairs()
const fit=throughFreight(),road=supportedRoad(fit),bypass=quartzBypass(road,fit)
const route=connectedHike(switchbackWalk(fit,road).route,quartzTrip(bypass,road,fit).route)
for(const fast of [false,true])for(const dt of [1/60,.083]){
 const w=startLeg(route,1),cart=convoy(fit.runs[0].points,route)
 w.fast=fast
 let min=Infinity,held=0,parked=false
 const start=cart.step(w,0)
 for(let n=0;n<20000;n++){
  advanceSwitchback(w,dt)
  const p=cart.step(w,dt)
  if(w.d<4)assert.equal(p.x,start.x)
  if(w.paused){
   assert.equal(w.d,route.refuge)
   assert.equal(p.status,'Waiting for walker')
   if(++held===30)w.paused=false
  }
  min=Math.min(min,p.gap)
  parked=p.status==='Parked at Rim'
  if(!w.route&&parked)break
 }
 console.log({fast,dt,min,held,parked,at:w.at})
 assert.ok(min>2.6&&parked&&held===30&&w.at==='quartz')
}
for(const fast of [false,true])for(const dt of [1/60,.083]){
 const w=startLeg(route,1),cart=convoy(fit.runs[1].points,route,true)
 w.fast=fast
 let min=Infinity,passed=false
 for(let n=0;n<12000&&w.route;n++){
  advanceSwitchback(w,dt)
  const p=cart.step(w,dt)
  min=Math.min(min,p.gap)
  if(w.d<route.refuge)assert.equal(p.status,'Holding at Rim')
  if(p.locked)assert.equal(w.d,route.refuge)
  if(w.paused&&!p.locked){
   assert.equal(p.status,'Parked at High pass')
   w.paused=false;passed=true
  }
 }
 console.log('Opposing',{fast,dt,min,passed,at:w.at})
 assert.ok(min>2.6&&passed&&w.at==='quartz')
}
