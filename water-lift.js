import {lakeLevel} from './terrain.js'
import {divert} from './crater.js'
import {release} from './irrigation.js'

// Full-lake overflow descends under the path to a covered forebay.
// The last vertical stroke raises it above the upper bed.
export const conduit=Array.from({length:8},(_,i)=>({
 x:-47.5,z:-38.5+i,y:lakeLevel-.1-i*.1
}))
export const sump=conduit.at(-1),lip=17.8
export function pump(){
 return {elapsed:0,load:0}
}
export function startLift(p,pool,gates){
 if(p.load||!gates||!divert(pool))return false
 p.load=4
 p.elapsed=0
 return true
}
export function advanceLift(p,dt,beds,gates){
 if(!p.load)return false
 p.elapsed+=dt
 if(p.elapsed<2)return false
 release(beds,gates)
 p.load=0
 p.elapsed=0
 return true
}

export function liftView(land,fixed,{group,box,mesh}){
 const inlet=conduit[0]
 for(const side of [-1,1]){
  box(fixed,0x665445,inlet.x+side*.37,inlet.y,inlet.z,.14,.84,.88)
  box(fixed,0x694126,sump.x+side*.43,17.48,sump.z,.13,2,.16)
 }
 for(let i=-2;i<=2;i++)box(fixed,0x344646,inlet.x+i*.12,16.58,inlet.z,.06,.07,.84)
 // The pipe interior is hidden by the solid terrain.
 const frame=group(land,sump.x,0,sump.z)
 box(frame,0x483732,0,16.53,0,.83,.09,.84)
 box(frame,0xb87838,0,18.42,0,1.12,.16,.26)
 const wheel=group(frame,0,18.1,.24)
 mesh(wheel,'disk',0x995b27,0,0,0,.7,.14,.7).rotation.x=Math.PI/2
 for(let i=0;i<4;i++)box(wheel,0xf6bd65,0,0,.09,.78,.06,.06).rotation.z=i*Math.PI/4
 box(wheel,0x45362b,.23,0,.2,.09,.09,.22)
 const bucket=group(frame,0,0,0)
 box(bucket,0xb36d35,0,-.16,0,.57,.32,.56)
 box(bucket,0x41373a,0,-.23,0,.59,.06,.58)
 const water=box(bucket,0x4fcad8,0,0,0,.51,.04,.51)
 const rope=box(frame,0x49331d,0,0,0,.04,1,.04)
 const trough=group(frame,0,lip-.15,.88)
 trough.rotation.x=.25
 box(trough,0x734c33,0,-.07,0,.52,.1,1.15)
 for(const side of [-1,1])box(trough,0xc58f55,side*.25,0,0,.08,.2,1.15)
 const stream=box(trough,0x51d2e0,0,.02,0,.42,.08,1.15)
 const fall=box(frame,0x51d2e0,0,17.05,1.42,.37,.96,.1)
 return p=>{
  const stroke=Math.min(1,p.elapsed/1.45,(2-p.elapsed)/.25)
  const y=sump.y+stroke*(lip-sump.y)
  bucket.position.y=y
  wheel.rotation.z=-stroke*Math.PI*2
  rope.scale.y=18.32-y
  rope.position.y=(18.32+y)/2
  water.visible=!!p.load&&p.elapsed<1.65
  stream.visible=fall.visible=p.elapsed>=1.45
 }
}
