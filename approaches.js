import {lots,street} from './districts.js'

const {sin,cos,hypot,ceil,atan2,min,max,abs}=Math

// End the walk at the street centerline, leaving the first tread level
// with the door. Short lots need a smaller vertical range than long ones.
export function approaches(pads,height){
 return pads.map((p,index)=>{
  const home=lots[index],estate=index===lots.length+5
  const x=p.x+sin(p.yaw)*p.d,z=p.z+cos(p.yaw)*p.d
  const [X,Z]=home?street(home.i,home.a):[x,z+(estate?6.05:1.06)]
  const length=hypot(X-x,Z-z),yaw=atan2(X-x,Z-z)
  // Carry the firehouse well terrace through the first downhill doorstep.
  const end=height(X,Z)+(index===4?1.5:index===5?1:0)
  const limit=.25*Math.max(1,Math.floor(length/.24)-1)
  if(home)p.level=max(end-min(limit,.25),min(end+limit,p.level))
  // Keep the last two residential treads flush with the walking lane.
  const flat=home?2:1
  const n=max(2,ceil(length/.29),flat+ceil(abs(end-p.level)/.25))
  const width=home?.72:index===lots.length?6:estate?2:1.8
  return Array.from({length:n},(_,j)=>{
   const t=(j+.5)/n
   return {x:x+(X-x)*t,z:z+(Z-z)*t,yaw,w:width/2,d:length/(2*n),
    level:p.level+(end-p.level)*min(1,j/max(1,n-flat))}
  })
 })
}
