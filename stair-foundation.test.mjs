import {foundations,inspectSpace} from './stair-foundation.js'
import {heights,height,road,idx,minePaths} from './terrain.js'
import {protectedSite} from './mountain-works.js'
import assert from 'node:assert/strict'

const original=heights.slice()
const {path,ground,copy,floor,checks,supports,cut,fill}=foundations()
assert.deepEqual(heights,original)
assert.deepEqual([cut,fill],[88,82])
for(let k=0;k<copy.length;k++){
 if(!floor.has(k)||protectedSite(k)||road[k])assert.equal(copy[k],original[k])
}
assert.deepEqual([path.at(-1).x,path.at(-1).z],minePaths[2][270])
for(const p of [path[0],path.at(-1)])assert.equal(p.y,height(p.x,p.z))
for(const [i,p] of path.entries()){
 if(!i)continue
 const q=path[i-1]
 assert.ok(Math.abs(q.y-p.y)<=.55*Math.hypot(q.x-p.x,q.z-p.z)+1e-8)
}
assert.ok(checks.every(t=>!t.protected&&t.cut===0))
for(const s of supports){
 assert.ok(floor.has(idx(s.x,s.z)))
 assert.ok(s.rise>0&&s.rise<1.7)
}
for(const p of [path,[...path].reverse()]){
 const result=inspectSpace(p,ground,supports)
 assert.deepEqual(result,{terrain:0,posts:0,overhead:0,samples:3383})
 console.log(result)
}
const first=path[0]
assert.ok(inspectSpace(path,ground,[{...first,base:0,rise:2}]).posts>0)
assert.ok(inspectSpace(path,height,[]).terrain>0)
