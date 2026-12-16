import assert from 'node:assert/strict'
import {crossing,dispatchTrial} from './mountain-dispatch.js'
const gate=crossing()
assert.ok(gate.request('walker'))
for(let i=0;i<600;i++){
 assert.ok(!gate.request(0))
 assert.ok(!gate.request(1))
 gate.leave(1)
}
gate.leave('walker')
assert.ok(!gate.request(1))
assert.ok(gate.request(0))
gate.leave(0)
assert.ok(gate.request(1))
let trials=0,nearest=Infinity,longest=0
for(const from of ['iron','quartz'])for(const action of ['walk','pause','reverse']){
 const timed=dispatchTrial(from,action,false)
 assert.equal(timed.contacts>0,action!=='walk')
 for(const arrival of [0,.05,.1,1,2,4,7,10,12]){
  const t=dispatchTrial(from,action,true,arrival)
  assert.ok(t.done)
  assert.deepEqual(t.order,[0,1,2])
  assert.equal(t.contacts,0)
  assert.equal(t.exit===from,action==='reverse')
  assert.ok(t.nearest>=2.6)
  nearest=Math.min(nearest,t.nearest)
  longest=Math.max(longest,...t.wait)
  trials++
 }
}
console.log({trials,nearest,longest})

import {installStairs} from './stair-install.js'
import {throughFreight} from './parking-deck.js'
import {refugeWalk,refuge,throughWalk,cartTrip,throughTrial} from './mountain-dispatch.js'
installStairs()
const fit=throughFreight(),trips=fit.runs.map(cartTrip)
import {idx} from './terrain.js'
import {protectedSite} from './mountain-works.js'
assert.ok(!protectedSite(idx(refuge.x,refuge.z)))
let stagedWait=0,stagedMin=Infinity,maxCart=0,maxWalk=0
let total=0,failed=0,control=0,min=Infinity,maxWait=0
for(const a of fit.fork.holds)for(const b of fit.peak.holds)
for(const up of [true,false])for(const action of ['walk','pause','reverse']){
 const walk=throughWalk(up?a:b,up?b:a,up,action)
 const turnout=refugeWalk(walk)
 for(const p of turnout.spur)assert.ok(!protectedSite(idx(p.x,p.z)))
 for(const cart of trips){
  if(throughTrial(walk,cart,false,false).contacts)control++
  for(const first of [true,false]){
   const t=throughTrial(walk,cart,first)
   assert.ok(t.done&&t.wait>0)
   if(t.contacts)failed++
   min=Math.min(min,t.nearest)
   maxWait=Math.max(maxWait,t.wait)
   const trial=throughTrial(walk,cart,first,true,turnout)
   assert.ok(trial.done&&trial.contacts===0)
   assert.ok(first?trial.wait===t.wait:trial.cartWait>0&&trial.walkWait>0)
   stagedWait=Math.max(stagedWait,trial.wait)
   stagedMin=Math.min(stagedMin,trial.nearest)
   maxCart=Math.max(maxCart,trial.cartWait)
   maxWalk=Math.max(maxWalk,trial.walkWait)
   total++
  }
 }
}
console.log({total,failed,min,maxWait,control})
assert.equal(total,1296)
assert.equal(failed,0)
assert.ok(control>0)

console.log({stagedWait,stagedMin,maxCart,maxWalk})
assert.ok(stagedWait<maxWait&&stagedMin>=2.6)

import {refugeFooting} from './refuge-footing.js'
import {heights} from './terrain.js'
const original=heights.slice()
for(const up of [true,false]){
 const a=fit.fork.holds[0],b=fit.peak.holds[0]
 const turnout=refugeWalk(throughWalk(up?a:b,up?b:a,up,'walk'))
 const model=refugeFooting(turnout,fit)
 const {space,hits,cut,fill,shared,blocked,supports,path}=model
 console.log({space,hits,cut,fill,shared,blocked,steps:turnout.spur.length})
 assert.equal(blocked.size,0)
 assert.equal(space.terrain+space.posts+space.overhead,0)
 assert.ok(hits.length===18&&hits.every(n=>n===0))
 assert.ok(supports.every(p=>p.rise>0))
 assert.equal(path.at(-1).y,refuge.y)
 for(let i=1;i<path.length;i++)assert.ok(Math.abs(path[i].y-path[i-1].y)<.15)
}
assert.deepEqual(heights,original)

