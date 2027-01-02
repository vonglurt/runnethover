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
// Positive inside the waterline, zero on it.
const depth=(x,z)=>1-((Math.abs(x)-offset)/rx)**2-(z/rz)**2
// The least depth under the nose, the tail and the reach of its sweep.
function bank(x,z,heading){
 const c=Math.cos(heading),s=Math.sin(heading)
 return Math.min(depth(x+.75*c,z+.75*s),depth(x-1.2*c,z-1.2*s),
  depth(x-1.1*c-.45*s,z-1.1*s+.45*c),depth(x-1.1*c+.45*s,z-1.1*s-.45*c))
}
export function school(){
 return Array.from({length:8},(_,i)=>({
 x:(i%2?1:-1)*(2.2+.72*Math.cos(i*2)),z:(Math.floor(i/2)-1.5)*1.02,
 heading:i*2.4,phase:i*1.7,speed:1.1,turn:0,beat:0,course:i*.8
 }))
}
// Feeding places ring the food, one per fish, evenly spaced along an
// ellipse that stays clear of both banks at the inlet.
const tau=Math.PI*2,rings=new Map()
// Give way within 1.4, drift apart within 1.65 and keep tail and nose off the bank.
const YIELD=1.4,APART=1.65,SWAY=4.5,BANK=.3
function ring(n){
 if(!rings.has(n)){
  const a=Math.max(1,.34*n),b=Math.min(1.28,Math.max(.95,.3*n)),length=[0]
  for(let k=1;k<=256;k++){
   const p=k*tau/256,q=p-tau/256
   length.push(length[k-1]+Math.hypot(a*(Math.cos(p)-Math.cos(q)),b*(Math.sin(p)-Math.sin(q))))
  }
  rings.set(n,{a,b,length})
 }
 return rings.get(n)
}
// Keep the fish in their current order around the food, so no one crosses
// the middle. Nothing is stored between steps or in a saved island.
export function places(all,n){
 const {a,b,length}=ring(n),total=length[256]
 const along=all.slice(0,n).map(f=>{
  const t=(Math.atan2(f.z/b,f.x/a)+tau)%tau*256/tau,i=Math.min(255,Math.floor(t))
  return (length[i]+(t-i)*(length[i+1]-length[i]))/total
 })
 const order=along.map((_,i)=>i).sort((i,j)=>along[i]-along[j])
 let s=0,c=0
 order.forEach((i,k)=>{s+=Math.sin(tau*(along[i]-k/n));c+=Math.cos(tau*(along[i]-k/n))})
 const base=Math.atan2(s,c)/tau,spots=[]
 order.forEach((i,k)=>{
  const target=((base+k/n)%1+1)%1*total
  let j=0
  while(j<255&&length[j+1]<target)j++
  const p=(j+(target-length[j])/(length[j+1]-length[j]))*tau/256
  spots[i]=[a*Math.cos(p),b*Math.sin(p)]
 })
 return spots
}
export function swim(all,n,time,dt,eating){
 const spots=eating&&n?places(all,n):null
 for(let i=0;i<n;i++){
  const f=all[i],{x,z,heading:h}=f
  const pulse=.5+.5*Math.sin(time*2.1+i*3)
  f.course+=dt*(.46+.13*pulse+.035*(i%4))
  const a=f.course, side=i%2?1:-1
  // Look ahead along a changing route. Some passes stay in one lobe.
  let tx=side*(3.9*Math.cos(a)+.62*Math.cos(2*a)),tz=1.72*Math.sin(2*a+i*.6)
  if(Math.abs(x)<2.2||tx*x<0)tz*=.44
  let dx=tx-x,dz=tz-z,near=0,along=0,reach=0
  if(eating){
   // Head for the place. Within reach of it turn the nose toward the food,
   // spreading the heads along the length of the ring.
   const ex=spots[i][0]-x,ez=spots[i][1]-z,fx=.45*spots[i][0]-x,food=Math.hypot(fx,z)||1
   reach=Math.hypot(ex,ez)
   near=Math.max(0,Math.min(1,1.25-reach/.6))
   along=ex*Math.cos(h)+ez*Math.sin(h)
   dx=ex*(1-near)+near*fx/food;dz=ez*(1-near)-near*z/food
  }
  let room=1,swayX=0,swayZ=0
  for(let j=0;j<n;j++)if(i!==j){
   const other=all[j],u=x-other.x,v=z-other.z,d=Math.hypot(u,v)
   // Bodies that nearly touch drift apart without turning.
   if(d<APART){const k=SWAY*(1-d/APART)/(d+.01);swayX+=u*k;swayZ+=v*k}
   if(d<1.65){const k=(1.65-d)*2.8/(d+.01)*(1-near);dx+=u*k;dz+=v*k}
   // Give way to a fish close ahead instead of swimming over it.
   if(d<YIELD&&-(u*Math.cos(h)+v*Math.sin(h))>.5*d)room=Math.min(room,Math.max(.12,(d-.55)/(YIELD-.55)))
  }
  if(!inWater(x+.85*Math.cos(h),z+.85*Math.sin(h),.93)){
   dx=1.8*Math.sign(x)-x;dz=-z
  }
  const error=wrap(Math.atan2(dz,dx)-h)
  f.turn=Math.max(-2.95,Math.min(2.95,error*3.2))
  // Beside the bank a turn may not swing the tail or nose ashore.
  const turned=wrap(h+dt*f.turn)
  if(bank(x,z,turned)<.08&&bank(x,z,turned)<bank(x,z,h))f.turn=0
  else f.heading=turned
  let speed=(.83+1.18*pulse)/(1+.66*Math.abs(error))
  // A fish moves only along its nose. Advance as far as that closes the
  // gap, keep way on while far off and pivot or back a little at the place.
  if(eating)speed=Math.max(.6-.9*near,Math.min(2.6,.5+2.1*reach,2.5*along))
  if(speed>0)speed*=room
  f.speed+=(speed-f.speed)*dt*(eating?9:4)
  const c=Math.cos(f.heading),s=Math.sin(f.heading)
  const step=f.speed*dt,X=x+step*c,Z=z+step*s
  if(inWater(X,Z,1.03)&&bank(X,Z,f.heading)>=Math.min(.02,bank(x,z,f.heading))){f.x=X;f.z=Z}
  // Drift only where the whole fish stays in the water, and never faster
  // than a feeding dash in total.
  const clear=bank(f.x,f.z,f.heading)
  if(clear<BANK){
   // A tail or nose close to the bank eases the fish toward open water.
   const u=offset*Math.sign(f.x)-f.x,v=-f.z,k=1.2*(1-clear/BANK)/(Math.hypot(u,v)||1)
   swayX+=u*k;swayZ+=v*k
  }
  const drift=Math.min(Math.hypot(swayX,swayZ),Math.max(0,2.6-Math.abs(f.speed)))*dt/(Math.hypot(swayX,swayZ)||1)
  const U=f.x+swayX*drift,V=f.z+swayZ*drift
  if(inWater(U,V,1.03)&&bank(U,V,f.heading)>=Math.min(BANK,clear)){f.x=U;f.z=V}
  f.phase+=dt*(5+f.speed*5.3)
  f.beat=Math.sin(f.phase)
 }
}
