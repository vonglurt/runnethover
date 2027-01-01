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
 p.setDefaultTimeout(50000)
 const fire=process.env.DISTRICT==='Firehouse'
 await click('East city','Firehouse')
 if(!fire)await click('Next landmark','Next landmark')
 await click('House calls')
 assert.match(await p.locator('#title').innerText(),fire?/Firehouse/:/Library/)
 const tip=p.locator('#tip')
 await tip.filter({hasText:'At the door'}).waitFor({timeout:120000})
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await tip.filter({hasText:'Rejoining'}).waitFor()
 await click('Leave doorstep')
 assert.deepEqual(errors,[])
 console.log('Door and return passed')
}finally{await browser.close()}
