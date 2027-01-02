import assert from 'node:assert/strict'
import {trial} from './lane-yield.js'
import {coatWidth} from './street-walk.js'
import {civic} from './districts.js'
// Five rings and either lane. FULL=1 runs six cart positions and three
// lengths of stay, 180 schedules per rule. The default runs 40.
// Positions are sampled every step. Allow for closing motion in between.
const full=!!process.env.FULL,expected=full?180:40
const between=2.3/60
const policies=['barge','wait',1,4,8,Infinity]
const rows=policies.map(policy=>({policy,trials:0,recovered:0,nearest:Infinity,longest:0,delay:0,queue:0,recovery:0,clashes:0}))
for(let district=0;district<5;district++)for(const side of [1,-1])for(let k=0;k<6;k+=full?1:3)for(const length of full?[30,60,120]:[30,120]){
 const at=k*Math.PI/3+.4*district
 policies.forEach((policy,i)=>{
  const r=trial({district,side,at,length,policy}),row=rows[i]
  row.trials++
  row.recovered+=r.recovered!==null
  row.nearest=Math.min(row.nearest,r.nearest)
  row.longest=Math.max(row.longest,r.longest)
  row.delay+=r.delay
  row.queue=Math.max(row.queue,r.queue)
  row.recovery=Math.max(row.recovery,r.recovered??Infinity)
  row.clashes+=r.nearest<coatWidth
 })
}
for(const row of rows){
 row.delay=+(row.delay/row.trials).toFixed(2)
 for(const k of ['nearest','longest','recovery'])row[k]=+row[k].toFixed(2)
 console.log(JSON.stringify({...row,policy:row.policy===Infinity?'unlimited':row.policy}))
 assert.equal(row.trials,expected)
 // Everyone regains the timetable, so the closed-form walk holds again.
 assert.equal(row.recovered,row.trials)
 if(row.policy==='barge')continue
 assert.equal(row.clashes,0)
 assert.ok(row.nearest-between>coatWidth+.05,row.policy+' came within '+row.nearest)
}
// Without a rule, walkers meet head-on in the open lane.
assert.ok(rows[0].clashes>rows[0].trials/2)
// Taking turns beats waiting for the cart to leave.
const byName=name=>rows.find(r=>r.policy===name)
assert.ok(byName(4).longest<byName('wait').longest/2)
assert.ok(byName(4).delay<byName('wait').delay)
console.log(civic.slice(0,5).map(c=>c[0]).join(', ')+' · '+expected+' schedules per rule')
