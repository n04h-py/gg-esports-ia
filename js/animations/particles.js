(()=>{const c=document.getElementById('fx');if(!c||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const x=c.getContext('2d'),m={x:-999,y:-999};let w,h,ps=[],run=true;
const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;ps=Array.from({length:innerWidth<800?25:60},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))};
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});
document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)tick()});
function tick(){if(!run)return;x.clearRect(0,0,w,h);
 for(const p of ps){const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);
  if(d<120){p.x+=dx/d*1.5;p.y+=dy/d*1.5}
  p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h;
  x.fillStyle=d<120?'#7fb0ff':'#1f6bff88';x.fillRect(p.x,p.y,2,2)}
 requestAnimationFrame(tick)}
tick()})();
