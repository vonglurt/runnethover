import assert from 'node:assert/strict'
import {inspectVillage} from './inspection.js'
import {routes} from './freight.js'
const state={clear:false,tick:0,ripe:5,basket:1,fish:4,meals:1,stage:2,thanks:0,lines:routes()}
const report=()=>inspectVillage(state)
assert.match(report().trace,/Full well.*Stone/)
assert.equal(report().rows.length,5)
assert.match(report().rows[1].work,/0 in pantry.*One plated/)
assert.equal(report().rows[4].work,'1 pair available to harvest')
state.clear=true
state.tick=150
assert.match(report().needs,/^1 unmet/)
assert.match(report().trace,/Drinking/)
state.tick=240
state.lines[1].active=true
assert.match(report().needs,/^0 unmet/)
assert.match(report().summary,/1 cart on duty/)
assert.match(report().rows[0].work,/vessel made/)
console.log('Village inspection links blocked, drinking and relieved states')
