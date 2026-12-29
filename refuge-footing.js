import {northRows} from './grid.js'
import {refuge} from './mountain-dispatch.js'
import {idx,stairCells,W,H} from './terrain.js'
import {protectedSite} from './mountain-works.js'
import {surveyWidth} from './stair-width.js'
import {inspectSpace} from './stair-foundation.js'
import {sweep} from './cart-clearance.js'

export function refugeFooting({treads:path},fit){
 const floor=new Map(),tops=new Map(),blocked=new Set(),supports=[]
 function record(k,y){
  floor.set(k,Math.min(y,floor.get(k)??Infinity))
  tops.set(k,Math.max(y+.06,tops.get(k)??-Infinity))
 }
 surveyWidth(path,fit.ground,record)
 // The one-unit square pad is centered on a voxel.
 record(idx(refuge.x,refuge.z),refuge.y)
 const bases=new Map()
 let cut=0,fill=0,shared=0
 for(const [k,y] of floor){
  if(protectedSite(k)||stairCells.has(k)){blocked.add(k);continue}
  const old=fit.ground(k%W-W/2,Math.floor(k/W)-northRows)
  let target=Math.floor((y-.25)*4)/4
  if(fit.floor.has(k)){
   shared++
   target=Math.min(target,old)
  }
  if(target<old)cut++
  if(target>old)fill++
  bases.set(k,target)
 }
 const ground=(x,z)=>bases.get(idx(x,z))??fit.ground(x,z)
 const solid=(x,z)=>Math.max(ground(x,z),tops.get(idx(x,z))??-Infinity)
 for(const p of [path[2],path[5],path[8],refuge]){
  for(const side of [-.3,.3]){
   const x=p.x+side,z=p.z,base=ground(x,z)
   supports.push({x,z,base,rise:p.y-.06-base})
  }
 }
 const space=inspectSpace([...path,refuge],ground,supports)
 const hits=fit.runs.map(r=>sweep(r.points,solid,new Map()).flags.filter(f=>f&7).length)
 return {path,ground,floor,blocked,supports,space,hits,cut,fill,shared,pad:refuge}
}
