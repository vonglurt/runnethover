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
 async function capture(name){
  await p.waitForTimeout(1600)
  if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+name+'.png'})
 }
 await click('Caldera','Lake view')
 await capture('crater')
 await click('Mountains','Rain')
 await capture('range')
 await click('Cloudwater')
 await capture('cloud')
 assert.match(await p.locator('#tip').innerText(),/Southbound · Rain 1/)
 await click('Clear')
 await p.getByText(/Southbound · Rain 0.00/).waitFor()
 assert.doesNotMatch(await p.locator('#tip').innerText(),/Outflow 0.00/)
 await click('North Beck')
 await p.getByText(/Northbound/).waitFor()
 await click('Auto')
 await p.locator('#home').click()
 await click('East city')
 await capture('city')
 await click('Firehouse')
 await capture('fire')
 assert.deepEqual(errors,[])
 console.log('Lake, weather, river direction, recession and city navigation passed')
}finally{await browser.close()}
