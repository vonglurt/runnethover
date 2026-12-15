export function readDay(orchardDay,mode,day,rule){
 const bits=orchardDay(mode,day,Number(rule))
 if(bits===-1)throw new RangeError('Unknown orchard day or choice')
 return {lanterns:bits&255,ira:bits>>>8&255,sol:bits>>>16&255,pantry:bits>>>24&15,thanks:bits>>>28&3,taught:!!(bits&1<<30)}
}

export function lanternStudy(orchardDay){
 const dialog=document.createElement('dialog')
 dialog.id='lanternStudy'
 dialog.setAttribute('aria-labelledby','studyTitle')
 dialog.innerHTML=`
  <button id="exitStudy">Close</button>
  <small>ORCHARD · EIGHT DAYS</small>
  <h2 id="studyTitle">Lantern workshop</h2>
  <div id="choices"><button>Wait</button> <button>Offer</button> <button>Take</button></div>
  <p id="choiceNote"></p>
  <div id="lanternCounts"></div>
  <div id="workDays" aria-label="Choose a day"></div>
  <p id="workStats" aria-live="polite"></p>
  <button id="mentorToggle">Invite mentor</button>
  <p id="lesson" aria-live="polite"></p>
  <div id="ruleNote">Each solo workday adds one skill point. At skill four, the next lantern takes one workday instead of two. Hunger still comes first.</div>`
 document.body.append(dialog)
 const el=id=>dialog.querySelector('#'+id)
 el('exitStudy').onclick=()=>dialog.close()
 let mode=1,day=8,mentor=false
 el('mentorToggle').onclick=()=>{mentor=!mentor;render()}
 const choices=[...el('choices').children]
 choices.forEach((b,i)=>b.onclick=()=>{mode=i;render()})
 const days=Array.from({length:8},(_,i)=>{
  const button=document.createElement('button')
  button.textContent=i+1
  button.setAttribute('aria-label','Day '+(i+1))
  button.onclick=()=>{day=i+1;render()}
  el('workDays').append(button)
  return button
 })
 function render(){
  const base=readDay(orchardDay,mode,day,false),fast=readDay(orchardDay,mode,day,true)
  choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
  days.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===day-1)))
  el('choiceNote').textContent=['Leave four pears on the trees.','Share four pears with the village.','Keep four pears in reserve.'][mode]
  const pupil=readDay(orchardDay,mode,day,2)
  const shown=mentor?pupil:fast
  el('mentorToggle').setAttribute('aria-pressed',String(mentor))
  el('mentorToggle').textContent=mentor?'Remove mentor':'Invite mentor · 2 thanks'
  el('lesson').textContent=shown.thanks+' thanks left. '+(mentor&&pupil.taught?
   'Sol earned one extra skill point on the first eligible workday.':
   (mode!==1?'This choice earns no thanks.':mentor?(shown.thanks>=2?'Sol will learn on the next workday.':'Waiting for two thanks.'):'Sol can learn once, after meals.'))
  el('lanternCounts').innerHTML=(mentor?[base,fast,pupil]:[base,fast]).map((row,i)=>
   '<div><span>'+['Original','Skill bonus','Mentored'][i]+'</span><div aria-hidden="true">'+
    Array.from({length:8},(_,j)=>'<i class="'+(j<row.lanterns?'lit':'')+'"></i>').join('')+
    '</div><b>'+row.lanterns+'</b></div>').join('')
  const extra=shown.lanterns-(mentor?fast:base).lanterns
  el('workStats').textContent='Day '+day+' · Ira skill '+fast.ira+' · Sol skill '+shown.sol+' · Pantry '+fast.pantry+' · '+(extra?'+'+extra+' lantern':'Same output')+(mentor?' vs skill bonus':'')
 }
 return ()=>{mode=1;day=8;mentor=false;render();dialog.showModal()}
}
