import {homes,mealRequest} from './village.js'
import assert from 'node:assert/strict'
for(const {x,z,yaw,r,w,d,name} of homes){
 const dx=Math.sin(yaw),dz=Math.cos(yaw)
 assert(Math.hypot(x+dx*r-10,z+dz*r+3)<1e-8)
 for(let i=0;i<=100;i++){
  const X=4+4.25*i/100-x,Z=-3-z
  assert(Math.abs(X*dz-Z*dx)>w/2+.52||Math.abs(X*dx+Z*dz)>d/2+.52)
 }
 console.log(name,'faces well, approach clear')
}

// Old town was drawn on the datum. Experiment 90 holds the foothill and the
// river banks off a level seat so every base meets its ground.
import {height,reserve,idx} from './terrain.js'
import {channelColors,seat,seatDistance} from './watershed-land.js'
const wet=(x,z)=>channelColors.includes(reserve[idx(x,z)])
const well=[10,-3],step=.25
const disk=(r,f)=>{for(let u=-r;u<=r;u+=step)for(let v=-r;v<=r;v+=step)if(Math.hypot(u,v)<=r)f(well[0]+u,well[1]+v)}
const channel=[]
for(let z=-30;z<=20;z++)for(let x=0;x<=30;x++)if(wet(x+.5,z+.5))channel.push([x+.5,z+.5])
assert.ok(channel.length>100)
let bank=Infinity
for(const {name,x,z,yaw,r,w,d} of homes){
 const c=Math.cos(yaw),s=Math.sin(yaw)
 let off=0,gap=Infinity
 // The grass apron under each house is the widest part of its base.
 for(let u=-(w+.5)/2;u<=(w+.5)/2+1e-9;u+=step)for(let v=-(d+.52)/2;v<=(d+.52)/2+1e-9;v+=step){
  const X=x+u*c+v*s,Z=z-u*s+v*c,y=height(X,Z)
  assert.ok(!wet(X,Z),name+' stands in the river')
  assert.ok(y===0,name+' base is '+y+' from its ground')
  off+=y!==0
  for(const [a,b] of channel)gap=Math.min(gap,Math.hypot(X-a,Z-b)-Math.SQRT1_2)
 }
 // The stepping stones run from the porch toward the ring around the well.
 for(let v=d/2+.7;v<=r-1.38;v+=step)assert.equal(height(x+v*s,z+v*c),0,name+' walk is buried')
 bank=Math.min(bank,gap)
 console.log(name,'base samples off datum',off,'· river',gap.toFixed(2))
}
// Measured 0.57 at the Boathouse, the house nearest the river.
assert.ok(bank>=.5)
let ring=0
disk(8.65,(x,z)=>{assert.equal(height(x,z),0);assert.ok(!wet(x,z));ring++})
// The outer green may meet the foot of the old eastern hill, never water.
disk(9.6,(x,z)=>{assert.ok(!wet(x,z));assert.ok(height(x,z)>=0&&height(x,z)<=.75)})
// Painted paths lie 0.0165 above the datum, so any rise buries them.
const painted=[[-10,0,-11,-6],[-10,0,-5,3],[-5,3,1,2],[1,2,4,-3],[1,2,8,7],[8,7,12,8],[-11,-6,-3,-4],[-3,-4,1,2],[10,-3,10,4],[10,4,8,7]]
let paint=0
for(const [x,z,X,Z] of painted)for(let t=0;t<=1;t+=.01){
 for(const side of [-.7,0,.7]){
  const n=Math.hypot(X-x,Z-z),u=x+(X-x)*t-side*(Z-z)/n,v=z+(Z-z)*t+side*(X-x)/n
  assert.equal(height(u,v),0,'Path buried at '+u.toFixed(1)+','+v.toFixed(1));paint++
 }
}
for(let x=4;x<=8.25;x+=.05)assert.equal(height(x,-3),0)
// The fish pond rim, sand included, stays level and out of the river.
import {shoreline} from './swimming.js'
let pondGap=Infinity
for(let i=0;i<720;i++){
 const [x,z]=shoreline(i*Math.PI/360)
 for(const scale of [.5,.89,1,1.11]){
  const X=12+scale*x,Z=11+scale*z
  assert.ok(height(X,Z)===0&&!wet(X,Z),'Pond rim at '+X.toFixed(1)+','+Z.toFixed(1))
  if(scale===1.11)for(const [a,b] of channel)pondGap=Math.min(pondGap,Math.hypot(X-a,Z-b)-Math.SQRT1_2)
 }
}
// Measured 0.53 on the east shore.
assert.ok(pondGap>=.5)
console.log('Fish pond to river',pondGap.toFixed(2))
// The seat ends before the foothill: level inside, rising beyond the blend.
assert.ok(seatDistance(...well)<0&&seatDistance(10,-3-seat.radius-seat.blend)>=seat.blend-.5)
assert.ok(height(10,-26)>=2)
console.log('Old town seat',{ring,paint,riverBank:+bank.toFixed(2)})

