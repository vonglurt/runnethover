import {northRows} from './grid.js'
import {freightDeck,depotX,fields,routes,position} from './freight.js'
import {cityShift,crest,saddle} from './divide.js'
import {height,heights,pads,surface,caldera,setLakeStorage,lakeLevel,trail,road,idx,W,H} from './terrain.js'
import {lots,civic} from './districts.js'
import assert from 'node:assert/strict'
assert.equal(lots.length,80)
for(const [i,{x,z}] of lots.entries())assert.equal(height(x,z),pads[i].level)
assert.ok(height(62+cityShift,-14)>height(62+cityShift,11)+5)
assert.equal(height(depotX,20),0)
for(const [,x,z] of civic.slice(0,6))assert.ok(height(x,z)>0)
for(const route of routes())for(let d=0;d<=route.length;d+=.25){
 route.distance=d
 const [x,z]=position(route)
 if(freightDeck(x,z))assert.ok(height(x,z)<=0,route.crop+' deck obstructed at '+d)
 else assert.equal(height(x,z),0,route.crop+' at '+d)
}
for(const [,x] of fields)for(let u=x-14;u<=x+14;u++)for(let z=30;z<=48;z++)assert.equal(height(u,z),0)
for(let z=-60;z<=80;z++)assert.ok(height(crest(z),z)>=4,'Spine at '+z)
assert.ok(height(37,saddle(37))<6)
assert.ok(height(-20,20)<height(-10,20))
for(const [x,,z] of trail)assert(road[idx(x,z)])
console.log(W,H,'summit',Math.max(...heights)/4,'road cells',road.reduce((a,b)=>a+b))
import {sculpt,undo,changes} from './terrain.js'
const initial=heights.slice()
assert.equal(sculpt(10,-3,1).length,0)
assert(sculpt(0,-55,1).length>0)
assert(sculpt(0,-55,-1).length>0)
assert.equal(changes(),2)
for(let i=0;i<road.length;i++)if(road[i])assert.equal(initial[i],heights[i])
undo();undo()
assert.deepEqual(heights,initial)
console.log('Terrain edit, protected cells and undo passed')
const small=sculpt(0,-55,1,1).length
undo()
const large=sculpt(0,-55,1,6).length
assert(large>small)
const count=sculpt(0,-55,0,6).length
assert(count>0)
undo();undo()
assert.deepEqual(heights,initial)
console.log('Brush sizes and smoothing passed',small,large,count)

