import assert from 'node:assert/strict'
import {installStairs} from './stair-install.js'
import {bay,staging} from './mountain-staging.js'
import {signPosition} from './walks.js'
import {heights} from './terrain.js'
installStairs()
const before=heights.slice()
assert.equal(bay(-50,-56.5),null)
assert.equal(bay(-50,-33.5),null)
for(const id of ['peak','fork']){
 const {pads,holds,signGap,signTrailGap}=staging(id)
 assert.equal(pads.length,3)
 assert.ok(signGap>2.1&&signTrailGap>1)
 assert.deepEqual(holds.map(h=>h.from),id==='peak'?['iron','quartz']:['pears','rice','quartz'])
 for(const [i,p] of pads.entries()){
  assert.ok(p.trailGap>=2.6&&p.deckGap>=3.1&&p.signGap>=2.1)
  assert.ok(p.rise<=1.75)
  for(const q of pads.slice(i+1))assert.ok(Math.hypot(p.x-q.x,p.z-q.z)>=4)
  for(const h of holds)assert.ok(Math.hypot(p.x-h.x,p.z-h.z)>=2.6)
 }
 for(const h of holds){
  const [x,z]=signPosition(id)
  assert.ok(h.gap>=3.6&&Math.hypot(h.x-x,h.z-z)>1)
 }
 console.log(id,'sign to cart centerline',signGap)
}
assert.deepEqual(before,heights)

import {approaches} from './mountain-approach.js'
import {limits} from './mountain-freight.js'
for(const id of ['peak','fork']){
 const {reports,holds,pads,signGap}=approaches(id)
 assert.ok(signGap>2.1)
 assert.equal(holds.length,id==='peak'?2:3)
 assert.ok(holds.every(h=>h.gap>=3.6))
 for(const [i,p] of pads.entries()){
  for(const q of pads.slice(i+1))assert.ok(Math.hypot(p.x-q.x,p.z-q.z)>=4)
 }
 for(const {entry,exit,crossings} of reports){
  assert.equal(crossings.length,id==='peak'?3:4)
  for(const r of [entry,exit]){
   assert.ok(r.turn>=limits.radius&&r.grade<=limits.grade)
   assert.ok(r.neighbor>3.1)
   assert.equal(r.blocked.size,0)
   if(id==='peak')assert.ok(Number.isFinite(r.cover)&&r.cover>4)
  }
 }
}
assert.deepEqual(before,heights)

import {parkingDeck} from './parking-deck.js'
import {deckHeight} from './mountain-approach.js'
import {idx} from './terrain.js'
for(const id of ['peak','fork']){
 const plan=approaches(id),fit=parkingDeck(plan)
 assert.equal(fit.blocked.size,0)
 assert.deepEqual(fit.checks,[[0,0],[0,0],[0,0]])
 for(const [i,p] of plan.pads.entries()){
  for(const x of [p.x-p.w,p.x+p.w])assert.equal(deckHeight(id,x),fit.levels[i])
 }
 if(id==='peak'){
  assert.ok(Number.isFinite(fit.cover)&&fit.cover>=4)
  assert.equal(fit.stairs.size,0)
 }else{
  assert.equal(fit.stairs.size,12)
  const shared=installStairs().path.filter(p=>fit.stairs.has(idx(p.x,p.z)))
  assert.ok(shared.length&&shared.every(p=>p.y+.06===deckHeight(id,p.x)))
  assert.equal(fit.cut+fit.fill,0)
 }
 console.log(id,fit.cut,fit.fill,fit.cover,fit.stairs.size)
}
assert.deepEqual(before,heights)

