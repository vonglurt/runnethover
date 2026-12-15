import assert from 'node:assert/strict'
import {mountPose} from './mount.js'
import {pose} from './residents.js'
import {newLap,advanceLap} from './oval.js'
import {setPace,hoof,position} from './riding.js'

for(const build of [0,1]){
 const leg=build?.46:.49
 const seated=pose(build,'Saddle',0,0,Infinity,.414)
 let last
 for(let i=0;i<=1000;i++){
  const frame=mountPose(build,i/1000)
  for(const [index,{hip,knee,ankle}] of frame.legs.entries()){
   for(const end of [hip,ankle])assert.ok(Math.abs(knee.distanceTo(end)-leg)<1e-9)
   if(last)assert.ok(knee.distanceTo(last.legs[index].knee)<.03)
   if(i===0)assert.ok(Math.abs(ankle.y-.1-.55)<1e-9)
   if(i===1000)for(const key of ['hip','knee','ankle']){
    assert.ok(frame.legs[index][key].distanceTo(seated.legs[index][key].clone().setY(seated.legs[index][key].y+.59))<1e-9)
   }
  }
  last=frame
 }
 const r=newLap(true,!!build)
 setPace(r,1.65)
 const previous=new Map()
 let maxSlip=0,minGap=Infinity,changes=0
 while(!r.result){
  if(r.d>=5+changes*10){
   setPace(r,r.speed===1.65?4.6:1.65)
   changes++
  }
  const {x,z,yaw}=position(r)
  for(const {knee,ankle} of seated.legs){
   const X=x+Math.cos(yaw)*knee.x+Math.sin(yaw)*knee.z
   const Z=z-Math.sin(yaw)*knee.x+Math.cos(yaw)*knee.z
   const lateral=(X-x)*Math.cos(yaw)-(Z-z)*Math.sin(yaw)
   minGap=Math.min(minGap,Math.abs(lateral)-.1-.305)
   assert.ok(Math.abs(ankle.y+.59-.1-1.04)<1e-9)
  }
  for(const s of [-1,1])for(const f of [-1,1]){
   const foot=hoof(r,s,f),prev=previous.get(s+3*f)
   if(foot.planted&&prev?.planted)maxSlip=Math.max(maxSlip,Math.hypot(foot.x-prev.x,foot.z-prev.z))
   previous.set(s+3*f,foot)
  }
  advanceLap(r,1/60)
 }
 assert.ok(maxSlip<1e-8&&minGap>0&&changes===16)
 console.log({build,maxSlip,minGap,changes})
}
