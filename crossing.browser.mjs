import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 const click=name=>page.locator('#actions').getByRole('button',{name,exact:true}).click({timeout:60000})
 for(const name of ['Caldera','Island road trial','Flume crossing'])await click(name)
 await page.waitForTimeout(3500)
 assert.match(await page.locator('#tip').innerText(),/Freight paused .*Rice channel cover 5.10/)
 if(process.env.CAPTURE)await page.screenshot({path:process.env.CAPTURE})
 await click('Restore hillside')
 await page.locator('#actions').getByText('Island road trial',{exact:true}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Flume view and return passed')
}finally{await browser.close()}
