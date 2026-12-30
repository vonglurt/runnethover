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
 await click('Trails','Pear grove','Skip to stop','High pass','Skip to stop','Caldera rim','Pause')
 const title=p.locator('#title')
 await title.filter({hasText:/To Caldera rim · 13[5-8] left/}).waitFor()
 const held=await title.innerText()
 await p.click('#saveMenu')
 await p.click('#checkpoint')
 await p.locator('#saveStatus').filter({hasText:'Checkpoint saved'}).waitFor()
 await p.reload()
 await click('Trails')
 await title.filter({hasText:held}).waitFor()
 await click('Skip to stop','Quartz vein','Skip to stop','Caldera rim','Skip to stop','High pass','Skip to stop','Mountain road')
 await p.waitForTimeout(1400)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+'overview.png'})
 await click('Back to caldera','Mountain road','Two-way carts','Refuge approach')
 await p.locator('#actions').getByRole('button',{name:'Pause carts'}).waitFor()
 assert.ok(await p.getByRole('button',{name:'Wait for cart',exact:true}).isDisabled())
 assert.deepEqual(errors,[])
 console.log('Regular hike restored, both approaches, road re-entry and refuge lock passed')
}finally{await browser.close()}
