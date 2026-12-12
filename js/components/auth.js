// DEMO sin backend: cuentas, jugadas y ranking viven solo en este navegador (localStorage).
(()=>{
const K={u:'gg_users',s:'gg_session',p:'gg_plays'},GAMES=['Valorant','Counter-Strike 2','Fortnite','League of Legends','GTA V','GTA VI','Rocket League'];
const get=(k,d=[])=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const set=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const $=s=>document.querySelector(s);
const me=()=>get(K.u).find(u=>u.id===localStorage.getItem(K.s));
const el=(t,txt,c)=>{const e=document.createElement(t);if(txt!==undefined)e.textContent=txt;if(c)e.className=c;return e};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function hash(pw,salt){const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(pw),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:e.encode(salt),iterations:100000,hash:'SHA-256'},k,256))}
const sorted=()=>get(K.u).slice().sort((a,b)=>b.horas-a.horas||a.nick.localeCompare(b.nick));
// Cabecera
const cta=$('.hdr-cta');if(cta&&me()){cta.textContent='Mi perfil';cta.href='perfil.html'}
// Ranking
function ranking(box,n=10){const us=sorted().slice(0,n);box.replaceChildren();
 if(!us.length){box.append(el('p','Todavía no hay jugadores en el ranking. Crea tu cuenta y sé el primero.'));return}
 const t=el('table'),r=el('tr');['#','Jugador','Horas'].forEach(x=>{const h=el('th',x);h.scope='col';r.append(h)});
 const th=el('thead');th.append(r);t.append(th);const tb=el('tbody');
 us.forEach((u,i)=>{const tr=el('tr');[i+1,u.nick,u.horas].forEach(v=>tr.append(el('td',String(v))));tb.append(tr)});
 t.append(tb);const w=el('div',undefined,'tw');w.append(t);box.append(w)}
// Jugadas
function plays(box,mine=false){const u=me();let ps=get(K.p);if(mine)ps=ps.filter(p=>u&&p.uid===u.id);
 ps=ps.slice().sort((a,b)=>b.votos.length-a.votos.length||b.fecha-a.fecha);box.replaceChildren();
 if(!ps.length){box.append(el('p',mine?'Todavía no has subido ninguna jugada.':'Todavía no hay jugadas. Sube la primera desde tu perfil.'));return}
 ps.forEach(p=>{const c=el('article',undefined,'card');
  c.append(el('span',p.juego,'tag ok'),el('h3',p.titulo),el('p','Por '+p.nick));if(p.desc)c.append(el('p',p.desc));
  if(/^https:\/\//.test(p.url)){const a=el('a','Ver clip','btn alt');a.href=p.url;a.target='_blank';a.rel='noopener noreferrer';c.append(a,' ')}
  const v=el('button','▲ '+p.votos.length,'btn alt');v.setAttribute('aria-label','Votar jugada');
  v.onclick=()=>{const w=me();if(!w){location.href='login.html';return}if(w.id===p.uid)return;
   const all=get(K.p),q=all.find(x=>x.id===p.id),i=q.votos.indexOf(w.id);i<0?q.votos.push(w.id):q.votos.splice(i,1);set(K.p,all);plays(box,mine)};
  c.append(v);
  if(mine){const d=el('button','Borrar','btn alt');d.onclick=()=>{set(K.p,get(K.p).filter(x=>x.id!==p.id));plays(box,true);stats()};c.append(' ',d)}
  box.append(c)})}
const rp=$('#ranking-public');if(rp)ranking(rp);
const pp=$('#plays-public');if(pp)plays(pp);
// Registro e inicio de sesión
const su=$('#signup');if(su)su.addEventListener('submit',async e=>{e.preventDefault();const m=$('#su-msg');
 const nick=su.nick.value.trim(),email=su.email.value.trim().toLowerCase(),pw=su.pw.value;
 if(!/^[\w.-]{3,20}$/.test(nick)){m.textContent='El nombre de jugador debe tener 3-20 caracteres (letras, números, punto, guion).';return}
 if(pw.length<8){m.textContent='La contraseña debe tener al menos 8 caracteres.';return}
 if(pw!==su.pw2.value){m.textContent='Las contraseñas no coinciden.';return}
 if(!window.crypto||!crypto.subtle){m.textContent='Este navegador no permite crear la cuenta aquí (usa https o localhost).';return}
 const us=get(K.u);if(us.some(u=>u.email===email||u.nick.toLowerCase()===nick.toLowerCase())){m.textContent='Ese email o nombre de jugador ya existe.';return}
 const salt=crypto.randomUUID(),id=crypto.randomUUID();
 us.push({id,nick,email,salt,hash:await hash(pw,salt),horas:0,juegos:[],creado:Date.now()});set(K.u,us);localStorage.setItem(K.s,id);location.href='perfil.html'});
const li=$('#login');if(li)li.addEventListener('submit',async e=>{e.preventDefault();const m=$('#li-msg');
 const u=get(K.u).find(x=>x.email===li.email.value.trim().toLowerCase());
 if(!u||!window.crypto||!crypto.subtle||await hash(li.pw.value,u.salt)!==u.hash){m.textContent='Email o contraseña incorrectos.';return}
 localStorage.setItem(K.s,u.id);location.href='perfil.html'});
// Perfil
function stats(){const u=me();if(!u)return;
 $('#st-horas').textContent=u.horas;$('#st-pos').textContent='#'+(sorted().findIndex(x=>x.id===u.id)+1);
 const mine=get(K.p).filter(p=>p.uid===u.id);$('#st-jug').textContent=mine.length;$('#st-votos').textContent=mine.reduce((a,p)=>a+p.votos.length,0);
 ranking($('#ranking'))}
if($('#perfil')){const u=me();if(!u){location.replace('login.html')}else{
 $('#saludo').textContent='Hola, '+u.nick+'.';
 $('#logout').onclick=()=>{localStorage.removeItem(K.s);location.href='index.html'};
 const fv=$('#favs');GAMES.forEach(g=>{const l=el('label'),i=el('input');i.type='checkbox';i.checked=u.juegos.includes(g);
  i.onchange=()=>{const all=get(K.u),x=all.find(y=>y.id===u.id);x.juegos=i.checked?[...x.juegos,g]:x.juegos.filter(j=>j!==g);set(K.u,all)};
  l.append(i,g);fv.append(l)});
 const sel=$('#juego');GAMES.forEach(g=>sel.add(new Option(g,g)));
 const fj=$('#jugada');fj.addEventListener('submit',e=>{e.preventDefault();const m=$('#j-msg');m.textContent='';
  let url=fj.url.value.trim();if(url){try{if(new URL(url).protocol!=='https:')throw 0}catch{m.textContent='El enlace debe empezar por https://';return}}
  const all=get(K.p);all.push({id:crypto.randomUUID(),uid:u.id,nick:u.nick,titulo:fj.titulo.value.trim(),juego:fj.juego.value,url,desc:fj.desc.value.trim(),votos:[],fecha:Date.now()});
  set(K.p,all);fj.reset();plays($('#mis-jugadas'),true);stats()});
 $('#demo').addEventListener('submit',e=>{e.preventDefault();const all=get(K.u),x=all.find(y=>y.id===u.id);x.horas+=Number(e.target.h.value);set(K.u,all);u.horas=x.horas;stats()});
 plays($('#mis-jugadas'),true);stats()}}
})();
