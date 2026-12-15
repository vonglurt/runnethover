import assert from 'node:assert/strict'
import {catchments,pulse} from './drainage.js'
import {crest} from './divide.js'
const [farm,east]=catchments()
assert.equal(farm.path.at(-1).x,15)
assert.equal(east.path.at(-1).x,72)
for(const {path,side} of [farm,east]){
 for(const [i,p] of path.entries()){
  assert.equal(Math.sign(p.x-crest(p.z)),side)
  if(i){
   const prev=path[i-1]
   assert.equal(Math.abs(prev.x-p.x)+Math.abs(prev.z-p.z),1)
   assert.ok(prev.y>=p.y)
  }
 }
}
for(const wind of [0,-1,1]){
 const basins=catchments()
 pulse(basins,wind)
 assert.deepEqual(basins.map(b=>b.spill),wind===0?[3,3]:wind<0?[7,0]:[0,6])
 for(let i=1;i<=10;i++){
  assert.equal(basins[0].input+basins[1].input,16*i)
  for(const b of basins){
   assert.equal(b.input,b.held+b.soil+b.spill)
   assert.ok(b.held<=3&&b.soil<=2)
  }
  pulse(basins,wind)
 }
}
console.log('Both drainage paths, rain shadow and 30 pulse budgets passed')

import {routes,step} from './freight.js'
import {height} from './terrain.js'
assert.ok(height(22,26)>2.4 && height(14,32)<.85)
function trial(wet){
 const bs=catchments(),tank=bs[0].tank,r=routes()[1]
 if(wet)pulse(bs,-1)
 r.active=true;r.irrigated=true
 for(let i=0;i<120*60;i++){
  step(r,1/60,()=>true,tank)
  assert.equal(tank.water+tank.used+tank.overflow,bs[0].spill)
 }
 return [r.delivered,tank.water,tank.used,tank.overflow]
}
assert.deepEqual(trial(false),[3,0,0,0])
assert.deepEqual(trial(true),[6,0,6,1])
const wet=catchments(),tank=wet[0].tank,beans=routes()[1]
pulse(wet,1)
assert.equal(tank.water,0)
pulse(wet,-1)
beans.stock=6;beans.irrigated=true
step(beans,10,()=>true,tank)
assert.equal(tank.water,6)
assert.equal(tank.used,0)
assert.equal(tank.overflow,6)
console.log('120 s delivery comparison passed, dry 3 and full 6')
