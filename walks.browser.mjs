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
 await click('Trails','Spring bridge')
 await p.getByText(/To Spring bridge · 1[567] left/).waitFor()
 await click('Pause','Brisk pace','Turn back','Resume')
 await p.locator('#title').filter({hasText:/^Old town$/}).waitFor()
 await click('Spring bridge','Skip to stop')
 await p.getByText(/2 \/ 17 visited/).waitFor()
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Rice terraces','Trail map')
 const title=await p.locator('#title').innerText()
 await p.waitForTimeout(400)
 assert.equal(await p.locator('#title').innerText(),title)
 assert.equal(await p.locator('#walkMap li').count(),17)
 await p.getByText('Back',{exact:true}).click()
 await click('Skip to stop','Mill gap','Skip to stop','Farm lane','Skip to stop','Sail club','Skip to stop','South pier','Skip to stop')
 await p.getByText(/7 \/ 17 visited/).waitFor()
 await p.locator('#home').click()
 await click('South cape','South stable','Stable')
 await p.getByRole('button',{name:'Pet',exact:true}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Trail navigation and stable entry passed')
}finally{await browser.close()}
