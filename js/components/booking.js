(()=>{const f=document.getElementById('reserva');if(!f)return;
const H=window.GG_HORARIO||{},cfg=Object.keys(H).length>0,dn=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
// Horario visible
document.querySelectorAll('[data-horario]').forEach(el=>{
 if(!cfg){el.textContent='Horario por confirmar.';return}
 const ul=document.createElement('ul');
 [1,2,3,4,5,6,0].forEach(d=>{const li=document.createElement('li');li.textContent=`${dn[d]}: ${H[d]?H[d].map(r=>r[0]+' – '+r[1]).join(' y '):'cerrado'}`;ul.append(li)});
 el.append(ul)});
// Calendario
const cal=document.getElementById('cal'),out=f.fecha,hs=document.getElementById('hora-sel'),hi=document.getElementById('hora-in'),err=document.getElementById('cal-err');
const today=new Date();today.setHours(0,0,0,0);let view=new Date(today.getFullYear(),today.getMonth(),1);
const open=d=>d>=today&&(!cfg||H[d.getDay()]);
const btn=(t,l)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',l);return b};
function slots(d){hs.replaceChildren();
 if(!cfg){hs.hidden=hs.disabled=true;hi.hidden=hi.disabled=false;return}
 hi.hidden=hi.disabled=true;hs.hidden=hs.disabled=false;
 if(!d){hs.add(new Option('Elige primero un día',''));return}
 hs.add(new Option('Elige hora',''));
 H[d.getDay()].forEach(r=>{let a=parseInt(r[0]),c=parseInt(r[1]);if(c<=a)c+=24;
  for(let h=a;h<c;h++){const v=String(h%24).padStart(2,'0')+':00';hs.add(new Option(v,v))}})}
function draw(){cal.replaceChildren();
 const head=document.createElement('div');head.className='cal-head';
 const pv=btn('‹','Mes anterior'),nx=btn('›','Mes siguiente'),t=document.createElement('strong');
 t.textContent=view.toLocaleDateString('es-ES',{month:'long',year:'numeric'});
 pv.onclick=()=>{view=new Date(view.getFullYear(),view.getMonth()-1,1);draw()};
 nx.onclick=()=>{view=new Date(view.getFullYear(),view.getMonth()+1,1);draw()};
 pv.disabled=view<=new Date(today.getFullYear(),today.getMonth(),1);
 head.append(pv,t,nx);cal.append(head);
 const g=document.createElement('div');g.className='cal-grid';
 ['L','M','X','J','V','S','D'].forEach(x=>{const s=document.createElement('span');s.textContent=x;g.append(s)});
 for(let i=0;i<(view.getDay()+6)%7;i++)g.append(document.createElement('span'));
 const n=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
 for(let i=1;i<=n;i++){const d=new Date(view.getFullYear(),view.getMonth(),i),b=btn(i,d.toLocaleDateString('es-ES',{dateStyle:'full'}));
  const iso=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(i).padStart(2,'0')}`;
  b.disabled=!open(d);b.setAttribute('aria-pressed',out.value===iso);
  b.onclick=()=>{out.value=iso;err.hidden=true;slots(d);draw()};g.append(b)}
 cal.append(g)}
draw();slots(null);
// Pasos
const steps=[...f.querySelectorAll('.step')],dots=[...document.querySelectorAll('.dots li')];let n=0;
const go=k=>{n=k;steps.forEach((s,i)=>s.hidden=i!==n);dots.forEach((d,i)=>d.classList.toggle('on',i<=n));
 if(n===2){const d=new FormData(f);document.getElementById('resumen').textContent=`${d.get('modalidad')} · ${d.get('jugadores')} jugador(es) · ${d.get('fecha')} a las ${d.get('hora')} · ${d.get('nombre')} (${d.get('email')})`}};
const valid=()=>{if(n===0&&!out.value){err.hidden=false;return false}
 return [...steps[n].querySelectorAll('input,select')].filter(i=>!i.disabled).every(i=>i.reportValidity())};
f.querySelectorAll('.next').forEach(b=>b.addEventListener('click',()=>{if(valid())go(n+1)}));
f.querySelectorAll('.prev').forEach(b=>b.addEventListener('click',()=>go(n-1)));
f.addEventListener('submit',e=>{e.preventDefault();
 // Aquí irá la llamada al backend: fetch('/api/reservas',{method:'POST',body:new FormData(f)})
 const r=document.getElementById('resultado');
 r.textContent='Solicitud preparada. Todavía no hay sistema de reservas conectado: no se ha enviado ni está confirmada.';r.hidden=false});
go(0);})();
