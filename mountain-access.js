import {minePaths,height,trail} from './terrain.js'
import {alignment} from './mountain-deck.js'

// The longer contour option joins the quartz path closer to the mine.
export function eastWalk(contour=false){
 const steps=contour?90:160,join=contour?270:150
 const quartz=minePaths[2],points=[[-36,-12]]
 function bend(a,b,c,d,X,Z){
  const [x,z]=points.at(-1)
  for(let i=1;i<=steps;i++){
   const t=i/steps,s=1-t
   const axis=(p,q,r,u)=>s**3*p+3*s*s*t*q+3*s*t*t*r+t**3*u
   points.push([axis(x,a,c,X),axis(z,b,d,Z)])
  }
 }
 if(contour){
  bend(-30,-12,-24,-17,-20,-21)
  bend(-15.75,-26,-19.25,-26,-24,-26.25)
  bend(-29.25,-27.25,-22.75,-30.75,-20,-32)
  bend(-12,-31.8,-19,-34,-25,-34.5)
  bend(-31.25,-38,-21.5,-39,-20.25,-40.5)
  bend(-16,-41,-22,-42.6,-25.5,-41.75)
  bend(-30.25,-42.25,-21.25,-44.25,-20,-46)
  bend(-17.25,-51,-21,-49,...quartz[join])
 }else{
  bend(-30,-12,-25,-15,-24,-23)
  bend(-23,-31,-25,-37,-29,-39)
  bend(-31,-40,-32,-39,...quartz[join])
 }
 points.push(...quartz.slice(0,join).reverse())
 return points.map(([x,z])=>[x,height(x,z),z])
}
function stations(points){
 const result=[]
 let distance=0
 for(let i=0;i<points.length;i++){
  const [x,,z]=points[i]
  if(i)distance+=Math.hypot(x-points[i-1][0],z-points[i-1][2])
  result.push({x,z,d:distance})
 }
 return result
}
// Split the two terminal crossings only when all close approaches
// fall inside the first or last quarter of both routes.
export function crossings(cart,foot){
 const C=cart.at(-1).d,F=foot.at(-1).d
 const gates=[[0,0,0,0],[C,C,F,F]]
 for(const a of cart)for(const b of foot){
  if((a.x-b.x)**2+(a.z-b.z)**2>2.6**2)continue
  if(a.d<C/4&&b.d<F/4){
   gates[0][1]=Math.max(gates[0][1],a.d+1)
   gates[0][3]=Math.max(gates[0][3],b.d+1)
  }else if(a.d>C*.75&&b.d>F*.75){
   gates[1][0]=Math.min(gates[1][0],a.d-1)
   gates[1][2]=Math.min(gates[1][2],b.d-1)
  }else return [[0,C,0,F]]
 }
 return gates
}
export function schedule(gates,C,F,cartDir,footDir,pace,delay){
 function interval(a,b,length,dir,speed){
  return dir>0?[a/speed,b/speed]:[(length-b)/speed,(length-a)/speed]
 }
 const windows=gates.map(([a,b,c,d])=>[
  ...interval(a,b,C,cartDir,6),...interval(c,d,F,footDir,pace)
 ])
 // Earlier departure has priority. Delay the other departure until
 // every requested window clears with a half-second guard.
 let cart=0,foot=delay
 const clash=([a,b,c,d])=>cart+a<foot+d+.5&&foot+c<cart+b+.5
 const initial=windows.some(clash)
 for(let i=0;i<windows.length;i++){
  const conflict=windows.find(clash)
  if(!conflict)break
  const [a,b,c,d]=conflict
  if(delay<0)cart=foot+d+.501-a
  else foot=cart+b+.501-c
 }
 return {initial,conflict:windows.some(clash),cart,foot,wait:cart+foot-delay}
}
export function accessTrial(separate,contour=false){
 const road=stations(alignment(true)),path=separate?eastWalk(contour):trail
 const foot=stations(path),C=road.at(-1).d,F=foot.at(-1).d
 const gates=crossings(road,foot)
 let initial=0,conflicts=0,wait=0,max=0,n=0
 for(const a of [-1,1])for(const b of [-1,1])for(const pace of [1.85,4.5]){
  for(let delay=-20;delay<=20;delay++){
   const t=schedule(gates,C,F,a,b,pace,delay)
   initial+=t.initial
   conflicts+=t.conflict
   wait+=t.wait
   max=Math.max(max,t.wait)
   n++
  }
 }
 return {n,C,F,gates,initial,conflicts,mean:wait/n,max}
}

// Raise the deck only where the terrain exceeds a 3:4 stair gradient.
export function stairProfile(contour=false){
 const path=eastWalk(contour),samples=stations(path)
 const levels=path.map(p=>p[1])
 for(let i=1;i<path.length;i++)levels[i]=Math.max(levels[i],levels[i-1]-.75*(samples[i].d-samples[i-1].d))
 for(let i=path.length-2;i>=0;i--)levels[i]=Math.max(levels[i],levels[i+1]-.75*(samples[i+1].d-samples[i].d))
 return path.map(([x,y,z],i)=>({x,y:levels[i],z,rise:levels[i]-y}))
}

export function edgeSurvey(stairs){
 return stairs.map(({x,y,z},i)=>{
  const a=stairs[i-1]||stairs[i],b=stairs[i+1]||stairs[i]
  const yaw=Math.atan2(b.x-a.x,b.z-a.z)
  const gaps=[-.425,.425].map(w=>y-height(x+w*Math.cos(yaw),z-w*Math.sin(yaw)))
  return {rise:Math.max(0,...gaps),cut:Math.max(0,...gaps.map(v=>-v))}
 })
}
