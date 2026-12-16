(()=>{
const tiles=[...document.querySelectorAll('.tile')],dks=[...document.querySelectorAll('.dk')],st=document.querySelector('.stage');
const KEY='papercut:dashboard:'+location.pathname+':'+document.title;let saved={},i=0;
try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const H=location.hash,STATIC=/static/.test(H);
const fit=()=>st.style.setProperty('--s',Math.min(innerWidth/1920,innerHeight/1080));
function show(n){
  i=(n+tiles.length)%tiles.length;
  tiles.forEach((t,k)=>{t.classList.toggle('on',k===i);t.classList.toggle('before',k<i);if(k!==i)t.classList.remove('open')});
  dks.forEach((d,k)=>d.classList.toggle('on',k===i));
  if(!STATIC)history.replaceState(null,'','#'+(i+1));
}
function prog(t,k){
  const lis=[...t.querySelectorAll('.items li')],d=lis.filter(l=>l.classList.contains('done')).length;
  const p=t.querySelector('.prog');if(p)p.textContent=d+' von '+lis.length+' erledigt';
  const b=t.querySelector('.pbar i');if(b)b.style.width=(lis.length?d/lis.length*100:0)+'%';
  const bd=dks[k].querySelector('.badge');if(bd){const o=lis.length-d;bd.textContent=o;bd.style.display=o?'':'none'}
}
tiles.forEach((t,k)=>{
  t.querySelectorAll('.items li').forEach((li,j)=>{
    if(saved[k+'-'+j])li.classList.add('done');
    const task=li.querySelector('.task');
    const mark=()=>task.setAttribute('aria-pressed',String(li.classList.contains('done'))); mark();
    task.onclick=()=>{li.classList.toggle('done');saved[k+'-'+j]=li.classList.contains('done');mark();
      try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}prog(t,k)};
  });
  prog(t,k);
  t.querySelector('.open').onclick=()=>t.classList.toggle('open');
  t.querySelector('.close').onclick=()=>t.classList.remove('open');
});
dks.forEach((d,k)=>d.onclick=()=>show(k));
addEventListener('keydown',e=>{
  if(e.defaultPrevented || (e.key==='Enter' && e.target.closest?.('button,a,input,select,textarea')))return;
  if(e.key==='ArrowRight')show(i+1);else if(e.key==='ArrowLeft')show(i-1);
  else if(e.key==='Escape')tiles[i].classList.remove('open');
  else if(e.key==='Enter')tiles[i].classList.toggle('open');
  else if(/^[1-9]$/.test(e.key)&&+e.key<=tiles.length)show(+e.key-1);
});
const tm=document.getElementById('time'),dt=document.getElementById('date');
const clock=()=>{const n=new Date();tm.textContent=n.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
  dt.textContent=n.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})};
clock();setInterval(clock,30000);
addEventListener('mousemove',e=>{
  st.style.setProperty('--px',((e.clientX/innerWidth-.5)*-26)+'px');
  st.style.setProperty('--py',((e.clientY/innerHeight-.5)*-14)+'px');
});
addEventListener('resize',fit);fit();
document.body.classList.add('boot');
show(Math.max(0,(parseInt(H.slice(1))||1)-1));
if(/open/.test(H))tiles[i].classList.add('open');
setTimeout(()=>document.body.classList.remove('boot'),80);
})();
