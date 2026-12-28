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

import {sweep} from './cart-clearance.js'
import {idx} from './terrain.js'
const flat=[[.5,0,.5],[.5,0,.6]]
const empty=new Map()
assert.deepEqual(sweep(flat,()=>0,empty).count,[0,0,0,0])
assert.deepEqual(sweep(flat,()=>1,empty).count,[2,2,2,0])
const person={x:.5,z:.5,y:0}
const walkers=new Map([[idx(.5,.5),[person]]])
assert.deepEqual(sweep(flat,()=>0,walkers).count,[0,0,0,2])
person.y=3
assert.deepEqual(sweep(flat,()=>0,walkers).count,[0,0,0,0])
for(const [path,expected,total] of [[plan,[471,100,167,1877],499],[[...plan].reverse(),[471,100,144,1880],484]]){
 const {count,flags}=sweep(path)
 assert.deepEqual(count,expected)
 assert.equal(flags.filter(f=>f&7).length,total)
 console.log('Cart, crate, driver, trail',count,'both',flags.filter(f=>(f&7)&&(f&8)).length)
}

import {earthworks,protectedSite,aprons} from './mountain-works.js'
import {heights,beds} from './terrain.js'
const original=heights.slice()
const trial=earthworks(plan)
assert.equal(trial.blocked.size,2)
for(const k of trial.blocked)assert.ok(beds[k])
const revised=alignment(true)
const works=earthworks(revised)
assert.equal(works.blocked.size,0)
assert.equal(works.floor.size,344)
// The watershed removed the 2.75 bench south of the first leg. Fourteen
// floor cells on row -12 now start lower, so fill rose from 87 cells and
// 32 units (7ff54e8) while every cut stayed the same (experiment 89).
assert.deepEqual([works.cut,works.fill,works.removed,works.added],[169,90,82.75,45.25])
assert.deepEqual(works.scans.map(s=>s.count),[[0,0,0,1988],[0,0,0,1991]])
for(const path of [revised,[...revised].reverse()]){
 assert.ok(surveyClimb(path,contact).every(s=>s.score<=1))
 const [[x,y,z]]=aprons(path)
 assert.ok(works.floor.has(idx(x,z)))
 assert.ok(works.ground(x,z)<y)
}
for(let k=0;k<original.length;k++){
 if(protectedSite(k)||!works.floor.has(k))assert.equal(works.copy[k],original[k])
}
assert.deepEqual(heights,original)
let maxSpan=0,maxRise=0
for(const [i,p] of works.supports.entries()){
 assert.ok(works.floor.has(idx(p.x,p.z)))
 assert.ok(p.rise>=0)
 maxRise=Math.max(maxRise,p.rise)
 if(i>=2){
  const prev=works.supports[i-2]
  maxSpan=Math.max(maxSpan,Math.hypot(p.x-prev.x,p.z-prev.z))
 }
}
console.log('Support points',works.supports.length,{maxSpan,maxRise})
assert.ok(maxSpan<=2)
