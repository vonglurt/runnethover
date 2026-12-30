import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.setDefaultTimeout(15000)
 const click=async(...names)=>{for(const name of names)await p.locator('#actions,#inventory,#villagePanel').getByRole('button',{name,exact:true}).first().click()}
 const panel=p.locator('#inventory'),rows=panel.locator('.wagonRows')
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 await click('Old town','Village','Village totals','Inventory & carts')
 assert.match(await panel.innerText(),/13 lots left/)
 await click('Freight orders','Quartz vein','Mine electrum','Foundry','Mountain freight','Dispatch for tin','Inventory & carts','Pause carts')
 assert.match(await panel.innerText(),/12 lots left/)
 assert.equal(await rows.getByText('1 lot').count(),2)
 await click('Close','Hold shipment')
 await p.reload()
 await click('Caldera','Mines & foundry','Mountain freight','Resume shipment','Inventory & carts')
 const delivered=rows.getByText('Delivered',{exact:true})
 await delivered.first().waitFor({timeout:125000})
 await click('Pause carts')
 assert.equal(await rows.getByText('1 lot').count(),1)
 console.log(await panel.innerText())
 if(process.env.CAPTURE)await p.screenshot({path:'docs/104-inventory.png'})
 await click('Run carts')
 await delivered.nth(1).waitFor({timeout:60000})
 assert.equal(await rows.getByText('Empty').count(),2)
 assert.match(await panel.innerText(),/Tin 1/)
 await p.setViewportSize({width:360,height:640})
 assert.ok(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth))
 assert.deepEqual(errors,[])
 console.log('Both unloaded, narrow layout passed')
}finally{await browser.close()}
