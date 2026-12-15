import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...names)=>{
  for(const name of names)await page.locator('#actions').getByRole('button',{name,exact:true}).click()
 }
 await click('Old town','Village','Residents')
 for(const name of ['Walk','Bend','Saddle']){
  if(name!=='Walk')await click(name)
  await page.waitForTimeout(650)
  await click('Pause')
  assert.equal(await page.locator('#title').innerText(),'Residents · '+name)
  if(process.env.CAPTURE)await page.screenshot({path:process.env.CAPTURE+name+'.png'})
  await click('Turn','Resume')
 }
 await click('Village','Enter bakehouse','Leave bakehouse')
 assert.deepEqual(errors,[])
 console.log('All poses, turn, pause and return passed')
}finally{await browser.close()}
