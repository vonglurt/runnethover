import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...labels)=>{
  for(const name of labels)await p.locator('#actions').getByRole('button',{name,exact:true}).click()
 }
 await click('Old town','Village','Stable','Pet','Groom')
 await p.getByText('Fern · Familiar',{exact:true}).waitFor()
 await click('Village','Stable')
 assert.match(await p.locator('#tip').innerText(),/3\/3/)
 await click('Fit bridle','Fit saddle')
 for(let i=0;i<2;i++){
  if(i)await click('Switch rider')
  await click('Mount')
  await p.getByText('Fern · Mounting',{exact:true}).waitFor()
  await p.waitForTimeout(1200)
  if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+'mount'+i+'.png'})
  await click('Walk')
  await p.waitForTimeout(1100)
  assert.match(await p.locator('#tip').innerText(),new RegExp('Rider '+(i+1)))
  if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+i+'.png'})
  await click('Halt','Dismount')
  await p.getByText('Fern · Dismounting',{exact:true}).waitFor()
  await p.getByText('Fern · Ready',{exact:true}).waitFor()
 }
 await p.locator('#reset').click()
 await click('Old town','Village','Stable')
 assert.match(await p.locator('#tip').innerText(),/0\/3/)
 assert.deepEqual(errors,[])
 console.log('Return, revisit, two rides, dismounts and reset passed')
}finally{await browser.close()}
