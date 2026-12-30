import assert from 'node:assert/strict'
import {installStairs} from './stair-install.js'
import {throughFreight} from './parking-deck.js'
import {supportedRoad,postWidth} from './supported-road.js'
import {quartzBypass} from './quartz-bypass.js'
import {quartzTrip} from './quartz-trip.js'
import {switchbackWalk} from './switchback-walk.js'
import {routes,sample} from './walks.js'
installStairs()
const fit=throughFreight(), road=supportedRoad(fit),bypass=quartzBypass(road,fit)
const trip=quartzTrip(bypass,road,fit),climb=switchbackWalk(fit,road)
const posts=road.supports
function survey(r){
 let min=Infinity,hit=new Set(),where
 for(let i=0;i<=Math.ceil(r.length*40);i++){
  const {x,y,z}=sample(r,Math.min(i/40,r.length))
  for(const p of posts){
   if(p.base>y+2.25||p.base+p.rise<y+.4)continue
   const gap=Math.hypot(Math.max(0,Math.abs(p.x-x)-postWidth/2),Math.max(0,Math.abs(p.z-z)-postWidth/2))-.4
   if(gap<0)hit.add(posts.indexOf(p))
   if(gap<min){min=gap;where=[x,y,z]}
  }
 }
 return {min,where,posts:[...hit]}
}
import {mountainNetwork} from './mountain-network.js'
import {idx,reserve} from './terrain.js'
const network=mountainNetwork(climb,trip,road)
for(const [index,r] of routes.entries()){
 const path=network.paths[index]
 for(const t of [0,.37,1]){
  const saved={route:index,d:r.length*t}
  const w=network.resume(saved)
  assert.equal(w.route,path)
  assert.ok(Math.abs(w.d-path.length*t)<1e-8)
  assert.ok(Math.abs(network.save(w.route,w.d).d-saved.d)<1e-8)
 }
}
assert.equal(network.paths.find(r=>r.kind==='mountain'),climb.route)
assert.equal(network.paths.find(r=>r.from==='peak'&&r.to==='quartz'),trip.route)
assert.equal(network.paths.find(r=>r.kind==='stairs'),trip.eastern)
for(const p of posts){
 assert.equal(p.base,bypass.ground(p.x,p.z))
 assert.ok(!reserve[idx(p.x,p.z)])
 assert.ok(Math.abs(road.surface(p.x,p.z)-p.base-p.rise)<.01)
}
import {flume} from './rice-flume.js'
import {sweep} from './cart-clearance.js'
const original=survey(routes.find(r=>r.kind==='mountain'))
console.log('Original',original,'first post',posts[original.posts[0]])
assert.ok(original.posts.length>0)
for(const r of [climb.route,trip.route,trip.eastern,...routes.filter(r=>r.to==='fork'||r.from==='peak'&&r.to==='iron')]){
 const result=survey(r)
 console.log(r.from,r.to,result.min)
 assert.ok(result.min>.4)
}
function boxes(parts,padding=0){
 return parts.map(({x,y,z,w,h,d})=>({x,z,u:1,v:0,reach:w/2,width:d/2,radius:Math.hypot(w,d)/2,bottom:y-h/2-padding,top:y+h/2}))
}
// Reconstruct the original rails and water without the new end posts or spills.
const old=boxes(flume(-56,Array.from({length:9},(_,i)=>4.88-i*.16)).filter(p=>p.d>=1))
const prior=sweep(fit.runs[0].points,bypass.ground,new Map(),old).count
console.log('Original chassis, cargo, driver, walker',prior)
assert.ok(prior[1]>0&&prior[2]>0)
const obstacles=boxes(flume(),.05)
assert.equal(fit.runs.length,18)
for(const r of fit.runs){
 const {count}=sweep(r.points,bypass.ground,new Map(),obstacles)
 assert.deepEqual(count,[0,0,0,0])
}
assert.equal(road.off,0)
assert.equal(bypass.cover,road.cover)
assert.ok(bypass.cover>=4)
console.log('18 cart sweeps clear with 0.05 margin, cover',bypass.cover)
// Include the original hillside, where the flume also appears without the deck.
for(const route of [routes.find(r=>r.kind==='mountain'),climb.route]){
 let room=Infinity
 for(let d=0;d<route.length;d+=.025){
  const p=sample(route,d)
  for(const o of obstacles){
   const dx=Math.max(0,Math.abs(p.x-o.x)-o.reach),dz=Math.max(0,Math.abs(p.z-o.z)-o.width)
   if(dx*dx+dz*dz<=.4**2)room=Math.min(room,o.bottom-p.y-.05)
  }
 }
 console.log('Padded headroom',room)
 assert.ok(Number.isFinite(room)&&room>=2.2)
}
