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
 const before=!!process.env.BASELINE
 async function shot(id){
  await p.evaluate(()=>new Promise(resolve=>{
   let n=20
   function frame(){if(--n)requestAnimationFrame(frame);else resolve()}
   frame()
  }))
  await p.screenshot({path:'docs/126-'+(before?'before-':'')+id+'.jpg',quality:91})
  console.log(id)
 }
 async function home(...steps){
  await p.click('#home')
  await p.locator('#title').filter({hasText:'A harvest to share'}).waitFor()
  await click(...steps)
 }
 await click('East city','Firehouse')
 if(!process.env.RESUME)for(const id of ['firehouse','court','library','museum','police','estate','falls','rice']){
  if(id!=='firehouse')await click('Next landmark')
  if(!before||['firehouse','library'].includes(id))await shot(id)
  if(before&&id==='library')break
 }
 if(!before){
  for(const [id,...steps] of [
   ['village','Village'],['orchard','Old town','Orchard'],['pond','Old town','Fish farm'],
   ['pasture','Old town','Billy’s pasture'],['spring','Old town','Spring'],
   ['fields','Farm belt'],['depot','Farm belt','Depot traffic'],['wheat','Farm belt','Wheat'],['beans','Farm belt','Beans'],['squash','Farm belt','Squash'],['harbor','Fishing port'],['mill','Fishing port','Spruce mill'],
   ['pier','Fishing port','Fishing pier'],['light','Fishing port','North light'],
   ['waterfront','East city','Coast road','Waterfront'],['crofts','East city','East crofts','Family farm']
  ]){if(process.env.RESUME&&!process.env.RESUME.split(',').includes(id))continue;await home(...steps);await shot(id)}
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
