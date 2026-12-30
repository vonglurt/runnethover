import assert from 'node:assert/strict'
import {advanceSeason,catchments,pulse,season,toggleTank} from './drainage.js'
import {rates} from './spring.js'
import {islandStore} from './island-save.js'
const basins=catchments(),tank=basins[0].tank,s=tank.spring,w=season()
w.running=true
let peak=0,peakTick=0
for(let tick=1;tick<=3600;tick++){
 advanceSeason(w,basins)
 assert.ok(Math.abs(s.ground+s.river+s.sea-tank.overflow)<1e-9)
 const {source,mouth}=rates(s)
 if(mouth>peak){peak=mouth;peakTick=tick}
 if([1,901,1800,3600].includes(tick))console.log(tick,source,mouth)
}
console.log({peak,peakTick,overflow:tank.overflow})
assert.ok(peakTick>901&&peakTick<1800)
assert.ok(rates(s).mouth>0&&rates(s).mouth<peak/2)
assert.equal(tank.water,6)
w.running=false
const paused=structuredClone(s)
advanceSeason(w,basins)
assert.deepEqual(s,paused)
const linked=catchments()
toggleTank(linked[0].tank)
pulse(linked,-1)
assert.equal(linked[0].tank.spring.ground,0)
pulse(linked,-1)
advanceSeason(season(),linked)
assert.ok(linked[0].tank.spring.river>0)
const model={ledger:8198,queue:[],pearBasket:[],drainage:{basins:[{tank}]}}
const old=structuredClone(model)
delete old.drainage.basins[0].tank.spring
let raw=JSON.stringify({format:1,date:1,state:old})
const store=islandStore({getItem:()=>raw,setItem:(_,v)=>raw=v},model,()=>true)
const read=()=>store.read('resume').state.drainage.basins[0].tank.spring
assert.deepEqual(read(),{ground:0,river:0,sea:tank.overflow})
store.write('resume',model)
assert.deepEqual(read(),paused)
