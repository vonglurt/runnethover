import {lots} from './districts.js'
import {doorPaths} from './terrain.js'
import {people,walkAt,support} from './street-walk.js'

const tau=2*Math.PI
function route(lot,bend){
 const door=doorPaths[lot][0],dx=Math.sin(door.yaw),dz=Math.cos(door.yaw)
 const visitors=people.filter(p=>p.district===lots[lot].i&&p.i%8===7)
 return {lot,visitors,dx,dz,x:door.x+.34*dx,z:door.z+.34*dz,y:door.level,bend}
}
export const calls=new Map([[0,route(14,.35)],[2,route(46,.35)]])
// Four trailing walkers have the same free space behind them. Center
// each visit on the moment that walker's empty slot passes the door.
export function offset(p,time){
 const a=p.start+p.phase+p.speed*time-lots[calls.get(p.district).lot].a
 return (a-tau*Math.round(a/tau))/p.speed
}
export function caller(time,district){
 return calls.get(district).visitors.reduce((a,b)=>Math.abs(offset(a,time))<Math.abs(offset(b,time))?a:b)
}
export function visitPose(p,time){
 const t=offset(p,time)
 if(Math.abs(t)>=1.9)return walkAt(p,time)
 const {x,z,dx,dz,bend:curve}=calls.get(p.district)
 const q=walkAt(p,time-t+Math.sign(t)*1.9)
 const f=Math.max(0,(Math.abs(t)-.45)/1.45)
 const mix=(a,b,u)=>a+(b-a)*u
 const bend=u=>curve*Math.sin(Math.PI*u)
 const cx=mix(x,q.x,f)+dx*bend(f),cz=mix(z,q.z,f)+dz*bend(f)
 function foot(side,target){
  const beat=f*6,k=Math.floor(beat),u=beat-k
  const swing=k%2===side
  const step=(k+(swing?2*u*u*(3-2*u)-1:0))/6
  const v=Math.min(1,Math.max(0,step))
  const a=mix(x+(side?1:-1)*.11*dz,target.x,v)+dx*bend(v)
  const b=mix(z-(side?1:-1)*.11*dx,target.z,v)+dz*bend(v)
  return {x:a,z:b,y:support(a,b)+(swing?.09*Math.sin(Math.PI*u):0)}
 }
 const left=foot(0,q.left),right=foot(1,q.right)
 const hem=Math.max(support(cx,cz,.33)+.035,left.y+.24,right.y+.24)
 return {x:cx,z:cz,left,right,hem,visit:f===0?'At the door':t<0?'Walking up':'Rejoining'}
}
