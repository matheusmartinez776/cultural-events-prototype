'use strict';
const KEY = 'cultural-events-v1';
function validate(raw) {
  const event = {};
  for (const [key,max] of Object.entries({title:100,location:150,description:1000,contact:150})) {
    event[key] = String(raw[key] || '').trim();
    if (!event[key] || event[key].length > max) throw new Error('Invalid '+key);
  }
  const date = String(raw.date || '');
  const parsed = new Date(date+'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0,10)!==date) throw new Error('Invalid date');
  return {...event,date};
}
function agenda(events, query='') {
  const q=query.trim().toLowerCase();
  return events.filter(e=>[e.title,e.location,e.description].some(s=>s.toLowerCase().includes(q))).sort((a,b)=>a.date.localeCompare(b.date));
}
if(typeof module!=='undefined') module.exports={validate,agenda};
if(typeof document!=='undefined'){
  const form=document.getElementById('event-form'), status=document.getElementById('status'), search=document.getElementById('search'), list=document.getElementById('events');
  let events, editing=null;
  try { events=JSON.parse(localStorage.getItem(KEY)||'[]'); if(!Array.isArray(events)) throw new Error(); for(const e of events){if(!e || typeof e.id !== 'string') throw new Error(); validate(e); } }
  catch(e){events=null;status.textContent='Saved data could not be read. No data was overwritten.';form.querySelector('button').disabled=true;}
  function el(tag,value){const node=document.createElement(tag);node.textContent=value;return node;}
  function button(label,fn){const b=el('button',label);b.type='button';b.addEventListener('click',fn);return b;}
  function reset(){editing=null;form.reset();document.getElementById('heading').textContent='Register event';document.getElementById('cancel').hidden=true;}
  function save(next){try{localStorage.setItem(KEY,JSON.stringify(next));events=next;render();status.textContent='Saved locally.';return true;}catch(e){status.textContent='Unable to save event.';return false;}}
  function render(){
    list.replaceChildren();
    const filtered=agenda(events,search.value);
    if(!filtered.length)list.append(el('p','No matching events.'));
    for(const event of filtered){
      const card=el('article','');
      card.append(el('h3',event.title),el('p',event.date+' · '+event.location),el('p',event.description),el('p','Contact: '+event.contact));
      card.append(button('Edit',()=>{editing=event.id;for(const key of ['title','date','location','description','contact'])form.elements.namedItem(key).value=event[key];document.getElementById('heading').textContent='Edit event';document.getElementById('cancel').hidden=false;form.elements.namedItem('title').focus();}),button('Delete',()=>{if(confirm('Delete this event?')&&save(events.filter(e=>e.id!==event.id))&&editing===event.id)reset();}));
      list.append(card);
    }
  }
  if(events){
    form.addEventListener('submit',e=>{e.preventDefault();try{const event={...validate(Object.fromEntries(new FormData(form))),id:editing||crypto.randomUUID()};if(save(editing?events.map(x=>x.id===editing?event:x):[...events,event]))reset();}catch(error){status.textContent=error.message;}});
    search.addEventListener('input',render);document.getElementById('cancel').addEventListener('click',reset);render();
  }
}
