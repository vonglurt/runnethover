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
 // Resume the second boat on approach, with each spruce pair a different age.
 await p.addInitScript(()=>{
  const saved=JSON.parse(localStorage.getItem('runnethover.island.checkpoint'))
  Object.assign(saved.state.yard,{cut:6,boats:3,growth:[85,54,21],vessel:1,landed:1,fishing:3})
  localStorage.setItem('runnethover.island.resume',JSON.stringify(saved))
 })
 await p.reload()
 await click('Fishing port','Fishing pier')
 const tip=p.locator('#tip')
 await tip.filter({hasText:'Honey next · 2 catches'}).waitFor()
 await p.waitForTimeout(1300)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Go fishing')
 await tip.filter({hasText:/Honey · \d+ s to catch/}).waitFor()
 assert.ok(await p.getByRole('button',{name:'Go fishing'}).isDisabled())
 assert.deepEqual(errors,[])
 console.log('Teal returned, Honey launched, simultaneous departure prevented')
}finally{await browser.close()}
