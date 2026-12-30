import assert from 'node:assert/strict'
import {landscape} from './terrain.js'
import {season,raining,advanceSeason,catchments} from './drainage.js'
import {beaconFlow,paddyLayout,dryPaddies,fillPaddies,tickPaddies,surface,validPaddies,unit,rim} from './paddies.js'
import {islandStore} from './island-save.js'
const fields=paddyLayout(landscape.rice)
assert.deepEqual(fields.map(f=>f.cells.length),[27,65,74,84,96,77,57])
for(const field of fields){
 for(const fraction of [0,.01,.25,.5,.75,1]){
  const volume=fraction*field.capacity
  const {depth,wet}=surface(field,volume)
  assert.ok(depth<=rim+1e-9)
  assert.equal(field.cells.filter(c=>c.floor<depth).length,wet)
  const water=field.cells.reduce((a,c)=>a+unit*Math.max(0,depth-c.floor),0)
  assert.ok(Math.abs(water-volume)<1e-10)
 }
}
const s=dryPaddies(),basins=catchments(),w=season()
fillPaddies(s,fields,0,fields[0].capacity+.1)
assert.ok(Math.abs(s.water[1]-.1)<1e-9)
assert.equal(s.water[2],0)
assert.equal(s.river,0)
fillPaddies(s,fields,0,12)
assert.ok(validPaddies(s,fields)&&s.river>0)
const full=structuredClone(s)
tickPaddies(s,fields,{running:false,ticks:1},false)
assert.deepEqual(s,full)
const plots=dryPaddies(),wet=()=>fields.reduce((sum,f,i)=>sum+surface(f,plots.water[i]).wet,0)
w.running=true
let peak=0
for(let t=1;t<=3600;t++){
 advanceSeason(w,basins)
 tickPaddies(plots,fields,w,raining(w))
 assert.ok(validPaddies(plots,fields))
 peak=Math.max(peak,wet())
 if([60,180,900,1080,3600].includes(t))console.log(t/60,wet(),plots.water.reduce((a,b)=>a+b).toFixed(3),plots.river.toFixed(3))
}
assert.equal(peak,480)
assert.ok(wet()>0&&wet()<peak&&plots.river>0)
assert.ok(Math.abs(plots.rain-480*unit*.117*2)<1e-9)
assert.equal(new Set(plots.water).size,7)
const old={ledger:8198,queue:[],pearBasket:[],drainage:{}}
const model={...old,drainage:{paddies:plots}}
let raw=JSON.stringify({format:1,date:1,state:old})
const store=islandStore({getItem:()=>raw,setItem:(_,v)=>raw=v},model,x=>validPaddies(x.drainage.paddies,fields))
const read=()=>store.read('resume').state.drainage.paddies
assert.deepEqual(read(),dryPaddies())
store.write('resume',model)
assert.deepEqual(read(),plots)
plots.water[0]=fields[0].capacity+1
assert.throws(()=>store.write('resume',model))
console.log('Shelf volumes, cascade, seasonal balance, old and new saves passed')
const intake=dryPaddies(),climate=season()
const split=rate=>beaconFlow(intake,climate,rate,1,fields)
assert.equal(split(1).branch,0)
intake.intake='open'
assert.deepEqual(split(.2),{branch:.05,falls:.2-.05})
assert.equal(split(1).branch,.085)
assert.equal(split(0).branch,0)
climate.ticks=1
assert.equal(split(1).branch,0)
climate.running=true
intake.intake='closed'
assert.equal(split(1).branch,0)
assert.ok(validPaddies(intake,fields))
