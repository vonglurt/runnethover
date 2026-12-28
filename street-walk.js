import {lots,street} from './districts.js'
import {height,doorPaths} from './terrain.js'
import {paving,plazas} from './streets.js'

const {abs,cos,sin,PI,max,min,floor,hypot}=Math
const stride=PI/14
export const sole=.092,coatWidth=.66
// Lanes stay inside the 1.57-wide street. Leave more than one coat
// between people even where the winding curb turns toward the other lane.
const lane=.43,turnGap=.14
// Index the same surfaces the renderer uses. Each shoe has a circular
// sole, so a toe over a raised slab needs support even before its center.
const buckets=new Map()
const key=(x,z)=>floor(x)*512+floor(z)
const steps=doorPaths.flat().map(t=>({...t,width:2*t.w,length:2*t.d,top:t.level+.06}))
for(const t of [...paving,...plazas,...steps]){
 const r=(t.round?t.width:hypot(t.width,t.length))/2+.35
 const slab={...t,c:cos(t.yaw||0),s:sin(t.yaw||0)}
 for(let x=floor(t.x-r);x<=t.x+r;x++)for(let z=floor(t.z-r);z<=t.z+r;z++){
  const k=key(x,z)
  if(!buckets.has(k))buckets.set(k,[])
  buckets.get(k).push(slab)
 }
}
export function support(x,z,r=sole){
 let y=height(x,z)
 for(let u=floor(x-r);u<=x+r;u++)for(let v=floor(z-r);v<=z+r;v++){
  const dx=max(0,abs(x-u-.5)-.5),dz=max(0,abs(z-v-.5)-.5)
  if(dx*dx+dz*dz<=r*r)y=max(y,height(u,v))
 }
 for(const t of buckets.get(key(x,z))||[]){
  if(t.top<=y)continue
  const a=x-t.x,b=z-t.z
  if(t.round){
   if(a*a+b*b<=(t.width/2+r)**2)y=t.top
  }else{
   const dx=max(0,abs(a*t.c-b*t.s)-t.width/2),dz=max(0,abs(a*t.s+b*t.c)-t.length/2)
   if(dx*dx+dz*dz<=r*r)y=t.top
  }
 }
 return y
}

// Precompute gentle arcs once. A resident turns before a retaining
// wall instead of stretching a leg up to the next building terrace.
function route(lot,offset,center,span){
 const track=phase=>street(lot.i,center+span*sin(phase),offset)
 const contacts=Array.from({length:28},(_,n)=>{
  const [x,z]=street(lot.i,center+span*sin((n+.5)*stride),offset+(n%2?.12:-.12))
  return {x,z,y:support(x,z)}
 })
 return {track,contacts,span,center,offset}
}
// Bound both turnarounds by the angular midpoint to the next home.
// Reserving this gap for every phase keeps spacing independent of speed.
function select(lot,i){
 const j=i>>1,base=lot.i*16,k=j-base
 const prev=lots[base+(k+15)%16].a-(k===0?2*PI:0)
 const next=lots[base+(k+1)%16].a+(k===15?2*PI:0)
 const lo=(prev+lot.a+turnGap)/2,hi=(lot.a+next-turnGap)/2
 const offset=i%2?lane:-lane
 let best,score=Infinity
 for(const scale of [1,.85,.7,.55,.4,.25]){
  const span=(hi-lo)*scale/2
  for(const bias of scale===1?[0]:[0,-1,1,-.5,.5]){
   const center=(lo+hi)/2+bias*((hi-lo)/2-span)
   const cost=(1-scale)*.12+abs(center-lot.a)*.1
   if(cost>=score)continue
   const candidate=route(lot,offset,center,span)
   let reach=0
   for(let j=0;j<112;j++){
    const p=pose(candidate,j*stride/4)
    reach=max(reach,p.hem-min(p.plant.y,p.swing.y))
    if(cost+max(0,reach-.59)>=score)break
   }
   const result=cost+max(0,reach-.59)
   if(result<score){score=result;best=candidate}
  }
 }
 return best
}
export const people=Array.from({length:lots.length*2},(_,i)=>{
 const lot=lots[i>>1]
 return {i,district:lot.i,...select(lot,i)}
})

export function pose(person,phase){
 const {contacts}=person
 const beat=phase/stride,n=floor(beat)%28,u=beat-floor(beat)
 const plant=contacts[n],a=contacts[(n+27)%28],b=contacts[(n+1)%28]
 const f=u*u*(3-2*u)
 const x=a.x+(b.x-a.x)*f,z=a.z+(b.z-a.z)*f
 const lift=.14*sin(PI*u)
 const swing={x,z,y:max(support(x,z),a.y+(b.y-a.y)*f)+lift}
 const [cx,cz]=person.track(phase)
 const hem=max(support(cx,cz,coatWidth/2)+.035,plant.y+.24,swing.y+.12)
 return {x:cx,z:cz,hem,plant,swing,left:n%2?swing:plant,right:n%2?plant:swing}
}
