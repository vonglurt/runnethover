import {lanes} from './gardens.js'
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
 async function inspect(id){
  await click('Village','Tour homes')
  await p.locator('#tip').filter({hasText:/Reserved next.*Otis · Squash/}).waitFor()
  await click('Next house')
  await p.locator('#tip').filter({hasText:/Reserved · East Crofts · Mira · Beans/}).waitFor()
  if(process.env.CROPS){
   await p.evaluate(()=>new Promise(done=>{
    let n=26
    function step(){if(--n)requestAnimationFrame(step);else done()}
    step()
   }))
   await p.screenshot({path:process.env.CROPS+'-'+id+'.png'})
  }
 }
 await p.click('#saveMenu')
 await p.click('#checkpoint')
 await p.locator('#saveStatus').filter({hasText:'Checkpoint saved'}).waitFor()
 await p.addInitScript(d=>{
  if(sessionStorage.fixture)return
  sessionStorage.fixture='1'
  const saved=JSON.parse(localStorage.getItem('runnethover.island.checkpoint')),s=saved.state
  // A saved squash precedes Mira's live delivery.
  s.ledger+=256
  s.queue.push({source:'East Crofts · Otis · Squash',color:0xe9a433})
  s.drainage.weather.running=true
  Object.assign(s.gardens,{active:true,carrier:0,d,next:1})
  Object.assign(s.gardens.plots[0],{rain:360,ready:true})
  localStorage.setItem('runnethover.island.resume',JSON.stringify(saved))
 },lanes[0].length)
 await p.reload()
 await inspect('first')
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('runnethover.island.resume')).state.queue.length===2)
 await p.reload()
 await inspect('reload')
 await click('Enter bakehouse','Prepare meal','Plate meal','Serve meal')
 await p.waitForFunction(()=>{
  const s=JSON.parse(localStorage.getItem('runnethover.island.resume')).state
  return s.ledger>>16===1&&s.queue.length===1&&s.queue[0].source.endsWith('Mira · Beans')
 })
 await p.reload()
 await click('Village','Tour homes')
 await p.locator('#tip').filter({hasText:/Served/}).waitFor()
 await click('Next house')
 await p.locator('#tip').filter({hasText:/Reserved next.*Mira · Beans/}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Squash and beans retained their homes across reload and service')
}finally{await browser.close()}
