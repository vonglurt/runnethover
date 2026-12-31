import {harborLand} from './harbor.js'
import {southLand} from './south.js'
import {northRows} from './grid.js'
import {streetGrade} from './street-grade.js'
import {approaches} from './approaches.js'
import {homes} from './village.js'
import {shapeLand} from './watershed-land.js'
import {cityShift,divide} from './divide.js'
import {hillside,lots,civic} from './districts.js'
import {uplift,cutRiver} from './highlands.js'
import {relief,ascent,bench,host,sites} from './geology.js'
import {cape} from './cape.js'
// A column contains solid voxels from the floor through the stored top.
// Each cell spans 1 x 1 horizontally and the vertical increment is 0.25.
export const W=352,H=300,sea=-1.25
export const heights=new Int16Array(W*H),road=new Uint8Array(W*H)
export const idx=(x,z)=>Math.floor(z+northRows)*W+Math.floor(x+W/2)
export const height=(x,z)=>Math.abs(x)>=W/2||z< -northRows||z>=H-northRows?sea:heights[idx(x,z)]/4
const {sin,cos,hypot,PI,max,min,abs}=Math
const sat=x=>min(1,max(0,x))
export function coastScale(a){return 1+.065*sin(5*a)+.044*cos(8*a)+.022*sin(17*a)}
const peaks=[]
for(let j=0;j<5;j++)for(let i=0;i<12;i++){
 const x=(i-5.5)*12+sin(i*43+j*81)*5,z=-36-j*8+3*cos(i*5-j)
 const h=14+16*sin(i*67-j*87)**2+17*sin(j*PI/4)
 peaks.push([x,z,h,16+5*cos(i*3+j)])
}
function earth(x,z){
 const a=Math.atan2(z/104,x/140),r=hypot(x/140,z/104)/coastScale(a)
 if(r>=1)return sea
 const coast=sat((1-r)*14)
 const crag=sin(x*.23+z*.55)+.62*cos(z*.99-x*.51)+.32*sin(x*1.85+z*1.9)
 let h=0
 if(z< -24){
  let ridge=0
  for(const [u,v,y,w] of peaks){
   const d=hypot(x-u+1.55*sin(z*.37),z-v+cos(x*.31))
   ridge=max(ridge,y*(1-d/w))
  }
  h=max(0,ridge+crag*1.52)*sat((-z-25)/13)*sat((.96-r)*8)
 }
 h+=sat((.94-r)*10)*(relief(x,z,h,crag)-h)
 if(z>49||x< -70||x>101){
  const roll=3.5+2*sin(x*.11)+2*cos(z*.12)+crag*.34
  h=max(h,roll*sat(max(z-49,-x-70,x-101)/16)*sat((.94-r)*9)*sat((abs(z)-18)/10))
 }
 h=max(h,3.25*sat((7.6-hypot(x-47-cityShift,z+1))/3))
 h=max(h,8*sat((11-hypot(x+110,(z+4)*1.2))/3.6))
 return h*coast+sea*(1-coast)
}
export const beds=new Uint8Array(W*H)
export const reserve=new Uint32Array(W*H)
for(let i=0;i<heights.length;i++){
 const x=i%W-W/2+.5,z=Math.floor(i/W)-northRows+.5
 let y=earth(x,z)
 if(z< -27){
  const [level,water]=cutRiver(x,z,uplift(x,z,y))
  y=level
  if(water)reserve[i]=0x329eba
 }
 if(!reserve[i])y=divide(x,z,y)
 const rise=hillside(x,z)
 if(rise&&z>=-27)y=max(y,rise+3.25*sat((7.6-hypot(x-47-cityShift,z+1))/3))
 else if(rise&&!reserve[i])y=max(y,rise)
 if(z>=55){
  const edge=hypot(max(0,abs(x)-42),z-88)
  const zone=cape(x,z)
  if(zone){y=zone[0];reserve[i]=zone[1]}
  else if(edge<41){
   const ridge=(1.7+1.1*sin(x*.19)+.6*cos(z*.38))*sat((edge-31)/4)
   y=max(y,min(1,(41-edge)/4)*ridge+sea*sat((edge-37)/4))
  }
 }
 heights[i]=Math.round(4*y)
}
const unshaped=heights.slice()
export const landscape=shapeLand({heights,reserve,idx,W,H,sea})
export const southern=southLand({heights,idx,reserve,landscape})
// Record the watershed footprint so later checks can attribute each change.
export const shaped=heights.map((h,i)=>+(h!==unshaped[i]))
// Cut level foundations into the slope. The street can still follow the grade.
export const pads=[...lots.map(({x,z,yaw})=>({x,z,yaw,w:1.2,d:1.15})),
 ...civic.slice(0,6).map(([,x,z])=>({x,z:z-1,yaw:0,w:3.6,d:2.4}))]