import {throughFreight} from './parking-deck.js'
const joined=throughFreight()
assert.equal(joined.road[0][1],.06)
assert.equal(joined.blocked.size,0)
assert.equal(joined.stairs.size,12)
assert.ok(joined.cover>=4&&Number.isFinite(joined.cover))
assert.equal(joined.runs.length,18)
for(const {points,hits,walkerSamples} of joined.runs){
 assert.equal(hits,0)
 assert.ok(walkerSamples>0)
 assert.equal((points.length-1)%4,0)
 for(let i=1;i<points.length;i++){
  const [x,y,z]=points[i-1],[X,Y,Z]=points[i]
  const d=Math.hypot(X-x,Z-z)
  assert.ok(d>0&&d<.15&&Math.abs(Y-y)<=limits.grade*d)
 }
}
assert.deepEqual(before,heights)
console.log('Through runs, cells, cut, fill',joined.runs.length,joined.floor.size,joined.cut,joined.fill)

import {supportedRoad} from './supported-road.js'
const built=supportedRoad(joined)
console.log(built.off,built.cross,built.supports.length,built.access)
assert.equal(built.off,0)
const throughRadius=Math.min(...built.wheels.map(s=>s.radius))
const throughGrade=Math.max(...built.wheels.map(s=>s.grade))
assert.ok(throughRadius>=limits.radius&&throughGrade<=limits.grade)
console.log("All 18 through runs",{throughRadius,throughGrade})
assert.ok(built.cross<=limits.cross)
assert.ok(built.supports.length>0&&built.supports.every(p=>p.rise>0&&p.base===built.ground(p.x,p.z)))
assert.ok(Number.isFinite(built.cover)&&built.cover>=4)
assert.equal(built.footing.blocked.size,0)
assert.deepEqual(built.access.filter(r=>r.step>1).map(r=>r.to),['quartz'])
assert.deepEqual(before,heights)

import {quartzBypass} from './quartz-bypass.js'
const bypass=quartzBypass(built,joined)
const {space,overlap,lip,step,cover}=bypass
console.log('Quartz bypass',{space,overlap,lip,step,cover})
assert.equal(bypass.blocked.size,0)
assert.ok(bypass.checks.every(c=>c.cut===0))
assert.equal(space.terrain+space.posts+space.overhead+overlap,0)
assert.ok(lip<=.15&&step<=.15)
assert.equal(cover,built.cover)
assert.equal(bypass.path.at(-1).y,bypass.join.y)
assert.ok(bypass.supports.every(p=>built.surface(p.x,p.z)===undefined&&p.rise>0))
assert.deepEqual(before,heights)

import {quartzTrip} from './quartz-trip.js'
const trip=quartzTrip(bypass,built,joined)
console.log(trip.route.length,trip.hold,trip.clearance,trip.runs[0])
import {sample,advanceWalk,journey,routes} from './walks.js'
const stairs=routes.find(r=>r.kind==='stairs')
assert.ok(trip.clearance.every(c=>c.min>.73))
assert.ok(trip.hold.gap>=3.6)
assert.ok(trip.runs.length===18&&trip.runs.every(count=>count.every(n=>n===0)))
for(let i=0;i<=1000;i++){
 const d=stairs.length*i/1000
 const p=sample(stairs,d),q=sample(trip.eastern,d)
 assert.ok(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)<1e-6)
}
for(const route of [trip.route,trip.eastern])for(const dir of [1,-1]){
 const w=Object.assign(journey(dir===1?route.from:route.to),{route,dir,d:dir===1?0:route.length})
 for(let i=0;w.route&&i<5000;i++)advanceWalk(w,.025)
 assert.equal(w.at,dir===1?route.to:route.from)
 assert.ok(Math.abs(w.steps-route.length)<1e-6)
}
assert.deepEqual(before,heights)
import {sweep} from './cart-clearance.js'
const obstacle={x:0,z:0,u:Math.SQRT1_2,v:Math.SQRT1_2,width:.06,reach:.06,radius:.09,bottom:0,top:2}
const probe=x=>sweep([[0,0,0],[0,0,1]],()=>0,new Map(),[{...obstacle,x}]).count[0]
assert.ok(probe(.8)>0)
assert.equal(probe(.9),0)
import {quartzReplay} from './quartz-replay.js'
for(const action of ['pause','reverse']){
 const replay=quartzReplay(joined,trip,action)
 assert.ok(replay.done&&replay.contacts===0&&replay.maxOccupancy===1)
 assert.deepEqual(replay.order,[2,3,1])
 assert.equal(replay.end,replay.events.at(-1).time)
 assert.deepEqual(replay.frames.at(-1).positions,replay.events.at(-1).positions)
 assert.ok(replay.frames.every(f=>f.positions.length===5))
}

