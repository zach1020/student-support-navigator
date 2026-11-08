import {nodes, resources} from './content.js';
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
  screen.append(element('p','Choose a topic to find a useful next step. Canvas support is available in this sprint.','intro'));
  const cards=element('div',null,'cards');
  const start=button('Canvas access or missing course',()=>nav.start()); cards.append(start);
  for(const topic of ['Course registration','Academic support']) {const card=element('div',null,'planned');card.append(element('strong',topic),element('span','Planned for Sprint 2'));cards.append(card);}
  screen.append(cards);
 } else {
  screen.append(element('p','Canvas support','context'));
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
