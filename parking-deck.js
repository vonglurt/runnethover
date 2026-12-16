import {deckHeight} from './mountain-approach.js'
import {height,heights,idx,stairCells} from './terrain.js'
import {surveyWidth} from './stair-width.js'
import {halfWidth,alignment} from './mountain-deck.js'
import {protectedSite} from './mountain-works.js'
import {conduit} from './water-lift.js'
import {sweep} from './cart-clearance.js'

export function parkingDeck(plan){
 const copy=heights.slice(),floor=new Map(),stairs=new Set(),blocked=new Set()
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
 const checks=lines.map(line=>[line,[...line].reverse()].map(points=>sweep(points,ground,new Map()).flags.filter(f=>f&7).length))
 return {floor,levels,cut,fill,cover,stairs,blocked,checks,ground}
}
