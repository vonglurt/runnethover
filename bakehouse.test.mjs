import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 page.on('pageerror',console.error)
 await page.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...names)=>{
  for(const name of names)await page.locator('#actions').getByRole('button',{name,exact:true}).click()
 }
 const stock=async expected=>assert.deepEqual(await page.locator('#stock b').allTextContents(),expected.split(''))
 await click('Old town','Orchard','Pick pear','Share 1 pear','Village','Tour homes','Next house','Enter bakehouse')
 await stock('0210')
 await click('Prepare meal','Leave bakehouse','Enter bakehouse','Plate meal')
 await stock('0210')
 assert.match(await page.locator('#tip').innerText(),/Orchard.*Plate/)
 if(process.env.CAPTURE)await page.screenshot({path:process.env.CAPTURE})
 await click('Serve meal','Leave bakehouse','Enter bakehouse')
 await stock('0201')
 assert.match(await page.locator('#tip').innerText(),/empty/)
 console.log('Bakehouse passed')
}finally{await browser.close()}
