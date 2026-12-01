(function(){
var d=document,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(reduce)d.querySelectorAll('animateMotion').forEach(function(n){n.remove()});
var views=[].slice.call(d.querySelectorAll('.view')),io;
function count(el){if(el.dataset.done)return;el.dataset.done=1;var to=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'';
 if(reduce){el.textContent=pre+to+suf;return}var t0=performance.now();(function f(t){var p=Math.min((t-t0)/1500,1);el.textContent=pre+Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)})(t0)}
function watch(){var els=d.querySelectorAll('.view.on .rv:not(.in),.view.on [data-count]:not([data-done]),footer .big:not(.in)');
 if(!('IntersectionObserver'in window)){els.forEach(function(e){e.classList.add('in');if(e.dataset.count)count(e)});return}
 els.forEach(function(e){io.observe(e)})}
if('IntersectionObserver'in window)io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.count)count(e.target);io.unobserve(e.target)}})},{threshold:.15});
function route(){var n=views.length>1?(location.hash||'#home').slice(1):views[0].dataset.view;
 if(!views.some(function(v){return v.dataset.view===n}))n='home';
 views.forEach(function(v){var on=v.dataset.view===n;v.classList.toggle('on',on);if(on)d.title=v.dataset.title});
 d.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('cur',a.dataset.nav===n)});
 d.body.classList.remove('menu-open');if(views.length>1)scrollTo(0,0);watch()}
addEventListener('hashchange',route);route();
var m=d.getElementById('mb');m.onclick=function(){d.body.classList.toggle('menu-open')};
var f=d.getElementById('enq'),wa=d.getElementById('wa');
function text(){var g=function(n){return f.elements[n].value.trim()},p=['Hello Hays Travel & Tours,'];
 [['name','Name'],['phone','Phone'],['email','Email'],['svc','Service'],['dest','Destination/dates']].forEach(function(x){if(g(x[0]))p.push(x[1]+': '+g(x[0]))});
 if(g('msg'))p.push('',g('msg'));return p.join('\n')}
if(f&&wa){var up=function(){wa.href='https://wa.me/263790677148?text='+encodeURIComponent(text())};f.addEventListener('input',up);f.addEventListener('change',up);up();
 window.sendEnquiry=function(){location.href='mailto:haystravelandtours@gmail.com?subject='+encodeURIComponent('Enquiry: '+f.elements.svc.value)+'&body='+encodeURIComponent(text())}}
})();