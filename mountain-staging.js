import {height,idx,road,stairCells} from './terrain.js'
import {routes,stops,sample,signPosition} from './walks.js'
import {alignment} from './mountain-deck.js'
import {protectedSite,aprons} from './mountain-works.js'

// Project the parking center onto every line segment, including short
// curves at the two landings. Distances are horizontal world units.
export function distance(x,z,points){
 let best=Infinity
 for(let i=1;i<points.length;i++){
  const [a,b]=points[i-1],[u,v]=points[i],dx=u-a,dz=v-b
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
  best=Math.min(best,(x-a-dx*t)**2+(z-b-dz*t)**2)
 }
 return Math.sqrt(best)
}
const deck=aprons(alignment(true)).map(([x,,z])=>[x,z])
export function bay(x,z,sideways=false){
 const w=sideways?1.5:1,h=sideways?1:1.5
 const cells=[]
 for(let X=x-w;X<x+w;X++)for(let Z=z-h;Z<z+h;Z++){
  const k=idx(X,Z)
  if(road[k]||protectedSite(k)||stairCells.has(k))return null
  cells.push(height(X,Z))
 }
 const deckGap=distance(x,z,deck)
 if(deckGap<3.1)return null
 const trailGap=Math.min(...routes.map(r=>distance(x,z,r.points)))
 const signGap=Math.min(...Object.keys(stops).map(id=>{const [u,v]=signPosition(id);return Math.hypot(x-u,z-v)}))
 if(trailGap<2.6||signGap<2.1)return null
 const top=Math.max(...cells)
 return {x,z,w,h,top,rise:top-Math.min(...cells),deckGap,trailGap,signGap}
}

// Each landing can hold the whole fleet between runs. The platform
// rests on the highest corner, leaving protected cells unchanged.
const layouts={
 peak:[[-39.5,-31,true],[-35.5,-31,true],[-31.5,-33,true]],
 fork:[[-40,-8.5],[-34,-6.5],[-30,-6.5]]
}
export function staging(id){
 const pads=layouts[id].map(args=>bay(...args))
 if(pads.some(p=>!p))return null
 const holds=[]
 for(const r of routes.filter(r=>(r.from===id||r.to===id)&&r.kind!=='mountain')){
  for(let d=.1;d<r.length;d+=.1){
   const p=sample(r,r.from===id?d:r.length-d)
   const gap=distance(p.x,p.z,deck)
   if(gap<3.6||pads.some(b=>Math.hypot(b.x-p.x,b.z-p.z)<2.6))continue
   holds.push({...p,gap,from:r.from===id?r.to:r.from})
   break
  }
 }
 const signGap=distance(...signPosition(id),deck)
 const signTrailGap=Math.min(...routes.map(r=>distance(...signPosition(id),r.points)))
 return {pads,holds,signGap,signTrailGap}
}
