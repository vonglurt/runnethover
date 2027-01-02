import {lots,street} from './districts.js'
import {height,doorPaths} from './terrain.js'
import {paving,plazas} from './streets.js'

const {abs,cos,sin,PI,max,min,floor,hypot}=Math
const stepsPerLap=160,stride=2*PI/stepsPerLap
export const sole=.092,coatWidth=.66
// Lanes stay inside the 1.57-wide street. Leave more than one coat
// between people even where the winding curb turns toward the other lane.
export const lane=.43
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

// Both streams share a clock within each lane. Uneven headways form
// groups without letting a faster follower catch a slower leader.
export const people=Array.from({length:lots.length*2},(_,i)=>{
 const district=lots[i>>1].i,j=(i>>1)%16,dir=i%2?1:-1
 const phase=(i*.618034%1)*stride*2
 const start=(j>>2)*PI/2+[0,.245,.52,.82][j%4]+district*.31+dir*(.12-phase)
 const track=(phase,foot=0)=>street(district,start+dir*phase,dir*(lane+foot))
 const contacts=Array.from({length:stepsPerLap},(_,n)=>{
  const [x,z]=track((n+.5)*stride,n%2?.095:-.095)
  return {x,z,y:support(x,z)}
 })
 return {i,district,dir,start,phase,track,contacts,speed:dir>0?.105:.116}
})

export function walkAt(person,time){
 return pose(person,person.phase+time*person.speed)
}

export function pose(person,phase){
 const {contacts}=person
 const beat=phase/stride,n=floor(beat)%stepsPerLap,u=beat-floor(beat)
 const plant=contacts[n],a=contacts[(n+stepsPerLap-1)%stepsPerLap],b=contacts[(n+1)%stepsPerLap]
 const f=u*u*(3-2*u)
 const x=a.x+(b.x-a.x)*f,z=a.z+(b.z-a.z)*f
 const lift=.085*sin(PI*u)**2
 const swing={x,z,y:max(support(x,z),a.y+(b.y-a.y)*f)+lift}
 const [cx,cz]=person.track(phase)
 const hem=max(support(cx,cz,coatWidth/2)+.035,plant.y+.24,swing.y+.12)+.025*sin(PI*u)**2
 return {x:cx,z:cz,hem,plant,swing,left:n%2?swing:plant,right:n%2?plant:swing}
}
