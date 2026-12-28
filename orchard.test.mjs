import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {readDay,readStore} from './orchard.js'
const {instance:{exports:{orchard_day,take_store}}}=await WebAssembly.instantiate(readFileSync('public/care.wasm'))
for(const [mode,name] of ['wait','offer','take'].entries()){
 for(const rule of [0,1,2]){
  const rows=execFileSync('target/debug/runneth-over',[name,...(rule===2?['--mentor']:rule?['--skilled']:[])],{encoding:'utf8'}).trim().split('\n').map(line=>JSON.parse(line))
  for(let day=1;day<=8;day++){
   const [ira,sol]=rows.filter(r=>r.day===day)
   assert.deepEqual(readDay(orchard_day,mode,day,rule),{lanterns:ira.lanterns,ira:ira.craft,sol:sol.craft,pantry:ira.pantry,thanks:ira.thanks,taught:rule===2&&mode===1&&day>=4})
  }
 }
}
assert.throws(()=>readDay(orchard_day,0,9,false),RangeError)
console.log('72 orchard snapshots match native output')
for(const enabled of [false,true]){
 const rows=execFileSync('target/debug/runneth-over',['take',...(enabled?['--local']:[])],{encoding:'utf8'}).trim().split('\n').map(line=>JSON.parse(line))
 let meals=0
 for(let day=1;day<=8;day++){
  const today=rows.filter(r=>r.day===day)
  const {resistance,pantry,reserve,local=0}=today[0]
  meals+=today.filter(r=>['eat','eat_local','forage'].includes(r.action)).length
  assert.deepEqual(readStore(take_store,day,enabled),{resistance,pantry,reserve,local,meals,stored:enabled&&day===6?8:0,eaten:enabled&&day===7?8:0})
 }
}
console.log('16 storage snapshots match Take runs')
