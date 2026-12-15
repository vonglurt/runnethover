// Start at the pier and measure distance along the ellipse, not by angle.
const rx=24/.87,rz=24,n=4096,step=2*Math.PI/n
const distances=new Float64Array(n+1)
for(let i=1;i<=n;i++){
 const t=(i-.5)*step
 distances[i]=distances[i-1]+step*Math.hypot(rx*Math.cos(t),rz*Math.sin(t))
}
export const lakeLength=distances[n]
export const landmarks=['South pier','Beacon tower','Sail club','Market stalls']
export function lakePoint(d,reverse=false){
 const s=((d%lakeLength)+lakeLength)%lakeLength
 let lo=0,hi=n
 while(hi-lo>1){
  const mid=(hi+lo)>>1
  if(distances[mid]<=s)lo=mid
  else hi=mid
 }
 const t=(reverse?-1:1)*step*(lo+(s-distances[lo])/(distances[hi]-distances[lo]))
 return {x:-34-rx*Math.sin(t),z:89+rz*Math.cos(t),
  yaw:Math.atan2(-rx*Math.cos(t),-rz*Math.sin(t))+(reverse?Math.PI:0)}
}

export function lakeScenery(parent,{group,mesh,box,ball}){
 const white=0xfff3d3,red=0xc64b32,blue=0x1b6367,wood=0x814526
 const tower=group(parent,-56.7,0,89)
 for(let i=0;i<5;i++)mesh(tower,'disk',i%2?red:white,0,.49+i*.98,0,2.18-i*.18,1,2.18-i*.18)
 mesh(tower,'disk',blue,0,4.96,0,2.2,.2,2.2)
 mesh(tower,'disk',0xffbb38,0,5.53,0,1.22,1,1.22)
 mesh(tower,'cone',red,0,6.39,0,2.16,.93,2.16)
 for(const s of [-1,1]){
  const boat=group(parent,-34+3*s,-.44,76+s)
  boat.rotation.y=s*.54
  ball(boat,blue,0,0,0,1.4,.72,3.9)
  box(boat,wood,0,1.57,0,.09,3.2,.09)
  for(let i=0;i<12;i++){
   const w=1.64-i*.13
   box(boat,i===3||i===4?(s>0?red:0xe6a035):white,0,.54+i*.21,w/2,.07,.22,w)
  }
  const stall=group(parent,-11.4,0,89+s*2.3)
  box(stall,wood,0,.44,0,1.56,.88,2.8)
  for(const z of [-1.25,1.25])box(stall,wood,0,1.38,z,.11,2.76,.11)
  for(let i=0;i<7;i++){
   box(stall,i%2?white:s>0?red:blue,0,2.52,(i-3)*.46,2.4,.19,.46).rotation.z=-.19
   ball(stall,i%2?0xeb9430:0xafca37,.46,1,(i-3)*.36,.32,.36,.32)
  }
 }
}
