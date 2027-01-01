import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...labels)=>{
  for(const name of labels){console.log(name,await p.locator('#title').innerText());await p.locator('#actions').getByRole('button',{name,exact:true}).click({timeout:15000})}
 }
 p.setDefaultTimeout(90000)
 await click('East city','Firehouse','District post','Send letter')
 const tip=p.locator('#tip')
 await tip.filter({hasText:'To library'}).waitFor()
 await p.waitForTimeout(2300)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Leave post')
 await click('Next landmark','Next landmark','District post')
 await tip.filter({hasText:/Returning|Reply waiting/}).waitFor()
 await click('Read reply')
 await tip.filter({hasText:'Library reply'}).waitFor()
 assert.match(await tip.innerText(),/Pottery needs food/); await click('Village requests'); await p.locator('#villagePanel').getByText(/5 short/).waitFor()
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('runnethover.island.resume')).state.post.read===1)
 assert.deepEqual(errors,[])
 console.log('Firehouse to Library, return and saved reply passed')
}finally{await browser.close()}
