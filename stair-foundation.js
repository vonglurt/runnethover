import {heights,idx,height,road} from './terrain.js'
import {protectedSite} from './mountain-works.js'
import {stairProfile} from './mountain-access.js'
import {surveyWidth} from './stair-width.js'

// End at the quartz junction. Keep the existing mine road in place.
export function foundations(){
 const path=stairProfile(true).slice(0,721)
 // Lift the landing over the undisturbed mine shelf. Propagate the
 // adjustment back down the approach within the original grade limit.
 for(let i=path.length-1;i>=0;i--){
  const p=path[i],q=path[i+1]
  if(i>=path.length-16)p.y=path.at(-1).y
  if(q)p.y=Math.max(p.y,q.y-.75*Math.hypot(q.x-p.x,q.z-p.z))
 }
 // Limit height differences across folded turns as well as along
 // the centerline so an inside post cannot crowd the returning walker.
 const near=path.map((p,i)=>path.flatMap((q,j)=>{
  const d=Math.hypot(p.x-q.x,p.z-q.z)
  return d<1.1&&j!==i?[{q,limit:.55*d}]:[]
 }))
 let changed=true
 while(changed){
  changed=false
  for(const [i,p] of path.entries())for(const {q,limit} of near[i]){
   if(q.y-limit>p.y){p.y=q.y-limit;changed=true}
  }
 }
 const copy=heights.slice(),floor=new Map()
 surveyWidth(path,height,(k,y)=>floor.set(k,Math.min(y,floor.get(k)??Infinity)))
 let cut=0,fill=0
 for(const [k,y] of floor){
  if(road[k]||protectedSite(k))continue
  const target=Math.floor((y-.25)*4)
  if(target<copy[k])cut++
  if(target>copy[k])fill++
  copy[k]=target
 }
 const ground=(x,z)=>copy[idx(x,z)]/4
 const checks=surveyWidth(path,ground)
 const supports=[]
 let distance=0
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)
  distance+=d
  if(distance<.72)continue
  distance=0
  for(const w of [-.3,.3]){
   const x=b.x+w*dz/d,z=b.z-w*dx/d,base=ground(x,z)
   if(base<b.y-.06)supports.push({x,z,base,rise:b.y-.06-base})
  }
 }
 return {path,copy,ground,floor,checks,supports,cut,fill}
}

// Sample a standing walker every 0.04 units. Include headroom under
// distant traverses, lateral post clearance and terrain beside bends.
export function inspectSpace(path,ground,supports){
 let terrain=0,posts=0,overhead=0,samples=0
 const radius=.4
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i]
  const steps=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.04)
  for(let j=0;j<=steps;j++){
   const t=j/steps,x=a.x+t*(b.x-a.x),z=a.z+t*(b.z-a.z),y=a.y+t*(b.y-a.y)+.05
   samples++
   for(let u=Math.floor(x-radius);u<=x+radius;u++)
   for(let v=Math.floor(z-radius);v<=z+radius;v++){
    const dx=Math.max(0,Math.abs(u+.5-x)-.5),dz=Math.max(0,Math.abs(v+.5-z)-.5)
    if(dx*dx+dz*dz<=radius**2&&ground(u,v)>y)terrain++
   }
   for(const p of supports){
    if(p.base>y+2.2||p.base+p.rise<y+.35)continue
    if((p.x-x)**2+(p.z-z)**2<.49**2)posts++
   }
   for(const p of path){
    if(p.y<y+.75||p.y>y+2.3)continue
    if((p.x-x)**2+(p.z-z)**2<.85**2)overhead++
   }
  }
 }
 return {terrain,posts,overhead,samples}
}