// Project each unit cell onto both footprint axes and vice versa.
// A center-only check misses the outside corners of rotated buildings.
export function foundationCells({x,z,yaw,w,d}){
 const c=cos(yaw),s=sin(yaw),C=abs(c),S=abs(s),reach=(C+S)/2
 const X=w*C+d*S,Z=w*S+d*C,cells=[]
 for(let u=Math.floor(x-X);u<x+X;u++)for(let v=Math.floor(z-Z);v<z+Z;v++){
  const a=u+.5-x,b=v+.5-z
  if(abs(a*c-b*s)<w+reach&&abs(a*s+b*c)<d+reach)cells.push(idx(u,v))
 }
 return cells
}
export const villagePads=homes.map(({x,z,yaw,w,d})=>({x,z,yaw,w:w/2+.25,d:d/2+.26,level:0}))
for(const p of pads)p.level=height(p.x,p.z)
// At shared corners the lower floor sets the grade. Extend the other
// foundation to meet it instead of pushing ground through a wall.
const foundations=[...pads,...villagePads]
function grades(){
 const levels=new Map()
 for(const p of foundations)for(const i of foundationCells(p)){
  levels.set(i,min(levels.get(i)??Infinity,p.level))
 }
 return levels
}
// Read all street targets before changing any floors. Then regrade
// entire footprints so a raised front door has solid ground under it.
const initialGrades=grades()
export const doorPaths=approaches(pads,(x,z)=>initialGrades.get(idx(x,z))??height(x,z))
initialGrades.clear()
for(const [i,y] of grades())if(!reserve[i])heights[i]=4*y
for(const steps of doorPaths)for(const step of steps){
 for(const i of foundationCells(step))if(!reserve[i])heights[i]=min(heights[i],Math.floor(step.level*4))
}
// The last half unit belongs to the street. Cut protruding ground
// under its full width; leave room for the circular plaza around each well.
export const landings=doorPaths.map((steps,i)=>{
 const plaza=i>=lots.length&&i<lots.length+5
 const t=steps.at(-1),d=plaza ? .145 : .29
 const x=t.x+sin(t.yaw)*(t.d+d),z=t.z+cos(t.yaw)*(t.d+d)
 const landing={...t,x,z,d,w:t.w+.045}
 const edge={...landing,d:d+(plaza ? .25 : .08)}
 for(const k of foundationCells(edge))if(!reserve[k])heights[k]=min(heights[k],4*t.level-(plaza?1:0))
 return landing
})
const fire=landings[lots.length]
export const bayWings=[-1,1].map(side=>{
 const wing={x:fire.x+side*2.125,z:fire.z+fire.d+.64,w:.925,d:.64,yaw:0,level:fire.level-.12}
 for(const k of foundationCells(wing))heights[k]=min(heights[k],4*fire.level-1)
 return wing
})
export const streetSteps=streetGrade(doorPaths)
const floorCenters=new Set(pads.map(p=>idx(p.x,p.z)))
for(const t of streetSteps)for(const i of foundationCells(t)){
 if(!reserve[i]&&!floorCenters.has(i))heights[i]=min(heights[i],Math.floor(t.level*4))
}
for(const steps of [...doorPaths,landings,streetSteps])for(const step of steps){
 step.base=min(...foundationCells(step).map(i=>heights[i]/4))
}
for(const p of foundations){
 const base=min(...foundationCells(p).map(i=>heights[i]/4))
 p.depth=p.level-base+.125
}
// Grade a shelf into the mountain. Alternating arcs reverse at hairpins.
export const trail=[]
function carve(x,z,y){
 trail.push([x,y,z])
 for(let X=Math.floor(x)-3;X<=x+3;X++)for(let Z=Math.floor(z)-3;Z<=z+3;Z++){
  const d=hypot(X+.5-x,Z+.5-z),i=idx(X,Z)
  if(d<1.26){road[i]=1;heights[i]=Math.round(y*4)}
  else if(d<2.65&&!road[i])heights[i]=Math.round(heights[i]+(y*4-heights[i])*(2.65-d)/1.39)
 }
}
for(const [x,y,z] of ascent)carve(x,z,y)
for(let z=-32;z<=-14;z++)for(let x=-61;x<=-42;x++){
 const i=idx(x,z),p=bench(x+.5,z+.5)
 if(!p||road[i])continue
 heights[i]=4*p.level
 beds[i]=p.edge?1:2
}
// Expose host rock across the district, then level only the mine entrances.
export const outcrops=new Map()
for(let z=-70;z<=-40;z++)for(let x=-90;x<=-20;x++){
 const rock=host(x+.5,z+.5)
 if(rock)outcrops.set(idx(x,z),rock)
}
for(const s of sites){
 const y=heights[idx(s.x,s.z)]
 for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){
  const i=idx(s.x+dx,s.z+dz)
  heights[i]=y
  reserve[i]=host(s.x+dx,s.z+dz)===s.rock?s.color:0x88775f
 }
}
// Flood only the connected basin. Keep the bed heights for depth and CSV.
export const lakeLevel=16.5 // Lowest bank, at full storm storage.
export let waterline=lakeLevel-1
export function setLakeStorage(units){
 waterline=lakeLevel-1+sat(units/4)
}
export const caldera=new Set()
const banks=new Set()
const front=[idx(-50,-57)]
for(const i of front){
 if(caldera.has(i))continue
 if(heights[i]>=lakeLevel*4){banks.add(i);continue}
 if(road[i]||reserve[i]||caldera.size>2000)throw Error('Caldera water escaped the basin')
 caldera.add(i)
 front.push(i-1,i+1,i-W,i+W)
}
// Grade the dry approaches after finding the lake boundary. Each pad
// and the last switchback keep their original elevations.
function mineRoad(from,to,controls,radius=1.05){
 const points=[],cells=new Map()
 const start=height(...from),end=height(...to)
 for(let j=0;j<=300;j++){
  const t=j/300,u=1-t
  const [x,z]=from.map((a,i)=>a*u**3+3*u*u*t*controls[0][i]+3*u*t*t*controls[1][i]+to[i]*t**3)
  points.push([x,z])
  for(let X=Math.floor(x)-1;X<=x+1;X++)for(let Z=Math.floor(z)-1;Z<=z+1;Z++){
   const d=hypot(X+.5-x,Z+.5-z),i=idx(X,Z)
   if(d>radius||caldera.has(i)||banks.has(i)||reserve[i]||road[i]||d>=cells.get(i)?.d)continue
   cells.set(i,{d,y:start+(end-start)*t})
  }
 }
 for(const [i,{y}] of cells){
  road[i]=1
  heights[i]=Math.round(y*4)
 }
 return points
}
const [copper,iron,quartz]=sites.map(({x,z})=>[x,z+2.6])
export const minePaths=[
 mineRoad([-50,-33],iron,[[-52,-39],[-70,-37]]),
 mineRoad(iron,copper,[[-85,-41],[-86,-49]]),
 // Cover the 0.425 half tread plus a voxel half diagonal (0.707).
 mineRoad([-50,-33],quartz,[[-38,-33],[-26,-40]],1.14)
]
const harborCells=harborLand({height,heights,idx,reserve})
export function surface(x,z){
 return caldera.has(idx(x,z))?max(waterline,height(x,z)):height(x,z)
}
const rockColors={porphyry:0xac7760,skarn:0x4a5158,vein:0xf2ddbe}
export function tint(i){
 const y=heights[i]/4
 if(caldera.has(i))return y>14?0x5acdc6:y>11?0x32abb8:y>8?0x208da9:0x197897
 if(beds[i])return beds[i]===1?0x936b43:0xc79a61
 if(reserve[i])return reserve[i]
 if(road[i])return 0xe8bb74
 if(outcrops.has(i))return rockColors[outcrops.get(i)]
 if(y<=sea)return 0x287f9a
 if(landscape.color[i])return landscape.color[i]
 if(y<0)return 0xeaca87
 if(y<.25)return 0x9ebe65
 if(y<4)return 0x86ad59
 if(y<9)return 0x62915a
 if(y<16)return 0x4f795f
 if(y<23)return 0x586b62
 if(y<30)return 0x7a837c
 if(y<36)return 0x9caaa6
 if(y<42)return 0xc4d2ce
 return 0xeef4f2
}

