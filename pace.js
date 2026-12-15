import {advanceLap} from './oval.js'
import {setPace} from './riding.js'

export const sprint=6.5
export const bests=new Map()
export function course(r){
 return r.lake?(r.reverse?'Lake · Counterclockwise':'Lake · Clockwise'):'Grass oval'
}
export function paceHint(r){
 if(r.result)return r.personalBest?'New session best':'Lap finished'
 if(r.speed===sprint)return 'Sprinting · Canter to recover'
 if(r.energy<40)return 'Recover to 40% to sprint'
 return r.d>=r.length*.75?'Home stretch · Sprint available':'Sprint ready · Canter restores energy'
}
export function advanceRace(r,dt){
 if(r.result)return
 const key=course(r)
 const previous=bests.get(key)
 const gate=r.gates
 if(r.speed===sprint){
  const use=Math.min(dt,r.energy/20)
  advanceLap(r,use)
  r.energy=Math.max(0,r.energy-20*use)
  dt-=use
  if(!r.result&&r.energy<1e-8)setPace(r,4.6)
 }
 if(dt>0&&!r.result){
  if(r.speed)r.energy=Math.min(100,r.energy+dt*(r.speed<2?10:4))
  advanceLap(r,dt)
 }
 if(r.gates>gate||r.result==='Lap complete'){
  const i=r.result?3:gate
  r.delta=previous?r.splits[i]-previous[i]:null
 }
 if(r.result==='Lap complete'&&(!previous||r.seconds<previous[3])){
  bests.set(key,r.splits.slice())
  r.personalBest=true
 }
}
