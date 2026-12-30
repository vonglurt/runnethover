import {sample} from './walks.js'

// A single passing lane above the upper rice bench. Ease in over nine
// units at each end and keep the center parallel for the actual pass.
export function siding(x,z){
 if(z< -27||z> -26||x< -62||x> -41)return 0
 const t=Math.min(1,(x+62)/9,(-41-x)/9)
 return 1.75*(1-Math.cos(Math.PI*t))
}

function track(points){
 const distances=[0]
 for(let i=1;i<points.length;i++){
  const [x,,z]=points[i],[a,,b]=points[i-1]
  distances.push(distances[i-1]+Math.hypot(x-a,z-b))
 }
 const length=distances.at(-1)
 const route={points:points.map(([x,,z])=>[x,z]),levels:points.map(p=>p[1]),length,distances}
 const meet=distances[points.findIndex(([x,,z])=>Math.abs(x+51.5)<.055&&z> -27&&z< -22)]
 if(!meet)throw Error('Cart route missed the passing lane')
 function pose(d){
  const q=sample(route,d),a=sample(route,Math.max(0,d-.2)),b=sample(route,Math.min(length,d+.2))
  return {...q,pitch:-Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,b.z-a.z))}
 }
 return {length,meet,pose,points}
}

export function twoWay(fit,walk,elapsed=0){
 const up=track(fit.runs[0].points)
 const down=track(fit.runs[1].points.map(([x,y,z])=>[x,y,z+siding(x,z)]))
 // Synchronize arrival at the wide section. Both wagons keep moving
 // through it, then each has exclusive use of its remaining single lane.
 const meetTime=Math.max(up.meet,down.meet)/6
 const end=meetTime+Math.max(up.length-up.meet,down.length-down.meet)/6
 const arrival=path=>meetTime+(path.length-path.meet)/6
 let time=Math.min(elapsed,end)
 const service={up,down,downhill:true,paired:true,paused:false,meetTime,end,step}
 function step(w,dt){
  const waiting=w.paused&&w.d===walk.refuge
  if(waiting&&!service.paused)time=Math.min(end,time+dt)
  const distance=path=>time<meetTime?path.meet*(time/meetTime):Math.min(path.length,path.meet+6*(time-meetTime))
  const percent=path=>Math.min(99,Math.floor(distance(path)*100/path.length))
  const at=path=>path.pose(distance(path))
  const a=at(up),b=at(down),p=sample(w.track,w.d)
  const gap=Math.min(Math.hypot(p.x-a.x,p.z-a.z),Math.hypot(p.x-b.x,p.z-b.z))
  const status=time===end?'Both parked':!waiting?'Walk to the refuge':service.paused?'Carts paused':
   Math.abs(time-meetTime)<1?'Passing on the upper deck':time<meetTime?'Approaching the pass':'Clearing the road'
  return {...a,other:b,upPercent:percent(up),downPercent:percent(down),upParked:time>=arrival(up),downParked:time>=arrival(down),locked:waiting&&time<end,status,time,gap,separation:Math.hypot(a.x-b.x,a.z-b.z)}
 }
 return service
}
