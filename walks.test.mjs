import {northRows} from './grid.js'
import assert from 'node:assert/strict'
import {stops,routes,choices,other,journey,depart,advanceWalk,walker,left} from './walks.js'
import {installStairs} from './stair-install.js'
const eastern=installStairs()
assert.equal(installStairs(),eastern)
assert.equal(routes.length,19)
const reached=new Set(['town'])
for(const id of reached)for(const r of choices(id))reached.add(other(r,id))
assert.equal(reached.size,Object.keys(stops).length)
for(const r of routes)for(const start of [r.from,r.to]){
 const w=journey(start)
 depart(w,r)
 advanceWalk(w,1)
 w.paused=true
 const p=walker(w)
 advanceWalk(w,2)
 assert.deepEqual(walker(w),p)
 w.paused=false
 w.dir*=-1
 advanceWalk(w,2)
 assert.equal(w.at,start)
 assert.equal(w.route,null)
 depart(w,r)
 let last=walker(w)
 for(let i=0;w.route&&i<10000;i++){
  assert.ok(left(w)>0)
  advanceWalk(w,.04)
  const next=walker(w)
  assert.ok(next.y>=0&&Math.abs(next.y-last.y)<.35,JSON.stringify({start,last,next}))
  last=next
 }
 assert.equal(w.at,other(r,start))
 assert.equal(w.seen.size,2)
 assert.deepEqual([last.x,last.z],stops[w.at].slice(1,3))
}
console.log(reached.size,'stops reached,',routes.length*2,'directed walks passed')

import {idx,caldera,reserve,road,height,heights,W,H} from './terrain.js'
import {foundry,work,sites} from './geology.js'
assert.equal(caldera.size,1257)
for(const r of routes.filter(r=>r.kind==='mine')){
 for(let d=0;d<r.length;d+=.025){
  const w=journey(r.from)
  depart(w,r)
  w.d=d
  const {x,y,z}=walker(w)
  assert.ok(road[idx(x,z)]||reserve[idx(x,z)])
  assert.ok(Math.abs(height(x,z)-y)<=.26)
  for(const offset of [-.5,0,.5])for(const dz of [-.5,0,.5])assert.ok(!caldera.has(idx(x+offset,z+dz)))
  for(const site of sites)assert.ok(Math.hypot(x-site.x,z-site.z)>2.45)
 }
}
const s=foundry()
for(const i of [0,1,2]){
 const count=s.remaining[i]
 work(s,'pack',i)
 work(s,'pack',(i+1)%3)
 assert.equal(s.carried,i)
 assert.equal(s.remaining[i],count-1)
 assert.equal(s.ore[i],0)
 work(s,'unload')
 work(s,'unload')
 assert.equal(s.ore[i],1)
 assert.equal(s.carried,null)
}
assert.deepEqual(s.remaining,[5,3,2])
work(s,'pack',0)
work(s,'unload')
for(const action of ['trade','cast','smelt','repair','repair'])work(s,action)
assert.deepEqual(s.remaining,[4,3,2])
assert.deepEqual(s.ore,[0,0,0])
assert.equal(s.sluices,1)
assert.equal(s.tin+s.bronze+s.iron,0)
console.log('Three mine ledges and four-trip repair passed')

import {sample} from './walks.js'
import {sculpt,undo,stairCells} from './terrain.js'
const approach=eastern.route
for(const [i,p] of eastern.path.entries()){
 const q=sample(approach,approach.distances[i])
 assert.ok(Math.abs(q.y-p.y)<1e-6)
}
for(const dir of [1,-1]){
 let clearance=Infinity
 for(let d=0;d<approach.length;d+=.025){
  const p=sample(approach,d),u=Math.sin(p.yaw)*dir,v=Math.cos(p.yaw)*dir
  for(const w of [-.28,0,.28])for(const f of [-.49,-.26,-.04]){
   const ground=height(p.x+w*v+f*u,p.z+f*v-w*u)
   clearance=Math.min(clearance,p.y+1.075-ground)
  }
 }
 assert.ok(clearance>.73)
 console.log('Pack clearance',dir,clearance)
}
const edits=sculpt(-20,-32,1,6)
assert.ok(edits.length&&edits.every(([k])=>!stairCells.has(k)))
undo()

