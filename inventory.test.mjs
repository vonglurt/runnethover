import assert from 'node:assert/strict'
import {inventory} from './inventory.js'
import {foundry,work} from './geology.js'
import {orderBook,dispatch,receive} from './foundry-orders.js'
import {routes,step} from './freight.js'
const s=foundry(),b=orderBook(),lines=routes()
const view=live=>inventory({foundry:s,orders:b},lines,live)
assert.equal(view().left,13)
work(s,'pack',0)
assert.equal(view().ore[0].pack,1)
work(s,'unload')
assert.equal(view().ore[0].held,1)
work(s,'mine',2)
assert.equal(view().left,11)
assert.ok(dispatch(b,s))
assert.equal(view().ore[2].held,0)
assert.equal(view().status,'On hold')
assert.deepEqual(view({up:50,down:60}).wagons.map(w=>w.progress),[50,60])
receive(b,s,{time:27,upParked:true})
assert.deepEqual(view().wagons.map(w=>w.load),['Empty','1 lot'])
receive(b,s,{time:36,upParked:true,downParked:true})
assert.equal(view().tin,1)
assert.equal(view().completed,1)
assert.ok(view().wagons.every(w=>!w.loaded))
const ira=lines[0]
ira.active=true
step(ira,1,()=>false)
ira.active=false
assert.equal(view().farms[0].load,'1 crate')
assert.equal(view().farms[0].state,'Paused')
ira.active=true
step(ira,7,()=>false)
assert.equal(view().farms[0].state,'Depot full')
step(ira,.1,()=>true)
assert.equal(view().farms[0].load,'Empty')
console.log('Mine, receipt and cart inventories passed')
