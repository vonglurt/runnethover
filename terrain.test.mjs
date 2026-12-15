import {height,heights,trail,road,idx,W,H} from './terrain.js'
import {lots} from './districts.js'
import assert from 'node:assert/strict'
assert.equal(lots.length,80)
for(const {x,z} of lots)assert.equal(height(x,z),0)
for(const [x,,z] of trail)assert(road[idx(x,z)])
console.log(W,H,'summit',Math.max(...heights)/4,'road cells',road.reduce((a,b)=>a+b))
import {sculpt,undo,changes} from './terrain.js'
const initial=heights.slice()
assert.equal(sculpt(10,-3,1).length,0)
assert(sculpt(-50,-51,1).length>0)
assert(sculpt(-50,-51,-1).length>0)
assert.equal(changes(),2)
for(let i=0;i<road.length;i++)if(road[i])assert.equal(initial[i],heights[i])
undo();undo()
assert.deepEqual(heights,initial)
console.log('Terrain edit, protected cells and undo passed')
const small=sculpt(-50,-51,1,1).length
undo()
const large=sculpt(-50,-51,1,6).length
assert(large>small)
const count=sculpt(-50,-51,0,6).length
assert(count>0)
undo();undo()
assert.deepEqual(heights,initial)
console.log('Brush sizes and smoothing passed',small,large,count)

import {readFileSync} from 'node:fs'
import {reserve,sea} from './terrain.js'
const baseline=readFileSync(new URL('./docs/pearlight-heights.csv',import.meta.url),'utf8').trim().split(/[,\n]/).map(Number)
assert.equal(baseline.length,W*H)
let gain=0,loss=0,water=0
for(let i=0;i<W*H;i++){
 const z=Math.floor(i/W)-H/2
 if(z<55)assert.equal(heights[i],baseline[i]*4)
 if(heights[i]>4*sea&&baseline[i]===sea)gain++
 if(heights[i]===4*sea&&baseline[i]>sea)loss++
 if(reserve[i]&&heights[i]<0)water++
}
assert.equal(loss,0)
assert.ok(gain>0&&water>0)
for(let i=0;i<720;i++){
 const t=i*Math.PI/360
 for(const r of [23,24,25])assert.equal(height(-34+r*Math.cos(t)/.87,89+r*Math.sin(t)),0)
 for(const r of [15,16,17])assert.equal(height(34+10*Math.sign(Math.cos(t))+r*Math.cos(t),89+r*Math.sin(t)),0)
}
for(let x=-7;x<=8;x++)assert.equal(height(x,89),0)
for(let z=55;z<=89;z++)assert.equal(height(0,z),0)
assert.equal(sculpt(34,89,1,6).length,0)
assert.equal(sculpt(-34,89,1,6).length,0)
assert.equal(sculpt(0,78,-1,6).length,0)
console.log({gain,loss,water,unchanged:W*(H/2+55)})
