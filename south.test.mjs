import assert from 'node:assert/strict'
import {H,W,height,idx,sea,southern} from './terrain.js'
import {stream} from './south.js'
import {ranchLength,ranchStop,position,advanceRide,hoof} from './riding.js'
import {profiles,practiceDelivery,residentName} from './delivery-skills.js'
import {islandStore,slots} from './island-save.js'
assert.equal(H,300)
assert.equal(idx(0,0),136*W+W/2)
assert.ok(southern.forest.length>40)
for(let x=-48;x<48;x++)assert.ok(height(x,134)-height(x,133)<=.75)
let last=Infinity
for(let z=136;z<=163;z++){
 const h=height(stream(z+.5),z)
 assert.ok(h<=last,'Channel rose at '+z)
 last=h
}
assert.equal(last,sea)
assert.ok(Math.abs(position({ranch:true,d:ranchStop,dir:1}).z-139)<.1)
for(const dir of [-1,1])for(const speed of [1.65,4.6]){
 const ride={ranch:true,d:dir>0?0:ranchLength,dir,speed}
 for(let n=0;n<5000&&ride.speed;n++){
  advanceRide(ride,1/60)
  const p=position(ride)
  assert.equal(height(p.x,p.z),0)
  for(const side of [-1,1])for(const front of [-1,1]){
   const h=hoof(ride,side,front)
   if(h.planted)assert.equal(height(h.x,h.z),0,'Hoof off trail at '+h.x+','+h.z)
  }
 }
 assert.equal(ride.speed,0)
 assert.equal(ride.d,dir>0?ranchLength:0)
}
const roster=profiles()
assert.equal(new Set(roster.map((_,i)=>residentName(i))).size,160)
practiceDelivery(roster,0,0,0)
assert.deepEqual(roster[0].xp,[2,0,0])
assert.deepEqual(roster[3].xp,[0,0,0])
roster[0].job=1
practiceDelivery(roster,1,0,0)
assert.deepEqual(roster[0].xp,[2,1,0])
roster[0].favorite=1
practiceDelivery(roster,1,1,0)
assert.deepEqual(roster[0].xp,[2,3,0])
const old={ledger:8198,queue:[],pearBasket:[],carts:[3,0,0].map(delivered=>({delivered}))}
const memory=new Map([[slots.resume,JSON.stringify({format:1,date:1,state:old})]])
const model={...old,roster,selected:0,lesson:2}
const store=islandStore({getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},model,()=>true)
const migrated=store.read('resume').state
assert.equal(migrated.roster[0].xp[0],3)
assert.equal(migrated.lesson,0)
store.write('checkpoint',model)
assert.deepEqual(store.read('checkpoint').state,model)
console.log('North origin, ridge seam, channel, 4 rides, 160 profiles, v1 migration and checkpoint passed')
