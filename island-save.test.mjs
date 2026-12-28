import assert from 'node:assert/strict'
import {islandStore,slots} from './island-save.js'
import {heights,sculpt,undo,changes,terrainStrokes} from './terrain.js'
import {careLog} from './care.js'
import {stableState,validHorse} from './stable.js'

const memory=new Map()
const storage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)}
const care=careLog()
const model={ledger:8198,queue:[],pearBasket:[],strokes:[],horse:stableState(),care:care.snapshot()}
const store=islandStore(storage,structuredClone(model),s=>validHorse(s.horse))
assert.equal(store.read('checkpoint'),null)
const original=heights.slice()
sculpt(0,-55,1,3)
sculpt(1,-55,0,6)
sculpt(-2,-54,-1,1)
const edited=heights.slice(),history=terrainStrokes()
assert.equal(history.length,3)
care.begin();care.step();care.open('Potter','Player',true)
const state={...model,strokes:history,care:care.snapshot(),horse:{...stableState(),bond:3,phase:'Ready'}}
store.write('checkpoint',state)
store.write('resume',model)
while(changes())undo()
assert.deepEqual(heights,original)
const loaded=store.read('checkpoint').state
assert.equal(loaded.horse.phase,'Ready')
assert.equal(store.read('resume').state.horse.phase,'Meet')
for(const stroke of loaded.strokes)sculpt(...stroke)
assert.deepEqual(heights,edited)
while(changes())undo()
assert.deepEqual(heights,original)
const log=careLog(loaded.care)
log.finish('Potter')
assert.equal(log.report().drank,true)
const raw=memory.get(slots.checkpoint)
for(const patch of [{queue:[{source:'Farm',color:1}]},{horse:{...state.horse,phase:'invalid'}},
 {strokes:[[0,-55,1,500]]},{ledger:null}]){
 assert.throws(()=>store.write('checkpoint',{...state,...patch}))
 assert.equal(memory.get(slots.checkpoint),raw)
}
storage.setItem=()=>{throw Error('storage full')}
assert.throws(()=>store.write('checkpoint',model))
assert.equal(memory.get(slots.checkpoint),raw)
for(const invalid of ['{',JSON.stringify({...JSON.parse(raw),format:99})]){
 memory.set(slots.resume,invalid)
 assert.throws(()=>store.read('resume'))
 assert.equal(memory.get(slots.resume),invalid)
}
console.log('Independent slots, terrain replay, Undo, care, validation and failed writes passed')
