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
 async function capture(name){
  await p.waitForTimeout(1500)
  if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+name+'.png'})
 }
 await click('Divide')
 await capture('divide')
 await click('Wind pass')
 await capture('wind')
 await click('Mill gap')
 await capture('mill')
 await click('East city')
 await capture('eastern')
 await p.locator('#home').click()
 await click('Trails','Pond bend','Skip to stop','Wind pass','Skip to stop')
 await capture('passing')
 await click('East library','Skip to stop')
 await p.locator('#title').filter({hasText:'East library'}).waitFor()
 await p.locator('#home').click()
 await click('Trails','Wind pass','Skip to stop','Pond bend','Skip to stop','Old town','Skip to stop','Spring bridge','Skip to stop','Mill gap','Skip to stop','Farm lane','Skip to stop')
 await p.locator('#home').click()
 await click('Farm belt')
 await capture('farms')
 await click('Squash','Assign Mae','Follow cart')
 await p.getByText(/1 delivered/).waitFor({timeout:60000})
 assert.deepEqual(errors,[])
 console.log('Divide overview, two passes and the new squash route passed')
}finally{await browser.close()}
