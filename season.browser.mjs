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
 await click('Farm belt','Beans','Cistern','Use cistern','Start season')
 await p.getByText(/Bean cistern · 6 \/ 6/).waitFor()
 await p.getByText(/Wet season/).waitFor()
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Pause season')
 assert.match(await tip(),/Season paused/)
 await click('Rain test')
 assert.match(await tip(),/Farm valley · In 12/)
 await click('Resume season')
 await p.getByText(/Dry season/).waitFor({timeout:60000})
 assert.match(await tip(),/Farm valley · In 24/)
 await click('Dry reset','Cistern')
 assert.match(await tip(),/Manual rain/)
 assert.match(await p.locator('#title').innerText(),/0 \/ 6/)
 assert.deepEqual(errors,[])
 console.log('Season start, pause, second pulse and dry reset passed')
}finally{await browser.close()}
