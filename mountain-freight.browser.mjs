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
 await click('Caldera','Cart survey')
 for(const i of [2,3,4,5,6,7,1]){
  assert.equal(await p.locator('#title').innerText(),'Cart survey · '+i+' / 7')
  assert.match(await p.locator('#tip').innerText(),[1,3,5].includes(i)?/Within limits/:/Needs work/)
  if(process.env.CAPTURE&&[2,7].includes(i)){
   await p.waitForTimeout(500)
   await p.screenshot({path:process.env.CAPTURE+i+'.png'})
  }
  await click('Next section')
 }
 await click('Previous','Caldera','Start climb','Next bend')
 assert.match(await p.locator('#tip').innerText(),/Elevation/)
 assert.deepEqual(errors,[])
}finally{await browser.close()}
