import {distance} from './mountain-staging.js'
import {alignment,halfWidth} from './mountain-deck.js'
import {routes,sample} from './walks.js'

export const dt=.05,pace=1.85
const clearance=2.6
let site
function survey(){
 const points=alignment(true).map(([x,,z])=>[x,z]),distances=[0]
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i],[a,b]=points[i-1]
  distances.push(distances[i-1]+Math.hypot(x-a,z-b))
 }
 const road={points,distances,length:distances.at(-1)}
 const arms={}
 for(const to of ['iron','quartz']){
  const r=routes.find(r=>r.from==='peak'&&r.to===to)
  let end=0
  // Reserve the whole approach from its outermost close point to the rim.
  for(let d=0;d<r.length;d+=.1){
   const p=sample(r,d)
   if(points.some(([x,z])=>(x-p.x)**2+(z-p.z)**2<clearance**2))end=d
  }
  arms[to]={r,end:end+1}
 }
 return {road,arms}
}

// Requests own the entire crossing, including both mine approaches.
// A paused owner retains its place until it physically exits the zone.
export function crossing(){
 let owner=null
 const queue=[]
 return {
  request(id,ahead=queue.length){
   if(id!==owner&&!queue.includes(id))queue.splice(ahead,0,id)
   if(owner===null)owner=queue.shift()
   return owner===id
  },
  leave(id){
   if(id===owner)owner=null
  }
 }
}

export function dispatchTrial(from,action,guard=true,arrival=1){
 site??=survey()
 const {road,arms}=site
 const a=arms[from],b=arms[from==='iron'?'quartz':'iron']
 const lock=crossing()
 // Signed walker distance is zero at the rim. Start just outside the gate.
 let d=-a.end-.1,dir=1,pause=0,entered=false,done=false,changed=false
 let closest
 let held=0,walkWait=0,nearest=Infinity,contacts=0
 const carts=[0,1,2].map(id=>({id,arrival:arrival+id*2,d:0,wait:0,done:false}))
 const order=[]
 for(let tick=0;tick<4800;tick++){
  const time=tick*dt
  if(!done){
   if(!entered&&d+pace*dt>=-a.end){
    if(lock.request('walk')){
     entered=true
     held=Math.ceil((a.end+b.end)/pace/dt)
    }else walkWait+=dt
   }
   if(entered||d+pace*dt< -a.end){
    if(!changed&&d>=0){
     changed=true
     if(action==='reverse')dir=-1
     if(action!=='walk')pause=120
    }
    if(pause)pause--
    else d+=dir*pace*dt
    if(entered&&!guard&&--held===0)lock.leave('walk')
    if(entered&&(d< -a.end||d>b.end)){
     lock.leave('walk')
     done=true
    }
   }
  }
  const walker=sample(d<0?a.r:b.r,Math.abs(d))
  for(const c of carts){
   if(c.done||time<c.arrival)continue
   if(!lock.request(c.id)){c.wait+=dt;continue}
   const p=sample(road,c.id%2?c.d:road.length-c.d)
   const gap=Math.hypot(p.x-walker.x,p.z-walker.z)
   if(gap<nearest){
    nearest=gap
    closest={cart:{...p,yaw:p.yaw+(c.id%2?0:Math.PI)},walker:{...walker,yaw:walker.yaw+(dir*(d<0?-1:1)<0?Math.PI:0)}}
   }
   if(gap<clearance)contacts++
   c.d+=6*dt
   if(c.d>=road.length){
    c.done=true
    order.push(c.id)
    lock.leave(c.id)
   }
  }
  if(done&&order.length===3)break
 }
 return {closest,order,done,walkWait,wait:carts.map(c=>c.wait),contacts,nearest,exit:dir===1?b.r.to:a.r.to}
}

// Between outer holds the whole switchback is a single shared corridor.
// Keep both waiting and arrived travelers in the clearance check.
export function throughWalk(a,b,up,action){
 const climb=routes.find(r=>r.kind==='mountain')
 function arm(id,hold){
  const r=hold.route??routes.find(r=>r.from===id&&r.to===hold.from||r.to===id&&r.from===hold.from)
  return d=>sample(r,r.from===id?d:r.length-d)
 }
 const entry=arm(up?'fork':'peak',a),exit=arm(up?'peak':'fork',b)
 const path=[]
 function leg(length,at){
  const n=Math.ceil(length/(pace*dt))
  for(let i=0;i<n;i++)path.push(at(length*i/n))
 }
 leg(a.d,d=>entry(a.d-d))
 const approachSteps=path.length
 leg(climb.length,d=>sample(climb,up?d:climb.length-d))
 const junctionSteps=path.length
 const stop=exit(0)
 if(action!=='walk')for(let i=0;i<120;i++)path.push(stop)
 if(action==='reverse')path.push(...path.slice(0,-120).reverse())
 else{
  leg(b.d,exit)
  path.push(exit(b.d))
 }
 return Object.assign(path,{approachSteps,junctionSteps,up})
}

