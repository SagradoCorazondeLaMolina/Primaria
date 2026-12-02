(()=>{'use strict';
const GRADUADOS=["Abdhel", "Abigail", "Adriano", "Agustín", "Aldo", "Alondra", "Cristo", "Danelly", "Francesca", "Francisco", "Gabriel", "Gianella", "Gretchen", "Macarena", "Maia", "Matheo", "Mathias", "Mauricio", "Misael", "Nayra", "Patricio", "Rafael", "Renato", "Santiago", "Silvana", "Valentino", "Vasco", "Zoe"];
const stage=document.getElementById('stage');
if(stage && PHOTOS.length){
  let current=0;
  const entries=PHOTOS.map((p,i)=>{let fig=document.createElement('figure');fig.className=i===0?'active':'';let img=document.createElement('img');img.src=p.file;img.alt=p.title;img.decoding='async';img.loading=i<3?'eager':'lazy';if(i===0)img.fetchPriority='high';fig.appendChild(img);stage.appendChild(fig);return fig});
  const counter=document.getElementById('counter');
  const render=()=>{if(counter)counter.textContent=String(current+1).padStart(2,'0')+' / '+entries.length};
  render();let timer;
  function next(){entries[current].classList.remove('active');current=(current+1)%entries.length;entries[current].classList.add('active');render();}
  function start(){clearInterval(timer);if(!document.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(next,4200)}
  start();document.addEventListener('visibilitychange',start);
}
const audio=document.getElementById('audio');
const musicButtons=[document.getElementById('music'),document.getElementById('floatingMusic')].filter(Boolean);
if(audio){const sync=()=>musicButtons.forEach(b=>{b.setAttribute('aria-pressed',String(!audio.paused));b.setAttribute('aria-label',audio.paused?'Activar música':'Pausar música');b.textContent=audio.paused?'♫':'Ⅱ';if(b.id==='floatingMusic')b.textContent=audio.paused?'♫ Música':'Ⅱ Pausar'});
musicButtons.forEach(b=>b.addEventListener('click',async()=>{try{audio.paused?await audio.play():audio.pause();}catch(e){alert('La reproducción de música necesita interacción del usuario.')}}));audio.onplay=sync;audio.onpause=sync;sync();}
// Un solo botón de pantalla completa por página. La acción requiere interacción del usuario.
const full=document.getElementById('fullscreen');
if(full){
 const updateFull=()=>{
   const active=!!document.fullscreenElement;
   full.textContent=active?'⤢':'⛶';
   full.setAttribute('aria-pressed',String(active));
   full.setAttribute('aria-label',active?'Salir de pantalla completa':'Activar pantalla completa');
   full.title=active?'Salir de pantalla completa':'Pantalla completa';
 };
 full.addEventListener('click',async()=>{
   try{
     if(document.fullscreenElement){ await document.exitFullscreen(); }
     else if(document.documentElement.requestFullscreen){ await document.documentElement.requestFullscreen({navigationUI:'hide'}); }
     else if(/iPad|iPhone|iPod/.test(navigator.userAgent)){ alert('En iPhone, para ocultar las barras de Safari, utiliza Compartir → Añadir a pantalla de inicio y abre la web desde ese icono.'); }
     else{ alert('Este navegador no permite pantalla completa para esta página.'); }
   }catch(e){ alert('El navegador no pudo activar la pantalla completa.'); }
   updateFull();
 });
 document.addEventListener('fullscreenchange',updateFull);
 updateFull();
}
const grid=document.getElementById('grid'),box=document.getElementById('lightbox'),lightImg=document.getElementById('lightImg'),down=document.getElementById('lightDownload');let selected=0;
function open(i){if(!box)return;selected=(i+PHOTOS.length)%PHOTOS.length;const p=PHOTOS[selected];lightImg.src=p.file;lightImg.alt=p.title;down.href=p.file;down.download=p.original.replace('.jpg','.webp');document.getElementById('lightCount').textContent=(selected+1)+' / '+PHOTOS.length;box.classList.add('open');document.body.style.overflow='hidden';}
function close(){if(box){box.classList.remove('open');document.body.style.overflow='';}}
if(grid)PHOTOS.forEach((p,i)=>{let tile=document.createElement('article');tile.className='tile reveal';let img=document.createElement('img');img.src=p.file;img.alt=p.title;img.loading='lazy';img.decoding='async';img.addEventListener('click',()=>open(i));let cap=document.createElement('div');cap.className='name';cap.textContent='Recuerdo '+String(i+1).padStart(2,'0');let link=document.createElement('a');link.className='download';link.href=p.file;link.download=p.original.replace('.jpg','.webp');link.textContent='↓ Descargar fotografía';tile.append(img,cap,link);grid.append(tile)});
if(box){document.getElementById('lbclose').onclick=close;document.getElementById('prev').onclick=()=>open(selected-1);document.getElementById('next').onclick=()=>open(selected+1);box.onclick=e=>{if(e.target===box)close()};document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(box.classList.contains('open')&&e.key==='ArrowRight')open(selected+1);if(box.classList.contains('open')&&e.key==='ArrowLeft')open(selected-1)});let x=0;box.addEventListener('touchstart',e=>x=e.changedTouches[0].screenX,{passive:true});box.addEventListener('touchend',e=>{let d=e.changedTouches[0].screenX-x;if(Math.abs(d)>60)open(selected+(d<0?1:-1))},{passive:true});}
const graduates=document.getElementById('graduates-list');
if(graduates){let ul=document.createElement('div');ul.className='graduate-text-list';GRADUADOS.forEach((n,i)=>{let item=document.createElement('div');item.className='graduate-list-item';let number=document.createElement('span');number.className='graduate-num';number.textContent=String(i+1).padStart(2,'0');let label=document.createElement('strong');label.textContent=n;item.append(number,label);ul.append(item)});graduates.append(ul)}
const countdown=document.getElementById('days');if(countdown){let eventDate=new Date('2026-12-05T17:00:00-05:00');let ids=['days','hours','minutes','seconds'];function tick(){let diff=Math.max(0,eventDate-Date.now()),a=[Math.floor(diff/86400000),Math.floor(diff%86400000/3600000),Math.floor(diff%3600000/60000),Math.floor(diff%60000/1000)];ids.forEach((id,i)=>document.getElementById(id).textContent=String(a[i]).padStart(2,'0'));if(!diff)document.getElementById('countdown-note').textContent='¡Llegó el gran día de nuestra graduación!'}tick();setInterval(tick,1000)}
if('IntersectionObserver'in window){let obs=new IntersectionObserver(xs=>xs.forEach(x=>{if(x.isIntersecting){x.target.classList.add('shown');obs.unobserve(x.target)}}));document.querySelectorAll('.reveal').forEach(e=>obs.observe(e))}else document.querySelectorAll('.reveal').forEach(e=>e.classList.add('shown'));
const cal=document.getElementById('calendar');if(cal)cal.onclick=()=>{const lines=['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT','UID:scm-primaria-2026@local','DTSTAMP:20261202T120000Z','DTSTART:20261205T220000Z','DTEND:20261206T000000Z','SUMMARY:Graduación 6.º Primaria - SCM','LOCATION:Jirón El Bucaré 351\, La Molina\, Lima\, Perú','END:VEVENT','END:VCALENDAR'];let url=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar'}));let a=document.createElement('a');a.href=url;a.download='Graduacion_SCM_2026.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)};
const share=document.getElementById('share');if(share)share.onclick=async()=>{if(navigator.share){try{await navigator.share({title:document.title,url:location.href,text:'Graduación 6.º de Primaria · SCM · 5 de diciembre de 2026'})}catch(e){}}else try{await navigator.clipboard.writeText(location.href);alert('Enlace copiado')}catch(e){alert(location.href)}};
})();