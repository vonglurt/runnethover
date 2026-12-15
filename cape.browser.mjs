import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=name=>p.locator('#actions').getByRole('button',{name,exact:true}).click()
 for(const name of ['South cape','Willow Lake','Grass oval','South stable','Stable','Village','Old town']){
  if(name==='Old town')await p.locator('#home').click()
  await click(name)
  await p.waitForTimeout(name==='South cape'?2000:650)
  assert.equal(await p.locator('#title').innerText(),name==='Stable'?'Fern · Meet':name)
  if(name==='South cape'&&process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 }
 assert.deepEqual(errors,[])
 console.log('Cape views, Fern, Village and Old town passed')
}finally{await browser.close()}
