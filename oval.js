import {lakeLength} from './lake.js'
// Two 20-unit straights and two semicircles of radius 16.
const arc=16*Math.PI
export const lapLength=40+2*arc
export function ovalPoint(d){
 let s=((d+10)%lapLength+lapLength)%lapLength
 if(s<20)return {x:24+s,z:73,yaw:Math.PI/2}
 s-=20
 if(s<arc)return {x:44+16*Math.sin(s/16),z:89-16*Math.cos(s/16),yaw:Math.PI/2-s/16}
 s-=arc
 if(s<20)return {x:44-s,z:105,yaw:-Math.PI/2}
 s=(s-20)/16
 return {x:24-16*Math.sin(s),z:89+16*Math.cos(s),yaw:-Math.PI/2-s}
}
export const newLap=(lake=false,reverse=false)=>({race:true,energy:100,splits:[],lake,reverse,length:lake?lakeLength:lapLength,d:0,dir:1,speed:0,gates:0,seconds:0,started:false,result:''})
export const physicalGate=(r,order)=>r.reverse&&order<4?4-order:order
export function cross(r,gate){
 if(r.result)return
 if(gate!==physicalGate(r,r.gates+1))r.result='Missed gate'
 else if(gate===4)r.result='Lap complete'
 else r.gates++
 if(r.result)r.speed=0
}
export function advanceLap(r,dt){
 if(r.result)return
 if(r.speed)r.started=true
 if(!r.started)return
 if(!r.speed){r.seconds+=dt;return}
 const before=r.d
 r.d=Math.min(r.length,r.d+dt*r.speed)
 r.seconds+=(r.d-before)/r.speed
 for(let gate=1;gate<=4;gate++){
  const line=r.length*gate/4
  if(before<line&&r.d>=line){
   r.splits.push(r.seconds-(r.d-line)/r.speed)
   cross(r,physicalGate(r,gate))
  }
 }
}