import {refugeQueue,closerHold} from './mountain-dispatch.js'
const policies=[1,2,3].map(limit=>({limit,n:0,walker:0,cart:0,total:0,finish:0,maxCart:0}))
let worst,after=0,changed=0,lateGap=Infinity,lateCart=Infinity,walkerWait=0
let queues=0,walkerGap=Infinity,cartGap=Infinity,longestQueue=0
for(const a of fit.fork.holds)for(const b of fit.peak.holds)for(const up of [true,false]){
 const turnout=refugeWalk(throughWalk(up?a:b,up?b:a,up,'reverse'))
 for(let mask=0;mask<8;mask++){
  // One cart per matching bay pair. Each bit selects the downhill trip.
  const convoy=[0,1,2].map(i=>trips[8*i+((mask>>i)&1)])
  for(const [start,...times] of [[0,4,1,2],[1,0,2,3],[0,60,70,55],[0,0,0,0]]){
   const q=refugeQueue(turnout,convoy,times,start)
   assert.ok(q.done&&q.events.length===5)
   assert.deepEqual(q.order,[1,2,3].sort((i,j)=>times[i-1]-times[j-1]))
   assert.equal(q.contacts,0)
   walkerGap=Math.min(walkerGap,q.walkerGap)
   cartGap=Math.min(cartGap,q.cartGap)
   const late=refugeQueue(turnout,convoy,times,start,true)
   assert.ok(late.done&&late.contacts===0)
   assert.deepEqual(late.order,q.order)
   for(const stats of policies){
    const trial=stats.limit===3?late:refugeQueue(turnout,convoy,times,start,true,stats.limit)
    assert.ok(trial.done&&trial.contacts===0)
    assert.deepEqual(trial.order,q.order)
    if(late.events.length===5){
     assert.deepEqual(trial.wait,late.wait)
     continue
    }
    const [walker,...cart]=trial.wait
    assert.equal(trial.events[2+stats.limit].id,0)
    assert.ok(trial.events[2+stats.limit].finish)
    assert.equal(trial.events.at(-1).time,late.events.at(-1).time)
    stats.n++
    stats.walker+=walker
    stats.cart+=cart.reduce((sum,w)=>sum+w,0)
    stats.maxCart=Math.max(stats.maxCart,...cart)
    stats.total+=trial.wait.reduce((sum,w)=>sum+w,0)
    stats.finish+=trial.events.at(-1).time
   }
   if(late.events.length===6)changed++
   else assert.deepEqual(late.wait,q.wait)
   lateGap=Math.min(lateGap,late.walkerGap)
   lateCart=Math.min(lateCart,late.cartGap)
   walkerWait=Math.max(walkerWait,late.wait[0])
   if(Math.max(...q.wait)>longestQueue)worst={from:a.from,to:b.from,up,mask,times,before:q.wait,after:late.wait}
   after=Math.max(after,...late.wait)
   longestQueue=Math.max(longestQueue,...q.wait)
   queues++
  }
 }
}
assert.equal(queues,384)
console.log({queues,walkerGap,cartGap,longestQueue})
console.log({worst,after,changed,lateGap,lateCart,walkerWait})
assert.ok(after<longestQueue&&changed>0)

for(const {limit,n,walker,cart,total,finish,maxCart} of policies){
 assert.equal(n,96)
 console.log({limit,n,walker:walker/n,cart:cart/(3*n),total:total/n,finish:finish/n,maxCart})
}

