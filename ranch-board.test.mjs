import assert from 'node:assert/strict'
import {boardState,skillLine} from './ranch-board.js'
import {ranchJobs,jobRide,ranchAction,handoff,validJobs} from './ranch-jobs.js'
import {ranchLength,ranchStop} from './riding.js'

for(let n=0;n<=12;n++){
 const jobs=ranchJobs()
 const b=boardState(jobs,0,n)
 assert.equal(b.free,12-n)
 assert.equal(b.canSupply,n<12)
 assert.ok(b.canMail)
 assert.equal(boardState(jobs,1,n).canMail,false)
 assert.equal(boardState({...jobs,mail:true},0,n).canSupply,false)
}
const jobs=ranchJobs()
const ride=jobRide(jobs,0,true)
ride.d=ranchStop
assert.equal(ranchAction(jobs,ride,0),undefined)
ride.d=ranchLength
assert.equal(handoff(jobs,ride,0,'Collect shore mail'),0)
assert.ok(validJobs(jobs,0))
assert.equal(boardState(jobs,0,12).mail,'Resume mail')
ride.d=0
assert.equal(handoff(jobs,ride,0,'Give mail to Nell'),0)
assert.ok(validJobs(jobs,0))
assert.equal(jobs.homing,1)
assert.equal(jobs.packing,0)
assert.match(skillLine(2),/1 to next star.*4%/)
assert.match(skillLine(6),/Master.*12%/)
console.log('All pantry levels, mail before supplies, skill thresholds and resume passed')
