(function(){
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const D=window.LIBONA, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* image slots: show photo only if the file exists */
function fill(el){const src=el.dataset.img;if(!src)return;const im=new Image();im.alt=el.dataset.alt||'';im.decoding='async';
 if(!el.dataset.eager)im.loading='lazy';im.onload=()=>{el.prepend(im);el.classList.add('has-img')};im.src=src}
$$('[data-img]').forEach(fill);
/* nav */
const header=$('.site-header'),bar=$('.progress'),top=$('.to-top'),nav=$('#nav'),mb=$('.menu-btn');
mb&&mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'✕':'☰'});
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb.textContent='☰'}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.focus()}});
const heroImg=$('.hero .slot');
function onScroll(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 header.classList.toggle('scrolled',y>40);bar.style.width=(h>0?y/h*100:0)+'%';top.classList.toggle('show',y>700);
 if(heroImg&&!reduce&&y<innerHeight)heroImg.style.transform=`translateY(${y*.15}px)`}
addEventListener('scroll',onScroll,{passive:true});onScroll();
top.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
/* reveal + counters */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach((el,i)=>{el.style.setProperty('--d',(i%4)*.08+'s');reduce?el.classList.add('in'):io.observe(el)});
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,end=+el.dataset.count;
 if(reduce){el.textContent=end.toLocaleString('en-US');return}const t0=performance.now();
 (function step(t){const p=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3))).toLocaleString('en-US');if(p<1)requestAnimationFrame(step)})(t0)}),{threshold:.5});
$$('[data-count]').forEach(el=>co.observe(el));
/* dialog helper */
function openDialog(html,cls){let d=$('#dlg');if(d)d.remove();d=document.createElement('dialog');d.id='dlg';if(cls)d.className=cls;
 d.innerHTML='<button class="close" aria-label="Close">✕</button>'+html;document.body.append(d);
 d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>d.remove());d.showModal()}
const slot=(src,alt,ratio,label)=>`<div class="slot ${ratio}" data-img="${src}" data-alt="${esc(alt)}"><span class="ph"><b>Photograph needed</b>${esc(label||alt)}</span></div>`;
const mapsLink=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
/* destinations */
const dl=$('#dest-list');
if(dl){let cat='All';const q=$('#dest-q'),cnt=$('#dest-count');
 const cats=['All','Mountains & viewpoints','Waterfalls & nature','Farms & recreation'];
 $('#dest-filters').innerHTML=cats.map(c=>`<button class="chip" aria-pressed="${c==='All'}" data-c="${c}">${c}</button>`).join('');
 const lead=D.leads.map(([n,c])=>({name:n,cat:c,verified:false,lead:true}));
 const all=[...D.destinations,...lead];
 function render(){const t=q.value.trim().toLowerCase();const r=all.filter(d=>(cat==='All'||d.cat===cat)&&(!t||(d.name+' '+d.cat).toLowerCase().includes(t)));
  cnt.textContent=r.length+' of '+all.length+' places';
  dl.innerHTML=r.map((d,i)=>d.lead?`<div class="dcard">${slot('images/tourism/'+d.cat.split(' ')[0].toLowerCase()+'/'+d.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')+'.webp',d.name,'r45',d.name)}<h3>${esc(d.name)}</h3><p><span class="tag pending">Awaiting verification</span>${esc(d.cat)}</p></div>`
   :`<button class="dcard" data-i="${D.destinations.indexOf(d)}">${slot(d.img,d.name,'r45',d.name)}<h3>${esc(d.name)}</h3><p><span class="tag">Verified</span>${esc(d.cat)}</p><p>${esc(d.short)}</p></button>`).join('')||'<p>No places match your search.</p>';
  $$('[data-img]',dl).forEach(fill)}
 $('#dest-filters').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;$$('#dest-filters .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));render()});
 q.addEventListener('input',render);
 dl.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const d=D.destinations[+b.dataset.i];
  openDialog(slot(d.img,d.name,'r169',d.name)+`<div class="dbody"><span class="tag">Verified</span><span class="tag" style="background:transparent;border:1px solid var(--earth)">${esc(d.cat)}</span><h2 style="font-size:2rem;margin:12px 0">${esc(d.name)}</h2><p>${esc(d.long)}</p><dl>${Object.entries(d.details).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p><a class="btn green" target="_blank" rel="noopener" href="${mapsLink(d.query)}">Search directions in Google Maps</a></p><p class="count" style="margin-top:14px">Source: <a href="${d.src[0]}" target="_blank" rel="noopener">${esc(d.src[1])}</a></p></div>`);
  $$('#dlg [data-img]').forEach(el=>{el.dataset.eager=1;fill(el)})});
 render()}
