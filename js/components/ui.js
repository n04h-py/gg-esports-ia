(()=>{
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
const bar=document.getElementById('progress'),top=document.getElementById('top');
addEventListener('scroll',()=>{const d=document.documentElement,p=scrollY/(d.scrollHeight-innerHeight||1);
 bar.style.transform=`scaleX(${p})`;top.classList.toggle('show',scrollY>600)},{passive:true});
top.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('done'),400));
})();
