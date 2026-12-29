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

import {twoWay} from './two-way.js'
import {surveyClimb,limits} from './mountain-freight.js'
import {sweep} from './cart-clearance.js'
for(const dt of [1/60,.083]){
 const w=startLeg(route,1),service=twoWay(fit,route)
 const wheels=surveyClimb(service.down.points,(_,i,x,z)=>{
  const y=road.surface(x,z)
  return {on:y!==undefined,y:y??road.ground(x,z)}
 })
 const off=wheels.reduce((n,r)=>n+r.off,0)
 const cross=Math.max(...wheels.map(s=>s.cross)),radius=Math.min(...wheels.map(s=>s.radius))
 const hits=sweep(service.down.points,bypass.ground,new Map()).count
 let carts=Infinity,foot=Infinity,met=false,done=false,overlap=0
 const start=service.step(w,0)
 const gap=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)
 let previous=start
 for(let n=0;n<16000&&w.route;n++){
  advanceSwitchback(w,dt)
  const p=service.step(w,dt)
  if(gap(p,previous)>0&&gap(p.other,previous.other)>0)overlap+=dt
  previous=p
  carts=Math.min(carts,p.separation)
  foot=Math.min(foot,p.gap)
  if(w.d<route.refuge)assert.equal(p.time,0)
  if(p.locked){
   assert.equal(w.d,route.refuge)
   if(!met&&p.time>=service.meetTime){
    service.paused=true
    assert.deepEqual(service.step(w,dt),service.step(w,dt))
    service.paused=false
    met=true
   }
  }else if(w.paused){
   assert.equal(p.status,'Both parked')
   assert.ok(gap(p,start.other)<1e-6&&gap(p.other,start)<1e-6)
   w.paused=false;done=true
  }
 }
 console.log('Paired',{dt,overlap,carts,foot,met,done,off,cross,radius,hits})
 assert.ok(overlap>10&&met&&done&&w.at==='quartz'&&foot>2.6&&carts>3)
 assert.ok(off===0&&cross<=limits.cross&&radius>=limits.radius&&hits.every(n=>!n))
}
