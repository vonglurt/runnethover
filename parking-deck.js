import {approaches,deckHeight} from './mountain-approach.js'
import {height,heights,idx,stairCells} from './terrain.js'
import {surveyWidth} from './stair-width.js'
import {halfWidth,alignment} from './mountain-deck.js'
import {protectedSite} from './mountain-works.js'
import {conduit} from './water-lift.js'
import {sweep} from './cart-clearance.js'

export function parkingDeck(plan){
 const floor=new Map()
 function record(k,y,x){
  const level=x===undefined||x<plan.lines[0][0][0]?y:deckHeight(plan.id,x)
  floor.set(k,Math.min(level,floor.get(k)??Infinity))
 }
 const road=alignment(true),terminal=plan.id==='peak'?road.at(-1):road[0]
 if(plan.id==='fork')terminal[1]=deckHeight(plan.id,terminal[0])
 const lines=plan.lines.map(line=>[terminal,...line])
 for(const line of lines){
  surveyWidth(line.map(([x,y,z])=>({x,y,z})),height,record,2*halfWidth)
 }
 const levels=plan.pads.map(({x,z,w,h},i)=>{
  const y=plan.lines[i].at(-1)[1]
  for(let a=x-w;a<x+w;a++)for(let b=z-h;b<z+h;b++)record(idx(a,b),y)
  return y
 })
 const fit=gradeFloor(floor)
 const {ground}=fit
 const checks=lines.map(line=>[line,[...line].reverse()].map(points=>sweep(points,ground,new Map()).flags.filter(f=>f&7).length))
 return {...fit,levels,checks}
}

function gradeFloor(floor){
 const copy=heights.slice(),stairs=new Set(),blocked=new Set()
 let cut=0,fill=0,cover=Infinity
 for(const [k,y] of floor){
  if(stairCells.has(k)){stairs.add(k);continue}
  const target=Math.floor((y-.06)*4)
  if(protectedSite(k)){
   const pipe=conduit.find(p=>idx(p.x,p.z)===k)
   if(!pipe||target/4-pipe.y<4){blocked.add(k);continue}
   cover=Math.min(cover,target/4-pipe.y)
  }
  if(copy[k]>target)cut++
  if(copy[k]<target)fill++
  copy[k]=target
 }
 const ground=(x,z)=>copy[idx(x,z)]/4
 return {floor,cut,fill,cover,stairs,blocked,ground}
}

// Ease the climb from a horizontal stair landing into the first straight.
// A cubic matches the original elevation and tangent after four units.
export function throughFreight(){
 const road=alignment(true)
 const h=deckHeight('fork',road[0][0])
 for(const p of road){
  const t=(road[0][0]-p[0])/4
  if(t>=1)break
  p[1]=h*(1-t)**2*(1+2*t)+p[1]*t*(2-t)
 }
 const fork=approaches('fork'),peak=approaches('peak')
 const floor=new Map()
 function add(k,y){floor.set(k,Math.min(y,floor.get(k)??Infinity))}
 // gradeFloor allows .06 for planks. Reserve another .02 for the road.
 surveyWidth(road.map(([x,y,z])=>({x,y,z})),height,(k,y)=>add(k,y-.02),2*halfWidth)
 for(const plan of [fork,peak]){
  for(const [k,y] of parkingDeck(plan).floor)add(k,y)
 }
 const fit=gradeFloor(floor)
 // Subdivide each 1.6-unit apron so the body sweep samples the joins.
 function branch(terminal,line){
  const apron=Array.from({length:19},(_,i)=>terminal.map((v,k)=>v+(line[0][k]-v)*(i+1)/20))
  return apron.concat(line)
 }
 const runs=[]
 for(const [i,start] of fork.lines.entries())for(const [j,end] of peak.lines.entries()){
  const path=branch(road[0],start).reverse().concat(road,branch(road.at(-1),end))
  for(const points of [path,[...path].reverse()]){
   const {count,flags}=sweep(points,fit.ground)
   runs.push({i,j,points,flags,hits:count[0]+count[1]+count[2],walkerSamples:count[3]})
  }
 }
 return {...fit,road,fork,peak,runs}
}
