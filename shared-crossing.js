import {sample} from './walks.js'

// The guided walk is one-way. After the Rim the hiker takes the Quartz
// boardwalk, leaving the throat free for the wagon to enter its bay.
export function convoy(points,walk){
 const distances=[0]
 for(let i=1;i<points.length;i++){
  const [x,,z]=points[i], [a,,b]=points[i-1]
  distances.push(distances[i-1]+Math.hypot(x-a,z-b))
 }
 const length=distances.at(-1)
 const route={points:points.map(([x,,z])=>[x,z]),levels:points.map(p=>p[1]),distances,length}
 // Reserve every later visit, including the walk back out of the refuge.
 // Both paths are sampled at 0.1 or finer. Keep 0.2 spare for interpolation.
 const last=new Float64Array(Math.ceil(length*10)+1)
 const stations=Array.from(last,(_,i)=>sample(route,Math.min(length,i/10)))
 for(let i=0;i<=Math.ceil(walk.length*10);i++){
  const at=Math.min(walk.length,i/10),p=sample(walk,at)
  for(let j=0;j<stations.length;j++){
   const q=stations[j]
   if((p.x-q.x)**2+(p.z-q.z)**2<3.3**2)last[j]=at
  }
 }
 let d=0
 function step(w,dt){
  const p=sample(w.track,w.d)
  const gap=q=>Math.hypot(q.x-p.x,q.z-p.z)
  let q=sample(route,d)
  const before=d
  if(w.d>=4&&!w.paused){
   let remaining=dt*6
   while(remaining>0&&d<length){
    const next=Math.min(length,d+Math.min(.08,remaining))
    const candidate=sample(route,next)
    if(last[Math.round(next*10)]>=w.d||gap(candidate)<3.4)break
    remaining-=next-d
    d=next
    q=candidate
    if(remaining<1e-8)break
   }
  }
  const a=sample(route,Math.max(0,d-.2)),b=sample(route,Math.min(length,d+.2))
  return {...q,pitch:-Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,b.z-a.z)),gap:gap(q),
   status:d===length?'Parked at Rim':w.d<4?'Holding at High pass':w.paused?'Waiting for walker':before===d?'Yielding':'Following'}
 }
 return {step}
}
