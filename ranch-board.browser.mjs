import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {slots} from './island-save.js'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 page.setDefaultTimeout(90000)
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 const button=name=>page.getByRole('button',{name,exact:true})
 const click=async(...names)=>{for(const name of names)await button(name).click()}
 const room=()=>page.locator('#pantryRoom').innerText()
 const shot=async name=>{
  if(process.env.CAPTURE)await page.screenshot({path:'docs/103-'+name+'.png'})
 }
 await page.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 await click('South cape','Job board')
 assert.equal(await room(),'12 of 12 spaces free')
 await click('Get Fern ready','Pet','Groom','Fit bridle','Fit saddle','Mount','Job board')
 await click('Ride for supplies')
 await button('Canter').waitFor()
 await click('Return to ring','Save','Save checkpoint')
 // Build a loaded full-pantry fixture in this disposable browser profile.
 await page.evaluate(({checkpoint,resume})=>{
  const snapshot=JSON.parse(localStorage.getItem(checkpoint)),s=snapshot.state
  s.ledger=(s.ledger&~(15<<8))|(12<<8)
  s.queue=Array.from({length:12},()=>({source:'Test farm',color:0xf4b24d}))
  s.lesson=1;s.jobs={packing:3,homing:1,mail:false}
  localStorage.setItem(resume,JSON.stringify(snapshot))
 },slots)
 await page.reload()
 await click('South cape','South stable','Stable','Job board')
 console.log(await room())
 assert.equal(await room(),'0 of 12 spaces free')
 assert.ok(await button('Pantry full').isDisabled())
 await click('Set supplies aside')
 await page.waitForTimeout(1100)
 await shot('board')
 assert.ok(await button('Ride for mail').isEnabled())
 await page.setViewportSize({width:375,height:680})
 await page.waitForTimeout(400)
 assert.ok(await page.locator('#ranchBoard').evaluate(d=>d.scrollWidth<=d.clientWidth))
 await click('Ride for mail','Canter')
 await click('Collect shore mail','Canter','Give mail to Nell','Return to ring','Job board')
 assert.match(await page.locator('#homingProgress').innerText(),/2 XP/)
 assert.equal(await room(),'0 of 12 spaces free')
 assert.deepEqual(errors,[])
 console.log('Board, desktop and narrow layouts, full pantry recovery and mail delivery passed')
}finally{await browser.close()}