import * as T from 'three/webgpu'
import {islandRoad} from './island-road.js'
import {W,beds,caldera} from './terrain.js'
const tile=k=>Math.floor(k/W/32)*100+Math.floor((k%W)/32)
const chunks=new Map([...joined.floor.keys()].map(k=>[tile(k),new T.Group()]))
const island=islandRoad(new T.Group(),chunks,tile,joined,built,bypass)
for(let i=0;i<2;i++){
 island.show(true)
 assert.ok(island.layer.visible&&[...chunks.values()].every(m=>!m.visible))
 assert.ok([...island.cells].every(k=>!beds[k]&&!caldera.has(k)))
 island.show(false)
 assert.ok(!island.layer.visible&&[...chunks.values()].every(m=>m.visible))
 assert.deepEqual(before,heights)
}
console.log('Island trial',island.cells.size,island.keys.size)
import {sculpt,undo,changes} from './terrain.js'
const historySize=changes()
const edits=sculpt(-40,-36,1,5)
assert.ok(edits.some(([k])=>island.keys.has(tile(k))&&!island.cells.has(k)))
const edited=heights.slice()
island.show(true)
island.show(false)
assert.deepEqual(heights,edited)
assert.equal(changes(),historySize+1)
undo()
assert.deepEqual(heights,before)

import {advanceSwitchback} from './switchback-walk.js'
import {inspectSpace} from './stair-foundation.js'
const {route:climb,bridge,footing}=island.climb
const room=inspectSpace([...bridge,footing.pad],island.ground,[...footing.supports,...built.supports])
console.log('Spur',room,climb.length,climb.refuge)
assert.equal(room.terrain+room.posts+room.overhead,0)
assert.ok(footing.supports.every(p=>p.rise>0))
for(const dir of [1,-1])for(const fast of [false,true]){
 const w=Object.assign(journey(dir===1?'fork':'peak'),{route:climb,dir,fast,d:dir===1?0:climb.length})
 let visits=0
 for(let i=0;w.route&&i<5000;i++){
  advanceSwitchback(w,fast?.083:.025)
  const p=sample(climb,w.d)
  assert.ok(p.y+.06>=island.ground(p.x,p.z))
  if(w.paused){
   assert.ok(Math.hypot(p.x-footing.pad.x,p.z-footing.pad.z,p.y-footing.pad.y)<1e-6)
   visits++
   advanceSwitchback(w,.083)
   assert.equal(w.d,climb.refuge)
   w.paused=false
  }
 }
 assert.equal(visits,1)
 assert.equal(w.at,dir===1?'peak':'fork')
 assert.ok(Math.abs(w.steps-climb.length)<1e-6)
}

import {connectedHike,startLeg} from './switchback-walk.js'
const hikeRoute=connectedHike(climb,trip.route)
const rim=sample(climb,climb.length),entry=sample(trip.route,0)
assert.ok(Math.hypot(rim.x-entry.x,rim.y-entry.y,rim.z-entry.z)<1e-6)
for(const dir of [1,-1])for(const fast of [false,true]){
 const w=startLeg(hikeRoute,dir)
 w.fast=fast
 let rests=0
 for(const direction of [dir,-dir]){
  if(!w.route)startLeg(hikeRoute,direction,w)
  assert.equal(w.fast,fast)
  for(let i=0;w.route&&i<5000;i++){
   advanceSwitchback(w,fast?.083:.025)
   const p=sample(hikeRoute,w.d)
   const q=w.d<climb.length?sample(climb,w.d):sample(trip.route,w.d-climb.length)
   assert.ok(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)<1e-6)
   if(w.paused){assert.equal(w.d,hikeRoute.refuge);rests++;w.paused=false}
  }
  assert.ok(w.seen.has('peak'))
  assert.equal(w.at,direction===1?'quartz':'fork')
 }
 assert.equal(rests,2)
 assert.ok(Math.abs(w.steps-2*hikeRoute.length)<1e-6)
}
const legs=startLeg(trip.route,-1)
legs.fast=true
while(legs.route)advanceWalk(legs,.05)
startLeg(climb,-1,legs)
assert.equal(legs.d,climb.length)
assert.ok(legs.fast&&Math.abs(legs.steps-trip.route.length)<1e-6)
console.log('Connected round trip',2*hikeRoute.length)

