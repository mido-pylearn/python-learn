// Home layout: group sections in a clear order, make exams collapsible, turn the lesson list into per-level accordions.
(function(){
const $=s=>document.querySelector(s);
let busy=false,timer=null;
const isHome=()=>['','#','#/'].includes(location.hash);
function rank(el){
  if(el.matches('.hero'))return 1;
  if(el.id==='xpc')return 2;
  if(el.matches('.panel')&&el.querySelector('.tile'))return 3;
  if(el.matches('.panel')&&el.querySelector('.stats'))return 4;
  if(el.matches('.onb')||el.id==='plan5')return 5;
  if(el.id==='exm5')return 6;
  if(el.matches('.panel'))return 7;
  if(el.matches('.badges'))return 8;
  if(el.tagName==='H2')return 9;
  if(el.matches('.search'))return 10;
  if(el.id==='list')return 11;
  return 12;
}
function tidy(){
  const app=$('#app');if(!app||!isHome()||!$('#app .hero')||!$('#list'))return;
  busy=true;
  try{
    // remove duplicate explore panels
    const ex=[...app.children].filter(e=>e.matches('.panel')&&e.querySelector('.tile'));ex.slice(1).forEach(e=>e.remove());
    // exams -> collapsible
    const em=$('#exm5');
    if(em&&em.tagName!=='DETAILS'){
      const d=document.createElement('details');d.className='ex5';d.id='exm5';
      const s=document.createElement('summary');s.innerHTML='🛡️ اختبارات المستويات ';
      const first=em.querySelector('b'),small=em.querySelector('small.status');if(first)first.remove();if(small)small.remove();
      d.appendChild(s);while(em.firstChild)d.appendChild(em.firstChild);em.replaceWith(d);
    }
    // order
    const kids=[...app.children];
    const sorted=kids.map((e,i)=>[rank(e),i,e]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
    if(sorted.some((e,i)=>e!==kids[i]))sorted.forEach(e=>app.appendChild(e));
    // lesson accordion
    const list=$('#list'),q=($('#search')||{}).value||'';
    if(list&&!list.querySelector('details.lvg')){
      const next=(($('.hero a.btn')||{}).getAttribute&&$('.hero a.btn').getAttribute('href'))||'';
      const nodes=[...list.children];let cur=null;const frag=document.createDocumentFragment();
      nodes.forEach(n=>{
        if(n.matches('h3.lvl')){cur=document.createElement('details');cur.className='lvg';const s=document.createElement('summary');s.innerHTML=n.innerHTML;cur.appendChild(s);frag.appendChild(cur)}
        else if(cur){cur.appendChild(n);if(next&&n.getAttribute('href')===next)cur.open=true}
        else frag.appendChild(n)});
      if(q.trim())frag.querySelectorAll&&frag.querySelectorAll('details.lvg').forEach(d=>d.open=true);
      else if(!frag.querySelector('details.lvg[open]')){const f=frag.querySelector('details.lvg');if(f)f.open=true}
      frag.querySelectorAll&&frag.querySelectorAll('details.lvg a small').forEach(s=>{s.textContent=s.textContent.replace(/^[^·]*·\s*/,'')});
      list.innerHTML='';list.appendChild(frag);
    }
  }finally{busy=false}
}
function sched(){clearTimeout(timer);timer=setTimeout(tidy,isHome()?350:60)}
new MutationObserver(()=>{if(!busy)sched()}).observe(document.getElementById('app'),{childList:true,subtree:true});
addEventListener('hashchange',sched);sched();
})();
