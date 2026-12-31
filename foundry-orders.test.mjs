import assert from 'node:assert/strict'
import {foundry,work} from './geology.js'
import {islandStore,slots} from './island-save.js'
import {orderBook,dispatch,receive,validBook} from './foundry-orders.js'
import {installStairs} from './stair-install.js'
import {throughFreight} from './parking-deck.js'
import {supportedRoad} from './supported-road.js'
import {switchbackWalk,startLeg} from './switchback-walk.js'
import {twoWay} from './two-way.js'

installStairs()
const fit=throughFreight(),route=switchbackWalk(fit,supportedRoad(fit)).route
const w=startLeg(route,1)
w.paused=true
w.d=route.refuge
const old={ledger:8198,queue:[],pearBasket:[],industry:{foundry:foundry()}}
const memory=new Map([[slots.resume,JSON.stringify({format:1,date:1,state:old})]])
const store=islandStore({getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},
 {...old,industry:{...old.industry,orders:orderBook()}},s=>validBook(s.industry.orders,s.industry.foundry))
let {orders:b,foundry:s}=store.read('resume').state.industry
assert.deepEqual(b,orderBook())
const save=()=>store.write('checkpoint',{...old,industry:{orders:b,foundry:s}})
const restore=()=>{({orders:b,foundry:s}=store.read('checkpoint').state.industry)}
assert.equal(dispatch(b,s),false)
for(let i=1;i<=3;i++){
 work(s,'mine',2)
 assert.equal(dispatch(b,s),true)
 assert.equal(dispatch(b,s),false)
 work(s,'trade')
 assert.equal(s.tin,0)
 let service=twoWay(fit,route)
 let first=0,receipts=0
 while(b.active){
  const p=service.step(w,.083)
  if(receive(b,s,p))receipts++
  assert.equal(receive(b,s,p),false)
  assert.ok(validBook(b,s))
  if(receipts===1&&!first){
   first=p.time
   assert.ok(p.upParked!==p.downParked)
   service.paused=true
   assert.equal(receive(b,s,service.step(w,10)),false)
   save();restore()
   service=twoWay(fit,route,b.elapsed)
   assert.deepEqual(service.step(w,0),p)
  }
  if(p.time===service.end)break
 }
 assert.equal(receipts,2)
 assert.equal(b.completed,i)
 assert.equal(s.tin,1)
 assert.equal(s.ore[2],0)
 save();restore()
 assert.equal(receive(b,s,service.step(w,1)),false)
 work(s,'mine',0);work(s,'mine',0);work(s,'cast')
 work(s,'mine',1);work(s,'smelt');work(s,'repair')
 assert.equal(s.sluices,i)
 assert.ok(validBook(b,s))
 console.log({order:i,first,both:service.end,sluices:s.sluices})
}
assert.equal(dispatch(b,s),false)
assert.equal(validBook({...b,active:true},s),false)
console.log('Three finite exchanges, reload between arrivals, duplicate guards and three repaired sluices passed')

// Old orders were held whenever the player left the road.
const legacy={...old,industry:{foundry:foundry(),orders:orderBook()}}
work(legacy.industry.foundry,'mine',2)
dispatch(legacy.industry.orders,legacy.industry.foundry)
delete legacy.industry.orders.paused
const previous=store.decode(JSON.stringify({format:1,date:1,state:legacy}))
assert.equal(previous.state.industry.orders.paused,true)
