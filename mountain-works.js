import {heights,beds,reserve,idx,W,caldera} from './terrain.js'
import {conduit} from './water-lift.js'
import {halfWidth} from './mountain-deck.js'
import {sweep} from './cart-clearance.js'

const protectedCells=new Set(conduit.map(p=>idx(p.x,p.z)))
for(const k of caldera)for(const d of [0,1,-1,W,-W])protectedCells.add(k+d)
export const protectedSite=k=>!!(beds[k]||reserve[k]||protectedCells.has(k))

// Extend the tangent at each end for the overhang of a stopped cart.
export function aprons(path){
 function extend([x,y,z],[X,Y,Z]){
  const t=1.6/Math.hypot(X-x,Z-z)
  return [x+(x-X)*t,y+(y-Y)*t,z+(z-Z)*t]
 }
 return [extend(path[0],path[1]),...path,extend(path.at(-1),path.at(-2))]
}
export function earthworks(path){
 const copy=heights.slice(),floor=new Map(),blocked=new Set()
 const line=aprons(path)
 for(let i=1;i<line.length;i++){
  const [x,y,z]=line[i-1],[X,Y,Z]=line[i]
  const d=Math.hypot(X-x,Z-z),steps=Math.ceil(d/.04)
  for(let j=0;j<=steps;j++)for(let w=-24;w<=24;w++){
   const f=j/steps,offset=w*halfWidth/24
   const k=idx(x+f*(X-x)+offset*(Z-z)/d,z+f*(Z-z)-offset*(X-x)/d)
   const base=Math.floor(4*(y+f*(Y-y)-.08))
   if(base<(floor.get(k)??Infinity))floor.set(k,base)
  }
 }
 let cut=0,fill=0,removed=0,added=0
 for(const [k,target] of floor){
  if(protectedSite(k)){blocked.add(k);continue}
  const delta=(target-copy[k])/4
  if(delta<0){cut++;removed-=delta}
  if(delta>0){fill++;added+=delta}
  copy[k]=target
 }
 const ground=(x,z)=>copy[idx(x,z)]/4
 // Fit paired sleepers beneath both wheel tracks around 1.6 centerline units apart.
 const supports=[]
 let last
 for(const [i,[x,y,z]] of line.entries()){
  if(last&&i<line.length-1&&Math.hypot(x-last[0],z-last[2])<1.55)continue
  const a=line[i-1]||line[i],b=line[i+1]||line[i]
  const yaw=Math.atan2(b[0]-a[0],b[2]-a[2])
  for(const w of [-.71,.71]){
   const X=x+w*Math.cos(yaw),Z=z-w*Math.sin(yaw)
   const base=ground(X,Z)
   supports.push({x:X,z:Z,base,rise:y-.08-base})
  }
  last=line[i]
 }
 const scans=[sweep(path,ground),sweep([...path].reverse(),ground)]
 scans[1].flags.reverse()
 return {supports,copy,floor,blocked,cut,fill,removed,added,scans,ground}
}
