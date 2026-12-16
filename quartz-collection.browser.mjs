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
 await click('Caldera','Island road trial','Loop via stairs','Stop at Quartz','Hurry')
 const title=async hasText=>p.locator('#title').filter({hasText}).waitFor({timeout:120000})
 await title('Stopped at Quartz vein')
 await click('Pack electrum · 3 left')
 assert.ok(await p.getByRole('button',{name:'Pack electrum · 2 left'}).isDisabled())
 assert.match(await p.locator('#tip').innerText(),/Carrying electrum/)
 if(process.env.ORE){
  await p.waitForTimeout(400)
  await p.screenshot({path:process.env.ORE})
 }
 const checkMap=async pattern=>{
  await click('Trail map')
  assert.match(await p.locator('#mountainMap output').innerText(),pattern)
  if(process.env.DELIVERY&&pattern.source.startsWith('Deliver'))await p.screenshot({path:process.env.DELIVERY})
  await p.keyboard.press('Escape')
  await p.locator('#mountainMap').waitFor({state:'hidden'})
 }
 await checkMap(/Deliver electrum · Caldera rim/)
 await click('Turn around')
 await checkMap(/Turn back to deliver/)
 await click('Carry to Rim')
 await title('Stopped at Caldera rim')
 await checkMap(/Unload electrum/)
 await click('Restore hillside','Island road trial')
 assert.match(await p.locator('#tip').innerText(),/Carrying electrum/)
 await click('Walk to Rim','Waiting point','Resume')
 await title('Reached Caldera rim')
 await click('Unload ore')
 assert.equal(await p.getByRole('button',{name:'Unload ore'}).count(),0)
 await click('Foundry')
 assert.match(await p.locator('#tip').innerText(),/Electrum 1/)
 await click('Trade electrum for tin')
 assert.match(await p.locator('#tip').innerText(),/Electrum 0 · Tin 1/)
 await click('Quartz vein')
 assert.match(await p.locator('#title').innerText(),/2 left/)
 assert.deepEqual(errors,[])
 console.log('One lot persisted through restoration and traded for one tin')
}finally{await browser.close()}
