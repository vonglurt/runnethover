import assert from 'node:assert/strict'
import {jobRide,level,handoff,ranchAction,ranchJobs,validJobs} from './ranch-jobs.js'
import {ranchLength,ranchStop} from './riding.js'
import {islandStore,slots} from './island-save.js'

const jobs=ranchJobs()
let lesson=0,ride=jobRide(jobs,lesson),meals=0
const act=(action,accepted=true)=>{
 lesson=handoff(jobs,ride,lesson,action,()=>accepted&&++meals)
 assert.ok(validJobs(jobs,lesson))
}
for(let n=1;n<=7;n++){
 assert.equal(ride.d,0)
 assert.equal(ranchAction(jobs,ride,lesson),undefined)
 ride.d=ranchStop
 act('Load supplies')
 assert.ok(ride.supplies)
 assert.equal(jobRide(jobs,lesson).d,ranchStop)
 ride.d=ranchLength
 act('Unload supplies',false)
 assert.ok(ride.supplies&&jobs.packing===n-1)
 act('Unload supplies')
 act('Unload supplies')
 assert.equal(meals,n)
 assert.equal(jobs.packing,n)
 act('Collect shore mail')
 ride=jobRide(jobs,lesson)
 assert.equal(ride.dir,-1)
 assert.equal(ride.d,ranchLength)
 act('Give mail to Nell')
 assert.equal(jobs.homing,n-1)
 ride.d=0
 act('Give mail to Nell')
 act('Give mail to Nell')
 assert.equal(jobs.homing,n)
 assert.equal(ride.supplies,false)
 assert.equal(ride.dir,1)
}
assert.deepEqual([0,1,2,3,5,6,7].map(level),[0,1,1,2,2,3,3])
const old={ledger:8198,queue:[],pearBasket:[],lesson:2}
const memory=new Map([[slots.resume,JSON.stringify({format:1,date:1,state:old})]])
const store=islandStore({getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},{...old,jobs},s=>validJobs(s.jobs,s.lesson))
assert.deepEqual(store.read('resume').state.jobs,{packing:1,homing:0,mail:false})
store.write('checkpoint',{...old,lesson:1,jobs})
assert.deepEqual(store.read('checkpoint').state.jobs,jobs)
store.write('checkpoint',{...old,jobs:{...jobs,mail:true}})
assert.deepEqual(store.read('checkpoint').state.jobs,{packing:7,homing:7,mail:true})
assert.throws(()=>store.write('checkpoint',{...old,jobs:{...jobs,packing:-1}}))
console.log('Seven round trips, blocked and duplicate handoffs, ranks, old lesson credit and mail checkpoint passed')
