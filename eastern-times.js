import {quartzHolds} from './quartz-trip.js'
import {dt,pace,cartTrip,throughWalk,refugeWalk,refugeQueue} from './mountain-dispatch.js'

// Match the horizontal walking pace used on the shared road.
export function resample(path){
 const lengths=[0]
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i]
  lengths.push(lengths[i-1]+Math.hypot(b.x-a.x,b.z-a.z))
 }
 const length=lengths.at(-1),n=Math.ceil(length/(dt*pace))
 let i=1
 return Array.from({length:n+1},(_,j)=>{
  const d=length*(j/n)
  while(lengths[i]<d)i++
  const a=path[i-1],b=path[i],f=(d-lengths[i-1])/(lengths[i]-lengths[i-1])
  return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,z:a.z+(b.z-a.z)*f}
 })
}

function itinerary(points,action){
 const path=points.slice()
 if(action==='pause'){
  const mid=Math.floor(path.length/2)
  path.splice(mid,0,...Array(Math.round(6/dt)).fill(path[mid]))
 }
 if(action==='reverse'){
  path.push(...Array(Math.round(6/dt)).fill(path.at(-1)),...points.slice(0,-1).reverse())
 }
 return path
}

export function easternTimes(fit,trip,fitted){
 const holds=quartzHolds(fit,trip)
 const [a,b]=[holds.fork,holds.peak].map(list=>list.find(h=>h.from==='quartz'))
 const east=resample(fitted.path),carts=fit.runs.map(cartTrip)
 return function compare(up,action,mask=2,late=false,arrival=0){
  const road=throughWalk(up?a:b,up?b:a,up,'walk')
  const shared=refugeWalk(Object.assign(itinerary(road,action),{up}))
  const path=itinerary(up?east:east.slice().reverse(),action)
  const trail={path,independent:true,detour:[]}
  const convoy=[0,1,2].map(i=>carts[8*i+((mask>>i)&1)])
  const times=late?[60,70,55]:[4,1,2]
  function run(route,second){
   const q=refugeQueue(route,convoy,times,arrival,true,3,second)
   const finish=q.events.find(e=>e.id===0&&e.finish)
   return {...q,elapsed:finish?.time-arrival}
  }
  const other={...trail,path:itinerary(up?east.slice().reverse():east,action)}
  return {road:run(shared),east:run(trail),opposing:run(trail,{turnout:other,arrival}),path,shared}
 }
}
