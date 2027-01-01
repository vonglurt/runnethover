import {lanes} from './gardens.js'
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
 await p.addInitScript(d=>{
  if(sessionStorage.fixture)return
  sessionStorage.fixture='1'
  const saved=JSON.parse(localStorage.getItem('runnethover.island.checkpoint')),s=saved.state
  delete s.extraMeals
  s.drainage.weather.running=true
  Object.assign(s.gardens,{active:true,carrier:0,d,next:1})
  Object.assign(s.gardens.plots[0],{rain:360,ready:true})
  localStorage.setItem('runnethover.island.resume',JSON.stringify(saved))
 },lanes[0].length)
 await p.reload()
 const totals=()=>click('Old town','Village','Village totals')
 await totals()
 const panel=p.locator('#villagePanel')
 await panel.getByText(/Mira · Beans/).first().waitFor({timeout:12000})
 assert.match(await panel.innerText(),/0 served · 4 short/)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await p.click('#closeVillage')
 await click('Enter bakehouse','Prepare meal','Plate meal','Serve meal')
 await p.waitForFunction(()=>{
  const s=JSON.parse(localStorage.getItem('runnethover.island.resume')).state
  return s.ledger>>16===1&&!s.queue.length
 },null,{timeout:8000})
 await p.reload()
 await totals()
 assert.match(await panel.innerText(),/Pottery · Served/)
 assert.match(await panel.innerText(),/Bakehouse · Needs food/)
 await p.click('#home')
 await click('East city','Firehouse')
 await p.waitForTimeout(1700)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE.replace('demand','crowd')})
 assert.deepEqual(errors,[])
 console.log('Basket, reservation, serving, reload and firehouse passed')
}finally{await browser.close()}
