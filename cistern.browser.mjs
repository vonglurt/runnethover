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
 await click('Divide','Rain test','From west','Cistern')
 assert.match(await tip(),/Overflow 1/)
 await click('Use cistern','Assign Sol')
 await p.waitForTimeout(800)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await p.getByText(/Used 2 · Overflow 1.*1 delivered/).waitFor({timeout:45000})
 await click('Rain test','Dry reset','Cistern')
 assert.match(await p.locator('#title').innerText(),/0 \/ 6/)
 await click('Beans','Cistern','Use timed refill')
 assert.match(await tip(),/Timed refill active/)
 assert.deepEqual(errors,[])
 console.log('Cistern fill, bean draw, delivery and dry reset passed')
}finally{await browser.close()}
