import assert from 'node:assert/strict'
import {advanceSeason,catchments,raining,season} from './drainage.js'
import {gardenState,gardenStep,gardener,validGardens,growers,lanes} from './gardens.js'
import {islandStore} from './island-save.js'
import {height} from './terrain.js'
const base={ledger:0,queue:[],pearBasket:[]}
const store=islandStore({}, {...base,gardens:gardenState()},s=>validGardens(s.gardens))
const load=state=>store.decode(JSON.stringify({format:1,date:1,state})).state.gardens
let g=load(base),room=0,buried=0
const deliveries=[],w=season(),basins=catchments()
const step=()=>{
 advanceSeason(w,basins)
 gardenStep(g,w,raining(w),name=>{
  if(!room)return false
  deliveries.push(name);room--;return true
 })
 assert.ok(validGardens(g))
 if(g.carrier>=0){
  const p=gardener(g,g.carrier)
  buried=Math.max(buried,height(p.x,p.z)-p.y)
 }
}
g.active=w.running=true
for(let i=0;i<1080;i++)step()
assert.ok(g.plots.every(p=>p.rain===360&&!p.ready))
for(let i=0;i<1000;i++)step()
assert.equal(g.d,lanes[0].length)
assert.equal(g.returning,false)
const saved=structuredClone(g)
g=load({...base,gardens:g})
w.running=false
room=1
for(let i=0;i<400;i++)step()
assert.deepEqual(saved,g)
w.running=true
step()
assert.equal(deliveries.length,1)
g=load({...base,gardens:g})
for(let i=0;i<1400;i++)step()
assert.equal(deliveries.length,1)
room=4
for(let i=0;i<9000;i++)step()
assert.equal(deliveries.length,5)
growers.forEach(([name,crop],i)=>assert.equal(deliveries[i],'East Crofts · '+name+' · '+crop))
console.log(deliveries,{buried})
assert.equal(buried,0)

// Legacy mid-trip saves kept the cursor at the departing household.
import {prioritize} from './gardens.js'
const prior=gardenState()
delete prior.priority
prior.active=true
prior.carrier=0
prior.d=2
for(const p of prior.plots)Object.assign(p,{rain:360,ready:true})
g=load({...base,gardens:prior})
assert.equal(g.next,1)
assert.equal(g.priority,-1)
assert.ok(!prioritize(g,0)&&!prioritize(g,5))
assert.ok(prioritize(g,2)&&prioritize(g,-1))
assert.equal(g.priority,-1)
assert.ok(prioritize(g,3))
room=0
deliveries.length=0
for(let j=0;j<500;j++)step()
assert.equal(g.d,lanes[0].length)
assert.ok(prioritize(g,4))
g=load({...base,gardens:g})
assert.equal(g.carrier,0)
assert.equal(g.priority,4)
room=5
for(let j=0;j<9000&&deliveries.length<5;j++)step()
assert.deepEqual(deliveries.map(source=>source.split(' · ')[1]),['Mira','Lin','Otis','Bea','Kit'])
assert.equal(g.priority,-1)
assert.ok(!prioritize(g,g.carrier))
console.log('Mid-trip priority, replacement, cancellation, reload and rotation passed')