// Each starting hold remains occupied until its traveler gets the road.
const walkers=[...fit.fork.holds,...fit.peak.holds].map(a=>{
 const up=fit.fork.holds.includes(a)
 const b=up?fit.peak.holds[0]:fit.fork.holds[0]
 return refugeWalk(throughWalk(a,b,up,'reverse'))
})
const holds=new Map(walkers.map(w=>[w,closerHold(w,fit)]))
for(const h of holds.values())assert.ok(h.index>0&&h.gap>=.49)
let nearMax=0,nearSaved=0,nearCount=0,nearGap=Infinity
let saved=0,improved=0,sharedMax=0,sameMax=0,sameBefore=0,sharedGap=Infinity
let pairs=0,minPeople=Infinity,minVehicle=Infinity,minCarts=Infinity,maxDelay=0
for(const first of walkers)for(const second of walkers){
 if(first===second)continue
 for(const arrival of [0,12,60,180])for(const mask of [0,2,5,7])for(const late of [false,true]){
  const convoy=[0,1,2].map(i=>trips[8*i+((mask>>i)&1)])
  const q=refugeQueue(first,convoy,late?[60,70,55]:[4,1,2],0,true,3,{turnout:second,arrival})
  assert.ok(q.done&&q.maxOccupancy===1)
  assert.deepEqual(q.order,late?[3,1,2]:[2,3,1])
  assert.equal(q.contacts,0)
  assert.equal(q.events.filter(e=>e.finish).length,5)
  minPeople=Math.min(minPeople,q.peopleGap)
  minVehicle=Math.min(minVehicle,q.walkerGap)
  minCarts=Math.min(minCarts,q.cartGap)
  maxDelay=Math.max(maxDelay,...q.wait)
  const shared=refugeQueue(first,convoy,late?[60,70,55]:[4,1,2],0,true,3,{turnout:second,arrival,share:true})
  assert.ok(shared.done&&shared.contacts===0&&shared.maxOccupancy===1)
  assert.deepEqual(shared.order,q.order)
  assert.deepEqual(shared.wait.slice(0,4),q.wait.slice(0,4))
  assert.ok(Math.abs(q.wait[4]-shared.wait[4]-shared.shared)<1e-6)
  if(first.up!==second.up)assert.equal(shared.shared,0)
  else{
   sameMax=Math.max(sameMax,...shared.wait)
   sameBefore=Math.max(sameBefore,...q.wait)
  }
  if(shared.shared>0)improved++
  saved+=shared.shared
  sharedMax=Math.max(sharedMax,...shared.wait)
  sharedGap=Math.min(sharedGap,shared.peopleGap)
  const near=refugeQueue(first,convoy,late?[60,70,55]:[4,1,2],0,true,3,{turnout:second,arrival,share:true,near:holds.get(second)})
  assert.ok(near.done&&near.contacts===0&&near.maxOccupancy===1)
  assert.deepEqual(near.order,shared.order)
  assert.deepEqual(near.wait.slice(0,4),shared.wait.slice(0,4))
  const gain=shared.wait[4]-near.wait[4]
  assert.ok(Math.abs(shared.events.at(-1).time-near.events.at(-1).time-gain)<1e-6)
  if(first.up===second.up)assert.equal(gain,0)
  else if(gain>0)nearCount++
  nearMax=Math.max(nearMax,...near.wait)
  nearSaved+=gain
  nearGap=Math.min(nearGap,near.peopleGap)
  pairs++
 }
}
console.log({pairs,minPeople,minVehicle,minCarts,maxDelay})
assert.equal(pairs,640)
console.log({improved,saved,sharedMax,sameBefore,sameMax,sharedGap})
assert.ok(improved>0&&sameMax<sameBefore)
console.log({nearCount,nearSaved,nearMax,nearGap})
assert.ok(nearMax<sharedMax)

