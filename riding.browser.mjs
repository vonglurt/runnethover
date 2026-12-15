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
 await click('South cape','South stable','Stable','Pet','Groom','Fit bridle','Fit saddle','Mount','Willow trail','Walk')
 await p.getByText(/2 \/ 64 units/).waitFor()
 await click('Halt','Canter')
 await p.getByText(/(38|39|40) \/ 64 units/).waitFor({timeout:60000})
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+'lookout.png'})
 await p.getByText(/Shore reached/).waitFor({timeout:60000})
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+'shore.png'})
 await click('Turn around','Canter')
 await p.getByText(/Stable reached/).waitFor({timeout:90000})
 await click('Return to ring','Dismount')
 await p.getByText('Fern · Ready',{exact:true}).waitFor()
 assert.equal(await p.locator('#title').innerText(),'Fern · Ready')
 assert.deepEqual(errors,[])
 console.log('Stable to shore, return and dismount passed')
}finally{await browser.close()}
