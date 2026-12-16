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
 const title=()=>p.locator('#title').innerText()
 await click('Farm belt','Beans','Cistern','Link second tank','Rain test','From west','Cistern')
 assert.match(await title(),/7 \/ 12/)
 assert.ok(await p.getByText('Drain to 6 to unlink',{exact:true}).isDisabled())
 await click('Rain test','From west','Cistern')
 assert.match(await title(),/12 \/ 12/)
 assert.match(await tip(),/Overflow 7/)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Rain test','Dry reset','Cistern')
 assert.match(await title(),/0 \/ 12/)
 await click('Unlink tank')
 assert.match(await title(),/0 \/ 6/)
 await click('Link second tank')
 await p.locator('#reset').click()
 await click('Farm belt','Beans','Cistern')
 assert.match(await title(),/0 \/ 6/)
 assert.deepEqual(errors,[])
 console.log('Tank linking, capacity guard, overflow and both reset modes passed')
}finally{await browser.close()}
