import {sample} from './walks.js'
import {distance} from './mountain-staging.js'
import {quartzHolds} from './quartz-trip.js'
import {surveyWidth} from './stair-width.js'
import {caldera} from './terrain.js'

export function easternLine(fit,trip,bypass,adjust=true){
 const arms=quartzHolds(fit,trip)
 const fork=arms.fork.find(h=>h.from==='quartz')
 const peak=arms.peak.find(h=>h.from==='quartz')
 const path=[]
 function leg(r,start,end){
  const n=Math.ceil(Math.abs(end-start)/.1)
  for(let i=path.length?1:0;i<=n;i++)path.push(sample(r,start+(end-start)*i/n))
 }
 // Turn at the stair junction without retracing the dead end at the mine.
 leg(trip.eastern,fork.d,trip.eastern.distances[trip.eastern.levels.length-1])
 leg(trip.route,trip.eastern.start,peak.d)
 if(adjust){
  for(const p of path){
   if(p.z>-42&&p.z< -35&&Math.abs(p.x+35)<6)
    p.z-=.95*Math.cos((p.x+35)*Math.PI/12)**2
  }
  // Lift both ends of each affected tread, then bound the approach grade.
  const checks=surveyWidth(path,bypass.ground)
  for(let i=0;i<path.length;i++){
   const cut=Math.max(checks[i-1]?.cut??0,checks[i]?.cut??0)
   path[i].y+=cut+.03*Math.min(1,i/10,(path.length-1-i)/10)
  }
  for(const dir of [1,-1]){
   for(let i=dir===1?1:path.length-2;i>=0&&i<path.length;i+=dir){
    const a=path[i-dir],b=path[i]
    b.y=Math.max(b.y,a.y-.56*Math.hypot(a.x-b.x,a.z-b.z))
   }
  }
 }
 return path
}

export function refugeBypass(fit,trip,bypass,adjust=true){
 const path=easternLine(fit,trip,bypass,adjust)
 const runs=fit.runs.map(run=>{
  const line=run.points.map(([x,,z])=>[x,z])
  return Math.min(...path.map(p=>distance(p.x,p.z,line)))
 })
 const width=surveyWidth(path,bypass.ground)
 let grade=0,step=0,length=0
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],dy=Math.abs(b.y-a.y),d=Math.hypot(b.x-a.x,b.z-a.z)
  grade=Math.max(grade,dy/d)
  step=Math.max(step,dy)
  length+=d
 }
 return {path,runs,grade,step,length,cover:bypass.cover,cut:Math.max(...width.map(w=>w.cut)),
  lake:width.some(w=>w.cells.some(k=>caldera.has(k)))}
}
