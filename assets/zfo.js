// Show the clean address when a page is opened as /index, /index.html or /page.html.
if(/(^|\.)zanfocus\.org$/.test(location.hostname)){const t=location.pathname.replace(/\.html$/,'').replace(/\/index$/,'/');if(t!==location.pathname)history.replaceState(null,'',t+location.search+location.hash)}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const m=$('#menu'),n=$('#nav');
const shut=()=>{n.classList.remove('open');m.setAttribute('aria-expanded','false')};
m.addEventListener('click',()=>{m.setAttribute('aria-expanded',String(n.classList.toggle('open')))});
$$('#nav a').forEach(a=>a.addEventListener('click',shut));
const d=$('#nav details');
document.addEventListener('click',e=>{if(!d.contains(e.target))d.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){d.open=false;shut()}});
$('#year').textContent=new Date().getFullYear();
// Engagements: filter by stage, and open an entry when a link points to it
const f=$$('[data-f]');
f.forEach(b=>b.addEventListener('click',()=>{f.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('[data-g]').forEach(e=>e.hidden=b.dataset.f!=='all'&&e.dataset.g!==b.dataset.f)}));
const go=()=>{if(!/^#[\w-]+$/.test(location.hash))return;const t=$(location.hash);if(!t||!t.dataset.e)return;t.closest('[data-g]').hidden=false;const o=t.matches('details')?t:t.querySelector('details');if(o)o.open=true;t.scrollIntoView()};
addEventListener('hashchange',go);go();
// On a phone, WhatsApp waits until the first screen has been scrolled past
const tip=()=>document.body.classList.toggle('at-top',scrollY<360);addEventListener('scroll',tip,{passive:true});tip();
// The communications vacancy closes by itself at midnight (Zanzibar time) after 10 January 2027
if($('#apply')&&Date.now()>=Date.parse('2027-01-11T00:00:00+03:00')){$('#status').textContent='Applications closed';$('#apply').innerHTML='<div><h3>Thank you for applying</h3><p>ZFO will contact shortlisted candidates directly.</p></div>'}
// The assistant accountant vacancy closes by itself at midnight (Zanzibar time) after 17 January 2027
if($('#apply-accountant')&&Date.now()>=Date.parse('2027-01-18T00:00:00+03:00')){$('#status-accountant').textContent='Applications closed';$('#apply-accountant').innerHTML='<div><h3>Thank you for applying</h3><p>ZFO will contact shortlisted candidates directly.</p></div>'}
