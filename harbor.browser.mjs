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
 const shot=async name=>{
  await p.waitForTimeout(2000)
  console.log(name,await p.locator('#tip').innerText())
  if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+name+'.png'})
 }
 await click('Fishing port','Mill & haul')
 await shot('port')
 await click('Spruce mill')
 await shot('mill')
 await click('Fishing pier','Build boat')
 await shot('dock')
 await click('Cloudwater Harbor')
 await shot('harbor')
 await click('Go fishing','East crofts')
 await shot('farms')
 await click('Family farm')
 await shot('croft')
 await click('East city','Coast road')
 await shot('road')
 await click('Waterfront')
 await shot('waterfront')
 await click('Coast coach')
 await shot('coach')
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('runnethover.island.resume')).state.yard.boats===1)
 await p.reload()
 await click('Fishing port')
 await p.locator('#tip').filter({hasText:'1/3 boats'}).waitFor()
 await p.locator('#tip').filter({hasText:/1 catch/}).waitFor({timeout:125000})
 assert.match(await p.locator('#stock').innerText(),/Meals\s*1/i)
 assert.deepEqual(errors,[])
 console.log('Saved boat, return and meal passed')
}finally{await browser.close()}
