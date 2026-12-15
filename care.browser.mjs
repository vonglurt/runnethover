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
 await click('Old town','Billy’s pasture','Watch shepherd')
 await p.getByText(/Billy drank/).waitFor()
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Visit potter')
 await p.waitForTimeout(2200)
 assert.equal(await p.locator('#tip').innerText(),'')
 if(process.env.CAPTURE)await p.screenshot({path:'/tmp/potter-before.png'})
 await p.mouse.move(499,425)
 await p.mouse.down()
 await p.mouse.move(505,546,{steps:12})
 await p.mouse.up()
 await p.getByText(/Potter drank/).waitFor({timeout:30000})
 console.log(await p.locator('#tip').innerText())
 await click('Inspect potter')
 assert.match(await p.locator('#tip').innerText(),/Relieved.*Well full.*Player/)
 const file=p.waitForEvent('download')
 await click('Save events')
 const download=await file
 const {readFile}=await import('node:fs/promises')
 const rows=(await readFile(await download.path(),'utf8')).trim().split('\n').map(line=>JSON.parse(line))
 assert.deepEqual(rows.map(e=>e.action),['open route','drink','first action','open route','drink'])
 assert.deepEqual(errors,[])
}finally{await browser.close()}
