import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...labels)=>{
  for(const name of labels)await p.locator('#actions').getByRole('button',{name,exact:true}).click()
 }
 await p.click('#saveMenu')
 await p.click('#checkpoint')
 await p.locator('#saveStatus').filter({hasText:'Checkpoint saved'}).waitFor()
 // Thirty rainy ticks left before the first harvest. All pantry slots taken.
 await p.addInitScript(()=>{
  if(sessionStorage.getItem('gardenFixture'))return
  sessionStorage.setItem('gardenFixture','1')
  const saved=JSON.parse(localStorage.getItem('runnethover.island.checkpoint')),s=saved.state
  s.ledger=(s.ledger&~3840)|(12<<8)
  s.queue=Array.from({length:12},()=>({source:'Village test meal',color:1234}))
  Object.assign(s.drainage.weather,{ticks:1050,storms:2,running:true})
  s.gardens.active=true
  for(const plot of s.gardens.plots)plot.rain=330
  localStorage.setItem('runnethover.island.resume',JSON.stringify(saved))
 })
 await p.reload()
 const tip=p.locator('#tip')
 await click('East city','East crofts','Follow basket')
 await tip.filter({hasText:'Pantry 12/12'}).waitFor()
 await p.locator('#title').filter({hasText:'Pantry full'}).waitFor({timeout:60000})
 await p.waitForTimeout(1600)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await p.click('#saveMenu')
 await p.click('#checkpoint')
 await p.getByRole('button',{name:'Replace checkpoint'}).click()
 await p.locator('#saveStatus').filter({hasText:'Checkpoint saved'}).waitFor()
 await p.reload()
 await click('East city','East crofts')
 await tip.filter({hasText:'Pantry full'}).waitFor()
 await click('Village pantry','Prepare meal','Plate meal','Serve meal')
 await p.waitForFunction(()=>{
  const s=JSON.parse(localStorage.getItem('runnethover.island.resume')).state
  return s.gardens.plots[0].delivered===1&&s.queue.length===12&&s.queue.at(-1).source==='East Crofts · Mira · Beans'
 })
 assert.deepEqual(errors,[])
 console.log('Full pantry, reload, single replacement meal passed')
}finally{await browser.close()}
