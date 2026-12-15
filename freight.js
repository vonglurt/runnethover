export const depotX=-32
export const fields=[['Wheat',-42],['Beans',0],['Squash',-84]]
export function routes(){
 return fields.map(([crop,x],i)=>({crop,x,worker:['Ira','Sol','Mae'][i],stock:3,irrigated:false,active:false,delivered:0,load:0,distance:0,length:16+Math.abs(x-depotX),clock:0}))
}
export function position(r){
 const d=r.distance>r.length?2*r.length-r.distance:r.distance
 if(d<10)return [r.x,36-d]
 if(d<r.length-6)return [r.x+Math.sign(depotX-r.x)*(d-10),26]
 return [depotX,20+r.length-d]
}
export function step(r,dt,deliver,tank){
 r.clock+=dt
 if(r.clock>=10){
  r.clock-=10
  if(r.irrigated)irrigate(r,tank)
  else r.stock=Math.min(6,r.stock+1)
 }
 if(!r.active)return
 if(!r.distance&&!r.load){
  if(!r.stock)return
  r.stock--;r.load=1
 }
 r.distance=Math.min(r.distance+dt*6,r.load?r.length:2*r.length)
 if(r.load&&r.distance===r.length&&deliver()){r.load=0;r.delivered++}
 if(r.distance===2*r.length)r.distance=0
}

// A full store must never draw water. Other crops retain the timed refill.
export function irrigate(r,tank){
 if(r.crop!=='Beans'||!r.irrigated||r.stock>=6||tank.water<2)return false
 tank.water-=2
 tank.used+=2
 r.stock++
 return true
}
