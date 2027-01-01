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
 // Start on the inbound leg just before the scheduled coach encounter.
 await p.addInitScript(()=>{
  const saved=JSON.parse(localStorage.getItem('runnethover.island.checkpoint'))
  saved.state.time=59
  localStorage.setItem('runnethover.island.resume',JSON.stringify(saved))
 })
 await p.reload()
 await click('Fishing port','Follow Isla')
 const title=p.locator('#title')
 await title.filter({hasText:'Crossing Cloudwater'}).waitFor()
 await p.waitForTimeout(3400)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await title.filter({hasText:'Walking home'}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Followed Isla across Cloudwater toward home')
}finally{await browser.close()}