// Watershed crossings. A walker over open channel always stands on a
// plank deck that both the renderer and the walk share.
import {footbridges,footDeck} from './walks.js'
import {freightBridges,deckTop,routes as cartRoutes,position} from './freight.js'
import {channelColors,shelfClearance} from './watershed-land.js'
import {landscape,trail} from './terrain.js'
const open=new Set([...channelColors,0x329eba])
const local=(b,x,z)=>{
 const dx=x-b.x,dz=z-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw)
 return [dx*c-dz*s,dx*s+dz*c]
}
const spans=new Map(footbridges.map(b=>[b,{routes:new Set(),wet:0,reach:0,side:0,clear:Infinity}]))
for(const r of routes)for(let d=0;d<=r.length;d+=.025){
 const p=sample(r,d)
 if(!open.has(reserve[idx(p.x,p.z)]))continue
 const b=footDeck(p.x,p.z)
 assert.ok(b,r.from+' to '+r.to+' enters open water at '+p.x.toFixed(2)+','+p.z.toFixed(2))
 assert.ok(Math.abs(p.y-deckTop)<1e-9)
 const [u,v]=local(b,p.x,p.z),span=spans.get(b)
 span.routes.add(r.from+'-'+r.to)
 span.wet++
 span.reach=Math.max(span.reach,Math.abs(u))
 span.side=Math.max(span.side,Math.abs(v))
 span.clear=Math.min(span.clear,p.y-height(p.x,p.z))
}
const outside=(b,x,z)=>{
 const [u,v]=local(b,x,z)
 return Math.hypot(Math.max(0,Math.abs(u)-b.length/2),Math.max(0,Math.abs(v)-b.width/2))
}
for(const [b,span] of spans){
 assert.ok(span.wet>0,b.name+' carries no walk')
 // Planks reach land at both ends, the 0.425 half tread stays between the
 // rails and the deck clears the bed.
 const margin=b.length/2-span.reach
 assert.ok(margin>=.75&&b.width/2-span.side>=.45&&span.clear>=.29)
 for(const end of [-1,1]){
  const x=b.x+end*b.length/2*Math.cos(b.yaw),z=b.z-end*b.length/2*Math.sin(b.yaw)
  assert.ok(height(x,z)===0&&!open.has(reserve[idx(x,z)]),b.name+' abutment')
 }
 let gap=Infinity
 for(let u=-1;u<=1;u+=.02)for(const v of [-1,1])for(const cart of freightBridges){
  const x=b.x+u*b.length/2*Math.cos(b.yaw)+v*b.width/2*Math.sin(b.yaw)
  const z=b.z-u*b.length/2*Math.sin(b.yaw)+v*b.width/2*Math.cos(b.yaw)
  gap=Math.min(gap,outside(cart,x,z))
 }
 assert.ok(gap>=.75,b.name+' meets a cart deck')
 console.log(b.name,[...span.routes].join(' '),{wet:span.wet,margin:+margin.toFixed(2),side:+span.side.toFixed(2),clear:span.clear,cartDeck:+gap.toFixed(2)})
}
// The falls trail leaves the south bank before the squash cart bridge.
const falls=routes.find(r=>r.to==='falls'),squash=cartRoutes().find(r=>r.crop==='Squash')
let nearest=Infinity
for(let d=0;d<=squash.length;d+=.05){
 squash.distance=d
 const [x,z]=position(squash)
 for(let e=12;e<=falls.length;e+=.05){
  const p=sample(falls,e)
  nearest=Math.min(nearest,Math.hypot(p.x-x,p.z-z))
 }
}
assert.ok(nearest>=3)
// No dike stands within the switchback shoulder, and every dike is
// higher than the paddy it holds.
const dike=0x999346,paddy=new Set([0x63b7a0,0x72c6ad])
let dikes=0
for(let i=0;i<reserve.length;i++){
 if(reserve[i]!==dike)continue
 dikes++
 const x=i%W-W/2+.5,z=Math.floor(i/W)-northRows+.5
 for(const [a,,b] of trail)assert.ok(Math.hypot(x-a,z-b)>=shelfClearance)
 for(const j of [i-1,i+1,i-W,i+W])if(paddy.has(reserve[j]))assert.ok(heights[i]>heights[j])
}
assert.equal(landscape.rice.length,480)
console.log('Falls trail to squash carts',nearest.toFixed(2),'dikes',dikes,'rice plants',landscape.rice.length)

// Wind pass. Check the full gravel width over the voxel ledges, including
// the transition back to the summit. Walking in reverse uses the same strip.
const wind=routes.find(r=>r.from==='koi'&&r.to==='divide')
let steepest=0,stepUp=0,burial=0,previousWind
for(let i=0;i<=Math.ceil(wind.length*100);i++){
 const d=Math.min(i/100,wind.length),p=sample(wind,d)
 if(p.x<21)continue
 const ground=footDeck(p.x,p.z)?deckTop:height(p.x,p.z)
 if(previousWind){
  const rise=p.y-previousWind.y
  assert.ok(rise>=-1e-8)
  steepest=Math.max(steepest,rise/(d-previousWind.d))
  stepUp=Math.max(stepUp,Math.abs(ground-previousWind.ground))
 }
 for(const k of [-.6,-.3,0,.3,.6]){
  const x=p.x+k*Math.cos(p.yaw),z=p.z-k*Math.sin(p.yaw)
  burial=Math.max(burial,height(x,z)-p.y)
 }
 previousWind={d,y:p.y,ground}
}
assert.equal(previousWind.y,4.5)
assert.ok(steepest<.35&&stepUp<=.5&&burial<=.025)
console.log('Wind pass',{steepest,stepUp,burial})

// The sign face extends farther into the approach than its post.
// Sweep a full tread around the walker over each route and its reverse.
import {signPosition,signWidth} from './walks.js'
const mill=footbridges.find(b=>b.name==='Mill gap')
const [sx,sz]=signPosition('gap')
assert.ok(sx-signWidth/2>mill.x+mill.width/2&&sz-.09>mill.z+mill.length/2)
for(const x of [sx-signWidth/2,sx+signWidth/2])for(const z of [sz-.09,sz+.09]){
 assert.equal(height(x,z),0)
 assert.ok(!reserve[idx(x,z)])
}
const approaches=choices('gap')
assert.equal(approaches.length,3)
let signClearance=Infinity
for(const r of approaches)for(const start of [r.from,r.to]){
 const w=journey(start)
 depart(w,r)
 do{
  const {x,z}=walker(w)
  const gap=Math.hypot(Math.max(0,Math.abs(x-sx)-signWidth/2),Math.max(0,Math.abs(z-sz)-.09))-.425
  signClearance=Math.min(signClearance,gap)
  assert.ok(gap>=1.5,start+' approaches Mill gap sign')
  advanceWalk(w,.01)
 }while(w.route)
 assert.equal(w.at,other(r,start))
}
console.log('Mill gap sign, six directions, minimum clearance',signClearance)
