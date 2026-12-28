import {idx} from './terrain.js'
import {protectedSite} from './mountain-works.js'
import {inspectSpace} from './stair-foundation.js'
import {treadObstacles} from './quartz-trip.js'
import {sweep} from './cart-clearance.js'

export function fitEasternPath(survey,bypass,fit){
 const {ground}=bypass
 // A standing walker also reaches around tread ends on sloping bends.
 const path=survey.path.map(p=>{
  let y=p.y
  for(let x=Math.floor(p.x-.45);x<=p.x+.45;x++)
  for(let z=Math.floor(p.z-.45);z<=p.z+.45;z++){
   const dx=Math.max(0,Math.abs(p.x-x-.5)-.5),dz=Math.max(0,Math.abs(p.z-z-.5)-.5)
   if(dx*dx+dz*dz<=.45**2)y=Math.max(y,ground(x,z))
  }
  return {...p,y}
 })
 for(const dir of [1,-1]){
  for(let i=dir===1?1:path.length-2;i>=0&&i<path.length;i+=dir){
   const a=path[i-dir],b=path[i]
   b.y=Math.max(b.y,a.y-.56*Math.hypot(a.x-b.x,a.z-b.z))
  }
 }
 const supports=[],walkers=new Map()
 let span=0,longest=0
 for(const [i,p] of path.entries()){
  const k=idx(p.x,p.z)
  if(!walkers.has(k))walkers.set(k,[])
  walkers.get(k).push(p)
  if(!i)continue
  const a=path[i-1]
  span+=Math.hypot(p.x-a.x,p.z-a.z)
  longest=Math.max(span,longest)
  const base=ground(p.x,p.z),rise=p.y-.06-base
  if(rise<=.03){span=0;continue}
  if(span<.8)continue
  const cells=[-.06,.06].flatMap(x=>[-.06,.06].map(z=>idx(p.x+x,p.z+z)))
  if(cells.some(c=>protectedSite(c)||fit.floor.has(c)))continue
  supports.push({x:p.x,z:p.z,base,rise})
  span=0
 }
 return {path,supports,longest,walkers}
}

export function easternFooting(survey,stairs,road,bypass,fit){
 const {ground}=bypass
 const {path,supports,longest,walkers}=fitEasternPath(survey,bypass,fit)
 const posts=[...supports,...road.supports,...stairs.supports,...bypass.supports]
 const space=inspectSpace(path,ground,posts)
 const obstacles=treadObstacles(path,supports)
 // Index the fitted and existing stair envelopes by the cells they touch.
 const nearby=new Map()
 for(const o of [...obstacles,...treadObstacles(stairs.path,stairs.supports)]){
  for(let x=Math.floor(o.x-o.radius);x<=o.x+o.radius;x++)
  for(let z=Math.floor(o.z-o.radius);z<=o.z+o.radius;z++){
   const k=idx(x,z)
   if(!nearby.has(k))nearby.set(k,[])
   nearby.get(k).push(o)
  }
 }
 const packs=[1,-1].map(dir=>{
  let min=Infinity
  for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)
   const u=dir*dx/d,v=dir*dz/d
   for(let j=0;j<=4;j++)for(const w of [-.28,0,.28])for(const f of [-.49,-.26,-.04]){
    const x=a.x+dx*j/4+w*v+f*u,z=a.z+dz*j/4+f*v-w*u
    const y=a.y+(b.y-a.y)*j/4+1.075
    let top=Math.max(ground(x,z),road.surface(x,z)??-Infinity)
    for(const p of posts)if(Math.abs(p.x-x)<.06&&Math.abs(p.z-z)<.06)top=Math.max(top,p.base+p.rise)
    for(const o of nearby.get(idx(x,z))??[]){
     const X=x-o.x,Z=z-o.z
     if(Math.abs(X*o.u+Z*o.v)<=o.reach&&Math.abs(X*o.v-Z*o.u)<=o.width)top=Math.max(top,o.top)
    }
    min=Math.min(min,y-top)
   }
  }
  return min
 })
 const runs=fit.runs.map(r=>sweep(r.points,ground,walkers,obstacles).count)
 return {path,supports,space,packs,runs,longest}
}
