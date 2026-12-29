import assert from 'node:assert/strict'
import {routes,step} from './freight.js'
import {crewFor,rank,skill} from './delivery-skills.js'
for(const [i,line] of routes().entries()){
 line.active=true
 for(let n=0;n<900;n++)step(line,1/60,()=>false)
 assert.equal(rank(line.delivered),0)
 for(const expected of [1,1,2,2,2,3]){
  const old=line.delivered
  for(let n=0;n<3000&&line.delivered===old;n++)step(line,1/60,()=>true)
  assert.equal(line.delivered,old+1)
  assert.equal(rank(line.delivered),expected)
  const saved=JSON.parse(JSON.stringify(line))
  assert.ok(skill(saved,i,'Returning').includes('★'.repeat(expected)))
  const joined=Array.from({length:160},(_,j)=>crewFor(j)).filter(c=>c?.crop===i&&c.level<=expected)
  assert.equal(joined.length,5*expected)
 }
}
console.log('Three crop crews, blocked depot, six deliveries and saved ranks passed')
