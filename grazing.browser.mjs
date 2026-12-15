import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...labels)=>{
  for(const name of labels)await p.locator('#actions').getByRole('button',{name,exact:true}).click()
 }
 const check=async pattern=>assert.match(await p.locator('#tip').innerText(),pattern)
 await click('Old town','Billy’s pasture','Shared pasture','Add 3 sheep','Graze one day')
 await check(/west 52%.*2 without water/)
 await click('Close trough')
 await check(/6 without water/)
 await click('Graze one day','Rotate','Open trough','Graze one day')
 await check(/west 20%, east 52%/)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Remove 3 sheep','Billy’s pasture','Shared pasture')
 await check(/west 20%, east 52%.*0 without water/)
 await click('Start over')
 await check(/west 100%, east 100%/)
 assert.deepEqual(errors,[])
 console.log('Crowding, water, rotation, return and reset passed')
}finally{await browser.close()}