import {supportedRoad} from './supported-road.js'
import {quartzBypass} from './quartz-bypass.js'
import {quartzTrip,quartzHolds} from './quartz-trip.js'
const road=supportedRoad(fit),boardwalk=quartzBypass(road,fit)
const trip=quartzTrip(boardwalk,road,fit),arms=quartzHolds(fit,trip)
const revised=[...arms.fork,...arms.peak].map(a=>{
 const up=arms.fork.includes(a)
 const b=up?arms.peak[0]:arms.fork[0]
 const path=throughWalk(a,b,up,'reverse')
 assert.ok(Math.hypot(path[0].x-a.x,path[0].z-a.z)<1e-6)
 return refugeWalk(path)
})
const revisedHolds=new Map(revised.map(w=>[w,closerHold(w,fit)]))
let checked=0,conflicts=0,maxQuartz=0,quartzGap=Infinity,footGap=Infinity
const policiesByGate=['whole','refuge','follow'].map(policy=>({policy,done:0,cart:0,walker:0,total:0,gap:Infinity,people:Infinity,carts:Infinity}))
function checkQueue(first,second,arrival,mask,late){
 const convoy=[0,1,2].map(i=>trips[8*i+((mask>>i)&1)])
 const [whole,q,follow]=policiesByGate.map(stats=>{
  const result=refugeQueue(first,convoy,late?[60,70,55]:[4,1,2],0,true,3,
   {turnout:second,arrival,share:true,near:revisedHolds.get(second),follow:stats.policy==='follow'},null,stats.policy!=='whole')
  assert.ok(result.done&&result.maxOccupancy===1&&result.contacts===0)
  for(const i of [0,4]){
   assert.ok(Math.abs(result.padWait[i]+result.roadWait[i]-result.wait[i])<1e-6)
   if(result.wait[i]>stats.walker)stats.worst={i,arrival,mask,late,first:revised.indexOf(first),second:revised.indexOf(second),pad:result.padWait[i],road:result.roadWait[i]}
  }
  stats.done++
  stats.cart=Math.max(stats.cart,...result.wait.slice(1,4))
  stats.walker=Math.max(stats.walker,result.wait[0],result.wait[4])
  stats.total+=result.wait.reduce((a,b)=>a+b)
  stats.gap=Math.min(stats.gap,result.walkerGap)
  stats.people=Math.min(stats.people,result.peopleGap)
  stats.carts=Math.min(stats.carts,result.cartGap)
  return result
 })
 assert.deepEqual(whole.order,q.order)
 assert.deepEqual(follow.order,q.order)
 assert.deepEqual(follow.wait.slice(0,4),q.wait.slice(0,4))
 assert.ok(follow.wait[4]<=q.wait[4])
 if(follow.wait[4]<q.wait[4])policiesByGate[2].improved=(policiesByGate[2].improved??0)+1
 assert.ok(q.done&&q.maxOccupancy===1)
 assert.deepEqual(q.order,late?[3,1,2]:[2,3,1])
 assert.equal(q.events.filter(e=>e.finish).length,5)
 if(q.contacts)conflicts++
 maxQuartz=Math.max(maxQuartz,...q.wait)
 quartzGap=Math.min(quartzGap,q.walkerGap)
 footGap=Math.min(footGap,q.peopleGap)
 checked++
}
for(const first of revised)for(const second of revised){
 if(first===second)continue
 for(const arrival of [0,12,60,180])for(const mask of [0,2,5,7])for(const late of [false,true]){
  checkQueue(first,second,arrival,mask,late)
 }
}
assert.equal(checked,640)
const quartzArm=arms.peak.find(h=>h.from==='quartz')
const riceArm=arms.fork.find(h=>h.from==='rice')
const pearArm=arms.fork.find(h=>h.from==='pears')
const ironArm=arms.peak.find(h=>h.from==='iron')
for(const action of ['pause','reverse']){
 const quartz=refugeWalk(throughWalk(quartzArm,pearArm,false,action))
 const rice=refugeWalk(throughWalk(riceArm,ironArm,true,action))
 for(const arrival of [0,12,60,180])for(const mask of [0,2,5,7])for(const late of [false,true]){
  checkQueue(quartz,rice,arrival,mask,late)
  checkQueue(rice,quartz,arrival,mask,late)
 }
}
console.log({checked,conflicts,maxQuartz,quartzGap,footGap})
assert.equal(conflicts,0)

assert.equal(checked,768)
console.log(policiesByGate.map(p=>({...p,meanTotal:p.total/p.done})))
assert.ok(policiesByGate[1].cart<policiesByGate[0].cart)
assert.deepEqual(heights,original)
const [,baseline,following]=policiesByGate
assert.equal(baseline.walker,252.5)
assert.equal(baseline.worst.pad,baseline.walker)
assert.equal(baseline.worst.road,0)
assert.ok(following.walker<baseline.walker)
assert.equal(following.improved,704)