import {mountainLoop,completedLoop} from './switchback-walk.js'
const loop=mountainLoop(hikeRoute,trip.eastern)
for(const station of [loop.mine,loop.rim]){
 const a=sample(loop,station-.001),b=sample(loop,station+.001)
 assert.ok(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.005)
}
for(const dir of [1,-1])for(const fast of [false,true]){
 const w=startLeg(loop,dir)
 w.fast=fast
 let rests=0
 for(let i=0;w.route&&i<7000;i++){
  advanceSwitchback(w,fast?.083:.025)
  const p=sample(loop,w.d)
  assert.ok(Number.isFinite(p.y+p.x+p.z+p.yaw))
  if(w.paused){
   assert.equal(w.d,loop.refuge)
   rests++
   w.paused=false
  }
 }
 assert.equal(rests,1)
 assert.equal(w.at,'fork')
 assert.ok(completedLoop(w))
 assert.deepEqual([...w.seen],dir===1?['fork','peak','quartz']:['fork','quartz','peak'])
 assert.ok(Math.abs(w.steps-loop.length)<1e-6)
}
console.log('Mountain loop',loop.length,loop.mine,loop.length-loop.mine)
const begin=sample(loop,0),end=sample(loop,loop.length)
assert.ok(Math.hypot(begin.x-end.x,begin.y-end.y,begin.z-end.z)<1e-6)

const backtrack=startLeg(loop,1)
while(backtrack.d<loop.mine+1){
 advanceSwitchback(backtrack,.05)
 backtrack.paused=false
}
backtrack.dir=-1
while(backtrack.route){
 advanceSwitchback(backtrack,.05)
 backtrack.paused=false
}
assert.ok(!completedLoop(backtrack))

import {trailGuide} from './mountain-map.js'
for(const dir of [1,-1]){
 const w=startLeg(loop,dir)
 assert.equal(trailGuide(w).name,dir===1?'Refuge':'Quartz vein')
 w.d=loop.rim
 assert.equal(trailGuide(w).name,dir===1?'Quartz vein':'Refuge')
 w.d=loop.refuge
 assert.equal(trailGuide(w).name,dir===1?'Caldera rim':'High pass')
}

import {trailStation} from './switchback-walk.js'
import {foundry,work} from './geology.js'
for(const dir of [1,-1]){
 const w=startLeg(loop,dir),s=foundry()
 w.fast=true
 w.collect=true
 let stops=[]
 for(let i=0;w.route&&i<3000;i++){
  advanceSwitchback(w,.083,s.carried!==null)
  if(!w.paused)continue
  const at=trailStation(w)
  if(at==='quartz'){
   stops.push(at)
   work(s,'pack',2)
   work(s,'pack',2)
   assert.equal(s.remaining[2],2)
   w.dir=-1
  }else if(at==='peak'){
   stops.push(at)
   work(s,'unload')
   work(s,'unload')
   assert.equal(s.ore[2],1)
  }
  w.paused=false
 }
 assert.deepEqual(stops,['quartz','peak'])
 assert.equal(w.at,'fork')
 assert.equal(s.carried,null)
 assert.equal(s.remaining[2]+s.ore[2],3)
}

