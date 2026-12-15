import {lakePoint} from './lake.js'
import {ovalPoint} from './oval.js'
import {CatmullRomCurve3,Vector3} from 'three/webgpu'

const path=new CatmullRomCurve3([
 [0,69],[0,79],[0,85],[-1.2,87.7],[-5.8,90.2],[-7.7,93.8],
 [-10.4,101],[-16,107],[-23,111],[-30,112.8],[-34,113]
].map(([x,z])=>new Vector3(x,0,z)))
path.arcLengthDivisions=1200
export const length=path.getLength()
export function point(d){
 const t=Math.min(1,Math.max(0,d/length))
 const {x,z}=path.getPointAt(t),v=path.getTangentAt(t)
 return {x,z,yaw:Math.atan2(v.x,v.z)}
}
export const lookout={x:-14,z:99}
export const trees=[]
for(let i=0;i<180;i++){
 const x=69*Math.sin(i*31.73),z=90+29*Math.cos(i*9.49)
 if(Math.abs(x)<10||Math.hypot(x+14,z-99)<5)continue
 if(x<0&&x>-40&&z>85&&z<119)continue
 if(Math.abs(Math.hypot((x+34)*.87,z-89)-24)<5)continue
 trees.push({x,z,i})
}
export const startRide=()=>({d:0,dir:1,speed:0})
export function advanceRide(r,dt){
 r.d=Math.min(length,Math.max(0,r.d+r.speed*dt*r.dir))
 if(r.d===length&&r.dir===1||r.d===0&&r.dir===-1)r.speed=0
}
export function position(r,d=r.d){
 if(r.lake)return lakePoint(d,r.reverse)
 if(r.race)return ovalPoint(d)
 const p=point(d)
 if(r.dir<0)p.yaw+=Math.PI
 return p
}
// Anchor the hoof in world space for the stance portion of each beat.
export function hoof(r,side,front){
 const fast=r.speed>2,span=fast?2.6:1.24,stance=fast?.35:.6
 const offset=fast?(front>0?.42:0)+(side>0?.21:0):side*.25+(front>0?.25:0)
 const cycle=r.d*r.dir/span+offset,f=cycle-Math.floor(cycle)
 const t=Math.max(0,(f-stance)/(1-stance))
 const anchor=r.d+(stance/2-f)*span*r.dir
 function foot(d){
  const {x,z,yaw}=position(r,d)
  return {x:x+side*.185*Math.cos(yaw)+front*.64*Math.sin(yaw),
          z:z-side*.185*Math.sin(yaw)+front*.64*Math.cos(yaw)}
 }
 const a=foot(anchor),b=foot(anchor+span*r.dir),u=t*t*(3-2*t)
 return {x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,lift:(fast?.25:.17)*Math.sin(Math.PI*t)**2,planted:f<=stance}
}
