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
 await click('Farm belt','Runoff','Step','Run water','Pause flow','Reset water')
 for(const bed of ['11.23','13.22','8.54']){
  if(bed==='13.22')await click('Reset water','Stack stone','Stack stone','Stack stone')
  if(bed==='8.54')await click('Reset water','Till row')
  await click('Run water')
  await p.getByText('Runoff · 40 / 40',{exact:true}).waitFor()
  const report=await p.locator('#tip').innerText()
  console.log(report)
  assert.ok(report.includes('Front bed '+bed))
 }
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('New plot','Farm belt','Runoff')
 assert.match(await p.locator('#tip').innerText(),/0 stacked/)
 assert.deepEqual(errors,[])
}finally{await browser.close()}
