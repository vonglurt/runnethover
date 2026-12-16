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
 const map=p.locator('#mountainMap')
 const status=()=>map.locator('output').innerText()
 const close=()=>map.getByRole('button',{name:'Close'}).click()
 await click('Caldera','Island road trial','Trail map')
 assert.match(await status(),/High pass → Refuge → Caldera rim → Quartz vein/)
 await close()
 for(const [width,height,label,next] of [[1280,800,'Loop via Rim','Refuge'],[390,844,'Loop via stairs','Quartz vein'],[844,390,'Loop via Rim','Refuge']]){
  await p.setViewportSize({width,height})
  await click(label,'Hurry','Stop at Quartz')
  await p.waitForTimeout(1300)
  await click('Trail map')
  assert.ok((await status()).includes(next))
  assert.match(await status(),/Pick up electrum/)
  assert.ok(await map.evaluate(m=>m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight))
  const before=await p.locator('#tip').innerText()
  await p.waitForTimeout(500)
  assert.equal(await p.locator('#tip').innerText(),before)
  if(process.env.MAP)await p.screenshot({path:process.env.MAP+width+'.png'})
  await p.keyboard.press('Escape')
  await map.waitFor({state:'hidden'})
  await p.waitForFunction(t=>document.getElementById('tip').innerText!==t,before)
  await click('Pause','Skip Quartz stop','Trail map')
  assert.doesNotMatch(await status(),/Pick up/)
  await close()
  await click('Stop at Quartz','Turn around','Trail map')
  assert.doesNotMatch(await status(),/Pick up/)
  assert.match(await status(),/Next · High pass/)
  await close()
  await click('Resume','Road overview')
 }
 await click('Restore hillside')
 assert.match(await p.locator('#tip').innerText(),/Rice channel/)
 assert.deepEqual(errors,[])
 console.log('Mountain maps, directions, pause and restoration passed')
}finally{await browser.close()}
