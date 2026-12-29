import {level} from './ranch-jobs.js'

export function boardState(jobs,lesson,meals){
 const free=12-meals
 const loaded=lesson===1
 const supply=jobs.mail?'Mail on board':!free?'Pantry full':loaded?'Resume supplies':'Ride for supplies'
 const mail=loaded?'Supplies on board':jobs.mail?'Resume mail':'Ride for mail'
 return {free,supply,mail,canSupply:!jobs.mail&&free>0,canMail:!loaded,loaded}
}
export function skillLine(xp){
 const stars=level(xp),next=[1,3,6][stars]
 return xp+' XP · '+(next?next-xp+' to next star':'Master')+' · +'+4*stars+'% speed'
}

export function ranchBoard(read,depart,prepare,unpack){
 const el=id=>document.getElementById(id),panel=el('ranchBoard')
 function update(){
  const {jobs,lesson,meals,mounted}=read()
  const s=boardState(jobs,lesson,meals)
  el('pantryRoom').textContent=s.free+' of 12 spaces free'
  el('pantryFill').value=meals
  for(const key of ['packing','homing']){
   el(key+'Stars').textContent='★'.repeat(level(jobs[key]))+'☆'.repeat(3-level(jobs[key]))
   el(key+'Progress').textContent=skillLine(jobs[key])
  }
  el('supplyJob').textContent=s.supply
  el('mailJob').textContent=s.mail
  el('supplyJob').disabled=!mounted||!s.canSupply
  el('mailJob').disabled=!mounted||!s.canMail
  el('prepareFern').hidden=mounted
  el('unpackFern').hidden=!s.loaded||!!s.free
  el('nellAdvice').textContent=!s.free&&s.loaded?'Pantry full. Set the supplies aside at Pine ranch to take mail instead.':
   jobs.mail?'Nell is waiting for your letters at South stable.':
   !s.free?'Pantry full. Shore mail needs no pantry space.':
   s.loaded?'Your supplies are ready at Pine ranch. Take them to the beach hut.':
   mounted?'Each star gives Fern 4% more speed with that cargo.':'Mount Fern in the ring, then reopen the board to ride.'
 }
 function choose(mail){
  const {jobs,lesson,meals,mounted}=read()
  const s=boardState(jobs,lesson,meals)
  if(!mounted||!(mail?s.canMail:s.canSupply))return update()
  panel.close()
  depart(mail)
 }
 el('supplyJob').onclick=()=>choose(false)
 el('mailJob').onclick=()=>choose(true)
 el('prepareFern').onclick=()=>{panel.close();prepare()}
 el('unpackFern').onclick=()=>{unpack();update()}
 return {open(){update();panel.showModal()},refresh(){if(panel.open)update()}}
}