/* barangays */
const bl=$('#brgy-list');
if(bl){const q=$('#brgy-q'),cnt=$('#brgy-count'),sort=$('#brgy-sort');
 function render(){const t=q.value.trim().toLowerCase();let r=D.barangays.map((b,i)=>({...b,n:i+1})).filter(b=>!t||b.name.toLowerCase().includes(t));
  if(sort.value==='pop')r.sort((a,b)=>(b.pop||-1)-(a.pop||-1));
  cnt.textContent=r.length+' of 14 barangays';
  bl.innerHTML=r.map(b=>`<button class="bcard" data-n="${b.n-1}"><span class="n">${String(b.n).padStart(2,'0')}</span><h3>${esc(b.name)}</h3><div class="pop">${b.pop?`<b>${b.pop.toLocaleString('en-US')}</b>2024 POPCEN`:'<b style="font-size:1rem;color:var(--earth)">Figure pending</b>Not yet verified'}</div></button>`).join('')||'<p>No barangay matches your search.</p>'}
 q.addEventListener('input',render);sort.addEventListener('change',render);
 bl.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;const d=D.barangays[+b.dataset.n],slug=d.name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  openDialog(slot('images/barangays/'+slug+'.webp','Barangay '+d.name,'r169','Barangay '+d.name)+`<div class="dbody"><span class="tag">Barangay ${b.dataset.n*1+1} of 14</span><h2 style="font-size:2rem;margin:12px 0">${esc(d.name)}</h2><dl><dt>Municipality</dt><dd>Libona, Bukidnon</dd><dt>Population</dt><dd>${d.pop?d.pop.toLocaleString('en-US')+' (2024 POPCEN, PSA; figure relayed by barangaydirectory.com)':'Not yet verified'}</dd><dt>Profile, history, landmarks</dt><dd>Awaiting official barangay information. We do not publish unverified histories or boundaries.</dd></dl></div>`);
  $$('#dlg [data-img]').forEach(el=>{el.dataset.eager=1;fill(el)})});render()}
/* timeline */
const tl=$('#timeline');
if(tl){tl.innerHTML=D.timeline.map(t=>`<div class="tl reveal"><button aria-expanded="false"><span class="yr">${t.yr}</span><h3>${esc(t.t)}</h3><span class="tag ${t.ok?'':'pending'}">${t.ok?'Documented':'Needs verification'}</span></button><p class="more">${esc(t.d)}</p></div>`).join('');
 $$('.tl',tl).forEach(el=>{el.classList.add('in');el.querySelector('button').onclick=()=>{const o=el.classList.toggle('open');el.querySelector('button').setAttribute('aria-expanded',o)}});$('.tl',tl).classList.add('open')}
/* gallery + lightbox */
const gl=$('#gallery');
if(gl){let n=0;D.gallery.forEach(g=>{const im=new Image();im.onload=()=>{n++;$('#gallery-empty').hidden=true;const b=document.createElement('button');b.className='zoom';b.setAttribute('aria-label','Enlarge: '+g.alt);
  im.alt=g.alt;im.loading='lazy';b.append(im);b.onclick=()=>openDialog(`<img src="${g.f}" alt="${esc(g.alt)}">`,'lb');gl.append(b)};im.src=g.f})}
/* map */
const mp=$('#map');
if(mp&&window.L){const m=L.map('map',{scrollWheelZoom:false}).setView([D.center.lat,D.center.lng],11);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(m);
 L.marker([D.center.lat,D.center.lng]).addTo(m).bindPopup('<b>Libona, Bukidnon</b><br>Approximate municipal centre.<br><a target="_blank" rel="noopener" href="'+mapsLink('Libona Bukidnon')+'">Directions</a>').openPopup()}
else if(mp){mp.innerHTML='<p style="padding:24px">The map could not load (Leaflet needs an internet connection).</p>'}
})();
