const data=[
  {
    "name": "Marbell",
    "category": "E-commerce / Shopify",
    "description": "Marbell presents fingerprint-lock briefcases and pouches in a French-language Shopify storefront. Scrolling takes visitors from a lock demonstration to full-screen product views, each with its own color palette. The product page pairs a photo gallery with color selection and an add-to-cart button.",
    "features": [
      "Interactive fingerprint-lock demonstration",
      "Midnight blue and black product variants",
      "Product galleries and slide-out cart"
    ],
    "tech": [
      "Shopify",
      "MARBELL theme",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "site": "https://a3f9qh-kf.myshopify.com/",
    "folder": "marbell",
    "images": [
      "collection",
      "fingerprint",
      "briefcase",
      "pouch",
      "product"
    ],
    "video": "assets/marbell/store-tour.mp4"
  },
  {
    "name": "RecipeHub",
    "category": "Food & community",
    "description": "A community recipe library where home cooks can discover dishes, save favorites and share recipes of their own.",
    "features": [
      "Browse by meal or cuisine",
      "Save favorites",
      "Share recipes"
    ],
    "tech": [
      "HTML5",
      "CSS3",
      "JavaScript"
    ],
    "site": "https://dish-dex-verse.lovable.app/",
    "folder": "recipehub",
    "images": [
      "home",
      "categories",
      "community"
    ]
  },
  {
    "name": "Pharmadev",
    "category": "E-commerce",
    "description": "A responsive YouCan storefront that brings product information and direct ordering together. Visitors can review ingredients and FAQs before choosing a quantity or adding an item to their cart.",
    "features": [
      "French and Arabic language options",
      "Product catalogue and ingredient guide",
      "Cart and direct order form"
    ],
    "tech": [
      "YouCan",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Custom responsive YouCan theme"
    ],
    "site": null,
    "folder": "pharmadev",
    "images": [
      "selection",
      "catalogue",
      "brand",
      "order",
      "ingredients"
    ]
  },
  {
    "name": "SportSense AI",
    "category": "Computer vision",
    "description": "A browser-based tool for reviewing movement in recorded sports video. Choose a sport, load a clip and inspect pose landmarks and speed estimates. The estimates use a reference height and frame rate.",
    "features": [
      "Football, basketball and running modes",
      "MediaPipe pose tracking",
      "Speed charts and analysis dashboard"
    ],
    "tech": [
      "React",
      "TypeScript",
      "MediaPipe Tasks Vision",
      "Vite",
      "Tailwind CSS",
      "Recharts"
    ],
    "site": null,
    "folder": "sportsense",
    "images": [
      "home",
      "features",
      "demo"
    ]
  },
  {
    "name": "Snack Palmier",
    "category": "Restaurant",
    "description": "A French-language restaurant site for a Casablanca snack bar. Diners can browse categories, compare prices and follow a link to order through Glovo.",
    "features": [
      "Categorized menu and prices",
      "Restaurant information",
      "Glovo ordering link"
    ],
    "tech": [
      "React.js",
      "JavaScript",
      "CSS3"
    ],
    "site": "https://snack-palm-refine.lovable.app/",
    "folder": "palmier",
    "images": [
      "home",
      "menu"
    ]
  },
  {
    "name": "ISTA Roches Noires",
    "category": "Education",
    "description": "A training institute portal that connects prospective students with programmes and campus life at ISTA Roches Noires.",
    "features": [
      "Training programmes",
      "Events and student activities",
      "Testimonials and contact information"
    ],
    "tech": [
      "React",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
      "Vite"
    ],
    "site": "https://future-forge-90.lovable.app/",
    "folder": "ista",
    "images": [
      "home",
      "programmes",
      "testimonials",
      "footer"
    ]
  }
];
const $=q=>document.querySelector(q), el=(tag,cls)=>{let a=document.createElement(tag);a.className=cls;return a},reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tags=a=>'<div class="tags">'+a.map(v=>'<span>'+v+'</span>').join('')+'</div>';
const videoObserver=new IntersectionObserver(entries=>{for(let e of entries)if(!e.isIntersecting)e.target.pause()});
function pause(){document.querySelectorAll('video').forEach(v=>v.pause())}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
const path=(p,i,small=false)=>'assets/'+p.folder+'/'+p.images[i]+(small?'-small':'')+'.webp';
function img(p,i,small=false){return '<img loading="lazy" decoding="async" draggable="false" src="'+path(p,i,small)+'" alt="'+p.name+' — '+p.images[i]+' view">'}
function links(p,button=true){return '<div class="links">'+(button?'<button class="pill primary">View Project ↗</button>':'')+(p.site?'<a class="pill" target="_blank" rel="noopener noreferrer" href="'+p.site+'">Live Website ↗</a>':'')+'</div>'}
const details=$('#details'),zoom=$('#zoom');
for(const d of [details,zoom]){d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d&&(e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right))d.close()}}
function dispose(root){root.querySelectorAll('video').forEach(v=>{videoObserver.unobserve(v);v.pause();v.removeAttribute('src');v.load()});root.replaceChildren()}
details.onclose=()=>dispose($('.detail'));
let zoomMove;
function enlarge(images,i){
 pause();const render=()=>{const photo=$('#zoom img');photo.src=images[i].url;photo.alt=images[i].alt;$('#zoom .pager').innerHTML='<button aria-label="Previous image">←</button><span aria-live="polite">'+(i+1)+' / '+images.length+'</span><button aria-label="Next image">→</button>';$('#zoom .pager button').onclick=()=>zoomMove(-1);$('#zoom .pager button:last-child').onclick=()=>zoomMove(1)};
 zoomMove=dir=>{i=(i+dir+images.length)%images.length;render()};render();zoom.showModal()
}
function gallery(p,start=0){
const g=el('div','gallery'),strip=el('div','strip'),pager=el('div','pager');g.append(strip,pager);
p.images.forEach((x,i)=>{let b=el('button','picture');b.innerHTML=img(p,i);b.onclick=()=>enlarge(p.images.map((v,j)=>({url:path(p,j),alt:p.name+' — '+v})),i);strip.append(b)});
if(p.video){
let item=el('div','movie');item.innerHTML='<video muted playsinline preload="none" controls poster="'+path(p,0,true)+'" src="'+p.video+'" aria-label="Marbell silent storefront tour"></video>';strip.append(item);let v=item.firstChild;videoObserver.observe(v);v.onplay=()=>document.querySelectorAll('video').forEach(o=>{if(v!==o)o.pause()})
}
let n=strip.children.length;
pager.innerHTML='<button aria-label="Previous slide">←</button>'+'<b></b>'.repeat(n)+'<span aria-live="polite" class="count"></span><button aria-label="Next slide">→</button>';
let index=0;
function update(){index=Math.round(strip.scrollLeft/(strip.clientWidth||1));pager.querySelectorAll('b').forEach((b,j)=>b.classList.toggle('current',j===index));pager.querySelector('.count').textContent=(index+1)+' / '+n+(index===p.images.length?' · Tour':'')}
g.move=(dir,instant=false)=>{strip.scrollTo({left:((index+dir+n)%n)*strip.clientWidth,behavior:instant||reduced?'instant':'smooth'})};
strip.onscroll=update;pager.firstChild.onclick=()=>g.move(-1);pager.lastChild.onclick=()=>g.move(1);update();if(start)requestAnimationFrame(()=>g.move(start,true));g.index=()=>index;return g
}
function openProject(p,start=0){
pause();let root=$('.detail');dispose(root);root.innerHTML='<div class="number">'+p.category+'</div><h3 id="projectTitle">'+p.name+'</h3>';root.append(gallery(p,start));root.insertAdjacentHTML('beforeend','<p>'+p.description+'</p>'+tags(p.tech)+'<ul>'+p.features.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+links(p,false));details.showModal();details.scrollTop=0
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){menuState(false);menu.focus()}if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.tagName==='VIDEO')return;let d=e.key==='ArrowLeft'?-1:1;if(zoom.open)zoomMove(d);else if(details.open)$('#details .gallery').move(d);else e.target.closest('.gallery')?.move(d)});
function sphere(){
collection.innerHTML='<div class="stage"><div id="world"><div id="orb"></div></div></div><div class="orbit-nav"><button aria-label="Rotate left">←</button>Drag to rotate<button aria-label="Rotate right">→</button></div>';
const stage=$('.stage'),world=$('#world'),orb=$('#orb');
let delta=0;let a=1.29,b=-.07,v=0,w=0,drag=null,raf,R;
let cards=data.map((p,i)=>{let y=1-(i+.5)*2/data.length;y=Math.sign(y)*(.2+.8*Math.abs(y));let t=i*Math.PI*(3-Math.sqrt(5)),r=Math.sqrt(1-y*y),x=Math.cos(t)*r,z=Math.sin(t)*r;
let card=el('div','card');let face=el('button','face');face.innerHTML=img(p,0,true).replace(' src=', ' data-file=')+p.name;face.onclick=e=>{if(!e.detail)openProject(p)};card.append(face);orb.append(card);return {card,face,x,y,z,p}});
function draw(){
let rot=a+delta,ca=Math.cos(rot),sa=Math.sin(rot),cb=Math.cos(b),sb=Math.sin(b);
world.style.transform='rotateX('+b+'rad) rotateY('+(-rot)+'rad)';
for(let {face,x,y,z} of cards){
let depth=cb*(sa*x+ca*z)-sb*y;
face.style.transform='rotateY('+rot+'rad) rotateX('+(-b)+'rad)';face.style.opacity=.83+.17*depth}
}
function layout(){R=Math.min(stage.clientWidth*.34,stage.clientHeight*.37,310);stage.style.setProperty('--cw',R*.66+'px');cards.forEach(({card,x,y,z})=>card.style.transform='translate3d('+x*R+'px,'+(-y*R)+'px,'+z*R+'px)');draw()}
orbitSeek=x=>{delta=x;draw()};let observer=new ResizeObserver(layout);observer.observe(stage);layout();
function move(){if(!sphereShot.visible||document.hidden)return;a+=v;b=Math.max(-.58,Math.min(.58,b+w));draw();v*=.94;w*=.94;if(Math.abs(v)+Math.abs(w)>.0001)raf=requestAnimationFrame(move)}
stage.onpointerdown=e=>{if(e.button||drag)return;cancelAnimationFrame(raf);v=w=0;drag={id:e.pointerId,x:e.clientX,y:e.clientY,card:cards.find(c=>c.face.contains(e.target))};if(e.pointerType!=='touch')stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.active){if(Math.hypot(dx,dy)<8)return;if(e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)){drag=null;return}drag.active=true;stage.setPointerCapture(e.pointerId)}v=-dx*.005;w=-dy*.004;a+=v;b=Math.max(-.58,Math.min(.58,b+w));drag.x=e.clientX;drag.y=e.clientY;draw()};
stage.onpointercancel=()=>drag=null;
stage.onpointerup=e=>{if(!drag||e.pointerId!==drag.id)return;let d=drag;drag=null;if(!d.active&&d.card)openProject(d.card.p);else if(!reduced){v=0;w=0;draw()}};
document.querySelectorAll('.orbit-nav button').forEach((bt,i)=>bt.onclick=()=>{cancelAnimationFrame(raf);w=0;a+=(i?1:-1)*.72;draw()});
cleanup=()=>{observer.disconnect();cancelAnimationFrame(raf)}
}
const frameBox=$('#frames'),root=document.documentElement,screenEl=$('#screen'),actor=$('.actor'),performanceVideo=$('#performance'),nav=$('#nav'),menu=$('#menuBtn'),collection=el('div','sphere-set');
collection.id='collection';
const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x)),mix=(a,b,t)=>a+(b-a)*t,soft=x=>clamp(x)**2*(3-2*clamp(x)),pad=x=>String(x).padStart(2,'0');
const labels=['Introduction','About me','Technical skills','Featured projects','Education','Contact'];
const order=['pharmadev','recipehub','ista','palmier','marbell','sportsense'];
const summaries=['A responsive YouCan storefront with an ingredient guide, a cart and a direct order form.','Browse recipes by cuisine or meal, save favorites and share your own dishes.','A portal for training programmes, campus events and student activities in Casablanca.','Discover a Casablanca restaurant’s menu, compare prices and order through Glovo.','A French-language Shopify storefront for fingerprint-lock briefcases and pouches.','Explore movement in a sports clip through pose tracking and estimated speed charts.'];
const files=['Full-Stack Development 101','Introduction to MERN Stack','GitHub Basics','SEO, Data & IA','Orange Digital Center AI Week','WordPress & IA'];
const dates=['6 October 2026','8 October 2026','8 October 2026','12–13 November 2026','23–27 November 2026','10–11 December 2026'];
const club='Orange Digital Center Club Sidi Maaroof',certs=files.map((name,i)=>({url:'credential-'+i+'.webp',alt:name,issuer:i<3?'Simplilearn SkillUp':i===4?'Orange Digital Center Maroc':club}));
const marks=arr=>arr.map(x=>'<img class="mark" alt="'+x+'" src="marks/'+x+'.svg">').join('');
const moments=[],chapters=[];
function register(node,c,hold=0){
 let last=moments.at(-1),start=last?last.end+1:0;let o={node,c,start,end:start+hold,index:moments.length};if(chapters[c]===undefined)chapters[c]=o.index;moments.push(o);return o
}
function shot(c,cls,html,hold=0){let s=el('section','scene '+cls);s.innerHTML='<div class="copy">'+html+'</div>';frameBox.append(s);return register(s,c,hold)}
register($('#intro'),0);register($('#about'),1,.32);
shot(2,'skills','<div class="label">Technical skills / In practice</div><h2>Tools I <em>work with.</em></h2><div class="logos">'+marks(['javascript','react','php','python','mysql','git'])+'</div><p class="skilltext">HTML5 · CSS3 · JavaScript · React.js · Bootstrap<br>PHP · Python · MySQL · Object-oriented programming<br>Git · GitHub · WordPress · Figma</p>',.32);
shot(2,'skills','<div class="label">Technical skills / In progress</div><h2>What I’m <em>learning.</em></h2><div class="logos">'+marks(['laravel','nodejs','postgresql','tailwindcss'])+'</div><p class="skilltext">Laravel · Node.js · NestJS · REST APIs<br>PostgreSQL · Prisma ORM · Tailwind CSS · Redux Toolkit<br>Artificial intelligence · Machine learning</p>',.32);
let sphereShot=shot(3,'sphere','<div class="label">Selected works / 06</div><h2>Project <em>orbit</em></h2>',.6);sphereShot.node.append(collection);
let cleanup=()=>{},orbitSeek=()=>{};
order.forEach((folder,i)=>{
 const p=data.find(p=>p.folder===folder),tech=p.tech.map(t=>t.toLowerCase().replace('.js','').replace('css3','css')).filter(x=>['javascript','react','php','python','mysql','git','laravel','nodejs','postgresql','tailwind'].includes(x)).map(x=>x==='tailwind'?'tailwindcss':x);
 const slides=p.images.map((v,j)=>'<img draggable="false" alt="'+p.name+' — '+v+'" data-file="'+path(p,j)+'">').join('');
 let obj=shot(3,'work','<div class="label">'+pad(i+1)+' / 06 &nbsp; '+p.category+'</div><h2>'+p.name+'</h2><div class="tech">'+marks(tech)+'</div><div class="rig"><button class="device" aria-label="Open '+p.name+' gallery">'+slides+(p.video?'<video muted playsinline preload="none" aria-hidden="true"></video>':'')+'</button><button class="phone" aria-label="Inspect screenshot detail"><img data-file="'+path(p,p.images.length-1)+'" alt="'+p.name+' screenshot detail"></button></div><p>'+summaries[i]+'</p><div class="actions"><button class="primary">View project ↗</button>'+(p.video?'<button class="tour">Play tour ▷</button>':'')+(p.site?'<a href="'+p.site+'" rel="noopener noreferrer" target="_blank">Live website ↗</a>':'')+'</div>',Math.max(1.1,p.images.length*.44)+(p.video?1.2:0));
 obj.p=p;obj.slide=0;obj.rig=obj.node.querySelector('.rig');obj.screens=[...obj.rig.querySelectorAll('.device>*')];obj.phone=obj.rig.querySelector('.phone');
 obj.node.querySelector('.primary').onclick=()=>openProject(p);obj.node.querySelector('.device').onclick=()=>openProject(p,obj.slide);obj.phone.onclick=()=>openProject(p,p.images.length-1);
 if(p.video)obj.node.querySelector('.tour').onclick=()=>{openProject(p,p.images.length);const v=details.querySelector('video');v.muted=true;v.play().catch(()=>{})}
});
shot(4,'study','<div class="label">Education · 2025 — Present</div><h2>ISTA <em>Roches Noires</em></h2><p>Technicien Spécialisé en Développement Digital<br>Full-Stack Web Development · Second year</p><div class="stamp">OFPPT · Casablanca, Morocco</div><p>My training spans interface design, application logic and relational databases.</p>',.3);
certs.forEach((c,i)=>{
 let obj=shot(4,'award','<div class="label">Credentials &nbsp; '+pad(i+1)+' / 06</div><h2>'+c.alt+'</h2><div class="stamp">'+dates[i]+'</div><button class="paper" aria-label="Enlarge '+c.alt+'"><img data-file="'+c.url+'" alt="'+c.alt+' certificate preview"></button><p>'+c.issuer+(i===5?'<br>Créer et Optimiser un Site Web Performant en Temps Record':'')+'</p><div class="actions"><button class="cv">Open preview ↗</button><small>'+(i===3||i===5?'Attendance':'Completion')+'</small></div>',.45);
 obj.paper=obj.node.querySelector('.paper');obj.paper.onclick=obj.node.querySelector('.cv').onclick=()=>enlarge(certs,i)
});
shot(5,'contact','<div class="label">Contact · Casablanca</div><h2>Let’s work<br><em>together.</em></h2><p>I’m looking for a one-month final-year internship in full-stack development and welcome professional opportunities.</p><a class="mail" href="mailto:adilaameur451@gmail.com">adilaameur451@gmail.com</a><div class="actions"><a class="primary cv" href="Adil-Aameur-CV.pdf" download="Adil-Aameur-CV.pdf">Download CV ↓</a><a href="https://github.com/adilaameur451-source" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/adil-aameur-276632299/">LinkedIn ↗</a></div>');
const total=moments.at(-1).end;
for(const o of moments){
 const n=o.node;o.parts=[...n.querySelector('.copy').children].filter(k=>!k.matches('.rig,.paper'));o.icons=[...n.querySelectorAll('.mark')];
 const title=n.querySelector('h1,h2');for(const part of [title,...title.querySelectorAll('em')])for(const t of [...part.childNodes])if(t.nodeType===3)t.replaceWith(...t.textContent.split(/(\s+)/).filter(Boolean).map(w=>{if(!w.trim())return document.createTextNode(w);let a=el('span','word');a.textContent=w;return a}));
 o.words=[...n.querySelectorAll('.word')];o.loaded=false
}
nav.innerHTML=labels.map((s,i)=>'<button data-at="'+chapters[i]+'"><small>'+pad(i+1)+'</small>'+s+'</button>').join('')+'<a class="cv" href="Adil-Aameur-CV.pdf" download="Adil-Aameur-CV.pdf">Download CV ↓</a>';
$('#ticks').innerHTML=chapters.map(i=>'<i style="left:'+moments[i].start/total*100+'%"></i>').join('');
function loadShot(o){
 if(o.loaded)return;
 o.loaded=true;
 for(const im of o.node.querySelectorAll('[data-file]')){
  im.decoding='async';
  const small=o.p && im.parentNode.matches('.device') && (innerWidth*devicePixelRatio*(innerWidth<=760?.82:.48)<=660 || navigator.connection?.saveData);
  im.src=small?im.dataset.file.replace('.webp','-small.webp'):im.dataset.file;
 }
}
function menuState(on){nav.hidden=!on;menu.setAttribute('aria-expanded',on);menu.firstChild.nodeValue=on?'Close ':'Menu ';if(on)nav.querySelector('button').focus({preventScroll:true})}
menu.onclick=$('#chapter').onclick=()=>menuState(nav.hidden);
document.addEventListener('click',e=>{if(!e.target.closest('#menuBtn,#chapter'))menuState(false);const b=e.target.closest('[data-at]');if(b){e.preventDefault();jump(+b.dataset.at)}});
const range=$('.track input'),chapter=$('#chapter'),hint=$('#hint');
let reading=reduced,active=-1,raf=0,travel=0,progress=0;
function jump(index,immediate=false){const o=moments[clamp(index,0,moments.length-1)];if(reading)o.node.scrollIntoView();else window.scrollTo({top:travel*o.start/total,behavior:immediate||reduced||Math.abs(progress-o.start)>3?'instant':'smooth'})}
$('#next').onclick=()=>jump(active===moments.length-1?0:active+1);$('#previous').onclick=()=>jump(active-1);
range.oninput=()=>scrollTo(0,range.value/10000*travel);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!nav.hidden){menuState(false);menu.focus();return}
 if(details.open||zoom.open||reading||e.target.matches('input,video')||!nav.hidden)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jump(active+(e.key==='ArrowRight'?1:-1))}
});
// Coalesce bursts into one outstanding decode and a single latest target.
const economy=!!(navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=4 || navigator.connection?.saveData);
root.classList.toggle('economy',!!economy);
const elapsed=$('.elapsed'),pointer=el('span','playhead'),spot=el('div','spot');
$('.track').prepend(pointer);
$('.environment').prepend(spot);
// Crossfade pre-rasterized warm and cool lighting without invalidating large textures.
const lightLayers=[$('.rim'),...document.querySelectorAll('.glass'),elapsed,pointer];
const lights=[spot,$('.bloom'),$('.lineLight'),$('.arc')];
const glints=document.querySelectorAll('.glass');
for(const layer of lights)layer.style.setProperty('--light','240,187,126');
let lastTint='';
function seek(v,time){
 if(document.hidden||reading||v._offstage)return;
 if(v.readyState===0){
  v._target=time;
  if(!v.onloadedmetadata)v.onloadedmetadata=()=>seek(v,v._target);
  return
 }
 time=clamp(time,0,Math.max(0,v.duration-.048));v._target=time;
 if(!v.onseeked)v.onseeked=()=>{
  if(!v.seeking&&Math.abs(v.currentTime-v._target)>.02)seek(v,v._target)
 };
 if(v.seeking||Math.abs(v.currentTime-time)<.02)return;
 const now=performance.now(),gap=(economy?54:40)-(now-(v._lastSeek||0));
 if(gap>0){
  if(!v._pending)v._pending=setTimeout(()=>{v._pending=0;seek(v,v._target)},gap);
  return
 }
 v._lastSeek=now;v.currentTime=time
}
function sequence(o,u,d){
 let n=o.screens.length,phase=o.p.video?(u<.67?u/.67*(n-1.32):n-1.32+(u-.67)/.33*.86):u*(n-.46),index=clamp(Math.floor(phase),0,n-1);
 o.slide=index;let focus=soft(u*3)*soft((1-u)*3);
 o.rig.style.transform='translate3d('+(-5*focus)+'%,0,'+(focus*34)+'px) rotateY('+(-8+u*14-d*32)+'deg) rotateX('+(4-7*u+d*15)+'deg)';
 o.screens.forEach((a,i)=>{
  let f=phase-i,wipe=i===0?1:soft((f+.32)/.58);
  a.style.visibility=f<-.34||f>1.32?'hidden':'inherit';
  if(a.tagName==='VIDEO')a._offstage=a.style.visibility==='hidden';if(a.style.visibility==='hidden')return;
  a.style.clipPath='inset(0 '+(100-wipe*100)+'% 0 0)';
  if(a.tagName==='VIDEO'){
   if(!a.hasAttribute('src')){a.src='tour-scrub.mp4';a.preload='auto';a.load()}
   seek(a,soft((f+.32)/.85)*38.35)
  }else{
   a.style.transformOrigin=(i%2?76:24)+'% 48%';
   a.style.transform='scale('+(1+.115*soft((f+.3)/1.5))+') translateX('+((i%2?-1:1)*clamp(f)*1.6)+'%)'
  }
 });
 let rise=soft((u-.26)/.36);
 o.phone.style.transform='translate3d('+(40*(1-rise))+'%,'+(12*(1-rise)-10)+'%,'+(55*rise)+'px) rotateY('+(-20+25*rise)+'deg) rotateZ('+(8-10*rise)+'deg)';
 o.phone.style.opacity=rise*(o.p.video?1-soft((u-.72)/.12):1);
 o.phone.style.pointerEvents=Number(o.phone.style.opacity)>.55?'auto':'none';if(rise>0)o.phone.querySelector('img').style.objectPosition=(u*86)+'% center'
}
const palettes=[[241,182,121],[245,197,151],[125,203,235],[134,221,215],[236,196,132],[239,171,104]];
const positions=[[.73,.43,1.19],[.255,.416,.98],[.745,.384,1.04],[.19,.385,.81],[.786,.407,.99],[.24,.397,1.03]];
const mobilePos=[[.5,.286,.71],[.45,.232,.54],[.58,.25,.62],[.47,.218,.51],[.54,.21,.50],[.49,.258,.62]];
let W,H,phone,short,actorWidth;
function position(o){
 let a=[...(phone?mobilePos:positions)[o.c]];
 if(o.p&&!phone){a[0]=.193;a[2]=.80}
 if(o.paper&&!phone){a[0]=.79;a[2]=.90}
 if(short){a[2]*=.95}
 return a
}
function camera(cur,next,f,p){
 const a=position(cur),b=position(next),v=a.map((x,i)=>mix(x,b[i],f)),col=palettes[cur.c].map((x,i)=>Math.round(mix(x,palettes[next.c][i],f)));
 let pan=Math.sin(p*1.41),light=(1+Math.sin(p*2.4))*.5;
 let w=Math.min(H*v[2]*.8,W*(phone?1.32:.72))*(1+pan*.044);
 let cx=W*(v[0]+.017*Math.sin(p*1.34)),cy=H*(v[1]+.009*Math.sin(p*2));
 if(phone)cy=Math.min(cy,H*.45);
 actor.style.transform='translate3d('+(cx-w*.5)+'px,'+(cy-w*.44)+'px,0) scale('+(w/actorWidth)+')';
 actor.style.opacity=.89+.11*light;
 // Move a cached gradient instead of repainting the entire viewport.
 spot.style.transform='translate3d('+(cx-W*.5)+'px,0,0)';
 const tint=col.join(',');
 if(lastTint!==tint){
  lastTint=tint;
  const cool=clamp((210-col[0])/70);
  for(const layer of lights)layer.style.setProperty('--cool',cool);
  for(const layer of lightLayers)layer.style.setProperty('--light',tint);
 }
 for(const o of [cur,next])for(const item of o.tinted)item.style.color='rgb('+tint+')';
 for(const g of glints)g.style.setProperty('--glint',(-77+154*light)+'%');
 lights[2].style.transform='translateX('+(p*74%740-100)+'%) rotate(21deg)';
 lights[1].style.transform='translate3d('+(50*Math.sin(p*.6))+'%,'+(15*pan)+'%,0)';
 lights[3].style.transform='translate3d('+cx+'px,'+cy+'px,0) translate(-50%,-50%) scale('+(w/Math.max(W,H)*1.25)+') rotateX('+(10+24*pan)+'deg)';
 if(performanceVideo.hasAttribute('src'))seek(performanceVideo,p/total*19.96);
}
for(const o of moments){
 o.tinted=o.node.querySelectorAll('.label,em');
 o.label=o.node.querySelector('.label');
 o.video=o.node.querySelector('video');o.title=o.node.querySelector('h1,h2').textContent;
}
function pose(o,p){
 let d=p<o.start?p-o.start:p>o.end?p-o.end:0,abs=Math.abs(d),u=clamp((p-o.start)/(o.end-o.start||1));
 if(abs>=.74){if(o.visible){o.node.style.visibility='hidden';o.visible=false;if(o.video)o.video._offstage=true}return}
 if(!o.visible){loadShot(o);o.node.style.visibility='visible';o.visible=true;if(o.video)o.video._offstage=false}let n=o.node,s=n.style;
 s.opacity=1-soft((abs-.13)/.60);o.label?.style.setProperty('--reveal',1-soft(abs*1.55));
 s.transform='translate3d(0,'+(-d*H*.17)+'px,'+(-abs*135)+'px) rotateX('+(-9*d)+'deg)';
 if(o.lastD!==d){o.lastD=d;for(let i=0;i<o.parts.length;i++){
 let a=o.parts[i],factor=soft((abs-.22+i*.012)/.50);
 a.style.transform='translate3d('+(-d*(i+1)*9)+'px,'+(-d*factor*54)+'px,0)';
 a.style.clipPath='inset('+(d>0?factor*100:0)+'% 0 '+(d<0?factor*100:0)+'% 0)'
 }
 o.words.forEach((a,i)=>a.style.transform='translateY('+(-d*(26+i*9))+'%) rotate('+d*2+'deg)');
 }
 o.icons.forEach((a,i)=>a.style.transform='translate3d('+(d*55)+'px,'+(Math.sin(i*1.1+p*3)*9-d*(25+i*12))+'px,'+(Math.cos(i+p*2)*20)+'px) rotateY('+(d*90+12*Math.sin(p+i))+'deg)');
 if(o.rig)sequence(o,u,d);
 if(o.paper){
  o.paper.style.transform='translate3d('+(-d*25)+'%,0,'+(u*46-24-abs*125)+'px) rotateY('+(d*48+6-u*11)+'deg) rotateZ('+(-d*6)+'deg)';
  o.paper.style.clipPath='inset(0 '+(d<0?100*soft(abs):0)+'% 0 '+(d>0?100*soft(abs):0)+'%)';
 }
 if(o===sphereShot){orbitSeek((p-o.start)*.9);collection.style.transform='scale('+(1+d*.5)+') rotate('+d*12+'deg)'}
}
function render(){
 raf=0;if(reading||document.hidden)return;
 const p=progress=clamp(scrollY/travel)*total;
 let i=moments.findLastIndex(o=>o.start<=p);let cur=moments[i],next=moments[Math.min(i+1,moments.length-1)],f=soft(p-cur.end);
 let selected=f<.5?cur:next;
 if(active!==selected.index){
  if(active<0){for(const o of moments){o.node.inert=true;o.node.classList.remove('active')}}
  else {const old=moments[active].node;old.inert=true;old.classList.remove('active')}
  active=selected.index;selected.node.inert=false;selected.node.classList.add('active');
  range.setAttribute('aria-valuetext',labels[selected.c]+' · '+selected.title);
  chapter.textContent=pad(selected.c+1)+' / '+labels[selected.c];
  $('#next').textContent=active===moments.length-1?'↑':'→';$('#next').setAttribute('aria-label',active===moments.length-1?'Back to start':'Next shot');
  hint.textContent=active===0?'Scroll to explore ↓':active===moments.length-1?'Back to top':pad(active+1)+' / '+moments.length;
  if(moments[active+1])loadShot(moments[active+1]);
  if(moments[active-1])loadShot(moments[active-1]);
 }
 camera(cur,next,f,p);
 for(const o of moments)if(o.visible||o===cur||o===next)pose(o,p);
 elapsed.style.transform='scaleX('+p/total+')';
 pointer.style.transform='translate3d('+p/total*100+'%,0,0)';
 if(document.activeElement===range)range.value=p/total*10000;
 
}
function syncRange(){range.value=progress/total*10000}
range.addEventListener('focus',syncRange);
// Scripted scrolls can fire scrollend for every pixel. Sync the native slider at rest.
let settleTimer;
function settle(){clearTimeout(settleTimer);settleTimer=setTimeout(syncRange,140)}
window.addEventListener('scrollend',settle);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)request()});
function request(){if(!raf&&!reading&&!document.hidden)raf=requestAnimationFrame(render)}
function size(){
 W=innerWidth;H=screenEl.clientHeight;phone=matchMedia('(max-width:760px) and (orientation:portrait)').matches;short=H<570&&!phone;
 if(reading)return;
 actorWidth=512;actor.style.width=actorWidth+'px';
 let step=Math.max(410,document.documentElement.clientHeight*.81);
 $('#timeline').style.height=(Math.round(step*total)+innerHeight)+'px';travel=Math.max(1,document.documentElement.scrollHeight-innerHeight);request()
}
function display(){
 document.body.classList.toggle('reading',reading);
 $('#motionMode').textContent=reading?'Play film':'Read instead';
 cleanup();collection.replaceChildren();
 if(reading){
  performanceVideo.pause();moments.forEach(o=>{o.node.removeAttribute('style');o.node.inert=false;o.visible=false;loadShot(o)});
  data.forEach(p=>{let b=el('button','');b.textContent=p.name+' ↗';b.onclick=()=>openProject(p);collection.append(b)})
 }else{
  moments.forEach(o=>{o.node.style.visibility='hidden';o.visible=false});
  if(!performanceVideo.hasAttribute('src')){performanceVideo.onloadeddata=()=>{performanceVideo.style.opacity=1;request()};performanceVideo.src='performance.mp4';performanceVideo.load()}
  sphere();sphereShot.loaded=false;active=-1;size()
 }
}
$('#motionMode').onclick=()=>{let a=reading?moments.reduce((a,o)=>Math.abs(o.node.getBoundingClientRect().top)<Math.abs(a.node.getBoundingClientRect().top)?o:a,moments[0]).index:active;reading=!reading;display();jump(a,true)};
window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',size);
performanceVideo.onplay=()=>performanceVideo.pause();
display();


