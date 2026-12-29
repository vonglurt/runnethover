import {northRows} from './grid.js'
import {routes,sample} from './walks.js'
import {surveyWidth} from './stair-width.js'
import {inspectSpace} from './stair-foundation.js'
import {protectedSite} from './mountain-works.js'
import {conduit} from './water-lift.js'
import {idx,W,H} from './terrain.js'

export function quartzBypass(model,fit){
 const route=routes.find(r=>r.from==='peak'&&r.to==='quartz')
 const station=21,join=sample(route,station)
 const path=[{x:-50,z:-33,y:21}]
 function curve(a,b,c,d,X,Z,n){
  const {x,z}=path.at(-1)
  for(let i=1;i<=n;i++){
   const t=i/n,u=1-t
   const cubic=(p,q,r,s)=>p*u**3+3*q*u*u*t+3*r*u*t*t+s*t**3
   path.push({x:cubic(x,a,c,X),z:cubic(z,b,d,Z),y:0})
  }
 }
 curve(-50,-36.45,-49.8,-36.55,-48,-36.55,36)
 curve(-43,-36.55,-39,-36.8,-35,-37.65,84)
 curve(-33,-38,-32,-39.1,join.x,join.z,34)
 const length=[0]
 for(let i=1;i<path.length;i++)length.push(length[i-1]+Math.hypot(path[i].x-path[i-1].x,path[i].z-path[i-1].z))
 // Limit climb from both landings. Keep the boardwalk above the shelf
 // where possible and span the protected channel without a post.
 const floor=new Map(),supports=[],blocked=new Set()
 for(const [i,p] of path.entries()){
  const d=length[i]
  p.y=Math.min(21+Math.max(0,d-1)*.54,22.95+Math.max(0,d-8)*.18,join.y+.35*(length.at(-1)-d))
 }
 surveyWidth(path,model.ground,(k,y)=>floor.set(k,Math.min(y,floor.get(k)??Infinity)))
 const cuts=new Map()
 for(const [k,y] of floor){
  const x=k%W-W/2,z=Math.floor(k/W)-northRows
  if(model.ground(x,z)<=y-.08||fit.floor.has(k))continue
  if(protectedSite(k))blocked.add(k)
  else cuts.set(k,Math.floor((y-.1)*4)/4)
 }
 const ground=(x,z)=>cuts.get(idx(x,z))??model.ground(x,z)
 let last=0
 for(const [i,p] of path.entries()){
  if(length[i]-last<1.2)continue
  const k=idx(p.x,p.z)
  if(protectedSite(k)||fit.floor.has(k))continue
  const base=ground(p.x,p.z)
  if(base<p.y-.06)supports.push({x:p.x,z:p.z,base,rise:p.y-.06-base})
  last=length[i]
 }
 const space=inspectSpace(path,ground,[...model.supports,...supports])
 // The first tread shares the Rim deck. Check its crossfall and
 // reject any further overlap past the landing.
 let overlap=0,lip=0,step=0
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i]
  step=Math.max(step,Math.abs(b.y-a.y))
  const yaw=Math.atan2(b.x-a.x,b.z-a.z)
  for(let j=0;j<=8;j++)for(let k=-10;k<=10;k++){
   const x=a.x+(b.x-a.x)*j/8+.0425*k*Math.cos(yaw)
   const z=a.z+(b.z-a.z)*j/8-.0425*k*Math.sin(yaw)
   const deck=model.surface(x,z)
   if(deck===undefined)continue
   if(length[i]>1.3)overlap++
   lip=Math.max(lip,Math.abs(deck-a.y-(b.y-a.y)*j/8))
  }
 }
 const cover=Math.min(...conduit.filter(p=>fit.floor.has(idx(p.x,p.z))).map(p=>ground(p.x,p.z)-p.y))
 const checks=surveyWidth(path,ground)
 return {path,ground,blocked,cuts,supports,space,checks,join,station,length,overlap,lip,step,cover}
}
