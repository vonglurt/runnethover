import assert from 'node:assert/strict'
import {installStairs} from './stair-install.js'
import {bay,staging} from './mountain-staging.js'
import {signPosition} from './walks.js'
import {heights} from './terrain.js'
installStairs()
const before=heights.slice()
assert.equal(bay(-50,-56.5),null)
assert.equal(bay(-50,-33.5),null)
for(const id of ['peak','fork']){
 const {pads,holds,signGap,signTrailGap}=staging(id)
 assert.equal(pads.length,3)
 assert.ok(signGap>2.1&&signTrailGap>1)
 assert.deepEqual(holds.map(h=>h.from),id==='peak'?['iron','quartz']:['pears','rice','quartz'])
 for(const [i,p] of pads.entries()){
  assert.ok(p.trailGap>=2.6&&p.deckGap>=3.1&&p.signGap>=2.1)
  assert.ok(p.rise<=1.75)
  for(const q of pads.slice(i+1))assert.ok(Math.hypot(p.x-q.x,p.z-q.z)>=4)
  for(const h of holds)assert.ok(Math.hypot(p.x-h.x,p.z-h.z)>=2.6)
 }
 for(const h of holds){
  const [x,z]=signPosition(id)
  assert.ok(h.gap>=3.6&&Math.hypot(h.x-x,h.z-z)>1)
 }
 console.log(id,'sign to cart centerline',signGap)
}
assert.deepEqual(before,heights)
