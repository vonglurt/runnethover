import * as T from 'three/webgpu'
import {buildRoute,sample} from './walks.js'
import {addStairs} from './stair-view.js'
import {quartzHolds} from './quartz-trip.js'
import {easternLine} from './refuge-bypass.js'
import {fitEasternPath} from './eastern-footing.js'

export function easternWalk(island,stairs,original,fit,trip,bypass){
 const path=easternLine(fit,trip,bypass)
 const fitted=fitEasternPath({path},bypass,fit)
 const fork=quartzHolds(fit,trip).fork.find(h=>h.from==='quartz')
 // Join the two waiting points to the actual trailheads. Blend the
 // High pass deck lip over the same first unit as the loop.
 const lip=sample(island.climb.route,0).y-sample(trip.eastern,0).y
 const head=trip.eastern.distances.filter(d=>d<fork.d).map(d=>{
  const p=sample(trip.eastern,d)
  return {...p,y:p.y+lip*Math.max(0,1-d)}
 })
 const tail=bypass.path.filter((_,i)=>bypass.length[i]<trip.hold.d).reverse()
 const points=[...head,...fitted.path,...tail]
 const route=buildRoute(['fork','peak',points.slice(1,-1).map(p=>[p.x,p.z]),'detour'])
 route.levels=points.map(p=>p.y)
 route.holds=[route.distances[head.length],route.distances[head.length+fitted.path.length-1]]
 const layer=new T.Group()
 island.layer.add(layer)
 layer.visible=false
 const near=(points,p)=>points.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<.42)
 addStairs(layer,{path:[...head,fitted.path[0]],supports:stairs.supports.filter(p=>near(head,p))})
 addStairs(layer,{...fitted,tint:0xf18c63})
 addStairs(layer,{path:[fitted.path.at(-1),...tail],supports:bypass.supports.filter(p=>near(tail,p)),tint:0x34dfca})
 let previous
 function show(active){
  if(active===layer.visible)return
  if(active)previous=original.visible
  original.visible=active?false:previous
  island.boardwalk.visible=!active
  layer.visible=active
 }
 return {route,layer,show}
}
