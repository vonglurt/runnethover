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
 for(const name of ['Pear grove','High pass','Caldera rim','Iron mine','Copper mine'])await leg(name)
 await click('Pack copper · 6 left')
 await p.getByText(/Carrying copper/).waitFor()
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await leg('Iron mine')
 assert.ok(await p.getByText('Pack iron · 4 left').isDisabled())
 await leg('Caldera rim')
 await click('Unload ore')
 await leg('Iron mine')
 await click('Pack iron · 4 left')
 await p.locator('#home').click()
 await click('Trails')
 await p.getByText(/Carrying iron/).waitFor()
 await leg('Caldera rim')
 await click('Unload ore','Foundry')
 assert.match(await p.locator('#tip').innerText(),/Copper ore 1 · Iron ore 1/)
 await click('Copper mine')
 assert.match(await p.locator('#title').innerText(),/5 left/)
 assert.deepEqual(errors,[])
 console.log('Both ores reached the foundry, shared stock and carried ore verified')
}finally{await browser.close()}
