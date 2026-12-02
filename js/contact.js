(function(){
var root=document.documentElement;
try{if(localStorage.getItem('mx-theme')==='dark')root.dataset.theme='dark'}catch(e){}
var tg=document.getElementById('tg');
function lab(){var d=root.dataset.theme==='dark';tg.textContent=d?'Light mode':'Dark mode';tg.setAttribute('aria-pressed',d)}
tg.onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('mx-theme',root.dataset.theme)}catch(e){}lab();navCheck()};lab();
var nav=document.querySelector('nav');
function navCheck(){var d=root.dataset.theme==='dark';if((function(h){return h?h.getBoundingClientRect().bottom<=60:true})(document.getElementById('hero')))d=true;nav.classList.toggle('dk',d)}
addEventListener('scroll',navCheck,{passive:true});navCheck();
(function(){var cf=document.getElementById('cf');if(!cf)return;function msg(){return 'Name: '+cf.n.value+'\nEmail: '+cf.e.value+(cf.c&&cf.c.value?'\nCompany: '+cf.c.value:'')+(cf.p&&cf.p.value?'\nPhone: '+cf.p.value:'')+(cf.t?'\nInterest: '+cf.t.value:'')+(cf.ind?'\nIndustry: '+cf.ind.value:'')+'\n\n'+cf.m.value}cf.addEventListener('submit',function(e){e.preventDefault();location.href='mailto:krishna@mirolexsolutions.com?subject='+encodeURIComponent('Request from '+cf.n.value)+'&body='+encodeURIComponent(msg());document.getElementById('ok').hidden=false});var wa=document.getElementById('cf-wa');if(wa)wa.addEventListener('click',function(){if(!cf.reportValidity())return;window.open('https://wa.me/919014927817?text='+encodeURIComponent(msg()),'_blank','noopener');document.getElementById('ok').hidden=false})})();
var chp=document.getElementById('chp'),chb=document.getElementById('chb'),chl=document.getElementById('chl'),hist=[];
chb.onclick=function(){var o=chp.hidden;chp.hidden=!o;chb.setAttribute('aria-expanded',o);if(o)document.getElementById('chi').focus()};
function say(c,t){var p=document.createElement('p');p.className=c;p.textContent=t;chl.appendChild(p);chl.scrollTop=chl.scrollHeight;return p}
var FAQ=[[/hour|open|time/,'We are open Monday to Friday, 9:00 AM to 7:00 PM IST, closed on weekends.'],[/phone|call|whatsapp|number|contact|email|reach/,'Email krishna@mirolexsolutions.com, call or WhatsApp +91 90149 27817 (India) or +1 437 217 6266 (Canada).'],[/service|do you|offer|help/,'We do supplier and product sourcing, international matchmaking between buyers and suppliers, regulatory consultancy, legal documentation and supply chain support.'],[/market|countr|where|region|latin|egypt|malaysia|argentin|china/,'We connect Indian suppliers with buyers in Latin America, Egypt and Malaysia, with offices in Hyderabad and Toronto. Argentina and China are planned expansions.'],[/industr|product|mould|mold|fragran|dye|chemical|agro|clean/,'Today we work in moulds and tooling, fragrances and fragrance raw materials, dyes, agro chemicals and household cleaning chemicals. We can connect other industries too.'],[/krishna|founder|owner|spanish|canad/,'Krishna Inturi is our founder and CEO. He is a Canadian citizen, speaks Spanish and English, and returned to India to help Indian suppliers reach Latin America.'],[/office|address|hyderabad|toronto|where.*located/,'Our offices are in Hyderabad (KPHB Phase 15) and Toronto.']];
document.getElementById('chf').addEventListener('submit',function(e){e.preventDefault();var i=document.getElementById('chi'),q=i.value.trim();if(!q)return;i.value='';say('me',q);hist.push({role:'user',text:q});var w=say('bot','...');
 function fb(){var a=FAQ.filter(function(x){return x[0].test(q.toLowerCase())})[0];return a?a[1]:'I can help with services, markets, industries and contact details. For anything else, message us on WhatsApp and a person will reply.'}
 if(window.MIROLEX_CHAT_URL){fetch(window.MIROLEX_CHAT_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({history:hist})}).then(function(r){return r.json()}).then(function(d){w.textContent=d.reply||fb();hist.push({role:'model',text:w.textContent})}).catch(function(){w.textContent=fb()})}else{setTimeout(function(){w.textContent=fb()},350)}});
if(typeof gsap==='undefined')return;
root.classList.add('js');gsap.registerPlugin(ScrollTrigger);
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.sh,.mg>.pc,.two>.pc,.tli,.pg3>.pc,.cta,.act,.cg>.pc,.faq,.sec2').forEach(function(e){e.classList.add('rv2')});
ScrollTrigger.batch('.rv2',{start:'top 92%',once:true,onEnter:function(b){gsap.to(b,{opacity:1,y:0,duration:.9,stagger:.1,ease:'power3.out',overwrite:true})}});
gsap.fromTo('.fphoto i',{yPercent:-10},{yPercent:10,ease:'none',scrollTrigger:{trigger:'.fphoto',start:'top bottom',end:'bottom top',scrub:true}});
addEventListener('load',function(){ScrollTrigger.refresh();navCheck()});
})();
