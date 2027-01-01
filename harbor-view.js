import {promenade} from './waterfront.js'
import {coastal,cottages,coastLength,coachAt} from './coast-road.js'
import {height,idx,reserve} from './terrain.js'
import {haul,crofts,lane,track,driveway,boatPosition,regrow,boatScale} from './harbor.js'

export function harborView(land,fixed,{group,mesh,box}){
 const timber=0x774326,oak=0xc78648,white=0xffefc6,slate=0x335267,red=0xbd4030,glass=0x84d5db
 const disk=(p,c,x,y,z,w,h,d=w)=>mesh(p,'disk',c,x,y,z,w,h,d)
 const cone=(p,c,x,y,z,w,h)=>mesh(p,'cone',c,x,y,z,w,h,w)
 const log=(p,x,y,z,w)=>disk(p,oak,x,y,z,.32,w).rotation.z=Math.PI/2
 const grove=[]
 function spruce(x,z,h,cut=false){
  const y=height(x,z)
  if(y<0||reserve[idx(x,z)])return
  const p=group(cut?land:fixed,x,y,z)
  if(cut){
   grove.push(p)
   disk(fixed,timber,x,y+.16,z,.5,.32)
   disk(fixed,oak,x,y+.33,z,.43,.04)
  }
  box(p,timber,0,h*.31,0,.24,h*.62,.24)
  for(let i=0;i<3;i++){
   const w=h*(.46-.085*i),b=h*(.4+i*.21)
   cone(p,[0x154544,0x21635b,0x3e8171][i],0,b,0,w,h*.46)
   cone(p,0xd7ebe3,0,b+h*.063,0,w*.8,h*.36)
  }
 }
 for(let i=0;i<6;i++)spruce(138+i%3*2,-59+Math.floor(i/3)*1.7,4.1+Math.sin(i),true)
 for(let i=0;i<530;i++){
  const x=102+(i*23.83)%65,z=-69+(i*13.27)%34
  if(promenade.some(p=>Math.hypot(p.x-x,p.z-z)<1.45))continue
  if(coastal.some(p=>Math.hypot(p.x-x,p.z-z)<2.35))continue
  if(x>134&&z> -60&&z< -45||x>144&&z> -51&&z< -38||x>157&&z> -64)continue
  if(height(x,z)>1&&height(x,z)<29&&Math.abs(height(x+.7,z)-height(x-.7,z))<2.6)
   spruce(x,z,2.7+1.7*Math.sin(i*3.71)**2)
 }
 function house(x,y,z,w,wall,roof){
  const p=group(fixed,x,y,z)
  box(p,0x766454,0,.13,0,w+.18,.26,w*.79)
  box(p,wall,0,w*.32,0,w,w*.56,w*.75)
  for(const side of [-1,1]){
   box(p,roof,0,w*.69,side*w*.21,w*1.15,w*.09,w*.55).rotation.x=side*.55
   box(p,white,side*w*.32,w*.36,w*.38,w*.19,w*.2,.09)
   box(p,glass,side*w*.32,w*.36,w*.4,w*.14,w*.15,.08)
  }
  box(p,timber,0,w*.25,w*.39,w*.22,w*.43,.1)
  box(p,slate,w*.31,w*.86,-w*.12,.4,w*.39,.4)
  return p
 }
 // Watermill, lumber stacks and a saw shed above the launch ramp.
 house(140,3,-54.5,4.1,0xc98b49,red)
 const axle=group(land,141.6,4.1,-52.63)
 const wheel=group(axle,0,0,0)
 axle.rotation.y=Math.PI/2
 disk(wheel,timber,0,0,0,1.9,.38).rotation.z=Math.PI/2
 for(let i=0;i<8;i++){
  const p=group(wheel,0,0,0);p.rotation.x=i*Math.PI/4
  box(p,oak,0,1,0,.65,.21,.48)
 }
 for(let j=0;j<3;j++)for(let i=0;i<4-j;i++)log(fixed,137.6,3.19+j*.3,-55+i*.34+j*.17,1.75)
 house(149,0,-54.3,3.6,0x487c86,slate)
 // Beacon on the outer hook.
 for(let j=0;j<5;j++)disk(fixed,j%2?red:white,167,3.67+j*1.34,-54,3.1-.24*j,1.36)
 disk(fixed,slate,167,9.78,-54,3.1,.32)
 disk(fixed,0xffda61,167,10.54,-54,1.8,1.35)
 for(let i=0;i<6;i++)box(fixed,slate,167+Math.cos(i*1.047),10.5,-54+Math.sin(i*1.047),.13,1.5,.13)
 cone(fixed,red,167,11.85,-54,3,1.45)
 house(160,height(160,-62),-62,2.8,white,red)
 // The watch path crests the headland, above the shipping channel.
 const lookout=t=>[160+7*t,2.92+.27*t,-60.6+5*t*t]
 for(let j=0;j<28;j++)road(lookout(j/28),lookout((j+1)/28),.85,0xe2b978,2.1)
 for(const [x,z] of [[165,-47.6],[171,-48],[155,-57]]){
  disk(fixed,white,x,-1.13,z,.53,.22)
  disk(fixed,red,x,-.82,z,.34,.46)
 }
 for(let i=0;i<75;i++){
  const x=153+(i*5.312)%23,z=-63+(i*2.957)%22
  if(height(x,z)<=-1.25)box(fixed,0x58afb1,x,-1.25,z,.3+(i%6)*.13,.024,.067)
 }
 // Pile pier, mooring posts and cargo crane.
 for(let i=0;i<24;i++){
  const x=151+i*.45
  box(fixed,i%3?oak:0xd69a57,x,.015,-51,.432,.24,2.3)
  if(i%4===1)for(const side of [-1,1])disk(fixed,timber,x,-.43,-51+side, .22,1.95)
 }
 box(fixed,timber,152,2,-52, .34,4,.34)
 box(fixed,oak,153.3,3.9,-52,3.6,.28,.3)
 box(fixed,slate,154.7,3.05,-52,.065,1.7,.065)
 box(fixed,slate,154.7,2.2,-52,.24,.24,.24)
 function road(a,b,w,color,base=.32){
  const [x,y,z]=a,[X,Y,Z]=b
  const span=Math.hypot(X-x,Z-z),p=group(fixed,(x+X)/2,(y+Y)/2,(z+Z)/2)
  p.rotation.y=Math.atan2(X-x,Z-z)
  const slope=-Math.atan2(Y-y,span)
  const len=Math.hypot(span,Y-y)+.09
  if(base>.32)box(p,0x92673e,0,-base/2-.05,0,w-.06,base,len).rotation.x=slope
  box(p,color,0,-.14,0,w,.32,len).rotation.x=slope
 }
 // A single road mesh profile drives both the city coach and the bridge.
 const xyz=p=>[p.x,p.y,p.z]
 for(let i=1;i<coastal.length;i+=2){
  const a=coastal[i-1],b=coastal[i+1]
  road(xyz(a),xyz(b),1.88,a.bridge?(i%4===1?oak:0xd09860):0xe2b472,a.bridge?.32:1.18)
  if(a.bridge&&i%8===1){
   const yaw=Math.atan2(b.x-a.x,b.z-a.z)
   for(const side of [-1,1]){
    const u=a.x+side*.96*Math.cos(yaw),v=a.z-side*.96*Math.sin(yaw)
    const base=height(u,v)
    const bottom=reserve[idx(u,v)]?a.y-.32:base
    box(fixed,timber,u,(a.y+.71+bottom)/2,v,.15,a.y+.71-bottom,.15)
    box(fixed,oak,u,a.y+.67,v,.12,.14,1.55).rotation.y=yaw
   }
  }
 }
 // The pedestrian planks follow the same stations as the walking animation.
 let lastPier=-2
 for(let i=1;i<promenade.length;i++){
  const a=promenade[i-1],b=promenade[i]
  road(xyz(a),xyz(b),1.04,i%4===0?0xc38a4e:0xe4b879)
  if(b.d-lastPier<1.45||b.d>promenade.at(-1).d-.5)continue
  const y=height(b.x,b.z)
  if(b.y-y>.32&&!reserve[idx(b.x,b.z)]){
   box(fixed,timber,b.x,(b.y+y)/2-.1,b.z,.24,b.y-y-.2,.24)
   lastPier=b.d
  }
 }
 for(const [i,{x,y,z,side,p}] of cottages.entries()){
  const ground=height(x,z)
  const home=house(x,ground,z,2.86,[white,0xd6a15a,0x79a698][i%3],i%2?slate:red)
  home.rotation.y=-side*Math.PI/2
  road([x-side*1.07,ground+.1,z],xyz(p),.95,0xe8c78c)
  for(const j of [-1,1]){
   const u=x+side*1.56,v=z+j*1.54
   box(fixed,timber,u,ground+.54,v,.18,1.08,.18)
   mesh(fixed,'gem',0x488356,u,ground+1.26,v,1.72,1.95,1.64)
  }
 }
 const coach=group(land,0,0,0)
 box(coach,timber,0,.55,0,1.22,.29,2.05)
 box(coach,0x246664,0,.93,0,1.18,.52,1.93)
 for(const side of [-1,1])for(const end of [-1,1]){
  disk(coach,slate,side*.62,.33,end*.66,.64,.17).rotation.z=Math.PI/2
  box(coach,oak,side*.53,1.46,end*.84,.11,.92,.11)
 }
 box(coach,red,0,1.99,0,1.51,.16,2.21)
 box(coach,white,0,1.87,0,1.46,.11,2.16)
 for(const z of [-.44,.39]){
  box(coach,slate,0,1.28,z,.48,.52,.33)
  mesh(coach,'gem',0xefbd8c,0,1.63,z,.44,.44,.44)
 }
 for(let i=0;i<44;i++)road(haul(i/44),haul((i+1)/44),1.77,0xd8ae72,.94)
 const cart=group(land,0,0,0),load=group(cart,0,.72,0)
 box(cart,timber,0,.57,0,1.9,.24,1.2)
 for(const x of [-.61,.61])for(const z of [-.57,.57])disk(cart,slate,x,.32,z,.62,.19).rotation.x=Math.PI/2
 for(let i=0;i<4;i++)box(load,oak,0,.1+i*.18,0,2.16,.16,.88)
 const stacks=Array.from({length:3},(_,i)=>{
  const p=group(land,152.7+i*2,.15,-51)
  for(let j=0;j<4;j++)box(p,oak,0,.11+j*.21,0,1.83,.18,1.15)
  return p
 })
 const boats=[red,0x2a8787,0xe5a238].map(c=>{
  const p=group(land,0,0,0)
  for(let i=-3;i<=3;i++){
   const w=1.75-.105*i*i
   box(p,c,i*.54,0,0,.57,.69,w)
   box(p,white,i*.54,.35,0,.57,.11,w+.06)
   box(p,oak,i*.54,.42,0,.55,.06,w*.78)
  }
  box(p,white,-.5,.94,0,1.3,1,1.16)
  box(p,slate,-.5,1.19,0,1.33,.31,1.18)
  box(p,c,-.5,1.52,0,1.58,.17,1.42)
  box(p,timber,.49,1.76,0,.1,2.6,.1)
  box(p,c,.84,2.86,0,.65,.37,.06)
  return p
 })
 // Family holdings follow the contour below East City.
 // Join the gap between the southern city neighborhoods.
 const link=t=>[83.6+1.45*Math.sin(t*Math.PI),3.66+Math.max(0,15-17*t)*.25,10+t*(lane(83.6)-10)]
 for(let j=0;j<48;j++)road(link(j/48),link((j+1)/48),1.26,0xe5be78)
 for(let x=75;x<140;x+=.5)road(track(x),track(x+.5),1.2,0xe5be78)
 for(const [i,[x,z,y]] of crofts.entries()){
  house(x-2.6,y,z-1,3,[white,0xf4c272,white,0xb4d3c2,0xffdfa3][i],i%2?slate:red)
  road(driveway(x,z,y,0),driveway(x,z,y,1),.87,0xe5be78)
  road([x,y+.08,z+1],[x-2.6,y+.08,z+1],.87,0xe5be78)
  box(fixed,0x86542d,x+2.38,y+.05,z,3.9,.1,4.55)
  for(let j=0;j<6;j++)for(let k=0;k<7;k++){
   const u=x+.8+j*.62,v=z-1.9+k*.64
   cone(fixed,[0x66993e,0xe5a63e,0x84ab47][i%3],u,y+.34,v,.58,.65)
  }
  for(let j=0;j<6;j++)box(fixed,timber,x+.3+j*.87,y+.4,z+2.54,.14,.8,.14)
  box(fixed,oak,x+2.5,y+.58,z+2.54,4.58,.16,.13)
  // Small apple trees and windbreaks mark the boundaries of each lot.
  for(let j=0;j<3;j++){
   const u=x-4.5+j*.25,v=z-2+j*1.8
   box(fixed,timber,u,y+.74,v,.19,1.45,.19)
   mesh(fixed,'gem',0x46803d,u,y+1.65,v,1.64,1.86,1.64)
   for(let a=0;a<4;a++)mesh(fixed,'gem',0xe76a37,u+.65*Math.cos(a*1.57),y+1.54,v+.65*Math.sin(a*1.57),.28,.28,.28)
  }
  for(let j=0;j<6;j++)spruce(x-5+j*1.6,z+4+Math.sin(j),2.6+Math.cos(j))
 }
 return (s,time)=>{
  // Turn short of the timber junction, leaving the mill cart its own lane.
  const run=coastLength-2.6,phase=time*4.2%(2*run)
  const distance=run-Math.abs(run-phase)
  const a=coachAt(distance),b=coachAt(Math.min(coastLength,distance+.3))
  coach.position.set(a.x,a.y+.035,a.z)
  coach.rotation.set(-Math.atan2(b.y-a.y,.3),a.yaw,0,'YXZ')
  grove.forEach((p,i)=>{
   const age=s.growth[Math.floor(i/2)]
   p.visible=i>=s.cut||age>=5
   p.scale.setScalar(i>=s.cut?1:.12+.88*age/regrow)
  })
  wheel.rotation.x=s.trip*2
  const t=1-Math.abs(6-s.trip)/6,[x,y,z]=haul(t)
  cart.position.set(x,y+.04,z)
  cart.rotation.set(0,-Math.atan2(2.2*Math.PI*Math.cos(t*Math.PI),11),-.24,'YXZ')
  load.visible=s.trip>6
  stacks.forEach((p,i)=>p.visible=i*4<s.boards)
  boats.forEach((p,i)=>{
   p.scale.setScalar(boatScale)
   p.visible=i<s.boats
   const [x,z,yaw]=boatPosition(i,s.fishing,s.vessel)
   p.position.set(x,-.95+.07*Math.sin(2*time+i),z)
   p.rotation.y=yaw
   p.rotation.x=.035*Math.cos(time+i)
  })
  return a
 }
}
