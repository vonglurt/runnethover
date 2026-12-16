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
