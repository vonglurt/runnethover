import assert from 'node:assert/strict'
import {cascade,release,harvest} from './irrigation.js'
function check(c){
 assert.equal(c.inflow,c.spill+c.used+c.water.reduce((a,b)=>a+b))
 assert.ok(c.water.every(n=>n>=0&&n<=3))
}
for(let gates=0;gates<=3;gates++){
 const c=cascade()
 for(let n=0;n<3;n++){release(c,gates);check(c)}
 assert.equal(c.spill,12-3*gates)
}
const a=cascade(),b=cascade()
b.closed=true
for(const expected of [[3,1,0],[3,3,2],[3,3,3]]){
 release(a,3);release(b,3)
 assert.deepEqual(a.water,expected)
 assert.deepEqual(b.water,[3,0,0])
 check(a);check(b)
}
assert.equal(a.spill,3)
assert.equal(b.spill,9)
b.closed=false
release(b,3)
assert.deepEqual(b.water,[3,3,1])
check(b)
const meals=[]
harvest(a,name=>meals.length<1&&meals.push(name))
assert.deepEqual(a.water,[0,3,3])
check(a)
harvest(a,name=>meals.push(name))
harvest(a,name=>meals.push(name))
assert.deepEqual(meals,['Upper','Middle','Lower'])
check(a)
console.log('Open and blocked water budgets, reopening and partial harvest passed')
