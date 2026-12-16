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
 await click('Farm belt','Depot traffic','Open bay','Assign Ira','Assign Sol','Assign Mae')
 await p.getByText(/Ira inbound/).waitFor()
 await click('Pause Ira')
 await p.getByText(/Paused in lane · Ira · Queue Sol → Mae.*Bay open/).waitFor({timeout:45000})
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Assign Ira')
 await p.getByText(/Ira returning \+ Sol inbound/).waitFor()
 await click('Close bay','Farm belt')
 await p.getByText(/Ira [1-9].*Sol [1-9].*Mae [1-9]/).waitFor({timeout:60000})
 await click('Depot traffic')
 await p.getByText('Open bay',{exact:true}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Bay staging, shared return, closing and delivery passed')
}finally{await browser.close()}
