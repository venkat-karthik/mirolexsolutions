(function(){
var root=document.documentElement;
try{if(localStorage.getItem('mx-theme')==='dark')root.dataset.theme='dark'}catch(e){}
var tg=document.getElementById('tg');
function lab(){var d=root.dataset.theme==='dark';tg.textContent=d?'Light mode':'Dark mode';tg.setAttribute('aria-pressed',d)}
tg.onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('mx-theme',root.dataset.theme)}catch(e){}lab();navCheck()};lab();
var nav=document.querySelector('nav'),ds=['#route','#how','#cards','#mq','#foot'].map(function(s){return document.querySelector(s)});
function navCheck(){var d=root.dataset.theme==='dark';if((function(h){return h?h.getBoundingClientRect().bottom<=60:true})(document.getElementById('hero')))d=true;nav.classList.toggle('dk',d)}
addEventListener('scroll',navCheck,{passive:true});navCheck();
/* form */
(document.getElementById('cf')||document.createElement('i')).addEventListener('submit',function(e){e.preventDefault();var f=e.target;var b='Name: '+f.n.value+'\nEmail: '+f.e.value+(f.t?'\nInterest: '+f.t.value:'')+(f.c&&f.c.value?'\nCompany: '+f.c.value:'')+'\n\n'+f.m.value;location.href='mailto:krishna@mirolexsolutions.com?subject='+encodeURIComponent('Request from '+f.n.value)+'&body='+encodeURIComponent(b);document.getElementById('ok').hidden=false});
/* chat: uses window.MIROLEX_CHAT_URL (your Gemini proxy) when set, otherwise built-in answers */
var chp=document.getElementById('chp'),chb=document.getElementById('chb'),chl=document.getElementById('chl'),hist=[];
chb.onclick=function(){var o=chp.hidden;chp.hidden=!o;chb.setAttribute('aria-expanded',o);if(o)document.getElementById('chi').focus()};
function say(c,t){var p=document.createElement('p');p.className=c;p.textContent=t;chl.appendChild(p);chl.scrollTop=chl.scrollHeight;return p}
var FAQ=[[/hour|open|time/,'We are open Monday to Friday, 9:00 AM to 7:00 PM IST, closed on weekends.'],[/phone|call|whatsapp|number|contact|email|reach/,'Email krishna@mirolexsolutions.com, call or WhatsApp +91 90149 27817 (India) or +1 437 217 6266 (Canada).'],[/service|do you|offer|help/,'We do supplier and product sourcing, international matchmaking between buyers and suppliers, regulatory consultancy, legal documentation and supply chain support.'],[/market|countr|where|region|latin|egypt|malaysia|argentin|china/,'We connect Indian suppliers with buyers in Latin America, Egypt and Malaysia, with offices in Hyderabad and Toronto. Argentina and China are planned expansions.'],[/industr|product|mould|mold|fragran|dye|chemical|agro|clean/,'Today we work in moulds and tooling, fragrances and fragrance raw materials, dyes, agro chemicals and household cleaning chemicals. We can connect other industries too.'],[/krishna|founder|owner|spanish|canad/,'Krishna Inturi is our founder and CEO. He is a Canadian citizen, speaks Spanish and English, and returned to India to help Indian suppliers reach Latin America.'],[/office|address|hyderabad|toronto|where.*located/,'Our offices are in Hyderabad (KPHB Phase 15) and Toronto.']];
document.getElementById('chf').addEventListener('submit',function(e){e.preventDefault();var i=document.getElementById('chi'),q=i.value.trim();if(!q)return;i.value='';say('me',q);hist.push({role:'user',text:q});var w=say('bot','...');
 function fb(){var a=FAQ.filter(function(x){return x[0].test(q.toLowerCase())})[0];return a?a[1]:'I can help with services, markets, industries and contact details. For anything else, message us on WhatsApp and a person will reply.'}
 if(window.MIROLEX_CHAT_URL){fetch(window.MIROLEX_CHAT_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({history:hist})}).then(function(r){return r.json()}).then(function(d){w.textContent=d.reply||fb();hist.push({role:'model',text:w.textContent})}).catch(function(){w.textContent=fb()})}else{setTimeout(function(){w.textContent=fb()},350)}});
