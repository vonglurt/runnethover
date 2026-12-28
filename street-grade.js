import {lots,street} from './districts.js'

// A ring shares its grade with the last tread at each house. Reserve a
// short landing on each side, then divide the change into shallow risers.
export function streetGrade(doors){
 const paving=[]
 for(const [j,home] of lots.entries()){
  const k=j%16===15?j-15:j+1
  const start=home.a,end=lots[k].a+(k<j?2*Math.PI:0)
  const from=doors[j].at(-1).level,to=doors[k].at(-1).level
  const byWell=home.i===0&&start<Math.PI/2&&end>Math.PI/2
  const n=Math.max(byWell?42:0,Math.ceil((end-start)*32),Math.ceil(Math.abs(to-from)/.2)+6)
  for(let i=0;i<n;i++){
   const a=start+(end-start)*i/n,b=start+(end-start)*(i+1)/n
   const [x,z]=street(home.i,(a+b)/2)
   const t=Math.min(1,Math.max(0,(i-2)/(n-5)))
   let level=from+(to-from)*t
   // The firehouse well extends to the inside lane. Approach its rim
   // from both sides rather than running the road beneath the stone.
   if(byWell){
    const rim=doors[lots.length].at(-1).level-.25
    const f=(i+.5)/n
    level=f<.3?from+(rim-from)*Math.max(0,(f-.09)/.21)
     :rim+(to-rim)*Math.min(1,Math.max(0,(f-.66)/.22))
   }
   // Orient tread width radially. Extra length overlaps the outer corners.
   const [u,v]=street(home.i,a)
   const [X,Z]=street(home.i,b)
   const length=Math.hypot(X-u,Z-v)+.07
   paving.push({x,z,w:.80,d:length/2,yaw:-(a+b)/2,level})
  }
 }
 return paving
}
