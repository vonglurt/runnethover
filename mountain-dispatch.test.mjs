import assert from 'node:assert/strict'
import {crossing,dispatchTrial} from './mountain-dispatch.js'
const gate=crossing()
assert.ok(gate.request('walker'))
for(let i=0;i<600;i++){
 assert.ok(!gate.request(0))
 assert.ok(!gate.request(1))
 gate.leave(1)
}
gate.leave('walker')
assert.ok(!gate.request(1))
assert.ok(gate.request(0))
gate.leave(0)
assert.ok(gate.request(1))
let trials=0,nearest=Infinity,longest=0
for(const from of ['iron','quartz'])for(const action of ['walk','pause','reverse']){
 const timed=dispatchTrial(from,action,false)
 assert.equal(timed.contacts>0,action!=='walk')
 for(const arrival of [0,.05,.1,1,2,4,7,10,12]){
  const t=dispatchTrial(from,action,true,arrival)
  assert.ok(t.done)
  assert.deepEqual(t.order,[0,1,2])
  assert.equal(t.contacts,0)
  assert.equal(t.exit===from,action==='reverse')
  assert.ok(t.nearest>=2.6)
  nearest=Math.min(nearest,t.nearest)
  longest=Math.max(longest,...t.wait)
  trials++
 }
}
console.log({trials,nearest,longest})
