import {postState} from './district-post.js'
import {gardenState} from './gardens.js'
import {shipyard} from './harbor.js'
import {dryPaddies} from './paddies.js'
import {spring} from './spring.js'
import {orderBook} from './foundry-orders.js'
import {ranchJobs} from './ranch-jobs.js'
import {profiles} from './delivery-skills.js'
// No scene objects, DOM nodes, generated paths or executable actions.
const version=1
export const slots={resume:'runnethover.island.resume',checkpoint:'runnethover.island.checkpoint'}
const number=Number.isFinite
const integer=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max
const list=(a,check)=>Array.isArray(a)&&a.every(check)
const variable={
 strokes:a=>list(a,t=>Array.isArray(t)&&t.length===4&&number(t[0])&&number(t[1])&&
  Math.abs(t[0])<182&&Math.abs(t[1])<142&&[-1,0,1].includes(t[2])&&[1,3,6].includes(t[3])),
 queue:a=>list(a,m=>typeof m.source==='string'&&number(m.color)),
 pearBasket:a=>list(a,p=>integer(p.tree,1,6)&&number(p.id)),
 bests:a=>list(a,([course,splits])=>typeof course==='string'&&list(splits,number)&&splits.length===4),
 'walk.seen':a=>list(a,id=>typeof id==='string'),
 'industry.foundry.carried':x=>x===null||integer(x,0,2),
 'pasture.history':a=>list(a,row=>['day','side','served','short','waiting'].every(k=>number(row[k]))),
 'care.events':a=>list(a,e=>number(e.tick)&&typeof e.resident==='string'&&typeof e.action==='string'),
 'care.helpers':o=>o&&Object.keys(o).every(k=>['Billy','Potter'].includes(k)&&typeof o[k]==='string'),
 'care.first':x=>x===null||typeof x==='string',
 'care.clear':x=>x===null||number(x),
 'care.started':x=>x===null||number(x)
}
// Match fixed-size model arrays and primitive fields against a clean game.
// Validate before replacing any of the live simulation.
function matches(value,model,path=''){
 if(Object.hasOwn(variable,path))return variable[path](value)
 if(model===null)return value===null
 if(typeof model==='number')return number(value)
 if(typeof model!=='object')return typeof value===typeof model
 if(!value||typeof value!=='object'||Array.isArray(model)!==Array.isArray(value))return false
 return Object.keys(model).length===Object.keys(value).length&&Object.keys(model).every(k=>
  Object.hasOwn(value,k)&&matches(value[k],model[k],path?path+'.'+k:k))
}

