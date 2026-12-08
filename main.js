
// header + menu
var hd=document.getElementById('hd'),nv=document.getElementById('nv');
addEventListener('scroll',function(){hd.classList.toggle('s',scrollY>40)});
document.getElementById('bg').onclick=function(){nv.classList.toggle('o')};
nv.querySelectorAll('a').forEach(function(a){a.onclick=function(){nv.classList.remove('o')}});
// gallery
var G=[['hall','Grand Banquet Hall',320],['hotel','Hotel Silver Star',380],['lobby','Grand Atrium',420],['hall2','Banquet Hall & Stage',300],['entrance','Grand Entrance',300],['room','Luxury Guest Room',340]];
document.getElementById('gl').innerHTML=G.map(function(g){return '<figure class="rv0"><div class="im" style="height:'+g[2]+'px;--u:var(--i-'+g[0]+')"></div><figcaption>'+g[1]+'</figcaption></figure>'}).join('');
// reveal + counters
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv0').forEach(function(el,i){el.style.transitionDelay=(i%3)*.1+'s';io.observe(el)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var t=+e.target.dataset.n,s=e.target.dataset.s||'',st=performance.now();(function f(n){var p=Math.min((n-st)/1600,1);e.target.textContent=Math.round(t*(1-Math.pow(1-p,3))).toLocaleString('en-IN')+s;if(p<1)requestAnimationFrame(f)})(st)})});
document.querySelectorAll('[data-n]').forEach(function(b){co.observe(b)});
// reviews
var q=document.querySelectorAll('#rb blockquote'),dt=document.getElementById('dt'),ci=0,tm;
q.forEach(function(_,i){var b=document.createElement('button');b.setAttribute('aria-label','Review '+(i+1));b.onclick=function(){go(i)};dt.appendChild(b)});
function go(i){ci=i;q.forEach(function(x,j){x.classList.toggle('on',j==i);dt.children[j].classList.toggle('on',j==i)});clearInterval(tm);tm=setInterval(function(){go((ci+1)%q.length)},6000)}go(0);
// tilt on cards
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(800px) rotateY('+x*8+'deg) rotateX('+-y*8+'deg)'});c.addEventListener('mouseleave',function(){c.style.transform=''})});
// enquiry -> whatsapp
document.getElementById('send').onclick=function(){
var n=fn.value.trim(),p=fp.value.trim(),er=document.getElementById('er');
if(!n||!p){er.textContent='Please enter your name and phone number.';return}er.textContent='';
var m='Hi Silver Star, I\u2019d like to enquire.\nName: '+n+'\nPhone: '+p+'\nOccasion: '+fo.value+(fd.value?'\nDate: '+fd.value:'')+(fg.value?'\nGuests: '+fg.value:'')+(fm.value?'\nMessage: '+fm.value:'');
window.open('https://wa.me/917744948027?text='+encodeURIComponent(m),'_blank')};
// star sky with constellation links
(function(){var c=document.getElementById('sky'),x=c.getContext('2d'),S=[],W,H,mx=-999,my=-999;
function rs(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;S=[];for(var i=0;i<Math.min(110,W/9);i++)S.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.5+.3,vx:(Math.random()-.5)*.15,vy:(Math.random()-.5)*.15,t:Math.random()*6})}
rs();addEventListener('resize',rs);
c.parentNode.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
(function d(){x.clearRect(0,0,W,H);S.forEach(function(s,i){s.x+=s.vx;s.y+=s.vy;s.t+=.02;if(s.x<0)s.x=W;if(s.x>W)s.x=0;if(s.y<0)s.y=H;if(s.y>H)s.y=0;
x.fillStyle='rgba(181,112,63,'+(.25+.25*Math.sin(s.t))+')';x.beginPath();x.arc(s.x,s.y,s.r,0,6.3);x.fill();
for(var j=i+1;j<S.length;j++){var o=S[j],dx=s.x-o.x,dy=s.y-o.y,dd=dx*dx+dy*dy;if(dd<8500){x.strokeStyle='rgba(181,112,63,'+(.2*(1-dd/8500))+')';x.beginPath();x.moveTo(s.x,s.y);x.lineTo(o.x,o.y);x.stroke()}}
var mdx=s.x-mx,mdy=s.y-my;if(mdx*mdx+mdy*mdy<22000){x.strokeStyle='rgba(181,112,63,.5)';x.beginPath();x.moveTo(s.x,s.y);x.lineTo(mx,my);x.stroke()}});
requestAnimationFrame(d)})()})();
// events page (data driven)
var E=[
['hall','Weddings','Your Dream ','Wedding','Host every function of your wedding in one elegant venue, with a grand AC hall, terrace lawn, stage décor and a dedicated event manager.','AC Banquet Hall','8,000 sq ft of grand celebrations',['heart|Wedding Ceremony|Grand mandap and stage décor for the main ceremony.','crown|Bridal & Groom Rooms|Separate rooms to get ready in comfort.','leaf|Terrace Lawn|Open-air setting for rituals under the sky.','waves|Over-Pool Bridge|Amravati’s first, a stunning entrance.'],'8,000 sq ft AC hall;Up to 1500+ guests;50+ rooms for guests;Ample secure parking','Plan Your Wedding'],
['hall2','Receptions','A Grand ','Reception','Welcome the newly-weds with an elegant evening: refined dining, designer lighting and lounge seating under a stunning ceiling.','Reception Hall','Dining, lighting & catering',['utensils|Elegant Dining|Multi-cuisine catering arranged for you.','sun|Stage & Lighting|Designer ceiling with a grand stage.','users|Lounge Seating|Tufted gold lounges for guests.','crown|Grand Entrance|Double-height atrium & marble pillars.'],'Multi-cuisine catering;Stage décor & lighting;DJ & sound arranged;Bring your own caterer','Book Your Reception'],
['hall','Sangeet & Haldi','Joyful ','Sangeet & Haldi','Pre-wedding fun with vibrant dance floors, DJ and sound, plus an open lawn for a colourful haldi full of laughter.','DJ Night','Sound-proof DJ hall',['music|Sound-Proof DJ Hall|A dedicated hall for high-energy nights.','sun|Haldi on the Lawn|A breezy terrace for a joyful function.','leaf|Décor & Lighting|Colourful setups for every theme.','sparkle|Dance Floor|Space for the whole family to dance.'],'Sound-proof DJ hall;Open-air terrace lawn;DJ & sound arranged;Space for large families','Plan Your Sangeet'],
['lobby','Engagement','An Intimate ','Engagement','Beautifully styled settings for ring and roka ceremonies, where family and friends gather in comfort.','Engagement Setup','Ring & roka ceremonies',['gem|Ring Ceremony|A styled stage for the big moment.','heart|Roka|A warm setting for family rituals.','users|Family Get-together|Comfortable seating for everyone.','utensils|Catering|Delicious menus can be arranged.'],'AC hall setup;Stage décor available;Catering available;On-site parking','Plan Your Engagement'],
['hall2','Birthdays','Memorable ','Birthdays','Themed celebrations and anniversaries with décor and fun for all ages, hosted without any hassle.','Party Hall','Themed fun for all ages',['star|Themed Décor|Setups matched to your theme.','heart|Anniversaries|Elegant evenings for milestones.','smile|Fun for All Ages|Kids, parents and grandparents.','utensils|Catering|Menus to suit every guest.'],'AC party hall;Décor & lighting;DJ & sound arranged;Secure parking','Plan Your Party'],
['entrance','Corporate Events','Professional ','Corporate Events','Conferences, seminars and gala dinners with AV and seating arranged to suit your team and guests.','Conference Setup','AV and seating to suit',['present|Conferences|Large AC hall for big gatherings.','pen|Seminars|Seating layouts to suit your format.','crown|Gala Dinners|Elegant dining for clients and teams.','bed|On-site Stay|50+ rooms for outstation guests.'],'AC hall with AV;Catering available;50+ rooms on site;Ample parking','Enquire Now']];
document.getElementById('evl').innerHTML=E.map(function(e){return '<div class="er"><div class="eim rv0"><div class="im" style="--u:var(--i-'+e[0]+')"></div><div class="cap"><h3>'+e[5]+'</h3><p>'+e[6]+'</p></div></div><div class="et rv0"><span class="eb">'+e[1]+'</span><h2>'+e[2]+'<em>'+e[3]+'</em></h2><p>'+e[4]+'</p><div class="it">'+e[7].map(function(t){var a=t.split('|');return '<div><i><svg class="ic"><use href="#i-'+a[0]+'"/></svg></i><span><h3>'+a[1]+'</h3><p>'+a[2]+'</p></span></div>'}).join('')+'</div><ul class="ul">'+e[8].split(';').map(function(c){return '<li>'+c+'</li>'}).join('')+'</ul><a class="btn b1" href="#contact">'+e[9]+'</a></div></div>'}).join('');
document.querySelectorAll('#evl .rv0').forEach(function(el){io.observe(el)});
// page router (each page is its own view)
var PG=['home','about','events','gallery','contact'];
function route(){var h=location.hash.slice(1);if(PG.indexOf(h)<0)h='home';
PG.forEach(function(p){document.getElementById('p-'+p).hidden=(p!=h)});
nv.querySelectorAll('a:not(.btn)').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')=='#'+h)});
var t={home:'Silver Star | Luxury Banquet Hall & Wedding Venue in Amravati',about:'About | Silver Star, Amravati',events:'Events & Occasions | Silver Star, Amravati',gallery:'Gallery | Silver Star, Amravati',contact:'Contact & Book a Visit | Silver Star, Amravati'};document.title=t[h];
scrollTo(0,0);dispatchEvent(new Event('resize'))}
addEventListener('hashchange',route);route();
// home: gallery strip + wedding block
document.getElementById('hgl').innerHTML=G.slice(0,6).map(function(g){return '<figure class="rv0"><div class="im" style="--u:var(--i-'+g[0]+')"></div></figure>'}).join('');
var hw=document.getElementById('hw');hw.appendChild(document.querySelector('#evl .er').cloneNode(true));
document.querySelectorAll('#hgl .rv0,#hw .rv0,#p-home .wl,#p-home .wt').forEach(function(el){io.observe(el)});
// attractive review cards (built from the review data above)
var ST=new Array(6).join('<svg class="ic sr"><use href="#i-star"/></svg>');var rg=document.getElementById('rg');
rg.innerHTML=[].map.call(document.querySelectorAll('#rb blockquote'),function(b,i){var t=b.querySelector('p').textContent.replace(/^[“"]|[”"]$/g,''),n=b.querySelector('cite').textContent,g=b.querySelector('small').textContent,g2=g==='Google review'?g:g+' · Google review',ini=n.split(' ').map(function(w){return w[0]}).join('').slice(0,2);return '<div class="rc rv0'+(i==0?' ft':'')+'"><span class="qm">“</span><div class="stars">'+ST+'</div><p>'+t+'</p><div class="by"><span class="ini">'+ini+'</span><div><b>'+n+'</b><small>'+g2+'</small></div></div></div>'}).join('');
rg.querySelectorAll('.rv0').forEach(function(el){io.observe(el)});
// hero slideshow with zoom-in
var sl=document.querySelectorAll('#sl .sld'),sd=document.getElementById('sd'),si=0,stm;
sl.forEach(function(_,i){var b=document.createElement('button');b.setAttribute('aria-label','Slide '+(i+1));b.onclick=function(){show(i)};sd.appendChild(b)});
function show(i){var o=sl[si];if(o!==sl[i]){o.classList.remove('on');o.classList.add('out');setTimeout(function(){o.classList.remove('out')},1800)}si=i;sl[i].classList.remove('out');sl[i].classList.add('on');[].forEach.call(sd.children,function(b,j){b.classList.toggle('on',j==i)});clearInterval(stm);stm=setInterval(function(){show((si+1)%sl.length)},7000)}
show(0);
// reviews carousel controls
(function(){var g=document.getElementById('rg'),pz=false;
function nx(d){var c=g.querySelector('.rc');if(!c)return;var w=c.offsetWidth+22,mx=g.scrollWidth-g.clientWidth-4;
if(d>0)g.scrollTo({left:g.scrollLeft>=mx?0:g.scrollLeft+w,behavior:'smooth'});else g.scrollTo({left:g.scrollLeft<=4?mx:g.scrollLeft-w,behavior:'smooth'})}
document.getElementById('rp').onclick=function(){nx(-1)};document.getElementById('rn').onclick=function(){nx(1)};
['mouseenter','touchstart'].forEach(function(e){g.addEventListener(e,function(){pz=true})});['mouseleave','touchend'].forEach(function(e){g.addEventListener(e,function(){pz=false})});
setInterval(function(){if(!pz&&!document.hidden&&g.offsetParent)nx(1)},4500)})();
// mouse effects: glass highlight, card spotlight, hero light, cursor ring
(function(){var hr=document.querySelector('.hero');
document.addEventListener('mousemove',function(e){var t=e.target.closest&&e.target.closest('.a,.card,.ccd,.rc,.alt,.fc,.fm,.sc');
if(t){var r=t.getBoundingClientRect();t.style.setProperty('--mx',e.clientX-r.left+'px');t.style.setProperty('--my',e.clientY-r.top+'px')}
var n=e.target.closest&&e.target.closest('.nv');if(n){var q=n.getBoundingClientRect();n.style.setProperty('--hx',e.clientX-q.left+'px');n.style.setProperty('--hy',e.clientY-q.top+'px')}
if(hr&&hr.offsetParent){var h=hr.getBoundingClientRect();hr.style.setProperty('--gx',e.clientX-h.left+'px');hr.style.setProperty('--gy',e.clientY-h.top+'px')}});
if(matchMedia('(hover:hover) and (pointer:fine)').matches){var r=document.createElement('div'),d=document.createElement('div'),x=-100,y=-100,cx=-100,cy=-100;r.className='cur';d.className='cud';document.body.appendChild(r);document.body.appendChild(d);
addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;d.style.transform='translate('+x+'px,'+y+'px)'});
(function l(){cx+=(x-cx)*.17;cy+=(y-cy)*.17;r.style.transform='translate('+cx+'px,'+cy+'px) translate(-50%,-50%)';requestAnimationFrame(l)})();
document.addEventListener('mouseover',function(e){r.classList.toggle('h',!!(e.target.closest&&e.target.closest('a,button,summary,input,select,textarea,.card,.a')))})}})();
// fit the round badge text exactly around the circle
function fitBadge(){var t=document.querySelector('.bd textPath');if(!t)return;t.setAttribute('letter-spacing','0');var n=t.getComputedTextLength();if(n>0)t.setAttribute('letter-spacing',((308-n)/t.textContent.length).toFixed(2))}
fitBadge();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitBadge);addEventListener('hashchange',function(){setTimeout(fitBadge,50)});addEventListener('load',fitBadge);
// sidebar close handlers
document.getElementById('nov').onclick=document.getElementById('nx').onclick=function(){document.getElementById('nv').classList.remove('o')};
addEventListener('keydown',function(e){if(e.key==='Escape')document.getElementById('nv').classList.remove('o')});
