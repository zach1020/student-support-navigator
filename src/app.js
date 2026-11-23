import {nodes, resources, scenarios} from './content.js';
import {Navigator} from './controller.js';
const nav = new Navigator();
const screen = document.querySelector('#screen');
function element(tag, text, className) { const el=document.createElement(tag); if(text) el.textContent=text; if(className) el.className=className; return el; }
function button(text, action, secondary=false) {const b=element('button',text,secondary?'secondary':''); b.type='button'; b.addEventListener('click',()=>{action();render();}); return b;}
function render(focus=true) {
 screen.replaceChildren();
 const node=nodes[nav.current];
 const h=element('h1',node?.title || 'Where do you need help?'); h.tabIndex=-1; screen.append(h);
 if (!nav.current) {
  screen.append(element('p','Choose a topic to find a useful next step. Choose Canvas, registration, or academic support.','intro'));
  const cards=element('div',null,'cards');
  for(const [id, scenario] of Object.entries(scenarios)) cards.append(button(scenario.title,()=>nav.start(id)));
  screen.append(cards);
 } else {
  screen.append(element('p',scenarios[nav.scenario].title,'context'));
  if(node.choices) {
   const form=element('form'); const set=element('fieldset'); const legend=element('legend','Choose one answer'); set.append(legend);
   node.choices.forEach((choice,index)=>{const label=element('label',null,'choice'); const radio=element('input');radio.type='radio';radio.name='answer';radio.value=String(index);radio.required=true;radio.checked=nav.selected===index;label.append(radio,document.createTextNode(choice.label));set.append(label);});
   const next=element('button','Continue');next.type='submit';form.append(set,next);
   form.addEventListener('submit',e=>{e.preventDefault();const value=new FormData(form).get('answer');if(value!==null&&nav.choose(Number(value)))render();});screen.append(form);
  } else {
   screen.append(element('p',node.action,'intro'));
   const links=element('div',null,'resources');links.append(element('h2','Official resources'));
   for(const id of node.refs) {const [name,url]=resources[id];const a=element('a',`${name} ↗ (opens in a new tab)`);a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(a);}
   screen.append(links,element('p','Guidance is based on your answers. University staff and official systems make support and enrollment decisions.','note'));
  }
  const controls=element('nav',null,'controls');controls.setAttribute('aria-label','Question navigation');
  const back=button('Back',()=>nav.back(),true);back.disabled=nav.history.length===0;
  controls.append(back,button('Restart',()=>nav.restart(),true),button('Return to Scenarios',()=>nav.home(),true));screen.append(controls);
 }
 if(focus) h.focus();
}
render(false);
