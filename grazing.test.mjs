import assert from 'node:assert/strict'
import {grazing,forecast,grazeDay} from './grazing.js'
const stayed=grazing(),rotated=grazing()
for(let i=0;i<6;i++){
 grazeDay(stayed)
 grazeDay(rotated)
 rotated.side=1-rotated.side
}
const deficit=s=>s.history.reduce((sum,d)=>sum+d.short,0)
assert.equal(deficit(stayed),44)
assert.equal(deficit(rotated),0)
assert.deepEqual(stayed.grass,[0,100])
assert.deepEqual(rotated.grass,[76,60])
const s=grazing()
s.sheep=5
assert.equal(forecast(s).waiting,2)
s.water=false
assert.equal(forecast(s).waiting,6)
grazeDay(s)
s.side=1;s.water=true;s.sheep=2
grazeDay(s)
assert.equal(s.history[1].waiting,0)
assert.deepEqual(s.grass,[68,76])
console.log('Pasture deficits over six days',deficit(stayed),deficit(rotated))
