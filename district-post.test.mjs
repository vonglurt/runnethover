import assert from 'node:assert/strict'
import {postX,postState,trip,sendPost,readPost,postPose,validPost} from './district-post.js'
import {people,support} from './street-walk.js'
let s=postState()
assert.ok(sendPost(s,3))
assert.ok(!sendPost(s,4)&&!readPost(s,5))
let gap=Infinity
for(let i=0;i<=1920;i++){
 const t=3+i/120,p=postPose(s,t)
 if(i===960)s=JSON.parse(JSON.stringify(s))
 assert.ok(validPost(s,t))
 for(const f of p.feet)assert.ok(f.y>=support(f.x,f.z)-1e-9&&p.y-f.y<.8)
 for(const v of [people[0],people[1],people[64],people[65]]){
  const [x,z]=v.track(i*Math.PI/960)
  gap=Math.min(gap,Math.hypot(x-postX,z-Math.max(-4,Math.min(2.4,z))))
 }
}
assert.ok(gap>.9)
assert.equal(trip(s,18.99),'Returning')
assert.ok(readPost(s,19)&&!readPost(s,19)&&s.read===1)
assert.ok(sendPost(s,20))
console.log({gap,read:s.read})
