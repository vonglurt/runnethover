import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 const click=name=>p.locator('#actions').getByRole('button',{name,exact:true}).click({timeout:25000})
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 await click('Old town')
 await click('Spring')
 await click('Start season')
 const tip=p.locator('#tip')
 await tip.filter({hasText:/Dry season · Next rain in 3\d s/}).waitFor({timeout:120000})
 console.log(await tip.innerText())
 assert.match(await tip.innerText(),/At mouth 0\.[1-9]/)
 if(process.env.CAPTURE)await p.screenshot({path:'docs/105-spring.png'})
 await click('River mouth')
 await p.waitForTimeout(2000)
 await click('Pause season')
 await tip.filter({hasText:'Season paused'}).waitFor()
 const held=await tip.innerText()
 await p.waitForTimeout(500)
 assert.equal(await tip.innerText(),held)
 await click('Resume season')
 await tip.filter({hasText:'Dry season'}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Spring, mouth, pause and resume passed')
}finally{await browser.close()}
