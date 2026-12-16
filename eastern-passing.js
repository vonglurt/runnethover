import {idx} from './terrain.js'
import {protectedSite} from './mountain-works.js'
import {sweep} from './cart-clearance.js'
import {treadObstacles} from './quartz-trip.js'
import {resample} from './eastern-times.js'
import {cartTrip,dt,refugeQueue} from './mountain-dispatch.js'
import {surveyWidth} from './stair-width.js'
import {inspectSpace} from './stair-foundation.js'

// Widen the outside of the traverse below the eastern hairpin.
// The inner lane follows the fitted treads. Both stops face the junction.
export function easternPassing(fit,fitted,ground){
 const inner=resample(fitted.path)
 const mid=554,radius=27
 const spur=inner.slice(mid-radius,mid+radius+1).map((p,i)=>{
  const offset=1.25*Math.sin(Math.PI*i/(2*radius))**2
  return {...p,x:p.x+.36*offset,z:p.z+.933*offset}
 })
 const outer=[...inner.slice(0,mid-radius),...spur,...inner.slice(mid+radius+1)]
 const width=surveyWidth(spur,ground)
 const supports=[]
 for(let i=8;i<spur.length-6;i+=7){
  const {x,y,z}=spur[i],base=ground(x,z)
  if(base>=y-.06)continue
  if([-.06,.06].some(u=>[-.06,.06].some(v=>protectedSite(idx(x+u,z+v)))))continue
  supports.push({x,z,base,rise:y-.06-base})
 }
 const space=inspectSpace(spur,ground,[...fitted.supports,...supports])
 const obstacles=treadObstacles(spur,supports)
 const runs=fit.runs.map(r=>sweep(r.points,ground,new Map(),obstacles).count)
 const lanes=[outer,inner.slice().reverse()].map((line,i)=>{
  const at=i?line.length-1-mid:mid
  return {entry:resample(line.slice(0,at+1)),exit:resample(line.slice(at)),stop:line[at]}
 })
 const carts=fit.runs.map(cartTrip)
 function replay(action='walk',delay=0,mask=2,late=false){
  const arrivals=[Math.max(0,-delay),Math.max(0,delay)]
  const paths=[[],[]],wait=[0,0],meetings=[]
  const hold=(path,n)=>path.push(...Array(n).fill(path.at(-1)))
  // Each walker stays on the same physical lane on the return trip.
  for(let pass=0;pass<(action==='reverse'?2:1);pass++){
   for(const [i,lane] of lanes.entries()){
    if(pass){
     hold(paths[i],Math.round(6/dt))
     paths[i].push(...lane.exit.slice(0,-1).reverse())
    }else paths[i].push(...lane.entry)
   }
   const ready=paths.map((path,i)=>path.length-1+Math.round(arrivals[i]/dt))
   const release=Math.max(...ready)+(action==='pause'?Math.round(6/dt):0)
   meetings.push(release)
   for(const [i,lane] of lanes.entries()){
    wait[i]+=(release-ready[i])*dt
    hold(paths[i],release-ready[i])
    paths[i].push(...(pass?lane.entry.slice(0,-1).reverse():lane.exit.slice(1)))
   }
  }
  const route=path=>({path,independent:true,detour:[]})
  const convoy=[0,1,2].map(i=>carts[8*i+((mask>>i)&1)])
  const result=refugeQueue(route(paths[0]),convoy,late?[60,70,55]:[4,1,2],arrivals[0],false,3,
   {turnout:route(paths[1]),arrival:arrivals[1]})
  return {...result,paths,meetings,arrivals,waitAtStop:wait}
 }
 return {spur,supports,runs,lanes,space,cut:Math.max(...width.map(w=>w.cut)),protected:width.some(w=>w.protected),replay}
}
