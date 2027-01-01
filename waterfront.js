import {coastal,cottages,coachAt} from './coast-road.js'
import {height} from './terrain.js'

// The seaward shoulder continues outside the coach rail across Cloudwater.
export const promenade=[]
function add(x,y,z){
 const prev=promenade.at(-1)
 const d=prev?prev.d+Math.hypot(x-prev.x,z-prev.z):0
 promenade.push({x,y:Math.max(y,height(x,z)+.06),z,d})
}
const home=cottages[0]
add(home.x-1.64,height(home.x,home.z)+.15,home.z)
for(const p of coastal){
 if(p.length<home.p.length||p.z< -44)continue
 const u=coachAt(p.length-1.85),v=coachAt(p.length+1.85)
 const yaw=Math.atan2(v.x-u.x,v.z-u.z)
 const offset=1.58+.53*Math.max(0,Math.min(1,(-p.z-26)/5))
 add(p.x-offset*Math.cos(yaw),p.y+.07,p.z+offset*Math.sin(yaw))
}
for(const point of [[151,1.6,-46],[152,.95,-47.4],[153,.36,-48.7],[154,.14,-49.6]])add(...point)
// Spread isolated high steps across adjacent planks in both directions.
for(const path of [promenade,[...promenade].reverse()]){
 for(let i=1;i<path.length;i++){
  const p=path[i],q=path[i-1]
  p.y=Math.max(p.y,q.y-.36*Math.abs(p.d-q.d))
 }
}
export const pierDistance=promenade.at(-1).d
const duration=pierDistance/2.1
export const cycle=2*duration+12
export function waterfrontWalk(time){
 const t=time%cycle,back=t>=duration+8
 const travel=back?t-duration-8:t
 const moving=travel<duration
 const d=Math.max(0,Math.min(pierDistance,(back?duration-travel:travel)*2.1))
 const i=Math.max(1,promenade.findIndex(p=>p.d>=d))
 const a=promenade[i-1],b=promenade[i],f=(d-a.d)/(b.d-a.d)
 const x=a.x+(b.x-a.x)*f,z=a.z+(b.z-a.z)*f
 const status=!moving?(back?'At home':'At the pier'):x>=152&&x<=162&&z> -34&&z< -29?'Crossing Cloudwater':back?'Walking home':'Walking to the pier'
 return {x,z,y:a.y+(b.y-a.y)*f,yaw:Math.atan2(b.x-a.x,b.z-a.z)+(back?Math.PI:0),moving,status,d,steps:travel*2.1}
}
