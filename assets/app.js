(()=>{
const C=window.CFG, I=window.ITEMS, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const src=(id,small)=>C.base+'gallery/'+(small?'approved-mobile':'approved')+'/rv-approved-'+id+'.webp?v=5';
const wa=text=>'https://wa.me/'+C.wa+'?text='+encodeURIComponent(text);
const link=id=>'https://rossovelluto.com/gallery/approved/rv-approved-'+id+'.webp?v=5';
let favs=[]; try{favs=JSON.parse(localStorage.getItem('rv-fav')||'[]').filter(f=>I.some(i=>i[0]===f))}catch(e){}
const heart=$('#favbtn svg').outerHTML;
let cat='all', shown=24, list=I, cur=0;
function card(id,c,n){
  const d=document.createElement('div'); d.className='card';
  d.innerHTML='<button type="button" class="open"><img loading="lazy" alt="'+C.groups[c]+' – Rosso Velluto Bratislava, '+id+'" src="'+src(id,true)+'"></button><button type="button" class="heart" data-id="'+id+'" aria-label="'+C.addfav+'" aria-pressed="'+favs.includes(id)+'">'+heart+'</button>';
  d.querySelector('.open').onclick=()=>open(n);
  d.querySelector('.heart').onclick=()=>toggle(id);
  return d;
}
function render(){
  list=cat==='all'?I:I.filter(i=>i[1]===cat);
  $('#count').textContent=list.length;
  $('#grid').replaceChildren(...list.slice(0,shown).map((i,n)=>card(i[0],i[1],n)));
  $('#more').hidden=shown>=list.length;
}
function setCat(c){cat=c;shown=24;$$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===c));render()}
$$('.filters button').forEach(b=>b.onclick=()=>setCat(b.dataset.cat));
$$('[data-jump]').forEach(a=>a.onclick=()=>setCat(a.dataset.jump));
$('#more').onclick=()=>{shown+=24;render()};
function sync(){
  $('#favn').textContent=favs.length;
  $$('.heart').forEach(h=>h.setAttribute('aria-pressed',favs.includes(h.dataset.id)));
  if($('#box').open) $('#boxfav').setAttribute('aria-pressed',favs.includes(list[cur][0]));
  $('#nofav').hidden=!!favs.length; $('#sendfav').hidden=!favs.length;
  $('#sendfav').href=wa(C.favmsg+'\n'+favs.map(f=>f+' '+link(f)).join('\n'));
  $('#favgrid').replaceChildren(...favs.map(f=>{const d=document.createElement('div');d.className='card';d.innerHTML='<img alt="'+f+'" src="'+src(f,true)+'"><button type="button" class="heart" aria-label="×" aria-pressed="true">'+heart+'</button>';d.querySelector('button').onclick=()=>toggle(f);return d}));
}
function toggle(id){favs=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];try{localStorage.setItem('rv-fav',JSON.stringify(favs))}catch(e){}sync()}
function show(){const id=list[cur][0];$('#big').src=src(id);$('#big').alt=C.groups[list[cur][1]]+' – Rosso Velluto Bratislava, '+id;$('#cap').textContent=C.groups[list[cur][1]]+' · '+id;$('#want').href=wa(C.msg+' '+id+'\n'+link(id));$('#boxfav').setAttribute('aria-pressed',favs.includes(id))}
function open(n){cur=n;show();$('#box').showModal()}
const step=d=>{cur=(cur+d+list.length)%list.length;show()};
$('#pv').onclick=()=>step(-1);$('#nx').onclick=()=>step(1);$('#x').onclick=()=>$('#box').close();
$('#boxfav').onclick=()=>toggle(list[cur][0]);
$('#box').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
let sx=null;$('#big').ontouchstart=e=>sx=e.touches[0].clientX;$('#big').ontouchend=e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)step(d<0?1:-1)};
$('#favbtn').onclick=()=>$('#favs').showModal();$('#fx').onclick=()=>$('#favs').close();
// showcase
let hero=0;
function heroShow(id){const im=$('#heroimg');im.classList.add('fade');const next=new Image();next.onload=()=>{im.src=next.src;im.classList.remove('fade')};next.src=src(id);$$('#thumbs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id))}
function heroSet(h){hero=h;$$('.chips button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.hero===h));
  $('#thumbs').replaceChildren(...C.hero[h].map(id=>{const b=document.createElement('button');b.type='button';b.dataset.id=id;b.setAttribute('aria-label',id);b.innerHTML='<img alt="" src="'+src(id,true)+'">';b.onclick=()=>heroShow(id);return b}));heroShow(C.hero[h][0])}
$$('.chips button').forEach(b=>b.onclick=()=>heroSet(+b.dataset.hero));
// menu, language
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$$('#nav a').forEach(a=>a.onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')});
$('#lang').onchange=e=>location.href=(e.target.value||'./')+location.hash;
// order wizard
const F=$('#wiz'), sets=$$('#wiz fieldset'); let s=0;
const d=new Date();d.setDate(d.getDate()+1);F.date.min=d.toISOString().slice(0,10);
function go(n){s=n;sets.forEach((f,i)=>f.hidden=i!==n);$$('.prog li').forEach((l,i)=>l.classList.toggle('on',i<=n));$('#back').hidden=n===0;$('#next').hidden=n===2;$('#send').hidden=n!==2;$('#err').textContent=''}
function valid(){const bad=[...sets[s].querySelectorAll('input,select,textarea')].find(el=>!el.checkValidity()||(el.required&&!el.value.trim()));if(bad){const l=bad.closest('label').firstChild.textContent;$('#err').textContent=l+': '+C.need;bad.focus();return false}return true}
$('#next').onclick=()=>{if(valid())go(s+1)};$('#back').onclick=()=>go(s-1);
F.onsubmit=e=>{e.preventDefault();if(s<2){$('#next').click();return}if(!valid())return;const L=C.labels;
  const rows=[[L[2],F.event.value],[L[3],F.guests.value],[L[4],F.date.value],[L[5],F.idea.value],[C.allergy,F.allergy.value],[L[0],F.elements['name'].value],[L[1],F.phone.value],[L[6],F.email.value]];
  location.href=wa(C.subject+'\n'+rows.filter(r=>r[1]).map(r=>r[0]+': '+r[1]).join('\n'))};
$('#yr').textContent=new Date().getFullYear();
go(0);heroSet(0);render();sync();
})();