export function cartTrip({points}){
 const distances=[0]
 for(let i=1;i<points.length;i++){
  const [x,,z]=points[i],[a,,b]=points[i-1]
  distances.push(distances.at(-1)+Math.hypot(x-a,z-b))
 }
 const length=distances.at(-1),road={points:points.map(([x,,z])=>[x,z]),distances,length}
 const steps=Math.ceil(length/(6*dt))
 return Array.from({length:steps+1},(_,i)=>sample(road,length*i/steps))
}

export function throughTrial(walk,cart,cartFirst,guard=true,turnout=null){
 const staged=turnout&&!cartFirst
 if(staged)walk=turnout.path
 const gate=crossing(),order=cartFirst?['cart','walk']:['walk','cart']
 const paths={walk,cart},index={walk:0,cart:0}
 let nearest=Infinity,contacts=0,wait=0,cartWait=0,walkWait=0
 for(let tick=0;tick<walk.length+cart.length;tick++){
  const a=walk[index.walk],b=cart[index.cart]
  const gap=Math.hypot(a.x-b.x,a.z-b.z)
  nearest=Math.min(nearest,gap)
  if(gap<clearance)contacts++
  if(index.walk===walk.length-1&&index.cart===cart.length-1)return {nearest,contacts,wait,cartWait,walkWait,done:true}
  let finished
  for(const id of order){
   if(index[id]===paths[id].length-1)continue
   if(guard&&!gate.request(id)){
    wait+=dt
    if(id==='cart')cartWait+=dt
    else walkWait+=dt
    continue
   }
   index[id]++
   if(index[id]===paths[id].length-1||staged&&id==='walk'&&index.walk===turnout.stop)finished=id
  }
  if(finished)gate.leave(finished)
 }
 return {nearest,contacts,wait,done:false}
}

// The final half unit crosses the level standing pad.
export const refuge={x:-37.5,y:12.25,z:-23.5}
export function refugeWalk(walk){
 let at=0,best=Infinity
 for(const [i,p] of walk.entries()){
  const d=Math.hypot(p.x-refuge.x,p.z-refuge.z)
  if(d<best){best=d;at=i}
 }
 const start=walk[at],treads=[start],spur=[]
 const climb=best-.5
 for(let i=1;i<=10;i++){
  const t=i/10,f=t*climb/best
  treads.push({x:start.x+(refuge.x-start.x)*f,z:start.z+(refuge.z-start.z)*f,y:start.y+(refuge.y-start.y)*t})
 }
 for(const [i,b] of [...treads.slice(1),refuge].entries()){
  const a=treads[i],steps=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)/(pace*dt))
  for(let j=1;j<=steps;j++){
   const t=j/steps
   spur.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t})
  }
 }
 const detour=spur.concat(spur.slice(0,-1).reverse(),start)
 const path=walk.slice(0,at+1).concat(detour,walk.slice(at+1))
 // A reversing walk retraces the same samples in reverse order.
 const mirror=walk.length-1-at
 const returnAt=mirror>at&&walk[mirror]===start?mirror+detour.length:null
 return {approachSteps:walk.approachSteps,junctionSteps:walk.junctionSteps,up:walk.up,spur,start,treads,stop:at+spur.length,path,returnAt,detour}
}

// Three matching bay pairs cover the trunk, both aprons and all branches.
export function closerHold(walk,fit){
 const lines=[0,8,16].map(i=>fit.runs[i].points.map(([x,,z])=>[x,z]))
 const pads=[...fit.fork.pads,...fit.peak.pads]
 let index=0,gap=Infinity
 for(let i=1;i<walk.approachSteps;i++){
  const {x,z}=walk.path[i]
  const edge=Math.min(...lines.map(line=>distance(x,z,line)-halfWidth),
   ...pads.map(p=>Math.hypot(Math.max(0,Math.abs(x-p.x)-p.w),Math.max(0,Math.abs(z-p.z)-p.h))))
  // Allow a walker radius and one sample of travel between measurements.
  if(edge<.4+pace*dt)break
  index=i
  gap=Math.min(gap,edge)
 }
 return {index,gap}
}

