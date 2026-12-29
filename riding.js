import {bridle} from './south.js'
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
const ranchPath=new CatmullRomCurve3(Array.from({length:90},(_,j)=>new Vector3(bridle(69+j),0,69+j)))
ranchPath.arcLengthDivisions=1000
export const ranchLength=ranchPath.getLength()
export const ranchStop=ranchPath.getLengths(890)[700]
export const startRide=()=>({d:0,dir:1,speed:0})
export function advanceRide(r,dt){
 const end=r.ranch?ranchLength:length
 r.d=Math.min(end,Math.max(0,r.d+r.speed*dt*r.dir))
 if(r.d===end&&r.dir===1||r.d===0&&r.dir===-1)r.speed=0
}
export function position(r,d=r.d){
 if(r.ranch){
  const t=Math.max(0,Math.min(1,d/ranchLength)),p=ranchPath.getPointAt(t),v=ranchPath.getTangentAt(t)
  return {x:p.x,z:p.z,yaw:Math.atan2(v.x,v.z)+(r.dir<0?Math.PI:0)}
 }
 if(r.lake)return lakePoint(d,r.reverse)
 if(r.race)return ovalPoint(d)
 const p=point(d)
 if(r.dir<0)p.yaw+=Math.PI
 return p
}
// Anchor the hoof in world space for the stance portion of each beat.
function strideTarget(r,side,front){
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

// Stagger the first swing of each leg when changing between moving gaits.
export function setPace(r,speed){
 const old=r.speed
 if(old===speed)return
 const feet=new Map()
 if(old&&speed){
  for(const side of [-1,1])for(const front of [-1,1]){
   feet.set(side+front*3,hoof(r,side,front))
  }
 }
 r.transition=feet.size?{feet,d:r.d}:null
 r.speed=speed
}
export function hoof(r,side,front){
 const target=strideTarget(r,side,front)
 if(!r.transition)return target
 const start=r.transition.feet.get(side+front*3)
 const distance=Math.abs(r.d-r.transition.d)
 const delay=start.planted?(.12+(side+front)*.06):0
 if(distance<=delay)return start
 const t=(distance-delay)/.56
 if(t>=1)return target
 const k=t*t*(3-2*t)
 return {x:start.x+(target.x-start.x)*k,z:start.z+(target.z-start.z)*k,
  lift:start.lift+(target.lift-start.lift)*k+.14*Math.sin(t*Math.PI)**2,planted:false}
}
