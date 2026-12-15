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
 await click('South cape','South stable','Stable','Pet','Groom','Fit bridle','Fit saddle','Mount','Lake race','Sprint')
 await p.locator('#title').filter({hasText:/Sprint · /}).waitFor()
 await p.getByText(/Sprint · −40 energy/).waitFor()
 await p.getByText(/Canter · /).waitFor()
 assert.ok(await p.getByRole('button',{name:'Sprint',exact:true}).isDisabled())
 for(let i=1;i<=3;i++){
  await p.getByText('Gates '+i+'/3').waitFor({timeout:60000})
  if(i===1&&process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 }
 await p.getByText(/Lap complete/).waitFor({timeout:60000})
 console.log(await p.locator('#title').innerText())
 assert.match(await p.locator('#comparison').innerText(),/Best 33\.60 s/)
 await click('Restart lap')
 await p.getByText(/Start · 0.00 s/).waitFor()
 await click('Return to ring','Dismount')
 await p.getByText('Fern · Ready',{exact:true}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Gate order, finish, restart and dismount passed')
}finally{await browser.close()}
