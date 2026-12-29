import {startRide,ranchLength,ranchStop} from './riding.js'

// Preserve the original lesson flag for earlier checkpoints. A loaded
// job resumes at its collection point, never at the delivery destination.
export const ranchJobs=(lesson=0)=>({packing:lesson===2?1:0,homing:0,mail:false})
export const validJobs=(j,lesson)=>[j.packing,j.homing].every(n=>Number.isSafeInteger(n)&&n>=0)&&
 typeof j.mail==='boolean'&&(!j.mail||lesson!==1)&&
 (lesson===0?!j.packing:lesson===1?true:lesson===2&&j.packing>0)
export const level=n=>n>=6?3:n>=3?2:n?1:0
export const skills=j=>'Packing '+j.packing+' XP '+ '★'.repeat(level(j.packing))+' · Homing '+j.homing+' XP '+'★'.repeat(level(j.homing))
export function jobRide(j,lesson,mailRoute=false){
 return {...startRide(),ranch:true,mailRoute:mailRoute&&!j.mail&&lesson!==1,d:j.mail?ranchLength:lesson===1?ranchStop:0,dir:j.mail?-1:1,supplies:j.mail||lesson===1}
}
export function ranchAction(j,ride,lesson){
 if(!ride.ranch||ride.speed)return
 if(j.mail)return ride.d===0?'Give mail to Nell':undefined
 if(lesson===1)return ride.d===ranchLength?'Unload supplies':undefined
 if(!ride.mailRoute&&Math.abs(ride.d-ranchStop)<.01)return 'Load supplies'
 if(ride.d===ranchLength)return 'Collect shore mail'
}
export function handoff(j,ride,lesson,action,accept){
 if(!action||action!==ranchAction(j,ride,lesson))return lesson
 if(action==='Load supplies'){
  ride.supplies=true
  ride.dir=1
  return 1
 }
 if(action==='Unload supplies'){
  if(!accept())return lesson
  j.packing++
  ride.supplies=false
  return 2
 }
 if(action==='Collect shore mail'){
  ride.mailRoute=false
  j.mail=ride.supplies=true
  ride.dir=-1
 }else{
  j.homing++
  j.mail=ride.supplies=false
  ride.dir=1
 }
 return lesson
}
