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
 const follow=()=>click('East city','Firehouse','Meet residents')
 await follow()
 const tip=p.locator('#tip')
 await tip.filter({hasText:'Carrying leaves'}).waitFor()
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await p.click('#saveMenu')
 await p.click('#checkpoint')
 await p.locator('#saveStatus').filter({hasText:'Checkpoint saved'}).waitFor()
 await p.reload()
 await follow()
 await tip.filter({hasText:'Street clean · 1 bag'}).waitFor()
 await click('Next resident','Follow steward')
 assert.match(await p.locator('#title').innerText(),/Ada Brook/)
 assert.deepEqual(errors,[])
 console.log('Steward, checkpoint, first bin and follow passed')
}finally{await browser.close()}
