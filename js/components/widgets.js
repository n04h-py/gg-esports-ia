(()=>{
// Filtros: botones .filters[data-target] sobre elementos [data-cat]
document.querySelectorAll('.filters').forEach(f=>{const items=[...document.querySelectorAll(f.dataset.target+' [data-cat]')];
 f.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
  f.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  items.forEach(it=>it.hidden=b.dataset.filter!=='todos'&&it.dataset.cat!==b.dataset.filter)}))});
// Carrusel con arrastre
document.querySelectorAll('.track').forEach(t=>{let d=false,sx=0,sl=0;
 t.addEventListener('pointerdown',e=>{d=true;sx=e.clientX;sl=t.scrollLeft;t.classList.add('drag')});
 addEventListener('pointerup',()=>{d=false;t.classList.remove('drag')});
 t.addEventListener('pointermove',e=>{if(d)t.scrollLeft=sl-(e.clientX-sx)});
 t.addEventListener('keydown',e=>{if(e.key==='ArrowRight')t.scrollLeft+=260;if(e.key==='ArrowLeft')t.scrollLeft-=260})});
// Explora el setup
const sp=document.getElementById('setup-text');
document.querySelectorAll('[data-part]').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('[data-part]').forEach(x=>x.setAttribute('aria-pressed',x===b));sp.textContent=b.dataset.text}));
})();
