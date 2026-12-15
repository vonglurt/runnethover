import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...labels)=>{
  for(const name of labels)await p.getByRole('button',{name,exact:true}).first().click()
 }
 await click('Old town','Village','Village totals')
 await p.waitForTimeout(1800)
 const panel=p.locator('#villagePanel')
 assert.match(await panel.innerText(),/1 unmet water need/)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Trace water')
 assert.match(await p.locator('#tip').innerText(),/Full well.*Stone/)
 await p.mouse.move(499,425)
 await p.mouse.down()
 await p.mouse.move(505,546,{steps:10})
 await p.mouse.up()
 await p.getByText(/Potter drank and made a vessel/).waitFor()
 await click('Village totals')
 assert.match(await panel.innerText(),/0 unmet water needs/)
 await click('Close','Tour homes')
 assert.match(await p.locator('#tip').innerText(),/One vessel made/)
 assert.deepEqual(errors,[])
 console.log('Village totals, water trace, drink and Pottery passed')
}finally{await browser.close()}
