import {alignment} from './mountain-deck.js'
import {aprons,protectedSite} from './mountain-works.js'
import {radius} from './mountain-freight.js'
import {idx} from './terrain.js'
const road=aprons(alignment(true))
// Rim branches share a horizontal throat across the narrow paddy lip.
// Use one height per east-west station where the lanes overlap.
export function deckHeight(id,x){
 if(id==='fork')return .06
 const [start,y]=road.at(-1)
 return y-.21*(Math.min(x,-33.5)-start)
}
export function approach(id,pad){
 const rim=id==='peak'
 const [x,,z]=road[rim?road.length-1:0],X=pad.x,Z=pad.z
 const points=[]
 function add(a,b){
  const h=deckHeight(id,a)
  points.push([a,h,b])
 }
 const start=rim?-41.1:X-4
 if(start<x)return null
 for(let i=0;i<80;i++)add(x+(start-x)*i/80,z)
 const end=rim?X-.35:X,last=rim?Z:z+4
 const k=rim?(end-start)/3:4*.55228475
 for(let i=0;i<160;i++){
  const t=i/160,u=1-t
  const cubic=(a,b,c,d)=>u**3*a+3*t*u*u*b+3*t*t*u*c+t**3*d
  add(cubic(start,start+k,rim?end-k:end,end),cubic(z,z,rim?last:last-k,last))
 }
 for(let i=0;i<=40;i++)add(end+(X-end)*i/40,last+(Z-last)*i/40)
 return points
}
export function measure(points,pads){
 let cover=Infinity,turn=Infinity,grade=0,neighbor=Infinity
 const blocked=new Set()
 for(let i=1;i<points.length;i++){
  const [x,y,z]=points[i],[a,h,b]=points[i-1]
  const d=Math.hypot(x-a,z-b)
  if(!d)continue
  grade=Math.max(grade,Math.abs(y-h)/d)
  if(i>1)turn=Math.min(turn,radius(points[i-2],points[i-1],points[i]))
  for(const p of pads)neighbor=Math.min(neighbor,Math.hypot(x-p.x,z-p.z))
  for(let j=-10;j<=10;j++){
   const key=idx(x+.096*j*(z-b)/d,z-.096*j*(x-a)/d)
   if(!protectedSite(key))continue
   const pipe=conduit.find(p=>idx(p.x,p.z)===key)
   if(pipe&&y-.25-pipe.y>4)cover=Math.min(cover,y-.25-pipe.y)
   else blocked.add(key)
  }
 }
 return {turn,grade,neighbor,blocked,cover}
}

import {conduit} from './water-lift.js'
import {routes,signPosition,sample} from './walks.js'
import {bay,distance} from './mountain-staging.js'
const locations={
 peak:[[-31.5,-36,true],[-31.5,-32,true],[-30.5,-28,true]],
 fork:[[-30,-4.5],[-26,-4.5],[-22,-4.5]]
}
export function approaches(id){
 const pads=locations[id].map(args=>bay(...args))
 if(pads.some(p=>!p))return null
 const lines=pads.map(p=>approach(id,p))
 const flat=lines.map(line=>line.map(([x,,z])=>[x,z]))
 const corridor=[road.map(([x,,z])=>[x,z]),...flat]
 const gap=(x,z)=>Math.min(...corridor.map(points=>distance(x,z,points)))
 const reports=lines.map((line,i)=>{
  const other=pads.filter((_,j)=>i!==j)
  const entry=measure(line,other),exit=measure([...line].reverse(),other)
  const crossings=routes.filter(r=>r.points.some(([x,z])=>distance(x,z,flat[i])<2.6))
  return {entry,exit,crossings}
 })
 const holds=[]
 for(const r of routes.filter(r=>(r.from===id||r.to===id)&&r.kind!=='mountain')){
  for(let d=.1;d<r.length;d+=.1){
   const p=sample(r,r.from===id?d:r.length-d)
   if(gap(p.x,p.z)<3.6)continue
   holds.push({...p,d,gap:gap(p.x,p.z),from:r.from===id?r.to:r.from})
   break
  }
 }
 return {id,pads,lines,reports,holds,signGap:gap(...signPosition(id))}
}