import {pads,villagePads,heights,foundationCells} from './terrain.js'
for(const p of [...pads,...villagePads]){
 for(const i of foundationCells(p)){
  const y=heights[i]/4
  assert.ok(y<=p.level&&y>=p.level-p.depth,'Unsupported or buried foundation at '+i)
  assert.ok(!channelColors.includes(reserve[i]))
 }
}
let ridge=0
for(let x=-14;x<16;x++)for(let z=14;z<28;z++)ridge=Math.max(ridge,height(x,z))
assert.ok(Math.abs(ridge-13.75/3)<=.25)
console.log('Supported pads',pads.length+villagePads.length,'bean ridge peak',ridge)
let spur=0
for(let x=22;x<48;x++)for(let z=16;z<=30;z++)spur=Math.max(spur,height(x,z))
assert.ok(spur>=14&&spur<=16)
console.log('Eastern bean spur peak',spur)
// Each pantry slot covers at most one outstanding request, even if plated.
for(let served=0;served<homes.length;served++)for(let n=0;n<=12;n++){
 const queue=Array.from({length:n},(_,i)=>({source:'Meal '+i}))
 for(const stage of n?[0,1,2]:[0]){
  const rows=homes.map((_,i)=>mealRequest(i,served,queue,stage))
  assert.equal(rows.filter(r=>r.basket==='away').length,served)
  assert.equal(rows.filter(r=>r.basket==='empty').length,Math.max(0,homes.length-served-n))
  assert.deepEqual(rows.filter(r=>r.basket==='full').map(r=>r.source),queue.slice(0,homes.length-served).map(m=>m.source))
  assert.equal(rows[served].status,n?['Reserved next','Preparing','Plated'][stage]:'Needs food')
 }
}
console.log('Door baskets match pantry reservations across all five homes')

import {growers} from './gardens.js'
import {routes} from './freight.js'
const sources=[
 ...growers.map(([name,crop])=>['East Crofts · '+name+' · '+crop,crop]),
 ...routes().map(({crop,worker})=>[crop+' field · '+worker+' → Depot',crop]),
 ['Orchard · Tree 6 · Pear #1','Pear'],['Caldera · 3 terrace · Rice','Rice'],
 ['Fish farm · Fish','Fish'],['Cloudwater · Fresh fish','Fish'],
 ['Pine ranch · Fern → River beach','Parcel'],['Legacy meal','Parcel']
]
for(const [source,food] of sources){
 const queue=[{source},{source:'Fish farm · Fish'}]
 for(const stage of [0,1,2]){
  assert.equal(mealRequest(0,0,queue,stage).food,food)
  assert.equal(mealRequest(1,0,queue,stage).food,'Fish')
 }
 queue.shift()
 assert.equal(mealRequest(0,1,queue,0).food,undefined)
 assert.equal(mealRequest(1,1,queue,0).food,'Fish')
 assert.equal(mealRequest(2,1,queue,0).food,undefined)
}
console.log(sources.length,'pantry labels checked through plating and service')
