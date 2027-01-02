import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 page.setDefaultTimeout(45000)
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 const actions=name=>page.locator('#actions').getByRole('button',{name,exact:true})
 const click=async(...names)=>{for(const n of names)await actions(n).click()}
 const press=id=>page.locator('#'+id).click()
 const close=()=>page.locator('#savePanel').getByText('Close',{exact:true}).click()
 const check=async n=>page.waitForFunction(n=>document.getElementById('stock').innerText.includes('Pears '+n),n)
 await page.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 await click('Old town','Orchard','Pick pear','Pick pear','Share 1 pear')
 console.log(await page.locator('#stock').innerText())
 await press('home')
 await click('South cape','South stable','Stable','Pet','Groom','Fit bridle','Fit saddle')
 await press('home')
 await press('shape')
 await page.waitForTimeout(2200)
 for(const [x,y] of [[860,310],[390,360],[720,210],[600,460],[820,540]]){
  await page.mouse.click(x,y)
  await page.waitForTimeout(350)
  if(await actions('Undo').isEnabled())break
 }
 assert.ok(await actions('Undo').isEnabled(),'Expected sculpt edit')
 await press('saveMenu');await press('checkpoint')
 // Saving waits for the storage lock, so the message arrives a moment later.
 await page.locator('#saveStatus').filter({hasText:'Checkpoint saved'}).waitFor()
 console.log(await page.locator('#saveStatus').innerText(),await page.locator('#savedIsland').innerText())
 if(process.env.CAPTURE)await page.screenshot({path:process.env.CAPTURE})
 await close()
 await page.reload()
 await actions('Old town').waitFor()
 console.log('reload',await page.locator('#stock').innerText())
 await check(1)
 await press('shape')
 assert.ok(await actions('Undo').isEnabled())
 await click('Undo')
 assert.ok(await actions('Undo').isDisabled())
 await press('reset');await check(0)
 await press('saveMenu');await press('restoreIsland');await press('restoreIsland')
 await check(1)
 await press('shape')
 assert.ok(await actions('Undo').isEnabled())
 await press('home')
 await click('South cape','South stable','Stable')
 await actions('Mount').waitFor()
 assert.deepEqual(errors,[])
 console.log('Reload, undo, reset, restore and saddle passed')
}finally{await browser.close()}
