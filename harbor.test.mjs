import assert from 'node:assert/strict'
import {boatPosition,crofts,haul,driveway,shipyard,workYard,yardTick,validYard} from './harbor.js'
import {coastal,cottages,coachAt,coastLength} from './coast-road.js'
import {height,sea,reserve,idx} from './terrain.js'
import {paving,covers} from './streets.js'
import {islandStore} from './island-save.js'
const start=coastal[0],end=coastal.at(-1)
assert.ok(paving.some(t=>covers(t,start.x,start.z)&&Math.abs(t.top-start.y)<.05))
assert.deepEqual([end.x,end.y,end.z],haul(.5))
assert.equal(cottages.length,8)
for(const {x,y,z} of cottages)assert.ok(Math.abs(height(x,z)-y)<=.125)
for(const c of crofts)for(let i=0;i<=100;i++){
 const [x,y,z]=driveway(...c,i/100)
 assert.ok(height(x,z)<=y)
}
let wet=0,grade=0
for(let i=1;i<coastal.length;i++){
 const a=coastal[i-1],b=coastal[i]
 grade=Math.max(grade,Math.abs(b.y-a.y)/(b.length-a.length))
 if(reserve[idx(b.x,b.z)]){
  assert.ok(b.bridge&&b.y-height(b.x,b.z)>1.5)
  wet++
 }
}
assert.ok(wet>0&&grade<.25)
for(let i=0;i<=1000;i++){
 const t=i/1000,p=coachAt(coastLength*t),[x,y,z]=haul(t)
 const yaw=Math.atan2(11,2.2*Math.PI*Math.cos(Math.PI*t))
 for(const d of [-.86,-.62,0,.62,.86]){
  assert.ok(height(p.x+d*Math.cos(p.yaw),p.z-d*Math.sin(p.yaw))<=p.y)
  assert.ok(height(x+d*Math.cos(yaw),z-d*Math.sin(yaw))<=y)
 }
 for(let j=0;j<3;j++){
  const [u,v]=boatPosition(j,t*20)
  for(const a of [-1,0,1])for(const b of [-1,0,1])
   assert.equal(height(u+a*(j?.85:1.9),v+b*(j?1.9:.85)),sea)
 }
}
const old={ledger:0,queue:[],pearBasket:[]}
const store=islandStore({}, {...old,yard:shipyard()},s=>validYard(s.yard))
const reload=state=>store.decode(JSON.stringify({format:1,date:1,state})).state.yard
let yard=reload(old)
assert.deepEqual(yard,shipyard())
for(let n=0;n<3;n++){
 assert.ok(workYard(yard,'haul'))
 assert.ok(!workYard(yard,'haul'))
 yardTick(yard,3)
 yard=reload({...old,yard})
 assert.ok(!workYard(yard,'build'))
 yardTick(yard,3)
 assert.equal(yard.boards,4)
 assert.ok(workYard(yard,'build'))
 yardTick(yard,6)
 assert.ok(validYard(yard))
}
assert.ok(!workYard(yard,'haul'))
assert.ok(workYard(yard,'fish'))
yardTick(yard,20,()=>false)
assert.equal(yard.landed,0)
yardTick(yard,1,()=>true)
yardTick(yard,1,()=>true)
assert.equal(yard.landed,1)
console.log({grade,wet,coastLength,boats:yard.boats})
