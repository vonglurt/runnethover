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
 await click('Caldera','Cart survey','Preview road','Dispatch trial')
 const tip=()=>p.locator('#tip').innerText()
 assert.match(await tip(),/From iron.*0 samples below.*3\/3 carts/)
 if(process.env.CAPTURE){
  await p.waitForTimeout(600)
  await p.screenshot({path:process.env.CAPTURE})
 }
 await click('Try timer')
 assert.match(await tip(),/9 samples below/)
 await click('From quartz','Next scenario')
 assert.match(await tip(),/From quartz.*Walk through.*0 samples below/)
 await click('Next scenario')
 assert.match(await tip(),/9 samples below/)
 await click('Wait for exit')
 assert.match(await tip(),/0 samples below/)
 await click('Section view','Walking trail','Caldera')
 await p.locator('#home').click()
 await click('Trails')
 assert.equal(await p.locator('#title').innerText(),'Old town')
 assert.deepEqual(errors,[])
 console.log('Dispatch scenarios and return to walking passed')
}finally{await browser.close()}
