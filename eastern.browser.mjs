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
 const leg=name=>click(name,'Skip to stop')
 await click('Trails')
 for(const name of ['Pear grove','High pass'])await leg(name)
 await click('Quartz vein','Brisk pace')
 await p.locator('#title').filter({hasText:/Quartz vein · [56]\d left/}).waitFor({timeout:90000})
 await click('Pause','Trail map')
 assert.equal(await p.locator('#walkMap li').count(),17)
 await p.getByText('Back',{exact:true}).click()
 await click('Resume','Skip to stop','Pack electrum · 3 left','High pass')
 await p.locator('#title').filter({hasText:/High pass · [56]\d left/}).waitFor({timeout:90000})
 await click('Pause')
 assert.match(await p.locator('#tip').innerText(),/Eastern stairs.*Carrying electrum/)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Resume','Skip to stop')
 await leg('Caldera rim')
 await click('Unload ore','Foundry')
 assert.match(await p.locator('#tip').innerText(),/Electrum 1/)
 await p.locator('#reset').click()
 await click('Trails')
 for(const name of ['Pear grove','High pass','Quartz vein'])await leg(name)
 await p.getByText('Pack electrum · 3 left',{exact:true}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Eastern stairs, map, ore transfer and reset passed')
}finally{await browser.close()}
