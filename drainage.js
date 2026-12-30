import {spring,drain} from './spring.js'
import {height} from './terrain.js'
import {crest} from './divide.js'

// Trace the steepest neighbouring drop. Search a level bench for the
// nearest lower outlet before treating it as a closed depression.
const outlet=p=>p.x<=15||p.x>=72
function descent(start){
 const queue=[start],seen=new Set([start.x+','+start.z])
 for(const p of queue){
  if(outlet(p))return p
  const next=[]
  for(const [dx,dz] of [[0,1],[-1,0],[1,0],[0,-1]]){
   const x=p.x+dx,z=p.z+dz,key=x+','+z
   if(x<14||x>122||z<22||z>49||seen.has(key))continue
   seen.add(key)
   const y=height(x,z)
   if(y<=p.y)next.push({x,y,z,prev:p})
  }
  next.sort((a,b)=>a.y-b.y)
  if(next[0]?.y<p.y)return next[0]
  queue.push(...next)
 }
 return null
}
export function trace(x,z){
 let p={x,z,y:height(x,z)}
 while(!outlet(p)&&p.y>=0){
  const lower=descent(p)
  if(!lower)break
  p=lower
 }
 const path=[]
 for(;p;p=p.prev)path.push({x:p.x,y:p.y,z:p.z})
 return path.reverse()
}

// This crosswind experiment has its own budget, separate from the northern lakes.
export const tankCapacity=6
export function toggleTank(tank){
 if(tank.water>tankCapacity)return
 tank.capacity=tank.capacity===tankCapacity?2*tankCapacity:tankCapacity
}
export function catchments(){
 const z=26,top=Math.round(crest(z))
 return [-1,1].map(side=>{
  const x=top+side*6,path=trace(x,z)
  const rise=height(x,z)-height(x+side*8,z)
  return {side,path,rise,tank:side<0?{capacity:tankCapacity,water:0,used:0,overflow:0,spring:spring()}:null,soil:0,held:0,spill:0,input:0,last:0}
 })
}
export function pulse(basins,wind=0){
 // With crosswind, shift a fraction of a fixed cloud budget to the rising side.
 const up=basins.find(b=>b.side===wind)
 // Calibrate the shorter spur to retain the existing seasonal budget.
 // A west wind carries more moisture per unit of rise than an east wind.
 const risePerUnit=wind<0?2:3
 const shift=up?Math.min(6,Math.max(0,Math.round(up.rise/risePerUnit))):0
 for(const b of basins){
  b.last=8+(b===up?shift:-shift)
  b.input+=b.last
  const soaked=Math.min(2-b.soil,b.last)
  b.soil+=soaked
  const runoff=b.last-soaked
  const retained=Math.min(3-b.held,runoff)
  b.held+=retained
  const excess=runoff-retained
  b.spill+=excess
  if(b.tank){
   const captured=Math.min(excess,b.tank.capacity-b.tank.water)
   b.tank.water+=captured
   b.tank.overflow+=excess-captured
   b.tank.spring.ground+=excess-captured
  }
 }
}

// One simulated minute at the game's fixed 60 Hz. Two western storms
// arrive 15 seconds apart, followed by 45 seconds without recharge.
export function season(){
 return {running:false,ticks:0,storms:0}
}
const cycle=60*60,secondStorm=15*60
export function advanceSeason(s,basins){
 if(!s.running){
  if(!s.ticks)drain(basins[0].tank.spring,1/60)
  return
 }
 const phase=s.ticks%cycle
 if(phase===0||phase===secondStorm){
  pulse(basins,-1)
  s.storms++
 }
 drain(basins[0].tank.spring,1/60)
 s.ticks++
}
export function raining(s){
 const phase=(s.ticks-1)%cycle
 return s.running&&s.storms>0&&(phase<180||phase>=secondStorm&&phase<secondStorm+180)
}
export function rainStatus(s){
 if(!s.running)return s.ticks?'Season paused':'Manual rain'
 const phase=Math.max(0,s.ticks-1)%cycle
 const next=phase<secondStorm?secondStorm:cycle
 return (phase<secondStorm?'Wet season':'Dry season')+' · Next rain in '+Math.ceil((next-phase)/60)+' s'
}
