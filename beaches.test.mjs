import assert from 'node:assert/strict'
import {landscape,idx,heights,W,reserve} from './terrain.js'
import {tide} from './beaches.js'
import {cape} from './cape.js'
const {water,grass,added,dunes}=landscape.beach
const wet=new Set(water.map(([x,z])=>idx(x,z)))
const todo=new Set(wet)
let pools=0
for(const first of todo){
 pools++
 const q=[first]
 todo.delete(first)
 for(const i of q){
  assert.ok(reserve[i]&&heights[i]/4<tide(36))
  for(const j of [i-1,i+1,i-W,i+W]){
   if(!wet.has(j))assert.ok(heights[j]/4>tide(12),'Open lip at '+j)
   if(todo.delete(j))q.push(j)
  }
 }
}
for(const [x,z] of water)assert.equal(cape(x,z),undefined)
for(const [x,y,z] of grass)assert.equal(heights[idx(x,z)]/4,y)
assert.ok(added>0&&dunes>0&&pools>=8)
console.log({added,dunes,pools,water:wet.size,grass:grass.length})