import {deliveryGuide,quartzAhead} from './mountain-map.js'
for(const dir of [1,-1]){
 const w=startLeg(loop,dir)
 w.collect=true
 assert.equal(deliveryGuide(w).target,'Quartz vein')
 w.d=loop.mine+dir*.1
 assert.equal(quartzAhead(w),false)
 assert.equal(deliveryGuide(w),undefined)
 w.dir=-dir
 assert.equal(quartzAhead(w),true)
 assert.equal(deliveryGuide(w,'Electrum').target,'Caldera rim')
 w.d=loop.rim
 assert.match(deliveryGuide(w,'Electrum').text,/Unload/)
}

import {refugeBypass} from './refuge-bypass.js'
const controlPath=refugeBypass(joined,trip,bypass,false)
const alternate=refugeBypass(joined,trip,bypass)
const {path:surveyed,...metrics}=alternate
console.log('Eastern refuge bypass',surveyed.length,metrics)
assert.equal(controlPath.runs.filter(g=>g<2.6).length,6)
assert.equal(alternate.runs.length,18)
assert.ok(alternate.runs.every(g=>g>=2.6))
assert.ok(alternate.grade<=.561&&alternate.step<.1)
assert.equal(alternate.cut,0)
assert.equal(alternate.lake,false)
assert.equal(alternate.cover,built.cover)
for(const i of [0,surveyed.length-1])assert.deepEqual(surveyed[i],controlPath.path[i])
assert.deepEqual(before,heights)

import {easternFooting} from './eastern-footing.js'
import {protectedSite} from './mountain-works.js'
const fitted=easternFooting(alternate,installStairs(),built,bypass,joined)
console.log('Eastern fit',fitted.supports.length,fitted.space,fitted.packs,fitted.longest)
assert.ok(fitted.supports.length>0&&fitted.longest<1.5)
for(const p of fitted.supports){
 assert.ok(p.rise>0&&p.base===bypass.ground(p.x,p.z))
 for(const x of [-.06,.06])for(const z of [-.06,.06])assert.ok(!protectedSite(idx(p.x+x,p.z+z)))
}
for(const i of [0,surveyed.length-1])assert.deepEqual(fitted.path[i],surveyed[i])
for(let i=1;i<fitted.path.length;i++){
 const a=fitted.path[i-1],b=fitted.path[i]
 assert.ok(Math.abs(a.y-b.y)<=.561*Math.hypot(a.x-b.x,a.z-b.z))
}
assert.equal(fitted.space.terrain+fitted.space.posts+fitted.space.overhead,0)
assert.ok(fitted.packs.every(n=>n>0))
assert.ok(fitted.runs.length===18&&fitted.runs.every(count=>count.every(n=>n===0)))
assert.equal(bypass.cover,built.cover)
assert.deepEqual(before,heights)

import {easternTimes} from './eastern-times.js'
const compareTimes=easternTimes(joined,trip,fitted)
const timing={}
for(const action of ['walk','pause','reverse']){
 const stats={pairs:0,min:Infinity,max:0,east:0,gap:Infinity,opposing:0}
 for(const up of [true,false])for(let mask=0;mask<8;mask++)
 for(const late of [false,true])for(const arrival of [0,12,60]){
  const {road,east,opposing,path,shared}=compareTimes(up,action,mask,late,arrival)
  for(const i of [0,-1]){
   const a=path.at(i),b=shared.path.at(i)
   assert.ok(Math.hypot(a.x-b.x,a.z-b.z,a.y-b.y)<1e-6)
  }
  for(const q of [road,east,opposing]){
   assert.ok(q.done)
   assert.deepEqual(q.order,late?[3,1,2]:[2,3,1])
   assert.equal(q.contacts,q.peopleContacts)
  }
  assert.equal(road.contacts+east.contacts,0)
  assert.equal(east.wait[0],0)
  assert.ok(east.elapsed<road.elapsed)
  assert.ok(Math.abs(east.elapsed-({walk:57.6,pause:63.6,reverse:121.2})[action])<1e-6)
  stats.pairs++
  stats.east=east.elapsed
  stats.min=Math.min(stats.min,road.elapsed)
  stats.max=Math.max(stats.max,road.elapsed)
  stats.gap=Math.min(stats.gap,east.walkerGap)
  if(opposing.peopleContacts)stats.opposing++
 }
 assert.equal(stats.opposing,stats.pairs)
 timing[action]=stats
}
console.log('Matched travel seconds',timing)
assert.deepEqual(before,heights)

