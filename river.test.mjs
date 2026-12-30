import assert from 'node:assert/strict'
import {landscape,height,heights,reserve,idx,W,sea,beds} from './terrain.js'
import {channelColors,reaches} from './watershed-land.js'
import {routes,position,freightDeck,deckTop} from './freight.js'
import {flumeX,flumeEnd,drainX,drainStart,drainEnd,flume} from './rice-flume.js'
import {islandStore} from './island-save.js'
import {cascade} from './irrigation.js'

// Search the final voxel map. Never jump a diagonal gap or climb a sill.
function downhill(start,lake=false){
 const seen=new Set([idx(...start)])
 for(const i of seen)for(const j of [i-1,i+1,i-W,i+W])
  if((channelColors.includes(reserve[j])||lake&&reserve[j]===0x329eba)&&heights[j]<=heights[i])seen.add(j)
 return seen
}
const juniper=downhill(reaches[0][0],true)
for(const k of [0,1,7])for(const point of landscape.flows[k])
 assert.ok(juniper.has(idx(...point)),'Disconnected Juniper branch '+point)
assert.equal(height(-35,0),0)
assert.equal(height(96,0),9.75)
const source=reaches[2][0],river=downhill(source)
assert.equal(height(...source),31.75)
for(const k of [2,3,4,5,6]){
 let last=Infinity,atSea=false
 const points=landscape.flows[k]
 for(const p of points){
  const y=height(...p)
  assert.ok(y<=last,'Uphill at '+p)
  if(y===sea)atSea=true
  else assert.ok(river.has(idx(...p)),'Detached channel '+p)
  last=y
 }
 assert.equal(atSea,k>=5)
 if(k<5)assert.ok(downhill(points[0]).has(idx(...points.at(-1))))
 console.log('Reach',k,points.length,'samples, end',last)
}
for(const r of routes()){
 let wet=0
 for(r.distance=0;r.distance<r.length;r.distance+=.05){
  const [x,z]=position(r)
  if(!river.has(idx(x,z)))continue
  assert.ok(freightDeck(x,z)&&height(x,z)<deckTop)
  wet++
 }
 assert.equal(wet>0,r.crop!=='Wheat')
 console.log(r.crop,wet,'wet samples on deck')
}
const water=flume().filter(p=>p.water)
assert.equal(beds[idx(water[0].x,water[0].z)],2)
for(let i=1;i<water.length;i++){
 const a=water[i-1],b=water[i]
 assert.ok(b.y<=a.y)
 for(const [axis,size] of [['x','w'],['y','h'],['z','d']])
  assert.ok(Math.abs(a[axis]-b[axis])<=(a[size]+b[size])/2+1e-8,'Flume gap '+axis+' '+i)
}
const lip=water.at(-1)
assert.equal(lip.x,flumeX)
assert.equal(lip.z,flumeEnd)
assert.equal(lip.y-lip.h/2,height(flumeX,flumeEnd))
assert.ok(downhill([flumeX,flumeEnd]).has(idx(...reaches[5][0])))
assert.ok(downhill(reaches[7][0]).has(idx(drainX,drainStart-1)))
const levels=new Set()
for(let z=drainStart;z<=drainEnd;z++){
 const y=height(drainX,z)
 assert.ok([0x63b7a0,0x72c6ad,...channelColors].includes(reserve[idx(drainX,z)]))
 if(z>drainStart)assert.ok(y<=height(drainX,z-1))
 levels.add(y)
}
assert.deepEqual([...levels],[3.5,3,2.5,2,1.5,1,.5,.25])
assert.ok(downhill([drainX,drainEnd]).has(idx(...reaches[4][5])))
assert.ok(downhill([drainX,drainEnd]).has(idx(...reaches[5][0])))
const model={ledger:8198,queue:[],pearBasket:[],industry:{cascade:cascade()}}
const old=structuredClone(model)
delete old.industry.cascade.returned
old.industry.cascade.spill=8
const store=islandStore({getItem:()=>JSON.stringify({format:1,date:1,state:old})},model,()=>true)
assert.equal(store.read('resume').state.industry.cascade.returned,0)
console.log('Seven tiers, river return and previous save passed')
