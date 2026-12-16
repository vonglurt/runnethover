import {height,idx,road,trail} from './terrain.js'

// Game design targets. Use the farm bend radius and wheel positions.
// Permit a single voxel of crossfall and a 0.75 rise over three units.
export const limits={radius:3.4,grade:.25,cross:.25}
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[2]-b[2])
export function radius(a,b,c){
 const twiceArea=Math.abs((a[0]-b[0])*(c[2]-b[2])-(a[2]-b[2])*(c[0]-b[0]))
 return twiceArea?distance(a,b)*distance(b,c)*distance(a,c)/(2*twiceArea):Infinity
}
export function surveyClimb(points=trail,deck=null){
 const length=[0]
 for(let i=1;i<points.length;i++)length.push(length[i-1]+distance(points[i-1],points[i]))
 function sample(d){
  let lo=0,hi=length.length-1
  d=Math.max(0,Math.min(d,length[hi]))
  while(hi-lo>1){
   const m=(hi+lo)>>1
   if(length[m]<d)lo=m
   else hi=m
  }
  const t=(d-length[lo])/(length[hi]-length[lo])
  return points[lo].map((v,j)=>v+(points[hi][j]-v)*t)
 }
 const sections=[]
 for(let i=0;i<points.length;i++){
  const [x,,z]=points[i],d=length[i],section=Math.floor(Math.min(i,points.length-2)/360)
  const s=sections[section]??={grade:0,radius:Infinity,cross:0,off:0,score:-1}
  const a=sample(d-.6),b=sample(d+.6)
  const yaw=Math.atan2(b[0]-a[0],b[2]-a[2])
  const u=Math.sin(yaw),v=Math.cos(yaw)
  let cross=0,off=false
  for(const axle of [-.6,.6]){
   const wheels=[-.71,.71].map(w=>{
    const X=x+u*axle+v*w,Z=z+v*axle-u*w
    if(deck){
     const hit=deck(points,i,X,Z)
     if(!hit.on)off=true
     return hit.y
    }
    if(!road[idx(X,Z)])off=true
    return height(X,Z)
   })
   cross=Math.max(cross,Math.abs(wheels[0]-wheels[1]))
  }
  const start=Math.max(0,Math.min(d-1.5,length.at(-1)-3))
  const [X,,Z]=sample(start),[U,,V]=sample(start+3)
  const grade=Math.abs(deck?sample(start)[1]-sample(start+3)[1]:height(X,Z)-height(U,V))/3
  const r=radius(a,points[i],b)
  s.radius=Math.min(s.radius,r)
  s.grade=Math.max(s.grade,grade)
  s.cross=Math.max(s.cross,cross)
  if(off)s.off++
  const score=Math.max(grade/limits.grade,limits.radius/r,cross/limits.cross,off?1.1:0)
  if(score>s.score)Object.assign(s,{score,x,z,yaw,y:points[i][1]})
 }
 return sections
}