import {easternPassing} from './eastern-passing.js'
const passing=easternPassing(joined,fitted,bypass.ground)
assert.equal(passing.cut,0)
assert.equal(passing.protected,false)
assert.equal(passing.space.terrain+passing.space.posts+passing.space.overhead,0)
assert.ok(passing.runs.length===18&&passing.runs.every(run=>run.every(n=>n===0)))
let pairsPassed=0,minPassing=Infinity,minCartGap=Infinity,maxPassingWait=0
for(const action of ['walk','pause','reverse'])for(const delay of [-60,-12,-2,0,2,12,60])
for(let mask=0;mask<8;mask++)for(const late of [false,true]){
 const q=passing.replay(action,delay,mask,late)
 assert.ok(q.done&&q.contacts===0&&q.peopleGap>=.8&&q.walkerGap>=2.6)
 assert.deepEqual(q.order,late?[3,1,2]:[2,3,1])
 assert.equal(q.events.filter(e=>e.finish).length,5)
 assert.equal(q.meetings.length,action==='reverse'?2:1)
 for(const [i,path] of q.paths.entries()){
  const end=path.at(-1),goal=q.paths[action==='reverse'?i:1-i][0]
  assert.ok(Math.hypot(end.x-goal.x,end.z-goal.z)<1e-6)
  for(const tick of q.meetings){
   const p=path[tick-Math.round(q.arrivals[i]/.05)],s=passing.lanes[i].stop
   assert.ok(Math.hypot(p.x-s.x,p.z-s.z)<1e-6)
  }
 }
 pairsPassed++
 minPassing=Math.min(minPassing,q.peopleGap)
 minCartGap=Math.min(minCartGap,q.walkerGap)
 maxPassingWait=Math.max(maxPassingWait,...q.waitAtStop)
}
assert.equal(pairsPassed,336)
assert.deepEqual(before,heights)
console.log('Eastern turnout',passing.supports.length,{pairsPassed,minPassing,minCartGap,maxPassingWait})

import {easternExits} from './eastern-exits.js'
const exits=easternExits(passing,joined,bypass.ground)
console.log('Exit branches',exits.lanes.map(l=>[l.cut,l.protected,l.supports.length]))
assert.ok(exits.lanes.every(l=>!l.protected&&!l.cut))
assert.ok(exits.runs.length===18&&exits.runs.every(r=>r.every(n=>!n)))
let departures=0,exitGap=Infinity,exitCartGap=Infinity,maxStop=0,longDelay=0
for(const first of [0,1])for(const pause of [false,true])
for(const delay of [0,2,12,27,28,29,30,31,32,33,34,35,36,37,60,90,Infinity])
for(let mask=0;mask<8;mask++)for(const late of [false,true]){
 const q=exits.trial(first,delay,pause,mask,late)
 assert.ok(q.done&&q.contacts===0&&q.peopleGap>=.8&&q.walkerGap>=2.6)
 assert.deepEqual(q.order,late?[3,1,2]:[2,3,1])
 assert.equal(q.events.filter(e=>e.finish).length,Number.isFinite(delay)?5:4)
 for(const [i,path] of q.paths.entries()){
  const end=exits.lanes[i?1-first:first].path.at(-1)
  assert.ok(Math.hypot(path.at(-1).x-end.x,path.at(-1).z-end.z)<1e-6)
 }
 if(!pause&&delay>=60)assert.ok(q.firstFinish<delay&&q.stops.every(n=>!n))
 if(delay===60)longDelay=Math.max(longDelay,...q.stops)
 exitGap=Math.min(exitGap,q.peopleGap)
 exitCartGap=Math.min(exitCartGap,q.walkerGap)
 maxStop=Math.max(maxStop,...q.stops)
 departures++
}
console.log({departures,exitGap,exitCartGap,maxStop,longDelay})
assert.equal(departures,1088)
assert.ok(maxStop<68)
assert.deepEqual(before,heights)

