import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 page.setDefaultTimeout(90000)
 const click=async(...names)=>{for(const name of names)await page.locator('#actions').getByRole('button',{name,exact:true}).click()}
 const wait=re=>page.locator('#tip').filter({hasText:re}).waitFor()
 await page.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 await click('Farm belt','Wheat','Assign Ira')
 await wait(/Apprentice/)
 console.log(await page.locator('#tip').innerText())
 await click('Delivery crew')
 await page.waitForTimeout(2600)
 if(process.env.CAPTURE)await page.screenshot({path:'docs/98-crew.png'})
 await page.locator('#home').click()
 await click('Caldera','Island road trial','Walk with cart','Hurry')
 await wait(/(Following|Yielding).*Gap [34]\./)
 await click('Pause')
 await wait(/Waiting for walker/)
 console.log(await page.locator('#tip').innerText())
 await page.waitForTimeout(1100)
 if(process.env.CAPTURE)await page.screenshot({path:'docs/98-crossing.png'})
 await click('Resume','Road overview','Restore hillside')
 assert.deepEqual(errors,[])
 console.log('Crew and guided crossing passed')
}finally{await browser.close()}
