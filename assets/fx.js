// visual effects
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const bar=document.createElement('i'); bar.id='progress'; document.body.append(bar);
const onScroll=()=>{const h=document.documentElement;bar.style.transform='scaleX('+(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight))+')';$('header').classList.toggle('slim',h.scrollTop>60)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(calm) return;
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
const watch=(sel,step)=>$$(sel).forEach((el,i)=>{if(el.classList.contains('rv'))return;el.classList.add('rv');el.style.transitionDelay=(i%step)*90+'ms';io.observe(el)});
const all=()=>{watch('section:not(.cover) h2',1);watch('.col',4);watch('.how li',4);watch('#grid .card',4);watch('#about picture, #about div, form, .contact>div',2)};
all(); new MutationObserver(all).observe($('#grid'),{childList:true});
// gold dust over the cover
const cover=$('.cover'), cv=document.createElement('canvas'); cv.className='dust'; cv.setAttribute('aria-hidden','true'); cover.append(cv);
const g=cv.getContext('2d'); let W,H,P=[],on=true;
const size=()=>{W=cv.width=cover.clientWidth;H=cv.height=cover.clientHeight;P=Array.from({length:Math.min(70,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.6,v:Math.random()*.35+.1,t:Math.random()*6}))};
size();addEventListener('resize',size);
new IntersectionObserver(e=>{on=e[0].isIntersecting}).observe(cover);
(function draw(){if(on){g.clearRect(0,0,W,H);for(const p of P){p.y-=p.v;p.t+=.03;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}g.globalAlpha=.35+.45*Math.abs(Math.sin(p.t));g.fillStyle='#c99a55';g.beginPath();g.arc(p.x+Math.sin(p.t/2)*6,p.y,p.r,0,7);g.fill()}}requestAnimationFrame(draw)})();
// cake cards tilt towards the pointer
if(matchMedia('(hover:hover)').matches){
  const move=e=>{const c=e.target.closest('#grid .card');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transitionDelay='0ms';c.style.transform='perspective(700px) rotateY('+x*9+'deg) rotateX('+(-y*9)+'deg) scale(1.03)';c.style.setProperty('--mx',(x+.5)*100+'%');c.style.setProperty('--my',(y+.5)*100+'%')};
  $('#grid').addEventListener('pointermove',move);
  $('#grid').addEventListener('pointerout',e=>{const c=e.target.closest('.card');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
}
// hearts burst when a cake is added
document.addEventListener('click',e=>{const b=e.target.closest('.heart,#boxfav');if(!b)return;setTimeout(()=>{if(b.getAttribute('aria-pressed')!=='true')return;const host=b.closest('dialog')||document.body,r=b.getBoundingClientRect();for(let i=0;i<10;i++){const s=document.createElement('span');s.className='pop';s.textContent='♥';s.style.left=r.left+r.width/2+'px';s.style.top=r.top+r.height/2+'px';s.style.setProperty('--dx',Math.cos(i*.63)*60+'px');s.style.setProperty('--dy',Math.sin(i*.63)*60+'px');host.append(s);setTimeout(()=>s.remove(),750)}},0)},true);
// showcase turns by itself until the visitor touches it
let stop=false; const hero=$('.hero'); ['pointerdown','keydown'].forEach(t=>hero.addEventListener(t,()=>stop=true));
let seen=false; new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(hero);
setInterval(()=>{if(stop||!seen)return;const t=$$('#thumbs button'),i=t.findIndex(b=>b.getAttribute('aria-pressed')==='true');if(t.length)t[(i+1)%t.length].click()},3800);
})();