let returnsTested=0,returnGap=Infinity,returnCartGap=Infinity,maxMerge=0
const returnCheck=(first,delay,pause,mask,late)=>{
 const q=exits.trial(first,delay,pause,mask,late,true)
 assert.ok(q.done&&q.contacts===0&&q.peopleGap>=.8&&q.walkerGap>=2.6)
 assert.deepEqual(q.order,late?[3,1,2]:[2,3,1])
 assert.equal(q.events.filter(e=>e.finish).length,Number.isFinite(delay)?5:4)
 const [home,other]=q.paths
 assert.deepEqual(home[q.outbound],home[q.turnTick])
 assert.ok(q.turnTick-q.outbound>=120)
 for(const [a,b] of [[home.at(-1),home[0]],[home[q.outbound],exits.lanes[first].path.at(-1)],
  ...(other?[[other.at(-1),exits.lanes[1-first].path.at(-1)]]:[])]){
  assert.ok(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<1e-6)
 }
 if(!other||q.meet)assert.equal(q.mergeDelay,0)
 assert.ok(Math.abs(q.firstFinish-((q.turnTick+exits.lanes[first].entry.length+exits.lanes[first].exit.length-2)*.05))<1e-6)
 returnGap=Math.min(returnGap,q.peopleGap)
 returnCartGap=Math.min(returnCartGap,q.walkerGap)
 maxMerge=Math.max(maxMerge,q.mergeDelay)
 returnsTested++
}
for(const first of [0,1])for(const pause of [false,true]){
 for(const delay of [0,2,12,27,28,29,30,31,32,33,34,35,36,37,60,90,Infinity])
 for(let mask=0;mask<8;mask++)for(const late of [false,true])returnCheck(first,delay,pause,mask,late)
 const oneWay=exits.trial(first,Infinity,pause)
 for(const offset of [-2,-1,-.05,0,.05,1,2,6,8]){
  returnCheck(first,oneWay.firstFinish+6+offset,pause,2,false)
 }
}
console.log({returnsTested,returnGap,returnCartGap,maxMerge})
assert.equal(returnsTested,1124)
assert.ok(maxMerge<=8)
assert.deepEqual(before,heights)

import {easternWalk} from './eastern-walk.js'
const oldStairs=new T.Group()
const detour=easternWalk(island,installStairs(),oldStairs,joined,trip,bypass)
const detourRoute=detour.route
for(const dir of [1,-1]){
 island.show(true)
 detour.show(true)
 assert.ok(detour.layer.visible&&!oldStairs.visible&&!island.boardwalk.visible)
 const w=startLeg(detourRoute,dir)
 const d=dir===1?0:detourRoute.length
 const p=sample(detourRoute,d),q=sample(island.climb.route,dir===1?0:island.climb.route.length)
 assert.ok(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)<.001)
 for(let i=0;i<100;i++)advanceWalk(w,.05)
 w.dir=-dir
 for(let i=0;i<50;i++)advanceWalk(w,.05)
 w.dir=dir
 w.fast=true
 for(let i=0;i<1000&&w.route;i++)advanceWalk(w,.05)
 assert.equal(w.at,dir===1?'peak':'fork')
 assert.ok(Math.abs(w.steps-detourRoute.length-9.25)<1e-6)
 detour.show(false)
 island.show(false)
 assert.ok(!detour.layer.visible&&oldStairs.visible&&island.boardwalk.visible)
}
for(const [i,d] of detourRoute.holds.entries()){
 const p=sample(detourRoute,d),q=fitted.path.at(i?-1:0)
 assert.ok(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)<1e-6)
}
assert.deepEqual(before,heights)
console.log('Playable eastern detour',detourRoute.length,detourRoute.holds)
