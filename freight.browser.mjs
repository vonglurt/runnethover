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
 await click('Farm belt')
 for(const [crop,name] of [['Wheat','Ira'],['Beans','Sol'],['Squash','Mae']]){
  await click(crop,'Assign '+name,'Farm belt')
 }
 await p.waitForTimeout(1700)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await p.getByText(/Ira [1-9].*Sol [1-9].*Mae [1-9]/).waitFor({timeout:60000})
 console.log(await p.locator('#tip').innerText())
 await click('Squash','Follow cart','Pause Mae')
 await p.getByText(/Mae · Off duty/).waitFor()
 assert.deepEqual(errors,[])
}finally{await browser.close()}
