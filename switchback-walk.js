import {buildRoute,advanceWalk,journey} from './walks.js'
import {halfWidth} from './mountain-deck.js'

// The original stair spur starts on the old footpath below the deck.
// In the island trial carry the deck level out to the same standing pad.
export function switchbackWalk(fit,model){
 const {road}=fit,{pad,path,supports}=model.footing
 const nearest=road.reduce((best,[x,,z],i)=>{
  const d=Math.hypot(x-path[0].x,z-path[0].z)
  return d<best.d?{i,d}:best
 },{d:Infinity}).i
 const [x,y,z]=road[nearest]
 const span=Math.hypot(pad.x-x,pad.z-z)
 const edge=halfWidth-.1
 const fromDeck=d=>{
  const t=d/span
  const X=x+t*(pad.x-x),Z=z+t*(pad.z-z)
  return {x:X,z:Z,y:model.surface(X,Z)??(y+(pad.y-y)*t)}
 }
 const bridge=Array.from({length:17},(_,i)=>fromDeck(edge+(span-edge-.5)*i/16))
 const posts=supports.map((p,i)=>{
  const d=Math.min(span-.5,Math.hypot(p.x-x,p.z-z))
  const point=fromDeck(d)
  const X=point.x+(i%2?.3:-.3)
  const base=model.ground(X,p.z)
  return {x:X,z:p.z,base,rise:point.y-.06-base}
 })
 const spur=[...bridge,pad]
 const via=road.map(([x,y,z])=>({x,y,z}))
 via.splice(nearest+1,0,...spur,...bridge.slice().reverse(),via[nearest])
 const route=buildRoute(['fork','peak',via.slice(1,-1).map(p=>[p.x,p.z]),'mountain'])
 route.levels=via.map(p=>p.y)
 route.refuge=route.distances[nearest+spur.length]
 return {route,bridge,footing:{...model.footing,path:bridge,supports:posts}}
}

export function advanceSwitchback(w,dt){
 if(!w.route||w.paused)return
 const {refuge:stop,rim}=w.route,old=w.d
 advanceWalk(w,dt)
 if((rim-old)*w.dir>0&&(w.d-rim)*w.dir>=0)w.seen.add("peak")
 if((stop-old)*w.dir>0&&(w.d-stop)*w.dir>=0){
  w.steps-=Math.abs(w.d-stop)
  w.d=stop
  w.paused=true
 }
}

// Keep the original station distances on both sides of the Rim. The
// existing elevated route sampler delegates the tail to the mine walk.
export function connectedHike(climb,mine){
 return {...climb,to:mine.to,rim:climb.length,quartz:mine,start:0,
  points:climb.points.concat(mine.points.slice(1)),
  distances:climb.distances.concat(mine.distances.slice(1).map(d=>climb.length+d)),
  length:climb.length+mine.length}
}

export function startLeg(route,dir,previous){
 const at=dir===1?route.from:route.to
 const w=previous??journey(at)
 if(w.route||w.at!==at)throw Error('Island walk must start at a connected stop')
 return Object.assign(w,{route,track:route,dir,d:dir===1?0:route.length,paused:false})
}