if(typeof gsap==='undefined')return;
root.classList.add('js');gsap.registerPlugin(ScrollTrigger);
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,wide=innerWidth>800,mob=!wide;
var h2=document.querySelector('#story h2');
h2.innerHTML=h2.textContent.split(' ').map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');
/* hero */
gsap.set('.l i',{yPercent:118});gsap.set('.hbar',{scaleX:0});gsap.set('.hsub',{opacity:0,y:24});gsap.set('.hm',{opacity:1});
gsap.timeline({scrollTrigger:{trigger:'#hero',start:'top top',end:mob?'+=100%':'+=115%',scrub:true,pin:true},defaults:{ease:'none'}})
.to('.hcopy',{y:-110,opacity:0,duration:.22},0)
.to('.hc',{y:function(i){return -innerHeight*(.55+i*.2)},rotation:function(i){return i%2?9:-9},duration:.6},.04)
.to('.hsky,.hsun',{scale:1.18,duration:1.1},0).to('.cf2',{yPercent:22,duration:.7},.1).to('.cb',{yPercent:-25,duration:.8},.1)
.to('.l i',{yPercent:0,stagger:.045,duration:.2,ease:'power3.out'},.42)
.to('.hbar',{scaleX:1,duration:.18},.72).to('.hsub',{opacity:1,y:0,duration:.2},.8).to({},{duration:.3});
gsap.timeline({scrollTrigger:{trigger:'#story',start:'top top',end:'+=110%',scrub:true,pin:true},defaults:{ease:'none'}})
.fromTo('.w',{opacity:.12},{opacity:1,stagger:.08,duration:.35},0).fromTo('.door',{x:'110vw'},{x:0,stagger:.16,duration:.5},.1).fromTo('.door i',{xPercent:12},{xPercent:-12,duration:1.1},0)
.fromTo('#story p',{opacity:0,y:30},{opacity:1,y:0,duration:.3},.72).to({},{duration:.3});
var fs=gsap.timeline({scrollTrigger:{trigger:'.fl',start:'top 70%',end:'bottom 45%',scrub:true},defaults:{ease:'none'}});
fs.to('.ln i',{scaleX:1,duration:1},0).to('.ln u',{left:'calc(100% - 22px)',duration:1},0);
if(wide)gsap.utils.toArray('.stp div').forEach(function(d,i){fs.to(d,{opacity:1,duration:.15},i*.3)});
/* route: travelling camera */
var mi=document.querySelector('.mapin'),PT={'in':[2640,740],ar:[1194,1356],eg:[2106,600],my:[2895,905],ov:[1950,800]},ci=gsap.utils.toArray('.ci');
function lay(){var W=innerWidth;mi.style.width=W+'px';mi.style.top=((innerHeight-W*1693/3840)/2)+'px'}lay();
function foc(k,s){var W=innerWidth,H=W*1693/3840,off=(innerHeight-H)/2,p=PT[k];s=s*(k==='ov'?(mob?1.9:1):(mob?1.9:1));return{x:W/2-p[0]/3840*W*s,y:innerHeight*.42-off-p[1]/1693*H*s,scale:s}}
function cam(k,s){return{x:function(){return foc(k,s).x},y:function(){return foc(k,s).y},scale:function(){return foc(k,s).scale}}}
var c0=foc('in',2.4);gsap.set(mi,{x:c0.x,y:c0.y,scale:c0.scale});
gsap.set('.rt',{strokeDasharray:1,strokeDashoffset:1});gsap.set('.pt',{opacity:0});gsap.set(ci[0],{opacity:1});
var rt=gsap.timeline({scrollTrigger:{trigger:'#route',start:'top top',end:mob?'+=150%':'+=180%',scrub:true,pin:true,invalidateOnRefresh:true,onRefresh:lay,onToggle:function(s){act=s.isActive;if(act)requestAnimationFrame(tick)}},defaults:{ease:'none'}});
var act=false,flows=[];
function draw(sel,s,d){var el=document.querySelector(sel),o={v:0},len=el.getTotalLength();rt.to(o,{v:1,duration:d,onUpdate:function(){el.style.strokeDashoffset=1-o.v}},s);var col=el.classList.contains('rb')?'#2fd6a4':'#ff9a3c';for(var i=0;i<2;i++){var c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',9);c.setAttribute('fill',col);c.setAttribute('opacity',0);document.getElementById('pg').appendChild(c);flows.push({el:el,o:o,c:c,len:len,ph:i*.5+Math.random()*.2})}}
function cap(i,s,e){if(i>0)rt.fromTo(ci[i],{opacity:0,y:18},{opacity:1,y:0,duration:.3},s);if(i<4)rt.to(ci[i],{opacity:0,duration:.25},e)}
function pt(n,s){rt.to('.pt[data-p="'+n+'"]',{opacity:1,duration:.2},s)}
rt.to('.pt[data-p="0"]',{opacity:1,duration:.2},0);cap(0,0,.6);
rt.to(mi,Object.assign({duration:1.3,ease:'power2.inOut'},cam('ar',1.7)),.7);draw('.ba.ra',.7,1.0);draw('.ba.rb',1.0,1.0);pt(1,1.6);cap(1,1.5,2.5);
rt.to(mi,Object.assign({duration:1.1,ease:'power2.inOut'},cam('eg',2.3)),2.7);draw('.eg.ra',2.8,.8);draw('.eg.rb',3.0,.8);pt(2,3.4);cap(2,3.4,4.3);
rt.to(mi,Object.assign({duration:1.1,ease:'power2.inOut'},cam('my',2.3)),4.4);draw('.my.ra',4.5,.8);draw('.my.rb',4.7,.8);pt(3,5.1);cap(3,5.1,6.0);
rt.to(mi,Object.assign({duration:1.3,ease:'power2.inOut'},cam('ov',1)),6.1);draw('.ca.ra',6.3,.8);draw('.ca.rb',6.5,.8);pt(4,6.9);cap(4,6.9,99);rt.to({},{duration:.6});
rt.to('#h-in',{opacity:1,duration:.4},.05);rt.to('#h-ar',{opacity:1,duration:.5},1.4);rt.to('#h-eg',{opacity:1,duration:.5},3.3);rt.to('#h-my',{opacity:1,duration:.5},5.0);rt.to('#h-ca',{opacity:1,duration:.5},6.8);
function tick(ts){flows.forEach(function(f){var v=f.o.v;if(v<.03){f.c.setAttribute('opacity',0);return}var t=((ts/3600)+f.ph)%1,p=f.el.getPointAtLength(t*v*f.len);f.c.setAttribute('cx',p.x);f.c.setAttribute('cy',p.y);f.c.setAttribute('opacity',Math.min(1,Math.sin(t*Math.PI)*1.6))});if(act)requestAnimationFrame(tick)}
addEventListener('resize',lay);
/* rows, cards, reveals */
if(wide){gsap.utils.toArray('.row').forEach(function(r){gsap.to(r.querySelector('.bg'),{clipPath:'inset(0 0 0% 0)',ease:'none',scrollTrigger:{trigger:r,start:'top 88%',end:'top 38%',scrub:true}})});
 var tr=document.querySelector('.track');
 var tw=gsap.to(tr,{x:function(){return -(tr.scrollWidth-innerWidth)},ease:'none',scrollTrigger:{trigger:'#cards',start:'top top',end:function(){return '+='+(tr.scrollWidth-innerWidth)},pin:true,scrub:true,invalidateOnRefresh:true}});
 gsap.utils.toArray('.card i').forEach(function(i){gsap.fromTo(i,{xPercent:-9},{xPercent:9,ease:'none',scrollTrigger:{trigger:i.parentNode,containerAnimation:tw,start:'left right',end:'right left',scrub:true}})});}
gsap.utils.toArray('.post .ph i').forEach(function(i){gsap.fromTo(i,{yPercent:-9},{yPercent:9,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});
gsap.fromTo('.fphoto i',{yPercent:-10},{yPercent:10,ease:'none',scrollTrigger:{trigger:'.fphoto',start:'top bottom',end:'bottom top',scrub:true}});
document.querySelectorAll('#clarity h2,.cl2>div,#how h2,#cards h2,#flow h2,#work h2,.post,.fgrid>*').forEach(function(e){e.classList.add('rv')});
ScrollTrigger.batch('.rv',{start:'top 90%',once:true,onEnter:function(b){gsap.to(b,{opacity:1,y:0,duration:.9,stagger:.12,ease:'power3.out',overwrite:true})}});
document.querySelectorAll('.sh,.mg>.pc,.two>.pc,.tli,.pg3>.pc,.cta,.act,.cg>.pc,.faq,.sec2').forEach(function(e){e.classList.add('rv2')});
ScrollTrigger.batch('.rv2',{start:'top 92%',once:true,onEnter:function(b){gsap.to(b,{opacity:1,y:0,duration:.9,stagger:.1,ease:'power3.out',overwrite:true})}});
var bs=function(sel,o,tr,s,e,k){var v={opacity:o,ease:'none',scrollTrigger:{trigger:tr,start:s,end:e,scrub:true}};if(k)v.immediateRender=false;gsap.to(sel,v)};
bs('#bgfx .b1',0,'#flow','top 70%','bottom 40%');bs('#bgfx .b2',1,'#flow','top 70%','bottom 40%');
bs('#bgfx .shade',.62,'#story','top 95%','top 30%');bs('#bgfx .shade',.4,'#work','top 90%','top 30%',1);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ScrollTrigger.refresh()});
addEventListener('load',function(){ScrollTrigger.refresh();navCheck()});
})();