if(location.protocol==='file:')document.querySelectorAll('a[download]').forEach(a=>a.href='data:application/pdf;base64,JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUiAvRjMgNyAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL0Jhc2VGb250IC9IZWx2ZXRpY2EgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YxIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKMyAwIG9iago8PAovQmFzZUZvbnQgL1RpbWVzLVJvbWFuIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMiAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjQgMCBvYmoKPDwKL0EgPDwKL1MgL1VSSSAvVHlwZSAvQWN0aW9uIC9VUkkgKG1haWx0bzphZGlsYWFtZXVyNDUxQGdtYWlsLmNvbSkKPj4gL0JvcmRlciBbIDAgMCAwIF0gL1JlY3QgWyA0MCA3MjAgMTYxLjg1IDczOSBdIC9TdWJ0eXBlIC9MaW5rIC9UeXBlIC9Bbm5vdAo+PgplbmRvYmoKNSAwIG9iago8PAovQSA8PAovUyAvVVJJIC9UeXBlIC9BY3Rpb24gL1VSSSAoaHR0cHM6Ly93d3cubGlua2VkaW4uY29tL2luL2FkaWwtYWFtZXVyLTI3NjYzMjI5OS8pCj4+IC9Cb3JkZXIgWyAwIDAgMCBdIC9SZWN0IFsgMjIzIDcyMCAyNjAuOCA3MzkgXSAvU3VidHlwZSAvTGluayAvVHlwZSAvQW5ub3QKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0EgPDwKL1MgL1VSSSAvVHlwZSAvQWN0aW9uIC9VUkkgKGh0dHBzOi8vZ2l0aHViLmNvbS9hZGlsYWFtZXVyNDUxLXNvdXJjZSkKPj4gL0JvcmRlciBbIDAgMCAwIF0gL1JlY3QgWyAzMDAgNzIwIDMzMS4xMiA3MzkgXSAvU3VidHlwZSAvTGluayAvVHlwZSAvQW5ub3QKPj4KZW5kb2JqCjcgMCBvYmoKPDwKL0Jhc2VGb250IC9IZWx2ZXRpY2EtQm9sZCAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjMgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iago4IDAgb2JqCjw8Ci9Bbm5vdHMgWyA0IDAgUiA1IDAgUiA2IDAgUiBdIC9Db250ZW50cyAxMiAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAxMSAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgCiAgL1RyYW5zIDw8Cgo+PiAvVHlwZSAvUGFnZQo+PgplbmRvYmoKOSAwIG9iago8PAovUGFnZU1vZGUgL1VzZU5vbmUgL1BhZ2VzIDExIDAgUiAvVHlwZSAvQ2F0YWxvZwo+PgplbmRvYmoKMTAgMCBvYmoKPDwKL0F1dGhvciAoQWRpbCBBYW1ldXIpIC9DcmVhdGlvbkRhdGUgKEQ6MjAyNjEyMjcxOTE1MzIrMDEnMDAnKSAvQ3JlYXRvciAoYW5vbnltb3VzKSAvS2V5d29yZHMgKCkgL01vZERhdGUgKEQ6MjAyNjEyMjcxOTE1MzIrMDEnMDAnKSAvUHJvZHVjZXIgKFJlcG9ydExhYiBQREYgTGlicmFyeSAtIFwob3BlbnNvdXJjZVwpKSAKICAvU3ViamVjdCAodW5zcGVjaWZpZWQpIC9UaXRsZSAoQWRpbCBBYW1ldXIgfCBKdW5pb3IgRnVsbC1TdGFjayBXZWIgRGV2ZWxvcGVyKSAvVHJhcHBlZCAvRmFsc2UKPj4KZW5kb2JqCjExIDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgOCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjEyIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDE3NzUKPj4Kc3RyZWFtCkdhdUhMPkJBTFgnUm5CMzMpO1ZRYSlRTTRoTmVfOU9IUkNnRzwuZ0woTFtcSkBuVmJzZHErJS0qX0dMV0RPUWZtWlhGJWchaElNWV4yamw9MztAT2VIV2dEUyxrMT9IImtTQjshSCk5TU9HbVY4U0NwWmhvMFhVOWZDXzQzTHNJMmNIPGxXVTFRRnNlOiZuXVVfQG1ETSRCI0YtLWoqaU9aJ09VKSsiRSt1Zj50ajhbbyYsVDNhRWhqIW9FVCtROiU4WVskTC8ocSRQNEtYaCxNVjRpW1o6a09lbVg0bCZqSUZTPFNEMSYhZCJAQXEwJmVzbSRRPSo6KyxgdF8vZmk8dTNvLS9IcFFYSmxAI3FsJj9VVWE1USVuPEAkby1fczozRUZkP25jWiY4YmpaaTdZMVRDYi03XlFZa2tsLzpJI2c7VTcnWWJwRW9ESDtXMSNuPE8pdEA4Smo/IVNLWT8/IUhjXTpxSTNfbj5wSydpOnAyc2ZIWWw6MFYyRm9RJG5VSj1uNlNeJlFgVVtkaFVFKDtWZy5GYCY3R0lpQG8idSpZWS5kPC08J0ctIk0/S0RhNTcpJD9xRyVjaT5VWl1sLj8jPD4xO28sZzMvTDsjXmZvZj5caFt1TlNdUm1HaDFdPS1BT21zXy8mPWY9LkpsYUkpME1aWTBQanNXJz9FVnAhUWBzOz4uUSpwNmRBSWlcR0pqQU0pa0ooL1pzYSsvUmNQRWE+LkdFXUEvZjg3PiordTduO1gtSDFKNigmI2dfRnBDZTEnZ1tQbi5ESyRabHFVJTVqLCkkUjxQazpAbm82WF9SOW1oc29nOiIsVDIyVzhObXMiVXRQIUdhLXVkXjFMT3IlcHEpJmFjKi5NSUAoW1J0Xj8pUl4rZilTQldAQj5DQmFuLDIwRk0oYW9OX1tiSVFvZlE0RjVfb3BBWUlQUkFJVDBWMjkpYDVLNVguTFE8cyciTGtVSGs8NGN1ZDYwYXNgJGlyU1dIS2IiMGZNWzAjLXE8IXNfdDI6WE8kVy1yLCs/YyIqQzFqbSNcQzdYa1A3My1uVVNGZzU6ZE00UC0/OCpEPmFqa0wlbShSRztZLkdfIzYlXlk8Q25OKEhDLCkvbD9ZMDFUNDwsV2E5Pkc6YU1sWlc7VyZpPFlXanFvSVc0bGVBY28iV3A9JSFmLGUrJzReb2kuWlpDdEIvaCZiImBBOkInVFYqPCRaRko4aEdmYTo7LGlMZT5AXmBZKmk6Ok5FX0FXSipwUlBWY2wiUiovW2IiakFrSjFNaSRZK1VlL002WFJhKGlVb2xXcFwwWkYiVXEhRExRJUx0XmhVPkFQWHRyWjNfdSkvMS5CVigkW11KNTUlQTRYRSlycEdcRGljYW8zLkwjMj89J2wxXU8hdEQnUkZWOGdJaE1GZ1NRPFdwKUNPVktcaDw4bD8/QUtWbmNYbzNgTTwrWVgqMztRVDBzMFxebScuTF9tdFtrVXIhQVAyTkY7OyFpL05LMlxjQnA+XlFrSjwvW0ooJShNJys9PjxDI18uZ2Brcmx1RDdcJDM3XlVmXXIydUkiUDJZP11JUGc4TCtvWDs6TyYpYEtJXShkcy1GSVQmOyI+aWBla0wwRCVQOE85WiM6WUImPSsxYm0nIktxJFIpT1VQJThGL2M+SyZZTnBDUGknJjNPQz0wO0YrQUpaXCFbXGshQGMybnRFWGBjJyQ1PCddcC9ianBPQ1BqQXJKXDVHT0YxNFxGaF9qSF1UVSQ1SGJJPFJDcStxQ0taPConU1Q+ajgzQ3BiI29NMlozQW11Ym8pMHU+TmIkSG9sLz9GJGpaMFVeYSJPUGdsNilhaTQzS0lVXz5yPi1fR2pHdXQ8RT5VKE1UOHFFVyxxSEUzQzddK2pFaicxRVdvRS8kPj5oJl1ML08rVFYuUkBcP25FXmooUmZeMz9vVWVLPSFLTjtTV1prbD83U2BCV0tnJlNRUyFNcERYb3AtJy0pImQoQGNPcExSbVkoT21IYSQzcyFqXz5dQVFGS2d0XmpFLUQ3PmBrLE5PVGFNTyhGbCdvZlNIO2A1aS5AMUUvUixTSDE/KVUuXz1KbCZhOEZpLU0mVkdHR1c7dGQmaz46YCU3XjxQSjNMZlBcWVQqMW8wPSU0ZnFPWnJfXz5GWE08RWE8YVtUJ1VLVTNNT3BqW1NAakpoSi8mQHRGKW9NKXU2b0dlZSxYISouYEFJUnU0T2VRMGg9LCoyK29YS0Mjck9JREA0SmAmSFlMI0xaSzE9SHVEMkUzMmktMi1eUVVPTC4vOzhrJ1NEW2RKKzVYcDdmMDZeXSVaWjJBX24tPE5hbzdBVG5XKDxbaTVjM2FxWmRkXzEqY34+ZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgMTMKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDYxIDAwMDAwIG4gCjAwMDAwMDAxMTIgMDAwMDAgbiAKMDAwMDAwMDIxOSAwMDAwMCBuIAowMDAwMDAwMzI4IDAwMDAwIG4gCjAwMDAwMDA0OTIgMDAwMDAgbiAKMDAwMDAwMDY3NiAwMDAwMCBuIAowMDAwMDAwODUwIDAwMDAwIG4gCjAwMDAwMDA5NjIgMDAwMDAgbiAKMDAwMDAwMTE5NyAwMDAwMCBuIAowMDAwMDAxMjY2IDAwMDAwIG4gCjAwMDAwMDE1NjcgMDAwMDAgbiAKMDAwMDAwMTYyNyAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzwwNTZlMTBlZmE2ZDIwYjgxMjFjMDc4ZDk4ZGUwMDI0MT48MDU2ZTEwZWZhNmQyMGI4MTIxYzA3OGQ5OGRlMDAyNDE+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDEwIDAgUgovUm9vdCA5IDAgUgovU2l6ZSAxMwo+PgpzdGFydHhyZWYKMzQ5NAolJUVPRgo=');