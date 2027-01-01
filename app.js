document.documentElement.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.ring button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.ring button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  zt.textContent=b.dataset.t;zs.textContent=b.dataset.s;zd.textContent=b.dataset.d;
});
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('on');
  const n=+e.target.dataset.n;if(!n||calm)return;
  let s;requestAnimationFrame(function f(t){s??=t;const p=Math.min((t-s)/1200,1);e.target.textContent=Math.round(n*p).toLocaleString('en');if(p<1)requestAnimationFrame(f)});
}),{threshold:.4});
document.querySelectorAll('.bars,[data-n]').forEach(e=>io.observe(e));
const c=document.getElementById('warp');
if(c){const g=c.getContext('2d'),P=Array.from({length:120},()=>({a:Math.random()*6.283,d:Math.random()}));
  const size=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight};size();
  (function draw(){const w=c.width,h=c.height,R=Math.hypot(w,h)*.6;g.clearRect(0,0,w,h);
    for(const p of P){p.d+=.001+p.d*.006;if(p.d>1)p.d=.05;
      const x=Math.cos(p.a),y=Math.sin(p.a),r=p.d*R,l=r+p.d*70;
      g.strokeStyle=`rgba(129,196,255,${p.d*.7})`;g.beginPath();g.moveTo(w*.7+x*r,h/2+y*r);g.lineTo(w*.7+x*l,h/2+y*l);g.stroke()}
    if(!calm)requestAnimationFrame(draw)})();
  addEventListener('resize',()=>{size();if(calm)location.reload()});}