
(function(){
// Desktop nav lives inside <details class=navwrap>; a closed details hides it, so keep it open >=981px (Dec 20 viewport fix).
var navwrap=document.querySelector('.navwrap');
if(navwrap){var mq=matchMedia('(min-width:981px)');var syncNav=function(){navwrap.open=mq.matches};syncNav();if(mq.addEventListener)mq.addEventListener('change',syncNav);}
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
// Sticky Book demo / Email bar is in the page HTML; do not append a duplicate (Dec 20 viewport fix).

// YouTube click-to-play facade (privacy-enhanced, loads only on tap)
document.querySelectorAll('.yt').forEach(function(b){b.addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';f.title=b.dataset.title||'Video demo';f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;b.innerHTML='';b.appendChild(f)})});
})();
// --- Working sample AI receptionist widget (King Street Cuts demo) ---
(function(){
var btn=document.createElement('button');btn.id='airBtn';btn.textContent='Talk to our AI receptionist';
btn.setAttribute('aria-label','Open sample AI receptionist chat');document.body.appendChild(btn);
var p=document.createElement('div');p.id='airPanel';p.setAttribute('role','dialog');p.setAttribute('aria-label','Sample AI receptionist');
p.innerHTML='<div class="airHead"><b>AI Receptionist GTA</b> — live sample<small>Demo shop: King Street Cuts. Sample only — your shop gets its own script, prices and hours.</small></div>'
+'<div id="airLog" aria-live="polite"></div>'
+'<div class="airChips"><button data-q="book">Book a cut</button><button data-q="cost">What does it cost?</button><button data-q="demo">Call the demo</button><button data-q="logs">Call logs</button><button data-q="contact">Contact</button><button data-q="spam">I am selling SEO</button><button data-q="urgent">Urgent</button></div>'
+'<form class="airForm" id="airForm"><input name="name" required placeholder="Your name"><input name="phone" required placeholder="Callback number"><select name="service"><option>Haircut</option><option>Beard trim</option><option>Cut + beard</option><option>Other</option></select><input name="when" required placeholder="Preferred day and time"><button type="submit">Send booking request</button><small>Opens your email to hello@aireceptionistgta.com — nothing sends until you press send.</small></form>'
+'<div class="airRow"><input id="airIn" placeholder="Type like a caller..." aria-label="Message"><button id="airSend">Send</button></div>';
document.body.appendChild(p);
var log=p.querySelector('#airLog'),form=p.querySelector('#airForm'),greeted=false,speakOn=false;
function say(t,me){var d=document.createElement('div');d.className='airMsg '+(me?'airMe':'airBot');d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight;
 if(!me&&speakOn&&window.speechSynthesis){var u=new SpeechSynthesisUtterance(t);u.lang='en-CA';speechSynthesis.cancel();speechSynthesis.speak(u)}}
function reply(q){q=q.toLowerCase();
 if(/seo|marketing|sell|telemarket|loan|duct/.test(q))return 'Thanks — we do not take sales calls on this line. I will screen this out so real customers get through. Goodbye.';
 if(/urgent|emergency|asap|today/.test(q))return 'I hear you — that sounds urgent. On a live Founding or Growth plan I would transfer you straight to the owner now. In this sample, leave your number in the booking form and it is flagged urgent.';
 if(/book|appointment|cut|fade|beard/.test(q)){form.classList.add('open');return 'Happy to book you in. Fill the short form below — name, callback number, service, preferred time — and the shop confirms. I never claim a booking the shop has not confirmed.'}
 if(/price|cost of a|how much is/.test(q)&&!/receptionist|service|plan/.test(q))return 'In this sample I only quote prices the owner approved — a live shop loads its real price list. Want me to capture a booking request instead?';
 if(/receptionist|plan|monthly|fee/.test(q))return 'Plans: Lite $49/month, Starter $99, Founding $197 full 24/7, Growth $297. Setup is included in the one-time start price. Extra minutes $0.75, extra location +$149/month, plus taxes. No hidden add-ons — full table on the pricing page.';
 if(/hour|open|close|sunday/.test(q))return 'A live shop loads its real hours and I answer from those only. This sample shop takes booking requests any time — evenings and weekends included.';
 if(/human|person|real/.test(q))return 'I am an AI assistant for the shop — I say so when asked. Urgent or upset callers get transferred to a human on live plans.';
 if(/call log|transcript|who called|summary|summaries|recording/.test(q))return 'Every call is logged: who called, date/time, length, outcome, summary and full transcript. Owners get a summary after each call by email (text/WhatsApp where agreed). See the Call Logs page for a labelled sample.';
 if(/contact|email|reach you|talk to someone|sales/.test(q))return 'Email hello@aireceptionistgta.com or use the contact form on the Contact page. You can also call the live sample demo at (437) 476-6593.';
 if(/demo|try it|hear it|sample/.test(q))return 'Call the live King Street Cuts sample at (437) 476-6593 — fictional shop, real AI answering. Or book a demo in your own shop name via the Contact page.';
 if(/privacy|recorded|consent|data/.test(q))return 'Callers are notified where recording/transcription is enabled, summaries go only to the shop they called, and we do not sell personal information. Full details on the Privacy page.';
 if(/setup|how long|start|forward|keep my number|existing number/.test(q))return 'Setup is about 48 hours once we have your approved prices, hours and rules. You keep your existing number — calls forward to the AI after-hours, on overflow, or 24/7 by plan.';
 if(/pilot|cancel|contract|trial/.test(q))return 'Founding includes a 14-day pilot from when forwarding goes live: cancel in writing before day 14 and no monthly charge starts. Other plans are month-to-month.';
 if(/language|punjabi|hindi|urdu|tamil|italian|french|spanish/.test(q))return 'Greetings can be configured in English plus client languages; the voice platform supports 55 languages including Hindi, Urdu, Tamil, Italian, Canadian French and Spanish. Exact language/voice is tested with your shop before launch.';
 if(/barber|salon|hvac|plumb|restaurant|clinic|dental|lawyer|auto|trade/.test(q))return 'We set up barbers/salons, trades, auto, restaurants, clinics/dental and law firms across Ontario, each with its own approved script. Tell me your trade and city via the Contact form and we tailor the demo.';
 if(/toronto|brampton|mississauga|scarborough|vaughan|hamilton|ontario|gta/.test(q))return 'We serve Toronto, the GTA and Ontario-wide — 32 city pages on the Ontario page. Same plans everywhere; setup is done for you.';
 if(/faq|question/.test(q))return 'The FAQ page covers cost, booking, setup, spam, transfers and privacy. Ask me here too — prices, demo, call logs or contact.';
 if(/hello|hi|hey/.test(q))return 'Hi, thanks for calling King Street Cuts (sample). I can capture a booking, answer approved questions, or flag something urgent. What do you need?';
 return 'Got it — I have noted that for the shop. I only answer from owner-approved information, so anything else becomes a message with your callback number. Want to book, or hear plan prices?';}
function ask(t){say(t,true);setTimeout(function(){say(reply(t))},350)}
btn.onclick=function(){p.classList.toggle('open');if(p.classList.contains('open')&&!greeted){greeted=true;say('Hi, thanks for calling King Street Cuts — sample demo. I am the AI receptionist. Tap Book a cut, or type like a caller.');}};
p.querySelectorAll('.airChips button').forEach(function(b){b.onclick=function(){ask(b.textContent)}});
var inp=p.querySelector('#airIn');
function send(){if(inp.value.trim()){ask(inp.value.trim());inp.value=''}}
p.querySelector('#airSend').onclick=send;inp.addEventListener('keydown',function(e){if(e.key==='Enter')send()});
form.onsubmit=function(e){e.preventDefault();var f=new FormData(form);
 var body='Sample booking request (King Street Cuts demo)%0D%0AName: '+encodeURIComponent(f.get('name'))+'%0D%0ACallback: '+encodeURIComponent(f.get('phone'))+'%0D%0AService: '+encodeURIComponent(f.get('service'))+'%0D%0APreferred: '+encodeURIComponent(f.get('when'));
 say('Thanks '+f.get('name')+' — request captured. Your email app will open so you can send it; the shop confirms from there.');
 location.href='mailto:hello@aireceptionistgta.com?subject=Sample%20booking%20request&body='+body;};
})();
// --- Plugin layer: analytics-ready, WhatsApp-ready, shortcuts (no external bloat) ---
(function(){
window.AIR_PLUGINS=window.AIR_PLUGINS||{whatsappNumber:'',demoPhone:'+14374766593',ga4Id:''}; // Trav fills when ready
window.dataLayer=window.dataLayer||[];
function track(ev,label){window.dataLayer.push({event:ev,label:label||'',page:location.pathname});}
document.querySelectorAll('a[href^="mailto:"],a[href^="tel:"],[data-demo],#airBtn').forEach(function(a){
 a.setAttribute('data-analytics','cta');a.addEventListener('click',function(){track('cta_click',(a.textContent||'').trim().slice(0,60))});});
// WhatsApp / call actions inside receptionist widget head
var head=document.querySelector('.airHead');
if(head){var row=document.createElement('div');row.style.marginTop='.6rem';row.style.display='flex';row.style.gap='.5rem';row.style.flexWrap='wrap';
 var wa=document.createElement('a');wa.textContent=window.AIR_PLUGINS.whatsappNumber?'WhatsApp us':'WhatsApp — coming soon, email now';
 wa.href=window.AIR_PLUGINS.whatsappNumber?('https://wa.me/'+window.AIR_PLUGINS.whatsappNumber):'mailto:hello@aireceptionistgta.com?subject=WhatsApp%20coaching';
 wa.style.cssText='background:#25d366;color:#06281a;padding:.45rem .8rem;border-radius:999px;font-weight:700;text-decoration:none';
 var call=document.createElement('a');call.textContent=window.AIR_PLUGINS.demoPhone?'Call the demo (437) 476-6593':'Demo call line — coming soon';
 call.href=window.AIR_PLUGINS.demoPhone?('tel:'+window.AIR_PLUGINS.demoPhone):'demo.html';
 call.style.cssText='background:#fff;color:#111418;padding:.45rem .8rem;border-radius:999px;font-weight:700;text-decoration:none';
 row.appendChild(wa);row.appendChild(call);head.appendChild(row);}
// FAQ: native details + open-one-at-a-time
var faqs=document.querySelectorAll('details:not(.navwrap):not(.drop):not(.locdrop)');
faqs.forEach(function(d){d.addEventListener('toggle',function(){if(d.open){track('faq_open',(d.querySelector('summary')||{}).textContent||'');
 faqs.forEach(function(o){if(o!==d)o.open=false})}})});
// Search shortcut: press / anywhere
document.addEventListener('keydown',function(e){if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
 var pre=location.pathname.indexOf('/blog/')>-1||location.pathname.indexOf('/locations/')>-1?'../':'';
 location.href=pre+'search.html';}});
})();
