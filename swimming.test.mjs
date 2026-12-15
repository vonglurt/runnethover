import {school,swim,inWater,shoreline} from './swimming.js'
import assert from 'node:assert/strict'
for(let i=0;i<360;i++){
 const [x,z]=shoreline(i*Math.PI/180)
 assert(inWater(x*.999,z*.999)&&!inWater(x*1.001,z*1.001))
}
for(const n of [2,4,8]){
 const s=school(),range=s.map(()=>[0,0]),travel=s.map(()=>0)
 for(let k=0;k<60*120;k++){
  const before=s.map(f=>[f.x,f.z])
  swim(s,n,k/60,1/60,k%900<150)
  s.slice(0,n).forEach(({x,z,turn,beat},i)=>{
    assert(inWater(x,z,1.03))
    assert(Math.abs(turn)<=2.95)
    const step=Math.hypot(x-before[i][0],z-before[i][1])
    assert(step<=2.61/60)
    travel[i]+=step
    range[i]=[Math.min(range[i][0],beat),Math.max(range[i][1],beat)]
  })
 }
 for(let i=0;i<n;i++){assert(travel[i]>45);assert(range[i][0]<-.99&&range[i][1]>.99)}
 console.log(n,'fish, 120 simulated seconds, minimum distance',Math.min(...travel.slice(0,n)).toFixed(1))
}
