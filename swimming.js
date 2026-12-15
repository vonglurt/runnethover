// Coordinates local to the pond. Each lobe is an ellipse, with a shared inlet.
export const rx=3.85, rz=3.6, offset=2.42
export function inWater(x,z,margin=0){
 return ((Math.abs(x)-offset)/(rx-margin))**2+(z/(rz-margin))**2<=1
}
export function shoreline(a){
 const u=Math.cos(a),v=Math.sin(a),b=Math.abs(u)*offset/rx**2
 const q=(u/rx)**2+(v/rz)**2
 const r=(b+Math.sqrt(b*b+q*(1-(offset/rx)**2)))/q
 return [r*u,r*v]
}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
export function school(){
 return Array.from({length:8},(_,i)=>({
 x:(i%2?1:-1)*(2.2+.72*Math.cos(i*2)),z:(Math.floor(i/2)-1.5)*1.02,
 heading:i*2.4,phase:i*1.7,speed:1.1,turn:0,beat:0,course:i*.8
 }))
}
export function swim(all,n,time,dt,eating){
 for(let i=0;i<n;i++){
  const f=all[i],{x,z,heading:h}=f
  const pulse=.5+.5*Math.sin(time*2.1+i*3)
  f.course+=dt*(.46+.13*pulse+.035*(i%4))
  const a=f.course, side=i%2?1:-1
  // Look ahead along a changing route. Some passes stay in one lobe.
  let tx=side*(3.9*Math.cos(a)+.62*Math.cos(2*a)),tz=1.72*Math.sin(2*a+i*.6)
  if(eating){tx=1.25*Math.cos(i*2.4);tz=.7*Math.sin(i*2.4)}
  if(Math.abs(x)<2.2||tx*x<0)tz*=.44
  let dx=tx-x,dz=tz-z
  for(let j=0;j<n;j++)if(i!==j){
   const other=all[j],u=x-other.x,v=z-other.z,d=Math.hypot(u,v)
   if(d<1.65){const k=(1.65-d)*2.8/(d+.01);dx+=u*k;dz+=v*k}
  }
  if(!inWater(x+.85*Math.cos(h),z+.85*Math.sin(h),.93)){
   dx=1.8*Math.sign(x)-x;dz=-z
  }
  const error=wrap(Math.atan2(dz,dx)-h)
  f.turn=Math.max(-2.95,Math.min(2.95,error*3.2))
  f.heading=wrap(h+dt*f.turn)
  const speed=(eating?2.6:.83+1.18*pulse)/(1+.66*Math.abs(error))
  f.speed+=(speed-f.speed)*dt*4
  const step=f.speed*dt,X=x+step*Math.cos(f.heading),Z=z+step*Math.sin(f.heading)
  if(inWater(X,Z,1.03)){f.x=X;f.z=Z}
  f.phase+=dt*(5+f.speed*5.3)
  f.beat=Math.sin(f.phase)
 }
}
