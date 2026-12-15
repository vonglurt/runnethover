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
