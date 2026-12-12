(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches||!matchMedia('(hover:hover)').matches)return;
// Botones magnéticos
document.querySelectorAll('.btn').forEach(b=>{
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});
 b.addEventListener('pointerleave',()=>b.style.transform='')});
// Parallax del hero con el ratón
const hero=document.querySelector('.hero'),els=[...document.querySelectorAll('[data-depth]')];
if(hero)hero.addEventListener('pointermove',e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;
 els.forEach(el=>el.style.transform=`translate(${nx*el.dataset.depth}px,${ny*el.dataset.depth}px)`)});
// Inclinación de tarjetas
document.querySelectorAll('.game').forEach(c=>{
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(600px) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*8}deg)`});
 c.addEventListener('pointerleave',()=>c.style.transform='')});
})();
