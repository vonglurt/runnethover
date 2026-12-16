import {resample} from './eastern-times.js'
import {cartTrip,dt,refugeQueue} from './mountain-dispatch.js'
import {surveyWidth} from './stair-width.js'
import {treadObstacles} from './quartz-trip.js'
import {sweep} from './cart-clearance.js'
import {idx} from './terrain.js'
import {protectedSite} from './mountain-works.js'

export function easternExits(passing,fit,ground){
 const carts=fit.runs.map(cartTrip)
 const lanes=passing.lanes.map(({entry,exit},i)=>{
  const start=exit.length-31
  const path=exit.slice(start).map((p,j)=>{
   const t=j/30,d=(i?1:.91)*t*t*(3-2*t)
   return {...p,y:p.y+.05*t,x:p.x+(i?d*.58:0),z:p.z+(i?d*.815:-d)}
  })
  const supports=[]
  for(const j of [9,18,28]){
   const {x,y,z}=path[j],base=ground(x,z)
   if(base>=y-.06)continue
   if([-.06,.06].some(u=>[-.06,.06].some(v=>protectedSite(idx(x+u,z+v)))))continue
   supports.push({x,z,base,rise:y-.06-base})
  }
  const width=surveyWidth(path,ground)
  return {entry,exit:resample([...exit.slice(0,start),...path]),path,supports,
   cut:Math.max(...width.map(w=>w.cut)),protected:width.some(w=>w.protected)}
 })
 const obstacles=lanes.flatMap(l=>treadObstacles(l.path,l.supports))
 const runs=fit.runs.map(r=>sweep(r.points,ground,new Map(),obstacles).count)
 // Once the first walker commits to the far section, hold new arrivals
 // at its entrance until the walker has stepped into the separate bay.
 function trial(first=0,delay=60,pause=false,mask=2,late=false,returning=false){
  const pair=Number.isFinite(delay)
  const routes=[lanes[first],lanes[1-first]].slice(0,pair?2:1)
  const arrivals=[0,delay].slice(0,routes.length)
  const ticks=arrivals.map(s=>Math.round(s/dt))
  const rest=pause?Math.round(6/dt):0
  const ready=routes.map((r,i)=>ticks[i]+r.entry.length-1)
  const meet=pair&&ticks[1]<=ready[0]+rest
  const wait=[],paths=[]
  for(const [i,r] of routes.entries()){
   const gate=i&&!meet?Math.max(0,paths[0].length-1-ticks[i]):0
   const stop=rest+(meet?Math.max(...ready)-ready[i]:0)
   wait.push((gate+stop)*dt)
   paths.push([...Array(gate).fill(r.entry[0]),...r.entry,...Array(stop).fill(r.entry.at(-1)),...r.exit.slice(1)])
  }
  const outbound=paths[0].length-1
  let turnTick,mergeDelay=0
  if(returning){
   const dwell=Math.round(6/dt),headway=Math.round(2/dt)
   turnTick=outbound+dwell
   // If the second walker has already left, allow for their planned
   // rest before following. Otherwise keep them on the departure pad.
   if(pair&&!meet){
    const secondStart=Math.max(ticks[1],outbound)
    if(secondStart<=turnTick){
     const extra=Math.max(0,secondStart+headway+rest-turnTick)
     turnTick+=extra
     mergeDelay=extra*dt
    }else{
     const extra=Math.max(0,turnTick+headway-secondStart)
     paths[1].unshift(...Array(extra).fill(paths[1][0]))
     wait[1]+=extra*dt
     mergeDelay=extra*dt
    }
   }
   const home=routes[0]
   paths[0].push(...Array(turnTick-outbound).fill(paths[0].at(-1)),
    ...home.exit.slice(0,-1).reverse(),...home.entry.slice(0,-1).reverse())
   wait[0]+=(turnTick-outbound)*dt
  }
  const route=path=>({path,independent:true,detour:[]})
  const convoy=[0,1,2].map(i=>carts[8*i+((mask>>i)&1)])
  const q=refugeQueue(route(paths[0]),convoy,late?[60,70,55]:[4,1,2],0,false,3,
   pair?{turnout:route(paths[1]),arrival:delay}:null)
  return {...q,paths,meet,turnTick,mergeDelay,outbound,stops:wait,firstFinish:(paths[0].length-1)*dt}
 }
 return {lanes,runs,trial}
}
