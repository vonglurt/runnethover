import {street} from './districts.js'
import {people,lane} from './street-walk.js'
// Trial only. A steward's handcart closes one lane of a district ring for
// a while. Walkers in that lane borrow the open lane, one direction at a
// time, and hurry back to their timetable afterward.
const tau=2*Math.PI,{hypot,min,max,abs,floor}=Math
const wrap=a=>a-tau*Math.round(a/tau)
const ahead=a=>((a%tau)+tau)%tau
// Ring angles. The cart is 1.3 units long and each lane change takes 1.25.
export const cart=.09,margin=.05,merge=.17,zone=cart+margin+merge
export const headway=.15,hold=.04,hurry=1.5
const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
// Share of the way across to the open lane at a signed angle from the cart.
export const across=r=>ease((zone-abs(r))/merge)

// policy: 'wait' keeps the closed lane waiting, 'barge' lets everyone in,
// and a number admits that many per turn while the other side is waiting.
export function trial({district=0,side=1,at=0,from=10,length=60,policy=4,dt=1/60,limit=400,snap=Infinity}){
 const walkers=people.filter(p=>p.district===district).map(p=>({p,q:p.phase,pass:false,bypass:false,token:false,wait:0,held:false}))
 const streams=[1,-1].map(dir=>{
  const line=walkers.filter(w=>w.p.dir===dir)
  line.sort((a,b)=>ahead(dir*(a.p.start+dir*a.q))-ahead(dir*(b.p.start+dir*b.q)))
  line.forEach((w,i)=>w.leader=line[(i+1)%line.length])
  return line
 })
 const angle=w=>w.p.start+w.p.dir*w.q
 // Distance along the walker's own direction from the cart.
 const rel=w=>w.p.dir*wrap(angle(w)-at)
 const place=w=>street(district,angle(w),w.p.dir*lane*(w.bypass?1-2*across(rel(w)):1))
 const out={policy,nearest:Infinity,longest:0,queue:0,passed:[0,0],placed:null,cleared:null,recovered:null,delay:0}
 let turn=0,admitted=0,time=0,open=false
 for(let tick=0;tick<limit/dt;tick++,time+=dt){
  // Set the cart down once nobody in that lane is on the approach.
  if(!open&&out.placed===null&&time>=from&&!streams[side>0?0:1].some(w=>rel(w)>-zone-hold-.02&&rel(w)<cart+margin)){
   open=true;out.placed=time
   // Walkers already passing in the open lane keep the shared stretch.
   for(const w of walkers)if(w.p.dir!==side&&rel(w)>-zone-hold&&rel(w)<zone){w.pass=w.token=true;turn=-side}
  }
  if(open&&time>=out.placed+length){open=false;out.cleared=time}
  const inside=dir=>walkers.some(w=>w.p.dir===dir&&w.token)
  const waiting=dir=>walkers.some(w=>w.p.dir===dir&&w.held)
  // The open lane stays reserved until the last borrower has left it.
  const shared=open||walkers.some(w=>w.bypass)
  let queue=0
  const moves=walkers.map(w=>{
   const {p}=w,planned=p.phase+p.speed*time
   let step=min(planned+p.speed*dt-w.q,p.speed*dt*(planned-w.q>1e-9?hurry:1))
   step=max(0,min(step,ahead(p.dir*(angle(w.leader)-angle(w)))-headway))
   const r=rel(w)
   w.held=false
   // Ask before the waiting line, a short step back from the shared stretch.
   if(shared&&!w.pass&&r<-zone&&r+step>-zone-hold){
    const closed=p.dir===side
    let go
    if(closed&&!open)go=true
    else if(policy==='barge')go=true
    else if(closed&&policy==='wait')go=false
    else if(inside(-p.dir))go=false
    else if(turn===p.dir)go=!(waiting(-p.dir)&&admitted>=policy)
    else go=true
    if(go){
     if(turn!==p.dir){turn=p.dir;admitted=0}
     admitted++
     w.pass=true
     // The permit is held from this step, before the walker has moved.
     if(!closed||open)w.token=true
     if(closed&&open)w.bypass=true
     out.passed[closed?0:1]++
    }else{
     step=max(0,min(step,-zone-hold-r))
     w.held=true
    }
   }
   if(step<p.speed*dt*.5&&planned-w.q>1e-9){w.wait+=dt;queue+=p.dir===side}
   return step
  })
  walkers.forEach((w,i)=>{
   w.q+=moves[i]
   if(rel(w)>=zone)w.pass=w.bypass=w.token=false
  })
  if(!inside(1)&&!inside(-1)&&!waiting(1)&&!waiting(-1))turn=0
  out.queue=max(out.queue,queue)
  if(out.placed!==null){
   const spots=walkers.map(place)
   if(time>=snap&&!out.snap)out.snap=walkers.map((w,i)=>({x:spots[i][0],z:spots[i][1],dir:w.p.dir,bypass:w.bypass,held:w.held}))
   for(let i=1;i<spots.length;i++)for(let j=0;j<i;j++){
    const d=hypot(spots[i][0]-spots[j][0],spots[i][1]-spots[j][1])
    if(d<out.nearest){
     out.nearest=d
     out.pair=[time,...[walkers[i],walkers[j]].flatMap(w=>[w.p.dir,+rel(w).toFixed(3),w.bypass,w.token,w.held])]
    }
   }
  }
  if(out.cleared!==null&&walkers.every(w=>w.p.phase+w.p.speed*(time+dt)-w.q<1e-6&&!w.bypass)){
   out.recovered=time+dt-out.cleared
   break
  }
 }
 out.longest=max(...walkers.map(w=>w.wait))
 out.delay=walkers.reduce((sum,w)=>sum+w.wait,0)/walkers.length
 return out
}
