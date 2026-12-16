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
 await click('Preview road')
 for(const i of [2,3,4,5,6,7,1]){
  assert.equal(await p.locator('#title').innerText(),'Proposed road · '+i+' / 7')
  assert.match(await p.locator('#tip').innerText(),/Paddy overlap 0/)
  if(i===4&&process.env.CAPTURE){
   await p.waitForTimeout(600)
   await p.screenshot({path:process.env.CAPTURE+'plan.png'})
  }
  await click('Next section')
 }
 await click('Check uphill')
 assert.match(await p.locator('#tip').innerText(),/terrain 499 .*Gold trail 1877/)
 if(process.env.CAPTURE){
  await p.waitForTimeout(500)
  await p.screenshot({path:process.env.CAPTURE+'sweep.png'})
 }
 await click('Check downhill')
 assert.match(await p.locator('#tip').innerText(),/terrain 484 .*Gold trail 1880/)
 await click('Trial earthworks')
 assert.match(await p.locator('#tip').innerText(),/protected 0.*Terrain 0 \/ 0.*Trail 1988 \/ 1991/)
 if(process.env.CAPTURE){
  await p.waitForTimeout(500)
  await p.screenshot({path:process.env.CAPTURE+'works.png'})
 }
 await click('Compare access')
 assert.match(await p.locator('#tip').innerText(),/328 pairs.*24.95 s shared vs 0.14 s east/)
 if(process.env.CAPTURE){
  await p.waitForTimeout(500)
  await p.screenshot({path:process.env.CAPTURE+'access.png'})
 }
 await click('Contour walk')
 assert.match(await p.locator('#tip').innerText(),/123.8 units.*0.09 s east.*peak 1.67.*Full width 2.58.*Quartz gap 0.27/)
 if(process.env.CAPTURE){
  await p.waitForTimeout(500)
  await p.screenshot({path:process.env.CAPTURE+'contour.png'})
 }
 await click('Foundations')
 assert.match(await p.locator('#tip').innerText(),/3383 walker samples · 0 possible contacts/)
 for(const label of ['Lower bend','Upper bend','Quartz landing']){
  assert.ok((await p.locator('#title').innerText()).includes(label))
  if(process.env.CAPTURE){
   await p.waitForTimeout(400)
   await p.screenshot({path:process.env.CAPTURE+label.split(' ')[0]+'.png'})
  }
  await click('Next landing')
 }
 await click('Contour walk','Direct stairs')
 assert.match(await p.locator('#tip').innerText(),/peak 9.57/)
 await click('Section view','Walking trail','Previous','Caldera','Start climb','Next bend')
 assert.match(await p.locator('#tip').innerText(),/Elevation/)
 assert.deepEqual(errors,[])
}finally{await browser.close()}
