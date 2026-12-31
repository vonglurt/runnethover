import {chromium} from 'playwright-core'
import {slots} from './island-save.js'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:800,height:560}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.setDefaultTimeout(15000)
 const click=async(...names)=>{for(const name of names)await p.locator('#actions,#inventory,#villagePanel').getByRole('button',{name,exact:true}).first().click()}
 const panel=p.locator('#inventory'),rows=panel.locator('.wagonRows')
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 const village=()=>click('Old town','Village','Village totals','Inventory & carts')
 const home=()=>p.click('#home')
 await click('Caldera','Mines & foundry','Quartz vein','Mine electrum','Foundry','Mountain freight','Dispatch for tin','Explore island')
 await click('Trails','Pear grove','Skip to stop','High pass','Skip to stop')
 await p.locator('#tip').filter({hasText:'Waiting for both carts'}).waitFor()
 assert.ok(await p.getByRole('button',{name:'Skip to stop'}).isDisabled())
 await home()
 await village()
 const percent=()=>rows.locator('tr').first().locator('td').last().innerText()
 const initial=parseInt(await percent())
 assert.ok(initial>=0)
 await p.waitForFunction(n=>parseInt(document.querySelector('#inventory .wagonRows tr td:last-child').innerText)>n+4,initial)
 console.log('Village progress',initial,await percent())
 await click('Pause carts')
 const held=await percent()
 await p.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).state.industry.orders.paused,slots.resume)
 if(process.env.NEAR)await p.evaluate(key=>{
  const s=JSON.parse(localStorage.getItem(key))
  s.state.industry.orders.elapsed=25
  localStorage.setItem(key,JSON.stringify(s))
 },slots.resume)
 await p.reload()
 await village()
 if(!process.env.NEAR)assert.equal(await percent(),held)
 await click('Run carts')
 await p.waitForTimeout(450)
 console.log('Running',await rows.innerText(),await panel.locator('.orderState').innerText())
 await rows.getByText('Delivered',{exact:true}).first().waitFor({timeout:210000})
 await click('Pause carts')
 console.log(await panel.innerText())
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Run carts')
 await p.waitForTimeout(450)
 console.log('Running',await rows.innerText(),await panel.locator('.orderState').innerText())
 // Reload only after the Web Lock has committed the running state.
 await p.waitForFunction(key=>{
  const b=JSON.parse(localStorage.getItem(key)).state.industry.orders
  return b.tinReceived&&!b.paused
 },slots.resume)
 await p.reload()
 await village()
 console.log('Restored wagons',await rows.innerText())
 assert.equal(await rows.getByText('Delivered',{exact:true}).count(),1)
 await rows.getByText('Delivered',{exact:true}).nth(1).waitFor({timeout:120000})
 assert.match(await panel.innerText(),/Tin 1/)
 assert.match(await panel.innerText(),/1 completed/)
 await click('Close')
 await home()
 await click('Trails','Skip to stop')
 await p.locator('#title').filter({hasText:/^High pass$/}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Village delivery, reload and release passed')
}finally{await browser.close()}
