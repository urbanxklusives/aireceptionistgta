
(function(){
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
document.querySelectorAll('section,.card,.calc').forEach(function(el){el.classList.add('reveal');if(io)io.observe(el);else el.classList.add('in')});
var top=document.getElementById('toTop');
if(top){addEventListener('scroll',function(){top.style.display=scrollY>600?'block':'none'});top.onclick=function(){scrollTo({top:0,behavior:'smooth'})}}
var dlg=document.getElementById('demoModal');
document.querySelectorAll('[data-demo]').forEach(function(b){b.addEventListener('click',function(ev){if(dlg&&dlg.showModal){ev.preventDefault();dlg.showModal()}})});
var close=document.getElementById('demoClose');if(close&&dlg)close.onclick=function(){dlg.close()};
// missed-call calculator
function money(n){return '$'+Math.round(n).toLocaleString('en-CA')}
var calls=document.getElementById('calcCalls'),ticket=document.getElementById('calcTicket'),miss=document.getElementById('calcMiss');
function calc(){if(!calls)return;var c=+calls.value,t=+ticket.value,m=+miss.value;
document.getElementById('outCalls').textContent=c;document.getElementById('outTicket').textContent=money(t);document.getElementById('outMiss').textContent=m+'%';
var lost=c*26*(m/100)*t;document.getElementById('calcLost').textContent=money(lost);
document.getElementById('calcNote').textContent='That is about '+money(lost*12)+' a year walking to the next shop — against plans from $49/month to answer after-hours calls, or $197/month for full Founding coverage.'}
[calls,ticket,miss].forEach(function(el){if(el)el.addEventListener('input',calc)});calc();
// pricing toggle
var btns=document.querySelectorAll('.toggle button');
btns.forEach(function(b){b.addEventListener('click',function(){btns.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');
var f=b.dataset.plan==='founding';document.getElementById('amt').innerHTML=f?'$197<span>/month</span>':'$297<span>/month</span>';
document.getElementById('planLine').textContent=f?'$197 to start, setup included · 200 minutes · 14-day pilot — cancel in writing before day 14 and no monthly charge starts. Lite is $79 to start then $49/month; Starter after-hours is $129 to start then $99/month.':'$399 to start, setup included · 400 minutes included · month to month. Extra location +$149/month.';
document.getElementById('planName').textContent=f?'Founding 5 GTA shops':'Growth pricing'})});
// blog filter
var fbtns=document.querySelectorAll('.filters button');
fbtns.forEach(function(b){b.addEventListener('click',function(){fbtns.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');
var cat=b.dataset.cat;document.querySelectorAll('[data-cat-card]').forEach(function(card){card.style.display=(cat==='all'||card.dataset.catCard===cat)?'':'none'})})});
var sb=document.createElement('div');sb.className='stickybar';
var inBlog=location.pathname.indexOf('/blog/')>-1;var pre=inBlog?'../':'';
sb.innerHTML='<a href="'+pre+'contact.html">📞 Book demo</a><a class="alt" href="mailto:hello@aireceptionistgta.com?subject=Demo%20request">✉️ Email us</a>';
document.body.appendChild(sb);

// YouTube click-to-play facade (privacy-enhanced, loads only on tap)
document.querySelectorAll('.yt').forEach(function(b){b.addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';f.title=b.dataset.title||'Video demo';f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;b.innerHTML='';b.appendChild(f)})});
})();
