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
 const title=hasText=>p.locator('#title').filter({hasText}).waitFor({timeout:180000})
 const tip=()=>p.locator('#tip').innerText()
 await click('Caldera','Island road trial','Quartz to High pass','Turn around')
 await title('Reached Quartz vein')
 await click('Pack electrum · 3 left','Road overview','Eastern detour to Rim','Hurry')
 await title('Eastern detour · To Caldera rim')
 assert.match(await tip(),/Carrying electrum/)
 await p.locator('#tip').filter({hasText:/\b[45]\d\.\d left/}).waitFor({timeout:150000})
 await click('Pause','Turn around')
 await title('Eastern detour · To High pass')
 await click('Trail map')
 assert.match(await p.locator('#mountainMap output').innerText(),/Turn back to deliver/)
 await p.keyboard.press('Escape')
 await click('Turn around')
 if(process.env.DETOUR){
  await p.waitForTimeout(500)
  await p.screenshot({path:process.env.DETOUR})
 }
 await click('Resume')
 await title('Reached Caldera rim')
 assert.match(await tip(),/Carrying electrum/)
 await click('Unload ore','Return trip')
 await title('Reached High pass')
 await click('Road overview','Eastern detour to High pass','Pause','Restore hillside')
 assert.match(await tip(),/Rice channel/)
 await click('Island road trial','Walk to Rim','Waiting point','Resume')
 await title('Reached Caldera rim')
 await click('Foundry')
 assert.match(await tip(),/Electrum 1/)
 assert.deepEqual(errors,[])
 console.log('Packed detour, both directions, map, restoration and delivery passed')
}finally{await browser.close()}
