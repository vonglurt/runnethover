import {height,idx,caldera,beds} from './terrain.js'
export const stairWidth=.85

// Clip a sloping tread against each voxel boundary. The highest and
// lowest contacts occur at vertices of the remaining polygon.
function clip(points,axis,boundary,sign){
 const result=[]
 for(let i=0;i<points.length;i++){
  const p=points[i],q=points[(i+1)%points.length]
  const a=(p[axis]-boundary)*sign,b=(q[axis]-boundary)*sign
  if(a>=0)result.push(p)
  if(a*b<0)result.push(p.map((v,j)=>v+(q[j]-v)*a/(a-b)))
 }
 return result
}
export function surveyWidth(stairs,ground=height,visit=null,width=stairWidth){
 return stairs.slice(1).map((b,i)=>{
  const a=stairs[i],dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y
  const w=width/2/Math.hypot(dx,dz),extend=.03/Math.hypot(dx,dy,dz)
  const corners=[[0,-1],[1,-1],[1,1],[0,1]].map(([end,side])=>{
   const t=end?1+extend:-extend
   return [a.x+t*dx+side*dz*w,a.z+t*dz-side*dx*w,a.y+t*dy]
  })
  const xs=corners.map(p=>p[0]),zs=corners.map(p=>p[1])
  let rise=0,cut=0
  const cells=[]
  for(let x=Math.floor(Math.min(...xs));x<=Math.max(...xs);x++)
  for(let z=Math.floor(Math.min(...zs));z<=Math.max(...zs);z++){
   let polygon=corners
   for(const [axis,low] of [[0,x],[1,z]]){
    polygon=clip(polygon,axis,low,1)
    polygon=clip(polygon,axis,low+1,-1)
   }
   if(!polygon.length)continue
   cells.push(idx(x,z))
   for(const [u,v,y] of polygon){
    visit?.(idx(x,z),y,u,v)
    const gap=y-ground(x,z)
    rise=Math.max(rise,gap)
    cut=Math.max(cut,-gap)
   }
  }
  return {cells,rise,cut,protected:cells.some(k=>caldera.has(k)||beds[k])}
 })
}
