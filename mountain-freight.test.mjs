import assert from 'node:assert/strict'
import {surveyClimb,radius,limits} from './mountain-freight.js'
import {trail} from './terrain.js'
assert.equal(radius([0,0,0],[1,0,0],[2,0,0]),Infinity)
assert.ok(Math.abs(radius([3,0,0],[0,0,3],[-3,0,0])-3)<1e-10)
const sections=surveyClimb()
const reverse=surveyClimb([...trail].reverse()).reverse()
for(const survey of [sections,reverse]){
 assert.deepEqual(survey.map(s=>s.score<=1),[true,false,true,false,true,false,false])
 for(const i of [1,3,5])assert.ok(survey[i].radius<limits.radius)
 assert.ok(survey[6].cross>=4)
}
console.table(sections.map(({grade,radius,cross,off})=>({grade,radius,cross,off})))

import {alignment,contact,footprint} from './mountain-deck.js'
const plan=alignment()
assert.deepEqual(plan[0],trail[0])
assert.deepEqual(plan.at(-1),trail.at(-1))
for(const path of [plan,[...plan].reverse()]){
 const report=surveyClimb(path,contact)
 assert.equal(report.length,7)
 for(const s of report)assert.ok(s.score<=1)
 const f=footprint(path)
 assert.equal(f.rice+f.lake,0)
 assert.ok(f.shared>0&&f.cut>0&&f.fill>0)
 console.log('Proposed deck',f)
}