export function islandStore(storage,model,checkWorld){
 function decode(raw){
  if(raw===null)return null
  const {format,date,state}=JSON.parse(raw)
  if(model.post&&state&&!Object.hasOwn(state,'post'))state.post=postState()
  if(Object.hasOwn(model,'shiftStart')&&state&&!Object.hasOwn(state,'shiftStart'))state.shiftStart=state.time
  if(Object.hasOwn(model,'extraMeals')&&state&&!Object.hasOwn(state,'extraMeals'))state.extraMeals=0
  if(model.gardens&&state&&!Object.hasOwn(state,'gardens'))state.gardens=gardenState()
  const gardens=state?.gardens
  if(model.gardens&&gardens&&!Object.hasOwn(gardens,'priority')){
   gardens.priority=-1
   // Earlier saves advanced the rotation on return instead of departure.
   if(gardens.carrier>=0)gardens.next=(gardens.carrier+1)%model.gardens.plots.length
  }
  if(model.yard&&state&&!Object.hasOwn(state,'yard'))state.yard=shipyard()
  if(model.yard&&state?.yard&&!Object.hasOwn(state.yard,'vessel')){
   state.yard.vessel=0
   state.yard.growth=[0,0,0]
  }
  // Older v1 islands recorded only shared delivery totals.
  if(model.roster&&state&& !Object.hasOwn(state,'roster')&&Array.isArray(state.carts)){
   state.roster=profiles(state.carts.map(c=>c.delivered))
   state.selected=-1
   state.lesson=0
  }
  if(model.industry?.orders&&state?.industry&&!Object.hasOwn(state.industry,'orders'))state.industry.orders=orderBook()
  const orders=state?.industry?.orders
  if(model.industry?.orders&&orders&&!Object.hasOwn(orders,'paused'))orders.paused=orders.active
  // Previous releases already sent flume overflow to the river.
  if(model.drainage?.paddies&&state?.drainage&&!Object.hasOwn(state.drainage,'paddies'))
   state.drainage.paddies=dryPaddies()
  const fields=state?.drainage?.paddies
  if(model.drainage?.paddies&&fields&&!Object.hasOwn(fields,'intake'))fields.intake='auto'
  const tank=state?.drainage?.basins?.[0]?.tank
  // Historical overflow has already left the island.
  if(model.drainage?.basins?.[0]?.tank?.spring&&tank&&!Object.hasOwn(tank,'spring'))
   tank.spring={...spring(),sea:tank.overflow}
  const plots=state?.industry?.cascade
  if(model.industry?.cascade?.returned!==undefined&&plots&&!Object.hasOwn(plots,'returned'))plots.returned=0
  if(model.jobs&&state&&!Object.hasOwn(state,'jobs'))state.jobs=ranchJobs(state.lesson)
  if(format!==version||!number(date)||!matches(state,model)||
    !integer(state.ledger,0,0xfffff)||state.pearBasket.length!==(state.ledger>>4&15)||
    state.queue.length!==(state.ledger>>8&15)||(state.ledger>>12&15)>8||
    !checkWorld(state))throw Error('Incompatible island')
  return {date,state}
 }
 function read(slot){return decode(storage.getItem(slots[slot]))}
 function write(slot,state){
  const raw=JSON.stringify({format:version,date:Date.now(),state})
  const saved=decode(raw)
  storage.setItem(slots[slot],raw)
  return {...saved,raw}
 }
 return {read,write,decode}
}

