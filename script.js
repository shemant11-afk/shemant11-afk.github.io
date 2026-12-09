// reveal + count-up
const fmt=n=>n.toLocaleString('en-IN');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');
 t.querySelectorAll('[data-n]').forEach(el=>count(el,+el.dataset.n));
 const sb=t.querySelector('[data-count]');if(sb){const m=sb.dataset.count.match(/^([\d,]+)(.*)$/);if(m)count(sb,+m[1].replace(/,/g,''),m[2],m[1].includes(','))}
 io.unobserve(t)}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
function count(el,to,suf='',comma=false){const d=1400,s=performance.now();(function f(n){const p=Math.min((n-s)/d,1),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=(comma?fmt(v):v)+suf;if(p<1)requestAnimationFrame(f)})(s)}
// typed roles
const words=['brands that people remember','demand that converts','partner ecosystems that scale','GTM engines for SaaS','measurable growth'];
let w=0,c=0,del=false;const el=document.getElementById('typed');
(function tick(){const cur=words[w];el.textContent=cur.slice(0,c);
 if(!del&&c===cur.length){del=true;return setTimeout(tick,1600)}
 if(del&&c===0){del=false;w=(w+1)%words.length}
 c+=del?-1:1;setTimeout(tick,del?28:65)})();
// tabs
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button,.pane').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 const p=document.getElementById(b.dataset.t);p.classList.add('on');p.querySelectorAll('.reveal').forEach(r=>{r.classList.add('in');const sb=r.querySelector('[data-count]');if(sb){const m=sb.dataset.count.match(/^([\d,]+)(.*)$/);count(sb,+m[1].replace(/,/g,''),m[2],m[1].includes(','))}})});
// progress + active nav
const bar=document.querySelector('.progress'),links=[...document.querySelectorAll('#menu a:not(.cta)')];
addEventListener('scroll',()=>{bar.style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%';
 let cur='';document.querySelectorAll('section[id]').forEach(s=>{if(scrollY>=s.offsetTop-160)cur=s.id});
 links.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+cur))},{passive:true});
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>document.getElementById('menu').classList.remove('open')));
