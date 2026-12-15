import assert from 'node:assert/strict'
import {height} from './terrain.js'
import {length,startRide,position,advanceRide,trees,lookout,hoof} from './riding.js'
for(const speed of [1.65,4.6])for(const dir of [1,-1]){
 const r={...startRide(),d:dir===1?0:length,dir,speed}
 const last=new Map()
 let slip=0,turn=0,near=Infinity
 while(r.speed){
  const p=position(r)
  for(const s of [-1,1])for(const f of [-1,1]){
   const h=hoof(r,s,f),key=s+3*f,prev=last.get(key)
   if(h.planted&&prev?.planted)slip=Math.max(slip,Math.hypot(prev.x-h.x,prev.z-h.z))
   last.set(key,h)
   assert.equal(height(h.x,h.z),0)
  }
  for(const obj of [...trees,lookout])near=Math.min(near,Math.hypot(obj.x-p.x,obj.z-p.z))
  advanceRide(r,1/60)
  const a=position(r).yaw-p.yaw
  turn=Math.max(turn,Math.abs(Math.atan2(Math.sin(a),Math.cos(a))))
 }
 console.log({speed,dir,length,slip,turn,near})
 assert.ok(slip<1e-8&&turn<.06&&near>3)
 assert.equal(r.d,dir===1?length:0)
}
