/* Mirolex Solutions - navigation & nav state */
(function(){
var root=document.documentElement;var nav=document.querySelector('nav');
function navCheck(){var d=root.dataset.theme==='dark';if((function(h){return h?h.getBoundingClientRect().bottom<=60:true})(document.getElementById('hero')))d=true;nav.classList.toggle('dk',d)}
addEventListener('scroll',navCheck,{passive:true});navCheck();
window.navCheck=navCheck;
/* smooth scroll for same-page hash links, offset by sticky nav height */
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var href=a.getAttribute('href');if(href==='#')return;var t=document.getElementById(href.slice(1));if(!t)return;e.preventDefault();var navHeight=nav.offsetHeight;window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-navHeight,behavior:'smooth'});});
})();
