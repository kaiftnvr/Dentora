(()=>{
const it=document.getElementById('intro'),root=document.documentElement;
if(it&&root.classList.contains('show-intro')){let d=0;
const REF=[101.1,85,106.7,93.4,107.9,91.9,104.5],svg=it.querySelector('.intro-t'),gs=[...svg.querySelectorAll('g[mask]')];
const fit=()=>{try{const ws=gs.map(g=>g.querySelector('text').getBBox().width);if(ws.some(w=>!w))return;const gap=10;let x=0;
gs.forEach((g,i)=>{const w=ws[i],c=x+w/2;g.setAttribute('transform',`translate(${c} 0)`);document.getElementById('im'+i).querySelector('path').setAttribute('transform',`scale(${w/REF[i]} 1)`);x+=w+gap});
svg.setAttribute('viewBox',`-14 -12 ${x-gap+28} 126`)}catch(e){}};
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
const done=()=>{if(d)return;d=1;try{sessionStorage.setItem('di','1')}catch(e){}root.classList.add('intro-done');it.classList.add('out');setTimeout(()=>root.classList.remove('show-intro'),500)};
it.querySelector('.intro-t .last').addEventListener('animationend',()=>{it.querySelectorAll('g[mask]').forEach(g=>g.removeAttribute('mask'));setTimeout(done,300)},{once:true});setTimeout(done,4500)}
const hd=document.getElementById('hd'),mb=document.getElementById('mb'),lk=document.getElementById('lk');
const set=o=>{lk.classList.toggle('open',o);document.body.classList.toggle('lock',o);mb.setAttribute('aria-expanded',String(o));mb.setAttribute('aria-label',o?'Close menu':'Open menu')};
const sc=()=>hd.classList.toggle('on',window.scrollY>20);addEventListener('scroll',sc,{passive:true});sc();
mb.addEventListener('click',()=>set(!lk.classList.contains('open')));
const seen=new Set();const pre=h=>{try{const u=new URL(h,location.href);if(u.origin!==location.origin||seen.has(u.pathname)||u.pathname===location.pathname)return;seen.add(u.pathname);const l=document.createElement('link');l.rel='prefetch';l.href=u.href;document.head.appendChild(l)}catch(_){}};
const near=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a)pre(a.href)};
['pointerdown','touchstart','mouseover','focusin'].forEach(t=>document.addEventListener(t,near,{passive:true}));
(window.requestIdleCallback||setTimeout)(()=>document.querySelectorAll('#lk a[href]').forEach(a=>pre(a.href)));
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
addEventListener('resize',()=>{if(innerWidth>900)set(false)});
document.querySelectorAll('.ba').forEach(b=>{const r=b.querySelector('input'),u=()=>b.style.setProperty('--p',r.value+'%');r.addEventListener('input',u);u()});
const f=document.getElementById('bf');if(!f)return;
const bd=document.getElementById('bd'),sl=document.getElementById('sl'),bm=document.getElementById('bm'),ok=document.getElementById('ok');
const pad=n=>String(n).padStart(2,'0');const now=new Date();
bd.min=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
const q=new URLSearchParams(location.search).get('t');if(q)[...f.t.options].forEach(o=>{if(o.text===q)f.t.value=q});
let pick='',label='';
bd.addEventListener('change',()=>{pick='';sl.innerHTML='';ok.hidden=true;document.getElementById('ed').textContent='';
if(!bd.value){bm.textContent='Choose a date to see times.';return}
const [y,m,d]=bd.value.split('-').map(Number),dt=new Date(y,m-1,d);
if(dt.getDay()===0){bm.textContent='We are closed on Sundays. Please choose another day.';return}
label=dt.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});let any=false;
for(let h=10;h<=18;h++){const b=document.createElement('button');b.type='button';b.textContent=pad(h)+':00';b.setAttribute('aria-pressed','false');
if(new Date(y,m-1,d,h)<=new Date())b.disabled=true;else any=true;
b.addEventListener('click',()=>{pick=b.textContent;ok.hidden=true;[...sl.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});sl.appendChild(b)}
bm.textContent=any?'Pick a time. The clinic confirms every request.':'No times left today. Please choose another day.'});
f.addEventListener('submit',e=>{e.preventDefault();let good=true;
const chk=(id,bad,msg)=>{document.getElementById(id).textContent=bad?msg:'';if(bad)good=false};
chk('ed',!bd.value||!pick,'Choose a date and a time.');chk('en',!f.n.value.trim(),'Enter your name.');chk('ep',!/^[+\d][\d\s()-]{6,}$/.test(f.p.value.trim()),'Enter a valid phone number.');
if(!good)return;
const msg=`Hello Dentora, I would like to book an appointment.\nTreatment: ${f.t.value}\nDate: ${label}, ${pick}\nName: ${f.n.value.trim()}\nPhone: ${f.p.value.trim()}`;
ok.hidden=false;ok.innerHTML=`<b>Your request: ${label}, ${pick}.</b><span>Send it to the clinic to hold the slot. The team confirms by phone or WhatsApp.</span><a class="btn p" href="https://wa.me/910000000000?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Send on WhatsApp</a>`});
})();
