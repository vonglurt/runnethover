import {depotX,routes,position,step} from './freight.js'
import assert from 'node:assert/strict'
for(const r of routes()){
 const tick=(n,ok)=>{for(let i=0;i<n;i++)step(r,1/60,()=>ok)}
 tick(50,true);assert.equal(r.distance,0)
 r.active=true;tick(60,true);assert.equal(r.stock,2)
 const here=position(r);r.active=false;tick(120,true);assert.deepEqual(position(r),here)
 r.active=true;tick(1000,false);assert.deepEqual(position(r),[depotX,20]);assert.equal(r.load,1)
 tick(1,true);assert.equal(r.delivered,1);assert.equal(r.load,0)
 tick(2400,true);assert(r.delivered>=2);assert(r.stock>=0&&r.stock<=6)
 console.log(r.crop,'passed pause, full store, delivery and repeat')
}
