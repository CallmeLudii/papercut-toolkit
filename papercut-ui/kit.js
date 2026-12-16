(()=>{
const slides=[...document.querySelectorAll('.slide')],st=document.querySelector('.stage');
const bar=document.querySelector('.bar'),cnt=document.querySelector('.cnt'),notes=document.getElementById('notes');
const printMode=location.hash==='#print';
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
let i=0;
const fmtNum=(v,dec)=>v.toLocaleString('de-DE',{minimumFractionDigits:dec,maximumFractionDigits:dec});
function fit(){st.style.setProperty('--s',Math.min(innerWidth/1920,innerHeight/1080))}
function count(el,final){
  const v=+el.dataset.v,dec=+el.dataset.dec||0;
  if(final||reducedMotion){el.textContent=fmtNum(v,dec);return}
  const t0=performance.now(),d=1300;
  const step=t=>{const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);el.textContent=fmtNum(v*e,dec);if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
function show(n){
  i=Math.max(0,Math.min(slides.length-1,n));
  slides.forEach((s,k)=>s.classList.toggle('on',k===i));
  bar.style.width=((i+1)/slides.length*100)+'%';
  cnt.textContent=(i+1)+' / '+slides.length;
  notes.textContent=slides[i].dataset.notes||'(keine Notiz)';
  slides[i].querySelectorAll('.num[data-v]').forEach(el=>count(el,/static/.test(location.hash)));
  if(!/static/.test(location.hash))history.replaceState(null,'','#'+(i+1));
}
document.querySelectorAll('.quiz').forEach(q=>{
  const ok=+q.dataset.ok,opts=[...q.querySelectorAll('.opt')],erk=q.querySelector('.erk');
  opts.forEach((b,k)=>b.onclick=()=>{
    if(q.dataset.done)return;q.dataset.done=1;
    b.classList.add(k===ok?'ok':'no');opts[ok].classList.add('ok');erk.classList.add('show');
  });
});
document.querySelector('.nav.l').onclick=()=>show(i-1);
document.querySelector('.nav.r').onclick=()=>show(i+1);
addEventListener('keydown',e=>{
  if(e.defaultPrevented || ([' ','Enter'].includes(e.key) && e.target.closest?.('button,a,input,select,textarea')))return;
  if(['ArrowRight','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();show(i+1)}
  else if(['ArrowLeft','PageUp','Backspace'].includes(e.key)){e.preventDefault();show(i-1)}
  else if(e.key==='Home')show(0);else if(e.key==='End')show(slides.length-1);
  else if(e.key==='n'||e.key==='N')notes.classList.toggle('show');
  else if(e.key==='f'||e.key==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}
});
let tx=0;addEventListener('touchstart',e=>tx=e.touches[0].clientX);
addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(i+(d<0?1:-1))});
addEventListener('mousemove',e=>{
  st.style.setProperty('--px',((e.clientX/innerWidth-.5)*-28)+'px');
  st.style.setProperty('--py',((e.clientY/innerHeight-.5)*-16)+'px');
});
addEventListener('resize',fit);fit();
if(printMode){document.body.classList.add('print');document.querySelectorAll('.num[data-v]').forEach(el=>count(el,true))}
else{document.body.classList.add('boot');show(Math.max(0,(parseInt(location.hash.slice(1))||1)-1));setTimeout(()=>document.body.classList.remove('boot'),80)}
})();
