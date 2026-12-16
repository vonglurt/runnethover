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
 await click('Caldera','Mountains','Rain','Crater Lake')
 await p.waitForTimeout(1100)
 if(process.env.CAPTURE)await p.screenshot({path:'/tmp/caldera-view.png'})
 await click('Mines & foundry')
 assert.ok(await p.getByText('Cast bronze',{exact:true}).isDisabled())
 for(let i=1;i<=3;i++){
  await click('Copper mine','Mine copper','Mine copper','Foundry','Iron mine','Mine iron','Foundry','Quartz vein','Mine electrum','Foundry','Trade electrum for tin','Cast bronze','Smelt iron','Repair sluice')
  assert.match(await p.locator('#title').innerText(),new RegExp(i+' / 3 repaired'))
 }
 await click('Rice terraces','Close middle gate','Release 4 units')
 assert.match(await p.locator('#tip').innerText(),/3 → 0 → 0.*Spill 1/)
 await click('Open middle gate','Release 4 units','Release 4 units')
 assert.match(await p.locator('#tip').innerText(),/3 → 3 → 3.*In 12 · Spill 3/)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Harvest rice')
 assert.match(await p.locator('#tip').innerText(),/Used 9 · Pantry 3/)
 await p.getByText(/Rice channel 12\/12/).waitFor()
 await click('Inspect lift')
 for(let i=1;i<=3;i++){
  await click('Divert lake spill')
  await p.getByText(/Lifting 4 units/).waitFor()
  assert.ok(await p.getByText('Divert lake spill',{exact:true}).isDisabled())
  if(i===2&&process.env.LIFT_CAPTURE){
   await p.waitForTimeout(1470)
   await p.screenshot({path:process.env.LIFT_CAPTURE})
  }
  await p.getByText(/Rim spring/).waitFor()
 }
 await click('All terraces')
 assert.match(await p.locator('#tip').innerText(),/3 → 3 → 3.*Lake used 12.*In 24 · Spill 6/)
 if(process.env.LAKE_CAPTURE)await p.screenshot({path:process.env.LAKE_CAPTURE})
 await click('Village','Enter bakehouse')
 assert.match(await p.locator('#tip').innerText(),/Upper terrace · Rice/)
 await click('Prepare meal','Plate meal','Serve meal')
 await p.locator('#home').click()
 assert.deepEqual(await p.locator('#stock b').allTextContents(),['0','2','2','1'])
 await click('Caldera','Mines & foundry')
 await click('Copper mine')
 assert.ok(await p.getByText('Mine copper',{exact:true}).isDisabled())
 await p.locator('#reset').click()
 await click('Caldera','Mines & foundry')
 assert.match(await p.locator('#title').innerText(),/0 \/ 3/)
 assert.deepEqual(errors,[])
 console.log('Three sluices, exhaustion and reset passed')
}finally{await browser.close()}