const history=[]
// Replay strokes through the normal brush to preserve protected cells
// and rebuild Undo without storing the generated height map.
export const terrainStrokes=()=>history.map(entry=>entry.stroke)
export const stairCells=new Set(),freightCells=new Set()
export const changes=()=>history.length
export function sculpt(x,z,direction,radius=3){
 const edits=[]
 const source=direction===0?heights.slice():null
 for(let u=Math.floor(x)-radius;u<=Math.floor(x)+radius;u++)
 for(let v=Math.floor(z)-radius;v<=Math.floor(z)+radius;v++){
  const d=hypot(u+.5-x,v+.5-z),i=idx(u,v)
  if(d>=radius||u< -175||u>=175||v< -135||v>=135||caldera.has(i)||banks.has(i)||landscape.windBed.has(i)||stairCells.has(i)||freightCells.has(i)||harborCells.has(i)||road[i]||beds[i]||reserve[i]||heights[i]<0)continue
  if(v>=-26&&v<=50)continue
  const before=heights[i]
  const average=source?(source[i-1]+source[i+1]+source[i-W]+source[i+W])/4:0
  const delta=source?Math.round((average-before)*(1-d/radius)):direction*Math.ceil((1-d/radius)*6)
  const after=min(288,max(0,before+delta))
  if(after!==before){edits.push([i,before]);heights[i]=after}
 }
 if(edits.length)history.push({stroke:[x,z,direction,radius],edits})
 return edits
}
export function undo(){
 const edits=history.pop()?.edits||[]
 for(const [i,v] of edits)heights[i]=v
 return edits
}
