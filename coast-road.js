// East City's outer ring to the bend halfway down the mill road.
const nodes=[
 [128,9.79,-1],[132,9.29,-1],[134,8.77,.6],[136,7.52,6],[139,6.36,10],
 [142,5.82,10],[145,4.74,6],[146,3.5,0],[146,2.2,-6],[147,1.3,-12],
 [148,1,-18],[147,1,-24],[149,1.5,-29],[152,1.9,-32],[157,2,-33],
 [162,2,-34],[164,2.4,-37],[162,2.9,-39.5],[157,3.1,-41],
 [152,2.35,-43],[148,1.85,-45.5],[145.5,1.5,-48.8]
]
export const coastal=[]
let length=0
for(let i=0;i<nodes.length-1;i++){
 const a=nodes[i-1]??nodes[i],b=nodes[i],c=nodes[i+1],d=nodes[i+2]??c
 for(let j=i?1:0;j<=32;j++){
  const t=j/32,u=1-t
  const [x,y,z]=b.map((v,k)=>u*v+t*c[k]+.5*u*t*(u*(2*v-a[k]-c[k])+t*(v+d[k]-2*c[k])))
  const last=coastal.at(-1)
  if(last)length+=Math.hypot(x-last.x,z-last.z)
  // Hold the outer ring elevation across its high shoulder.
  const level=x<132?Math.max(y,9.78-.21*Math.max(0,x-129.15)):y
  coastal.push({x,y:level,z,length,bridge:x>=152&&x<=162&&z>=-34.2&&z<=-31.9})
 }
}
export const coastLength=length
export function coachAt(distance){
 const j=Math.max(1,coastal.findLastIndex(p=>p.length<=distance)+1)
 const a=coastal[Math.min(j,coastal.length-1)-1],b=coastal[Math.min(j,coastal.length-1)]
 const t=Math.min(1,Math.max(0,(distance-a.length)/(b.length-a.length)))
 return {x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y),z:a.z+t*(b.z-a.z),yaw:Math.atan2(b.x-a.x,b.z-a.z)}
}
export const cottages=[[6,1],[7,-1],[8,1],[9,-1],[10,1],[10,-1],[11,1],[11,-1]].map(([i,side])=>{
 const p=coastal[32*i]
 return {x:p.x+side*3.85,y:p.y-.1,z:p.z,side,p}
})
export function gradeCoast({idx,height,heights,reserve},cells){
 const write=(x,z,y)=>{
  const k=idx(x,z)
  if(reserve[k])return
  cells.add(k)
  heights[k]=Math.round(4*y)
 }
 // A low ribbon of new ground below the steep city bluff tapers to sand.
 for(let x=135;x<=157;x++)for(let z=-31;z<=15;z++){
  const u=x+.5,v=z+.5
  const line=154+1.3*Math.cos(v*.38)
  const edge=Math.min(line-u,v+31-Math.max(0,u-149)*.82,15-v)
  const ridge=Math.max(.55,2.95+.21*v)-Math.max(0,u-150)*.27
  write(x,z,Math.max(height(x,z),Math.min(ridge,edge*.64-.45)))
 }
 for(const {x,y,z} of cottages){
  for(let u=Math.floor(x)-3;u<=x+3;u++)for(let v=Math.floor(z)-3;v<=z+3;v++){
   const d=Math.max(Math.abs(x-u-.5),Math.abs(z-v-.5))
   if(d<3.3)write(u,v,y+(height(u,v)-y)*Math.max(0,d-2.3))
  }
 }
 const nearest=new Map()
 for(const {x,y,z,bridge} of coastal){
  if(bridge||x<131.6)continue
  for(let u=Math.floor(x)-3;u<x+3;u++)for(let v=Math.floor(z)-3;v<z+3;v++){
   const d=Math.hypot(x-u-.5,z-v-.5)
   if(d>2.65||u<132||d>=nearest.get(idx(u,v))?.d)continue
   nearest.set(idx(u,v),{u,v,d,y})
  }
 }
 for(const {u,v,d,y} of nearest.values()){
  const bed=y-.32
  write(u,v,bed+(height(u,v)-bed)*Math.max(0,d-1.65))
 }
}

// Keep the coach body outside the police station walking ring and
// leave the opposite turnaround clear of the mill junction.
export function coachDistance(time){
 const stop=2.4,run=coastLength-2.6-stop
 const phase=time*4.2%(2*run)
 return stop+run-Math.abs(run-phase)
}
