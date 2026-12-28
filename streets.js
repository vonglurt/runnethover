import {CatmullRomCurve3,Vector3} from 'three'
import {civic,street} from './districts.js'
import {cityShift} from './divide.js'
import {streetSteps,height,bayWings,landings,heights,foundationCells} from './terrain.js'

const pi=Math.PI
export const cityRoads=[]
const path=(...segment)=>cityRoads.push(segment)
function lane(coords,width=1.45){
 const line=new CatmullRomCurve3(coords.map(([x,z])=>new Vector3(x,0,z)))
 const pts=line.getPoints(Math.max(5,Math.ceil(line.getLength()/1.2)))
 for(let j=1;j<pts.length;j++)path(pts[j-1].x,pts[j-1].z,pts[j].x,pts[j].z,width)
}

export const plazas=civic.slice(0,5).map(([,x,z],i)=>{

 for(const s of [-1,1])lane([[x,z+6.9],[x+s*2.38,z+4.6],[x+s*1.95,z+2.85],[x,z+1.2]],1)
 return {x,z:z+3.95,round:true,width:4,top:height(x,z+3.95)+.07}
})
// A pair of three-way forks threads each gap between greens.
function S(i,q){
 const [x,z]=street(i,q*pi/2)
 return [x-cityShift,z]
}
for(const a of [
 [S(0,1),[33,-1],S(2,3)],[[33,-1],[37,-3],[40,-8],[44,-11],S(0,0)],
 [[44,-11],[49,-12],S(1,2)],[[49,-12],[51,-9],[55,-5],[62,-1]],
 [S(1,1),[62,-1],S(3,3)], [S(2,0),[45,10],[50,10],S(3,2)],
 [[45,10],[47,8],[47,7]],[[50,10],[51,6],[55,2],[62,-1]],
 [S(1,0),[75,-14],[79,-8],[80,-1]], [S(3,0),[74,11],[79,6],[80,-1]],
 [[80,-1],S(4,2)], [S(2,2),[21,12],[20,20]],[[21,12],[21,5],[18,3]],
 [[21,5],[21,-5],[22,-11],S(0,2)], [S(2,1),[33,23],[30,26]]
])lane(a.map(([x,z])=>[x+cityShift,z]),1.69)

export const paving=[]
for(const [x,z,X,Z,width] of cityRoads){
 const d=Math.hypot(X-x,Z-z),n=Math.ceil(d/.46)
 for(let k=0;k<n;k++){
  const t=(k+.5)/n,u=x+(X-x)*t,v=z+(Z-z)*t
  paving.push({x:u,z:v,width,length:d/n+.11,yaw:Math.atan2(X-x,Z-z),top:height(u,v)+.035,depth:.23})
 }
 paving.push({x,z,width,round:true,top:height(x,z)+.0435,depth:.035})
}

export function covers(t,x,z){
 const a=x-t.x,b=z-t.z
 if(t.round)return a*a+b*b<=t.width*t.width/4
 const c=Math.cos(t.yaw),s=Math.sin(t.yaw)
 return Math.abs(a*c-b*s)<=t.width/2&&Math.abs(a*s+b*c)<=t.length/2
}

// Each landing constrains the road slabs and rounded caps it touches.
// Preserve support when lifting a low slab. Shared slabs respect both doors.
const joins=landings.map(t=>({...t,s:Math.sin(t.yaw),c:Math.cos(t.yaw)}))
for(const tile of paving){
 const r=tile.round?tile.width/2:Math.hypot(tile.length,tile.width)/2
 let low=-Infinity,high=Infinity
 for(const t of joins){
  const dx=tile.x-t.x,dz=tile.z-t.z
  if(Math.abs(dx*t.s+dz*t.c)>t.d+r||Math.abs(dx*t.c-dz*t.s)>t.w+r)continue
  low=Math.max(low,t.level+.01)
  high=Math.min(high,t.level+.045)
 }
 const top=Math.min(high,Math.max(tile.top,low))
 tile.depth+=Math.max(0,top-tile.top)
 tile.top=top
}
function slab(x,z,w,d,yaw,top,color){
 const base=Math.min(...foundationCells({x,z,w,d,yaw}).map(i=>heights[i]/4))
 paving.push({x,z,width:2*w,length:2*d,yaw,top,depth:top-base+.08,color})
}
for(const t of landings)slab(t.x,t.z,t.w,t.d,t.yaw,t.level+.055,0xd5b47b)

// The wide engine bays open onto two stone wings around the well.
// Leave the center clear for the circular fountain.
for(const t of bayWings)slab(t.x,t.z,t.w,t.d,t.yaw,t.level,0xdab77e)
// Widen the terminus of the single lane below the estate stairs.
const estate=landings.at(-1)
slab(estate.x,estate.z+estate.d+.38,estate.w,.38,0,estate.level+.03,0xdfbd7d)

// Keep connecting lanes below the graded treads at intersections.
for(const tile of paving){
 const base=tile.top-tile.depth
 for(const t of streetSteps){
  if(Math.abs(t.x-tile.x)>2||Math.abs(t.z-tile.z)>2)continue
  const dx=t.x-tile.x,dz=t.z-tile.z,r=Math.hypot(tile.width,tile.length||0)/2
  if(Math.abs(dx*Math.sin(t.yaw)+dz*Math.cos(t.yaw))<t.d+r&&
     Math.abs(dx*Math.cos(t.yaw)-dz*Math.sin(t.yaw))<t.w+r)
   tile.top=Math.min(tile.top,t.level+.025)
 }
 tile.depth=Math.max(.05,tile.top-base)
}
for(const t of streetSteps){
 paving.push({x:t.x,z:t.z,yaw:t.yaw,width:t.w*2,length:t.d*2,top:t.level+.06,
  depth:t.level-t.base+.1,color:0xdfbd7d})
}
for(let i=0;i<5;i++)for(let j=0;j<56;j++)path(...street(i,j*pi/28),...street(i,(j+1)*pi/28),1.57)