import {readFileSync} from 'node:fs'
import {reserve,sea,shaped} from './terrain.js'
const baseline=readFileSync(new URL('./docs/caldera-keep-heights.csv',import.meta.url),'utf8').trim().split(/[,\n]/).map(Number)
assert.equal(baseline.length,W*272) // archived survey ends at z=135
// The watershed reshaped much of the surveyed window on purpose. Attribute
// every difference: a cell matches the 8f84d90 survey, was changed by
// shapeLand, or lost one of the seven oval paddy mounds retired in ea6a3b7.
const retired=(x,z)=>[0,1,2,3,4,5,6].some(j=>Math.hypot((x+59.5-j*1.5)/(12.5-j*.5),(z+10.5-j*4.25)/3)<1)
let unchanged=0,reshaped=0,cleared=0,gain=0,loss=0,water=0
for(let i=0;i<W*H;i++){
 const z=Math.floor(i/W)-northRows
 const x=i%W-W/2
 if(z>=-27&&z<55&&x<10&&!(x< -90&&z<0)&&!(x>=-30&&z>=12)&&!(x< -54&&z>=20)&&(Math.hypot(x+.5+50,z+.5+57)>49||z> -9)){
  if(heights[i]===baseline[i]*4)unchanged++
  else if(shaped[i])reshaped++
  else{
   assert.ok(retired(x,z)&&heights[i]<baseline[i]*4,'Unattributed height change at '+x+','+z)
   cleared++
  }
 }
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
// Measured in experiment 89 as 3397, 2500 and 11. Experiment 90 held the
// foothill off the Old town seat, which returned 380 cells to the survey.
// Moving the terraces west exposes another 313 retired mound cells.
// House lots stay off the reshaped ground.
assert.deepEqual([unchanged,reshaped,cleared],[3714,1870,324])
for(const {x,z} of lots)assert.equal(shaped[idx(x,z)],0)
console.log({gain,loss,water,unchanged,reshaped,cleared})

import {sites,foundry,work} from './geology.js'
import {outcrops,beds} from './terrain.js'
assert.ok(height(-50,-33)-height(-50,-57)>10)
assert.equal(trail.length,2521)
for(const [x,y,z] of trail)assert.ok(Math.abs(height(x,z)-y)<1)
for(const s of sites)assert.equal(outcrops.get(idx(s.x,s.z)),s.rock)
const levels=new Set()
beds.forEach((v,i)=>{
 if(v===2){
  assert.equal(road[i],0)
  levels.add(heights[i]/4)
 }
})
assert.deepEqual(levels,new Set([4.5,10.5,16.5]))
const stock=foundry()
for(const a of ['trade','cast','smelt','repair'])work(stock,a)
assert.deepEqual(stock,foundry())
for(let i=0;i<3;i++)for(let n=0;n<10;n++)work(stock,'mine',i)
assert.deepEqual(stock.ore,[6,4,3])
for(let n=0;n<3;n++)for(const a of ['trade','cast','smelt','repair'])work(stock,a)
assert.equal(stock.sluices,3)
assert.deepEqual(stock.ore,[0,1,0])
assert.equal(stock.bronze+stock.tin+stock.iron,0)
console.log('Caldera, road grades, rice levels, hosts and finite stocks passed')

import {rivers,channel,watershed,weatherStep} from './highlands.js'
assert.equal(sculpt(-50,-51,1,6).length,0)
for(const stored of [0,1,2,3,4,2,0]){
 setLakeStorage(stored)
 const level=lakeLevel-1+stored/4
 assert.equal(surface(-50,-57),level)
 for(const i of caldera){
  const y=surface(i%W-W/2,Math.floor(i/W)-northRows)
  assert.equal(y,Math.max(level,heights[i]/4))
  assert.ok(y<=lakeLevel)
 }
}
assert.ok(caldera.size>1000)
for(const i of caldera){
 assert.ok(!road[i]&&!reserve[i]&&heights[i]<4*lakeLevel)
 for(const j of [i-1,i+1,i-W,i+W])assert.ok(caldera.has(j)||heights[j]>=4*lakeLevel)
}
const footprint=heights.slice(0,(northRows-26)*W).filter(h=>h>=60).length
// Measured with the same threshold and bounds on ff7ece0.
assert.ok(Math.abs(footprint/5211-4)<.1)
for(const r of rivers){
 const dir=Math.sign(r.end-r.head)
 let prev=Infinity,previousRow
 for(let z=r.head+dir*.5;dir*(r.end-z)>0;z+=dir){
  const p=channel(r,z),h=height(p.x,z)
  assert.ok(h<=prev&&Math.abs(h-p.y)<=.125)
  const row=new Set()
  for(let x=Math.floor(p.x-p.width);x<=p.x+p.width;x++){
   if(reserve[idx(x,z)]===0x329eba)row.add(x)
  }
  if(previousRow)assert.ok([...row].some(x=>previousRow.has(x)))
  previousRow=row
  prev=h
 }
 assert.equal(prev,sea)
}
const w=watershed(height)
for(let i=0;i<1200;i++)weatherStep(w,.1)
const [west,east,north]=w.basins
const south=(west.total+east.total)/(west.total+east.total+north.total)
assert.ok(south>.5&&south<1)
w.mode='Clear'
const before=west.out
for(let i=0;i<60;i++)weatherStep(w,.1)
assert.ok(west.out>0&&west.out<before)
for(const b of w.basins)assert.ok(Math.abs(b.input-b.total-b.storage)<1e-8)
console.log({footprint,south,lake:caldera.size})
