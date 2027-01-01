import {gradeCoast} from './coast-road.js'
// The mill road descends a curved bench on Cloudwater's north bank.
export function haul(t){
 return [140+11*t,3*(1-t),-51+2.2*Math.sin(Math.PI*t)]
}
export const crofts=[[82,34,2.75],[95,38,1.75],[108,34,3],[121,37,1.75],[134,32,2.25]]
export const lane=x=>28+1.4*Math.sin((x-85)*.22)
export const track=x=>[x,3.66-.002*Math.max(0,x-106)**2-.015*Math.max(0,86-x)**2,lane(x)]
export function driveway(x,z,y,t){
 const [,start,v]=track(x)
 return [x,start+(y+.08-start)*t,v+(z+1-v)*t]
}
export const boatScale=.84
export const fleet=['Rowan','Teal','Honey']
export const regrow=90
// Pull out stern-first on the return leg. Keep the bow aligned with
// the fairway as each boat rounds the end of the mooring row.
export function boatPosition(i,remaining,active=0){
 const d=i===active?26*Math.sin(remaining*Math.PI/20):0
 const berth=156.1+2.90*i
 const radius=2.1,straight=.96
 const theta=Math.min(Math.PI/2,Math.max(0,d-straight)/radius)
 const x=berth+radius*(1-Math.cos(theta))+Math.max(0,d-straight-radius*Math.PI/2)
 const z=-47.91+Math.min(d,straight)+radius*Math.sin(theta)
 return [x,z,theta-Math.PI/2]
}
export function harborLand({height,heights,idx,reserve}){
 const protectedCells=new Set()
 function put(x,z,y){
  const i=idx(x,z)
  if(reserve[i])return
  heights[i]=Math.round(4*y)
  protectedCells.add(i)
 }
 // Hook the stony northern headland around the anchorage. Leave the
 // east-facing passage and every original river voxel open.
 for(let x=134;x<173;x++)for(let z=-72;z< -43;z++){
  const u=x+.5,v=z+.5
  const head=Math.hypot((u-151)*.62,v+52)
  const tip=Math.hypot(u-167,v+54)
  const coast=Math.min(head-12,tip-3)
  const shelf=Math.hypot((u-140)*.68,v+52)
  let y=height(u,v)
  if(v< -52)y=Math.max(y,Math.min(3.5,3.6-Math.abs(coast)*1.4+.32*Math.sin(x*1.6)))
  if(tip<6)y=Math.max(y,Math.min(3,6-tip*1.15))
  if(u<152)y=Math.max(y,Math.min(3,8-shelf)*Math.min(1,(152-u)/7))
  if(y>height(u,v)&&y> -1.25)put(x,z,y)
 }
 function bench(x,z,w,d,y,blend){
  for(let i=Math.floor(x-w-blend);i<x+w+blend;i++)for(let j=Math.floor(z-d-blend);j<z+d+blend;j++){
   const r=Math.hypot(Math.max(0,Math.abs(i+.5-x)-w),Math.max(0,Math.abs(j+.5-z)-d))
   if(r<blend)put(i,j,y+(height(i,j)-y)*r/blend)
  }
 }
 bench(140,-54,3,3,3,2)
 bench(160,-62,1.6,1.4,2.75,1.6)
 bench(167,-54,2,2,3,2)
 bench(149,-54,3,2,0,2)
 for(let x=139;x<=151;x++){
  const t=Math.max(0,(x+.5-140)/11),[,y,z]=haul(Math.min(t,1))
  bench(x+.5,z,.5,1.3,y-.25,.45)
 }
 for(const [x,z,y] of crofts)bench(x,z,5,3,y,2)
 // Set the lane and approaches into the hillside so the paving cannot
 // disappear under a higher step or float over a hollow.
 for(let x=75.5;x<141;x++){
  const [,y,z]=track(x)
  bench(x,z,.5,1,y-.25,.5)
 }
 for(const [x,z,y] of crofts){
  for(let v=Math.ceil(lane(x))+.5;v<z+.5;v++){
   const t=(v-lane(x))/(z+1-lane(x))
   bench(x,v,1,.5,driveway(x,z,y,t)[1]-.25,.3)
  }
 }
 gradeCoast({idx,height,heights,reserve},protectedCells)
 // The junction cuts through two sets of earthworks. Trim the final
 // shoulders against the full cart width after both grades are installed.
 for(let i=0;i<=128;i++){
  const [x,y,z]=haul(i/128)
  for(let u=Math.floor(x-1);u<=x+1;u++)for(let v=Math.floor(z-1);v<=z+1;v++){
   if(height(u,v)>y-.04)put(u,v,Math.floor((y-.04)*4)/4)
  }
 }
 return protectedCells
}
export function shipyard(){
 return {cut:0,boards:0,trip:0,boats:0,fishing:0,landed:0,vessel:0,growth:[0,0,0]}
}
export function validYard(s){
 return [s.cut,s.boards,s.boats,s.landed].every(n=>Number.isSafeInteger(n)&&n>=0)&&
  Number.isInteger(s.vessel)&&s.vessel>=0&&s.vessel<Math.max(1,s.boats)&&
  s.growth.length===3&&s.growth.every((n,i)=>n>=0&&n<=regrow&&(i*2<s.cut||n===0))&&
  s.boats<=3&&s.cut<=6&&s.cut%2===0&&s.boards%4===0&&s.trip>=0&&s.trip<=12&&
  s.fishing>=0&&s.fishing<=20&&(!s.fishing||s.boats>0)&&
  s.cut*2===s.boats*4+s.boards+(s.trip>6?4:0)
}
export function workYard(s,action){
 if(action==='haul'&&!s.trip&&s.cut<6){s.cut+=2;s.trip=12}
 else if(action==='build'&&s.boards>=4){s.boards-=4;s.boats++}
 else if(action==='fish'&&s.boats&&!s.fishing)s.fishing=20
 else return false
 return true
}
export function yardTick(s,dt,deliver){
 let change=false
 for(let i=0;i<s.cut/2;i++)s.growth[i]=Math.min(regrow,s.growth[i]+dt)
 if(s.trip){
  const loaded=s.trip>6
  s.trip=Math.max(0,s.trip-dt)
  if(loaded&&s.trip<=6){s.boards+=4;change=true}
  if(!s.trip)change=true
 }
 if(s.fishing){
  s.fishing=Math.max(0,s.fishing-dt)
  if(!s.fishing){
   if(deliver()){s.landed++;s.vessel=(s.vessel+1)%s.boats;change=true}
   else s.fishing=.001
  }
 }
 return change
}
