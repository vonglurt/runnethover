import {advanceLap} from './oval.js'
import {setPace} from './riding.js'

export const sprint=6.5
export const bests=new Map()
export function course(r){
 return r.lake?(r.reverse?'Lake · Counterclockwise':'Lake · Clockwise'):'Grass oval'
}
// The oval has 20-unit straights. The gentler lake arcs flank the pier and sail club.
export function section(r){
 const half=r.length/2
 const easy=r.lake?half/4:10
 const boundaries=[easy,half-easy,half+easy,r.length-easy,r.length]
 const index=boundaries.findIndex(d=>d>r.d+1e-9)
 const bend=index===1||index===3
 return {bend,cost:bend?40:20,left:(boundaries[index]??r.length)-r.d,last:index===4}
}
export function lineHint(r){
 if(r.result)return 'Finish · '+r.gates+'/3 gates'
 const {bend,left,last}=section(r)
 const name=bend?'Tight turn':r.lake?'Gentle arc':'Straight'
 return name+' · '+Math.ceil(left)+' to '+(last?'finish':bend?'exit':'turn')
}
export function paceHint(r){
 if(r.result)return r.personalBest?'New session best':'Lap finished'
 if(r.speed===sprint)return 'Sprint · −'+section(r).cost+' energy/s'
 if(r.energy<40)return 'Recover to 40% to sprint'
 return section(r).bend?'Sprint costs double here':'Sprint ready · Standard cost'
}
export function advanceRace(r,dt){
 if(r.result)return
 const key=course(r)
 const previous=bests.get(key)
 const gate=r.gates
 // Split a step at a section boundary so the cost is independent of frame rate.
 while(dt>0&&r.speed===sprint&&!r.result){
  const {cost,left}=section(r)
  const use=Math.min(dt,r.energy/cost,left/sprint)
  advanceLap(r,use)
  r.energy=Math.max(0,r.energy-cost*use)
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
