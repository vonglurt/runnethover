import {stairWidth} from './stair-width.js'
import {buildRoute,routes,sample} from './walks.js'
import {distance} from './mountain-staging.js'
import {idx} from './terrain.js'
import {sweep} from './cart-clearance.js'

export function quartzTrip(bypass,model,fit){
 const stairs=routes.find(r=>r.kind==='stairs'),original=stairs.quartz
 const {path,ground,station}=bypass
 const via=path.slice(1).map(p=>[p.x,p.z])
 const tail=original.points.filter((_,i)=>original.distances[i]>station)
 const route=buildRoute(['peak','quartz',via.concat(tail.slice(0,-1)),'mine'])
 route.levels=path.map(p=>p.y)
 route.quartz=original
 route.start=station
 const joint=route.distances[path.length-1]
 const eastern={...stairs,quartz:route,start:joint+stairs.start-route.start}
 const lines=[0,8,16].map(i=>fit.runs[i].points.map(([x,,z])=>[x,z]))
 let hold
 for(let d=.1;d<route.length;d+=.1){
  const p=sample(route,d)
  const gap=Math.min(...lines.map(line=>distance(p.x,p.z,line)))
  if(gap>=3.6){hold={...p,d,gap};break}
 }
 const clearance=[1,-1].map(dir=>{
  let min=Infinity,where
  const steps=Math.ceil(route.length/.025)
  for(let i=0;i<=steps;i++){
   const d=route.length*(dir===1?i:steps-i)/steps
   const p=sample(route,d),u=Math.sin(p.yaw)*dir,v=Math.cos(p.yaw)*dir
   for(const w of [-.28,0,.28])for(const f of [-.49,-.26,-.04]){
    const x=p.x+w*v+f*u,z=p.z+f*v-w*u
    const gap=p.y+1.075-Math.max(ground(x,z),model.surface(x,z)??-Infinity)
    if(gap<min){min=gap;where=[x,z,d]}
   }
  }
  return {min,where}
 })
 const obstacles=treadObstacles(path,bypass.supports)
 const waits=new Map([[idx(hold.x,hold.z),[hold]]])
 const runs=fit.runs.map(r=>sweep(r.points,ground,waits,obstacles).count)
 return {route,eastern,joint,hold,clearance,runs}
}

// Keep both Quartz approaches distinct. Only the Rim arm uses the
// boardwalk. The eastern stairs retain their original hold distance.
export function quartzHolds(fit,trip){
 return {
  peak:fit.peak.holds.map(h=>h.from==='quartz'?{...trip.hold,from:h.from,route:trip.route}:h),
  fork:fit.fork.holds.map(h=>h.from==='quartz'?{...h,route:trip.eastern}:h)
 }
}

export function treadObstacles(path,supports){
 const obstacles=supports.map(p=>({
  ...p,u:1,v:0,width:.06,reach:.06,radius:.09,bottom:p.base,top:p.base+p.rise
 }))
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)
  const reach=d/2+.03+.06*Math.abs(b.y-a.y)/d,width=stairWidth/2
  obstacles.push({x:(a.x+b.x)/2,z:(a.z+b.z)/2,u:dx/d,v:dz/d,reach,width,
   radius:Math.hypot(reach,width),bottom:Math.min(a.y,b.y)-.09,top:Math.max(a.y,b.y)+.09})
 }
 return obstacles
}
