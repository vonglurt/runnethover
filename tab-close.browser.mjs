import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {slots} from './island-save.js'
// Pick one pear, leave without waiting for the 30-second autosave and
// read storage from a page that never starts the game.
const url=process.env.GAME_URL||'http://127.0.0.1:4173/'
const repeats=Number(process.env.REPEATS||3)
const browser=await chromium.launch({channel:'chrome'})
const leaving={
 close:p=>p.close(),
 'close after beforeunload':p=>p.close({runBeforeUnload:true}),
 navigate:p=>p.goto('about:blank'),
 // A renderer crash sends no event. Only earlier autosaves can survive it.
 crash:async p=>{
  const cdp=await p.context().newCDPSession(p)
  cdp.send('Page.crash').catch(()=>{})
  await new Promise(done=>p.once('crash',done))
  await p.close()
 },
 'freeze then close':async p=>{
  // Mobile browsers may end a hidden page without any later event.
  const cdp=await p.context().newCDPSession(p)
  await cdp.send('Page.setWebLifecycleState',{state:'frozen'})
  await p.close()
 }
}
async function trial(how,locks,held){
 const ctx=await browser.newContext({viewport:{width:960,height:640}})
 ctx.setDefaultTimeout(45000)
 try{
  // Stand in for a browser that never shipped the Web Locks API.
  if(!locks)await ctx.addInitScript(()=>Object.defineProperty(Navigator.prototype,'locks',{get:()=>undefined}))
  const errors=[]
  const p=await ctx.newPage()
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(url)
  const action=name=>p.locator('#actions').getByRole('button',{name,exact:true})
  await action('Old town').click()
  await action('Orchard').click()
  await action('Pick pear').click()
  await p.locator('#stock').filter({hasText:'Pears 1'}).waitFor()
  assert.equal(await p.evaluate(()=>typeof navigator.locks),locks?'object':'undefined')
  assert.equal(await p.evaluate(key=>localStorage.getItem(key),slots.resume),null,'Saved before leaving')
  const reader=await ctx.newPage()
  await reader.goto(url+'caldera.svg')
  if(held)await reader.evaluate(key=>new Promise(ready=>{
   navigator.locks.request(key,()=>new Promise(()=>ready()))
  }),slots.resume)
  await leaving[how](p)
  await reader.waitForTimeout(400)
  const raw=await reader.evaluate(key=>localStorage.getItem(key),slots.resume)
  assert.deepEqual(errors,[])
  if(raw===null)return false
  // The save must also resume in a new tab.
  await reader.close()
  const again=await ctx.newPage()
  await again.goto(url)
  await again.locator('#stock').filter({hasText:'Pears 1'}).waitFor()
  assert.equal(await again.locator('#saveMenu').innerText(),'Save')
  if(process.env.CAPTURE&&how==='close'&&held){
   for(const name of ['Old town','Orchard'])await again.locator('#actions').getByRole('button',{name,exact:true}).click()
   await again.waitForTimeout(1500)
   await again.screenshot({path:process.env.CAPTURE})
  }
  return JSON.parse(raw).state.pearBasket.length===1
 }finally{await ctx.close()}
}
try{
 const rows=[]
 for(const how of Object.keys(leaving))for(const [locks,held] of [[true,false],[true,true],[false,false]]){
  let kept=0
  for(let i=0;i<repeats;i++)kept+=await trial(how,locks,held)
  const row={leave:how,locks:locks?(held?'held elsewhere':'free'):'absent',kept:kept+'/'+repeats}
  rows.push(row)
  console.log(JSON.stringify(row))
 }
 if(!process.env.BASELINE)for(const r of rows)assert.equal(r.kept,(r.leave==='crash'?0:repeats)+'/'+repeats,r.leave+' · locks '+r.locks)
 console.log(process.env.BASELINE?'Baseline recorded':'Every departure with an event kept the pear. A crash kept none.')
}catch(e){console.error(e.message.slice(0,400));throw e}finally{await browser.close()}
