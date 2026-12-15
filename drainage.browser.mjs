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
 const tip=()=>p.locator('#tip').innerText()
 await click('Divide','Rain test','Equal rain')
 assert.equal((await tip()).match(/Spill 3/g).length,2)
 await click('Dry reset','From west')
 assert.match(await tip(),/Farm valley · In 12 · Soil 2 · Held 3 · Spill 7/)
 assert.match(await tip(),/East plain · In 4 · Soil 2 · Held 2 · Spill 0/)
 await p.waitForTimeout(850)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Dry reset','From east')
 assert.match(await tip(),/East plain · In 11 · Soil 2 · Held 3 · Spill 6/)
 await p.locator('#reset').click()
 await p.locator('#title').filter({hasText:'A harvest to share'}).waitFor()
 await click('Divide','Rain test')
 assert.equal((await tip()).match(/In 0/g).length,2)
 await click('Divide','Wind pass')
 assert.deepEqual(errors,[])
 console.log('Rain controls, both outlets, reset and return passed')
}finally{await browser.close()}
