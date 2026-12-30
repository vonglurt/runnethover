import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1350,height:800}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 const click=async(...names)=>{for(const name of names)await p.locator('#actions').getByRole('button',{name,exact:true}).click()}
 const shot=async name=>{
  await p.waitForTimeout(1800)
  if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+name+'.png'})
 }
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173/pages/')
 await click('Watershed')
 await shot('divide')
 await click('Divide','Rice paddies')
 const gauge=p.locator('#paddyGauge small')
 await gauge.filter({hasText:'wet'}).waitFor()
 assert.match(await gauge.innerText(),/^0 wet/)
 await click('Open intake','Beacon stream')
 await p.waitForFunction(()=>parseInt(document.querySelector('#paddyGauge small').innerText)>15)
 await shot('stream')
 console.log('Stream alone:',await gauge.innerText())
 await click('Start season')
 await p.waitForFunction(()=>parseInt(document.querySelector('#paddyGauge small').innerText)>425)
 await shot('beacon')
 await click('Close intake','Pause season')
 await p.getByRole('button',{name:'Resume season'}).waitFor()
 await p.waitForTimeout(400)
 const held=await gauge.innerText()
 await p.click('#saveMenu')
 await p.click('#checkpoint')
 await p.locator('#saveStatus').filter({hasText:'Checkpoint saved'}).waitFor()
 await p.reload()
 await click('Divide','Rice paddies')
 await gauge.filter({hasText:held}).waitFor()
 assert.equal(await gauge.innerText(),held)
 await click('Open intake')
 assert.deepEqual(errors,[])
 console.log('Water and gate restored:',held)
}finally{await browser.close()}
