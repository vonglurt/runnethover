import assert from 'node:assert/strict'
import {field,flow,refill,stackStone,till,totals} from './runoff.js'
const s=field(),results=[]
function check(){
 const {soil,water,stones}=totals(s)
 assert.deepEqual([soil,water,stones],[924,120,3])
 if(s.stack===0)for(let z=0;z<7;z++)for(let x=0;x<5;x++)assert.equal(s.water[z*11+x],s.water[z*11+10-x])
 for(const a of [s.water,s.soil,s.rocks])assert(a.every(n=>Number.isInteger(n)&&n>=0))
}
till(s)
assert.equal(s.tilled,false)
for(let i=0;i<5;i++){
 if(i)stackStone(s)
 check()
 if(i===4){till(s);till(s);assert(s.tilled);check()}
 for(let j=0;j<40;j++){
  flow(s);check()
  const copy=structuredClone(s)
  stackStone(s);till(s)
  assert.deepEqual(s,copy)
 }
 results.push(totals(s))
 refill(s);check()
}
assert(results[3].bed>results[0].bed)
assert(results[4].center>results[3].center&&results[4].bed<results[3].bed)
console.log(results)