export function saveControls(capture,apply,checkWorld){
 const el=id=>document.getElementById(id)
 const dialog=el('savePanel'),status=el('saveStatus'),save=el('checkpoint'),load=el('restoreIsland')
 const model=structuredClone(capture())
 let store,expected,conflict=false,last=performance.now(),pending=''
 function warn(message){
  el('saveMenu').textContent='Save !'
  el('saveMenu').title=message
  status.textContent=message
 }
 const latest=el('latestIsland'),resume=el('resumeHere')
 const changed='Another tab saved this island. Autosave paused. Load the latest island or keep this tab’s progress in a checkpoint.'
 // Compare and commit inside the same lock, including manual replacements.
 // Older browsers keep the original synchronous revision check.
 function exclusive(action){
  if(!navigator.locks)return action()
  return navigator.locks.request(slots.resume,action).catch(()=>warn('Could not lock island storage. Try again.'))
 }
 function stale(){
  conflict=true
  details()
  latest.hidden=false
  resume.hidden=false
  resume.textContent='Resume saving here'
  warn(changed)
 }
 function commit(){
  if(!store||conflict)return
  try{
   if(localStorage.getItem(slots.resume)!==expected){stale();return}
   expected=store.write('resume',capture()).raw
   last=performance.now()
   el('saveMenu').textContent='Save'
   el('saveMenu').title='Save or restore this island'
   return true
  }catch{warn('Autosave failed. Check browser storage. Your last save is unchanged.')}
 }
 function autosave(){
  if(store&&!conflict)return exclusive(commit)
 }
 function details(){
  pending=''
  latest.textContent='Load latest island'
  resume.textContent='Resume saving here'
  save.textContent='Save checkpoint'
  load.textContent='Restore'
  load.disabled=true
  try{
   const saved=store.read('checkpoint')
   if(!saved){el('savedIsland').textContent='No checkpoint yet.';return}
   const {ledger,strokes,horse}=saved.state
   const meals=ledger>>8&15
   el('savedIsland').textContent=new Date(saved.date).toLocaleString()+' · '+strokes.length+
    ' terrain edit'+(strokes.length===1?'':'s')+' · '+meals+' meal'+(meals===1?'':'s')+' · Fern '+horse.bond+'/3'
   load.disabled=false
  }catch{el('savedIsland').textContent='Checkpoint unavailable or incompatible.'}
 }
 try{
  store=islandStore(localStorage,model,checkWorld)
  expected=localStorage.getItem(slots.resume)
  const previous=store.decode(expected)
  if(previous)apply(previous.state)
 }catch{
  conflict=true
  warn('Could not resume. Automatic saving is paused to protect your data.')
 }
 function checkChanges(){
  if(!store)return
  try{
   if(localStorage.getItem(slots.resume)!==expected)stale()
  }catch{warn('Could not check island storage.')}
 }
 window.addEventListener('storage',event=>{
  if(event.key===slots.resume||event.key===null)checkChanges()
  if(dialog.open&&(event.key===slots.checkpoint||event.key===null)){
   details()
   status.textContent='The checkpoint changed in another tab. Check it before continuing.'
  }
 })
 window.addEventListener('pageshow',checkChanges)
 latest.onclick=()=>exclusive(()=>{
  try{
   const raw=localStorage.getItem(slots.resume)
   const saved=store.decode(raw)
   if(!saved){warn('No autosave available. Save a checkpoint to keep this island.');return}
   if(pending!=='latest:'+raw){
    details();pending='latest:'+raw
    latest.textContent='Confirm load'
    status.textContent='Loading the latest island discards unsaved changes here and ends active rides.'
    return
   }
   apply(saved.state)
   expected=raw;conflict=false;last=performance.now()
   latest.hidden=resume.hidden=true
   el('saveMenu').textContent='Save'
   el('saveMenu').title='Save or restore this island'
   dialog.close()
  }catch{warn('Could not load the latest island. Autosave remains paused.')}
 })
 el('saveMenu').onclick=()=>{
  if(!conflict)checkChanges()
  latest.hidden=!store||!conflict
  details()
  if(!store)save.disabled=true
  el('resumeHere').hidden=!store||!conflict
  el('resumeHere').textContent='Resume saving here'
  if(!conflict&&el('saveMenu').textContent==='Save')status.textContent='Autosaves here every 30 seconds and when you leave.'
  dialog.showModal()
 }
 resume.onclick=()=>exclusive(()=>{
  try{
   const raw=localStorage.getItem(slots.resume)
   if(pending!=='resume:'+raw){
    details();pending='resume:'+raw
    el('resumeHere').textContent='Replace autosave'
    status.textContent='Confirm to replace the previous autosave with this island.'
    return
   }
   expected=raw;conflict=false
   if(commit()){
    latest.hidden=true
    el('resumeHere').hidden=true
    status.textContent='Automatic saving resumed in this tab.'
    details()
   }else conflict=true
  }catch{warn('Automatic saving unavailable. Check your browser storage settings.')}
 })
 save.onclick=()=>exclusive(()=>{
  try{
   const current=localStorage.getItem(slots.checkpoint)
   if(current&&pending!==current){
    pending=current;save.textContent='Replace checkpoint'
    load.textContent='Restore'
    status.textContent='Save again to replace the existing checkpoint.'
    return
   }
   store.write('checkpoint',capture())
   details()
   status.textContent=commit()?'Checkpoint saved on this device.':'Checkpoint saved. Autosave remains paused.'
  }catch{warn('Save failed. Check available storage. Your previous checkpoint is unchanged.')}
 })
 load.onclick=()=>exclusive(()=>{
  try{
   const raw=localStorage.getItem(slots.checkpoint)
   const saved=store.decode(raw)
   if(!saved){details();return}
   if(pending!=='restore:'+raw){
    pending='restore:'+raw;load.textContent='Confirm restore';save.textContent='Save checkpoint'
    status.textContent='Restore again to replace the current island and return to the overview.'
    return
   }
   apply(saved.state)
   dialog.close()
   commit()
  }catch{warn('Could not restore this checkpoint.')}
 })
 // A departing page may end before a queued lock callback runs, so write
 // now. The revision check still protects a newer save from another tab.
 function leave(){commit()}
 window.addEventListener('pagehide',leave)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()})
 return {autosave,tick(now){if(now-last>=30000){last=now;autosave()}}}
}
