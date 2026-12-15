import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {readDay} from './orchard.js'
const {instance:{exports:{orchard_day}}}=await WebAssembly.instantiate(readFileSync('public/care.wasm'))
for(const [mode,name] of ['wait','offer','take'].entries()){
 for(const skilled of [false,true]){
  const rows=execFileSync('target/debug/god-mode',[name,...(skilled?['--skilled']:[])],{encoding:'utf8'}).trim().split('\n').map(line=>JSON.parse(line))
  for(let day=1;day<=8;day++){
   const [ira,sol]=rows.filter(r=>r.day===day)
   assert.deepEqual(readDay(orchard_day,mode,day,skilled),{lanterns:ira.lanterns,ira:ira.craft,sol:sol.craft,pantry:ira.pantry})
  }
 }
}
assert.throws(()=>readDay(orchard_day,0,9,false),RangeError)
console.log('48 orchard snapshots match native output')
