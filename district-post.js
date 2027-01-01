import {cityShift} from './divide.js'
import {support} from './street-walk.js'

export const postX=33+cityShift,north=-4,south=2.4
export const postState=()=>({sentAt:-1,read:0})
export const validPost=(s,t)=>Number.isSafeInteger(s.read)&&s.read>=0&&
 (s.sentAt===-1||s.sentAt>=0&&s.sentAt<=t)

// A single request stays open until its reply has been read.
export function trip(s,time){
 const age=time-s.sentAt
 if(s.sentAt===-1)return 'Ready'
 if(age<7)return 'To library'
 if(age<9)return 'At library'
 if(age<16)return 'Returning'
 return 'Reply waiting'
}
export function sendPost(s,time){
 if(s.sentAt!==-1)return false
 s.sentAt=time
 return true
}
export function readPost(s,time){
 if(trip(s,time)!=='Reply waiting')return false
 s.sentAt=-1
 s.read++
 return true
}

// Twenty planted steps on the straight road between the two ring roads.
export function postPose(s,time){
 const status=trip(s,time),back=status==='Returning'||status==='Reply waiting'
 const t=s.sentAt===-1?0:Math.min(1,Math.max(0,(time-s.sentAt-(back?9:0))/7))
 const beat=21*t,k=Math.floor(beat),u=beat-k
 const at=i=>north+(south-north)*(back?1-i/20:i/20)
 const clamp=i=>Math.min(20,Math.max(0,i))
 const z=at(clamp(beat-.5))
 const feet=[-1,1].map((side,i)=>{
  const swing=k%2===i,x=postX+.12*side
  const a=at(clamp(k-Number(swing))),b=at(clamp(k+Number(swing)))
  const f=u*u*(3-2*u),v=a+(b-a)*f
  const y=Math.max(support(x,v),support(x,a)*(1-f)+support(x,b)*f)
  return {x,z:v,y:y+(swing?.11*Math.sin(Math.PI*u):0)}
 })
 const y=Math.max(...feet.map(p=>p.y),support(postX,z,.28))+.25
 return {status,z,y,feet}
}