// All vehicles occupy their bays before requesting and after release.
// At the return stop only, limit how many queued carts precede the walker.
export function refugeQueue(turnout,carts,arrivals,walkArrival=0,returnStop=false,passLimit=carts.length,second=null,record=null,releaseAtRefuge=true){
 const gate=crossing(),order=[],events=[]
 const travelers=[turnout.path,...carts].map((path,id)=>({
  id,path,index:0,arrival:Math.round((id?arrivals[id-1]:walkArrival)/dt),wait:0
 }))
 travelers[0].walk=turnout
 if(second)travelers.push({id:travelers.length,path:second.turnout.path,index:0,
  arrival:Math.round(second.arrival/dt),wait:0,walk:second.turnout})
 // Reserve the single pad before joining the road queue. A waiting
 // walker must never block the current occupant from leaving the pad.
 const pad=crossing(),padTicks=travelers.map(()=>0)
 let peopleGap=Infinity,peopleContacts=0,maxOccupancy=0,sharedTicks=0
 const follower=travelers.at(-1),leader=travelers[0]
 const share=second?.share&&second.arrival>=walkArrival&&turnout.up===second.turnout.up&&turnout.returnAt!==null
 // Once all carts park, separate arms allow an overlap. In the
 // follow trial start half a second earlier on those arms.
 const overlap=share?Math.min(turnout.approachSteps,second.turnout.approachSteps)-Math.ceil(1/(pace*dt))+
  (second.follow?Math.round(.5/dt):0):0
 // Opposing walkers wait for the leader to clear the far junction.
 // Follow up to the refuge junction without entering its spur.
 const opposing=(second?.near||second?.follow)&&second.arrival>=walkArrival&&turnout.returnAt!==null&&turnout.up!==second.turnout.up
 const nearIndex=opposing?(second.follow?second.turnout.stop-second.turnout.spur.length:second.near.index):0
 const limit=turnout.detour.length+(second?.turnout.detour.length??0)+Math.max(...travelers.map(t=>t.arrival))+travelers.reduce((n,t)=>n+t.path.length,0)
 let walkerGap=Infinity,cartGap=Infinity,contacts=0,done=false
 for(let tick=0;tick<=limit;tick++){
  let occupants=0
  for(const t of travelers)if(t.walk&&(t.index===t.walk.stop||t.index===t.secondStop))occupants++
  maxOccupancy=Math.max(maxOccupancy,occupants)
  for(const a of travelers)for(let j=a.id+1;j<travelers.length;j++){
   const b=travelers[j],p=a.path[a.index],q=b.path[b.index]
   const gap=Math.hypot(p.x-q.x,p.z-q.z)
   const bothWalk=a.walk&&b.walk,bothCart=!a.walk&&!b.walk
   if(bothWalk&&gap<.8)peopleContacts++
   if(bothWalk)peopleGap=Math.min(peopleGap,gap)
   else if(bothCart)cartGap=Math.min(cartGap,gap)
   else walkerGap=Math.min(walkerGap,gap)
   if(gap<(bothWalk?.8:bothCart?3.1:clearance))contacts++
  }
  done=travelers.every(t=>t.index===t.path.length-1)
  if(record&&(tick%5===0||done))record(tick*dt,travelers.map(t=>t.path[t.index]))
  if(done)break
  const remaining=leader.path.length-1-leader.index
  const advance=opposing&&remaining<turnout.junctionSteps-Math.ceil(2/(pace*dt))&&follower.index<nearIndex
  const together=remaining>0&&(remaining<=overlap||advance)&&tick>=follower.arrival&&
   travelers.every(t=>t.walk||t.index===t.path.length-1)
  let release
  for(const t of travelers){
   if(together&&t===follower){
    t.index++
    sharedTicks++
    continue
   }
   if(tick<t.arrival||t.index===t.path.length-1)continue
   // The separate trail never owns the road or refuge. Keep its
   // occupants in the same collision and endpoint checks as the carts.
   if(t.walk?.independent){
    if(++t.index===t.path.length-1)
     events.push({time:(tick+1)*dt,id:t.id,finish:true,positions:travelers.map(v=>v.path[v.index])})
    continue
   }
   if(t.walk&&!pad.request(t.id)){padTicks[t.id]++;t.wait++;continue}
   const ahead=t.walk&&t.index===t.secondStop?passLimit:undefined
   if(!gate.request(t.id,ahead)){t.wait++;continue}
   t.index++
   // Commit to the spur only if a cart has requested access by the fork.
   if(returnStop&&t.walk&&t.index===t.walk.returnAt&&
      travelers.some(c=>!c.walk&&tick>=c.arrival&&c.index<c.path.length-1)){
    t.path=t.path.slice(0,t.index+1).concat(t.walk.detour,t.path.slice(t.index+1))
    t.secondStop=t.index+t.walk.spur.length
   }
   const finish=t.index===t.path.length-1
   if(finish||releaseAtRefuge&&t.walk&&(t.index===t.walk.stop||t.index===t.secondStop)){
    release=t.id
    if(!t.walk)order.push(t.id)
    else if(finish)pad.leave(t.id)
    events.push({time:(tick+1)*dt,id:t.id,finish,positions:travelers.map(v=>v.path[v.index])})
   }
  }
  if(release!==undefined)gate.leave(release)
 }
 return {done,order,events,contacts,peopleContacts,walkerGap,cartGap,peopleGap,maxOccupancy,shared:sharedTicks*dt,
  padWait:padTicks.map(n=>n*dt),roadWait:travelers.map(t=>(t.wait-padTicks[t.id])*dt),
  wait:travelers.map(t=>t.wait*dt)}
}
