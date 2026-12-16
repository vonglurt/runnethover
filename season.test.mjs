import assert from 'node:assert/strict'
import {catchments,pulse,toggleTank,season,advanceSeason,rainStatus} from './drainage.js'
import {routes,fleetStep} from './freight.js'
function trial(mode,paired=false){
 const basins=catchments(),s=season(),tank=basins[0].tank
 if(paired)toggleTank(tank)
 const lines=routes(),beans=lines[1]
 beans.active=beans.irrigated=true
 s.running=mode==='seasonal'
 const missed=[]
 for(let i=0;i<120*60;i++){
  if(mode==='manual'&&i%1800===0)pulse(basins,-1)
  advanceSeason(s,basins)
  const before=beans.clock,used=tank.used
  fleetStep(lines,1/60,()=>true,tank)
  if(beans.clock<before&&beans.stock<6&&tank.used===used)missed.push(Math.round(i/60))
  assert.equal(tank.water+tank.used+tank.overflow,basins[0].spill)
 }
 const result={delivered:beans.delivered,input:basins[0].input,...tank,missed}
 console.log(mode,result)
 return result
}
const dry=trial('dry'),manual=trial('manual'),wet=trial('seasonal')
assert.equal(dry.delivered,3)
assert.equal(wet.input,manual.input)
assert.equal(wet.input,48)
assert.ok(wet.overflow>manual.overflow)
const s=season(),bs=catchments()
s.running=true
for(let i=0;i<900;i++)advanceSeason(s,bs)
assert.equal(s.storms,1)
s.running=false
for(let i=0;i<900;i++)advanceSeason(s,bs)
assert.equal(s.ticks,900)
s.running=true
advanceSeason(s,bs)
assert.match(rainStatus(s),/Dry season/)
assert.equal(s.storms,2)

assert.deepEqual(wet.missed,[50,60,110,120])
assert.deepEqual(manual.missed,[])
assert.equal(wet.delivered,8)
assert.equal(manual.delivered,8)
assert.deepEqual([wet.water,wet.used,wet.overflow],[0,16,27])
assert.deepEqual([manual.water,manual.used,manual.overflow],[2,22,19])
const tank={water:6,used:0},lines=routes()
lines[1].irrigated=true
lines[1].stock=0
for(let i=0;i<2401;i++)fleetStep(lines,1/60,()=>true,tank)
assert.equal(lines[1].stock,3)
assert.equal(tank.water,0)
console.log('A full tank covers three ten-second refills and misses the fourth')

const pair=trial('seasonal',true)
const test=catchments(),store=test[0].tank
toggleTank(store)
pulse(test,-1)
assert.equal(store.water,7)
toggleTank(store)
assert.equal(store.capacity,12)
pulse(test,-1)
assert.deepEqual([store.water,store.overflow],[12,7])
store.water=6
store.used=6
toggleTank(store)
assert.deepEqual([store.capacity,store.water,store.overflow],[6,6,7])
assert.deepEqual(pair.missed,[])
assert.equal(pair.delivered,wet.delivered)
assert.equal(pair.input,wet.input)
assert.deepEqual([pair.water,pair.used,pair.overflow],[4,22,17])
