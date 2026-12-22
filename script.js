
const DATA={"scenes": [{}, {}, {}, {}, {"name": "Works", "w": 1440, "h": 630, "items": [{"kind": "image", "name": "Gallery / Card 01", "key": "room", "x": 761, "y": 38, "w": 175, "h": 98.44, "rotation": 0, "opacity": 1}, {"kind": "image", "name": "Gallery / Card 02", "key": "scared", "x": 480, "y": 103, "w": 175, "h": 98.44, "rotation": 0, "opacity": 1}, {"kind": "image", "name": "Gallery / Card 03", "key": "right-place", "x": 685, "y": 138, "w": 113.14, "h": 160.0, "rotation": 0, "opacity": 1}, {"kind": "image", "name": "Gallery / Card 04", "key": "castle", "x": 792, "y": 245, "w": 175, "h": 75.57, "rotation": 0, "opacity": 1}, {"kind": "image", "name": "Gallery / Card 05", "key": "garden-walls", "x": 374, "y": 286, "w": 175, "h": 123.72, "rotation": 0, "opacity": 1}, {"kind": "image", "name": "Gallery / Card 06", "key": "lamb", "x": 840, "y": 367, "w": 175, "h": 91.27, "rotation": 0, "opacity": 1}, {"kind": "image", "name": "Gallery / Card 07", "key": "ell", "x": 579, "y": 398, "w": 175, "h": 159.88, "rotation": 0, "opacity": 1}, {"kind": "image", "name": "Gallery / Card 08", "key": "vink", "x": 579, "y": 462, "w": 163.54, "h": 160.0, "rotation": 0, "opacity": 1}, {"kind": "text", "name": "Work / Title 1", "text": "Environment", "x": 24, "y": 175, "w": 390, "h": 45, "size": 30, "font": "display", "color": "#000000", "align": "LEFT"}, {"kind": "text", "name": "Work / Title 2", "text": "Character design", "x": 24, "y": 241, "w": 390, "h": 45, "size": 30, "font": "display", "color": "#000000", "align": "LEFT"}, {"kind": "text", "name": "Work / Title 3", "text": "Illustration", "x": 24, "y": 307, "w": 390, "h": 45, "size": 30, "font": "display", "color": "#000000", "align": "LEFT"}, {"kind": "text", "name": "Work / Title 4", "text": "In the Right Place", "x": 24, "y": 373, "w": 390, "h": 45, "size": 30, "font": "display", "color": "#000000", "align": "LEFT"}, {"kind": "text", "name": "Work / Title 5", "text": "Beyond the Garden Walls", "x": 24, "y": 439, "w": 390, "h": 45, "size": 30, "font": "display", "color": "#000000", "align": "LEFT"}]}], "assets": {"room": "assets/room.jpg", "scared": "assets/scared.jpg", "right-place": "assets/right-place.jpg", "castle": "assets/castle.jpg", "garden-walls": "assets/garden-walls.jpg", "lamb": "assets/lamb.jpg", "ell": "assets/ell.jpg", "vink": "assets/vink.jpg", "castle-sketches": "assets/castle-sketches.jpg", "castle-base-form-tone": "assets/castle-base-form-tone.jpg", "castle-orthographics": "assets/castle-orthographics.jpg", "castle-color-keys": "assets/castle-color-keys.jpg", "castle-black-white": "assets/castle-black-white.jpg", "castle-final": "assets/castle-final.jpg"}, "works": {"room": {"title": "Room concept", "type": "CONCEPT ART", "group": 0, "width": 1600, "height": 900}, "scared": {"title": "I’m Scared!", "type": "ILLUSTRATION", "group": 2, "width": 1920, "height": 1080}, "right-place": {"title": "In the Right Place", "type": "2D ANIMATION", "group": 3, "width": 3508, "height": 4961}, "castle": {"title": "The Forgotten Keep", "type": "CONCEPT ART", "group": 0, "width": 2501, "height": 1080, "description": "A visual development piece depicting a hidden citadel bathed in morning light amidst steep rocky cliffs. The goal was to build a captivating setting that evokes storytelling through dramatic scale and soft environmental lighting.", "process": [{"key": "castle-sketches", "title": "Sketches"}, {"key": "castle-base-form-tone", "title": "Base Form & Tone"}, {"key": "castle-orthographics", "title": "Orthographics"}, {"key": "castle-color-keys", "title": "Color Keys"}, {"key": "castle-black-white", "title": "Black & White"}, {"key": "castle-final", "title": "Final"}]}, "garden-walls": {"title": "Beyond the Garden Walls", "type": "PITCH DECK", "group": 4, "width": 3508, "height": 2480}, "lamb": {"title": "Lamb character study", "type": "CHARACTERS", "group": 1, "width": 4755, "height": 2480}, "ell": {"title": "Ell", "type": "CHARACTERS", "group": 1, "width": 2916, "height": 2664}, "vink": {"title": "Vink", "type": "CHARACTERS", "group": 1, "width": 2911, "height": 2848}}, "groups": [{"title": "Environment", "type": "CONCEPT ART"}, {"title": "Character design", "type": "CHARACTERS"}, {"title": "Illustration", "type": "ILLUSTRATION"}, {"title": "In the Right Place", "type": "2D ANIMATION"}, {"title": "Beyond the Garden Walls", "type": "PITCH DECK"}]};
history.scrollRestoration='manual';
let language='en';
try{if(localStorage.getItem('azaliya.language')==='ru')language='ru'}catch{}
const localize=(en,ru)=>language==='ru'?ru:en;
document.documentElement.lang=language;
const page=document.querySelector('#page'),sections=[];
const plan=[{i:4,id:'work',cls:'work'}];
for(const p of plan){const section=document.createElement('section');section.id=p.id;section.className='section '+p.cls;section.setAttribute('aria-label',DATA.scenes[p.i].name);const stage=document.createElement('div');stage.className='stage';const canvas=document.createElement('div');canvas.className='canvas';stage.append(canvas);section.append(stage);page.append(section);sections.push({canvas,p});
for(const item of DATA.scenes[p.i].items){if(item.name.startsWith('Background /')||item.name.startsWith('Header /'))continue;const d=document.createElement('div');d.className='item '+(item.kind==='text'?item.font:'');d.dataset.baseY=item.y;Object.assign(d.style,{left:item.x+'px',top:item.y+'px',width:item.w+'px',height:item.h+'px',opacity:item.opacity??1,transform:'rotate('+(-item.rotation||0)+'deg)'});if(item.kind==='text'){d.textContent=item.text;Object.assign(d.style,{fontSize:item.size+'px',color:item.color,textAlign:item.align.toLowerCase()})}else if(item.kind==='image'){const img=new Image;img.src=DATA.assets[item.key];img.alt=DATA.works[item.key].title;d.dataset.group=DATA.works[item.key].group;d.dataset.artwork=item.key;d.append(img)}if(item.name.startsWith('Gallery /')){d.dataset.gallery=1;d.dataset.x=item.x;d.dataset.y=item.y;d.dataset.rotation=item.rotation||0}if(item.name.startsWith('Hero / Preview')){d.dataset.hero=1;d.dataset.rotation=item.rotation||0}canvas.append(d)}}

const hero=document.createElement('section');hero.id='top';hero.className='az-hero';hero.innerHTML='<h1><span>CONCEPT ARTIST &amp;</span><span>2D ANIMATOR</span></h1>';page.prepend(hero);
const about=document.createElement('section');about.id='about';about.className='az-about';about.innerHTML='<div class="about-layout"><button class="about-flip-card" type="button" aria-label="Flip portrait card" aria-pressed="false"><span class="about-card-tilt"><span class="about-card-inner"><img class="about-photo about-card-front" src="assets/46ff497c2c82.jpg" alt="Azaliya as a child in a green coat" width="413" height="505"><img class="about-card-back" src="assets/1b6b22417950.png" alt="Azaliya’s red character illustration on a white background" width="413" height="505"></span></span></button><div class="about-info"><h2><img class="about-heading-image" src="assets/b15ed7be858a.png" alt="ABOUT ME"></h2><div class="about-bio"><p class="about-name">Azaliya Yagnyaeva</p><p>22/01/2006<br>Tashkent, Uzbekistan</p></div><section class="about-entry about-education"><h3>Education</h3><div class="about-entry-row"><span>2023–2027</span><p>Multimedia and Game Content,<br>Bucheon University</p></div></section><section class="about-entry about-work"><h3>Work</h3><div class="about-entry-row"><span>2026–now</span><p>frontend developer<br>TSoft</p></div></section><section class="about-skills"><h3>Skills</h3><ul><li>Photoshop</li><li>Figma</li><li>Illustrator</li><li>Blender</li><li>Clip Studio Paint</li></ul></section><div class="about-touch"><a href="mailto:azaliaagnaeva@gmail.com">get in touch</a><a class="social-mark" href="https://www.instagram.com/ywshrt/" target="_blank" rel="noopener" aria-label="Instagram Azaliya"><svg aria-hidden="true" viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="3"/><circle cx="8" cy="8" r="3"/><path d="M11.6 4.3h.1"/></svg></a><a class="social-mark" href="https://t.me/ywshrt" target="_blank" rel="noopener" aria-label="Telegram Azaliya"><svg aria-hidden="true" viewBox="0 0 16 16"><path d="m1 7 14-5-3 12-4-4-3 2 1-4 6-4-5 5"/></svg></a><a class="social-mark" href="https://www.linkedin.com/in/%D0%B0%D0%B7%D0%B0%D0%BB%D0%B8%D1%8F-%D1%8F%D0%B3%D0%BD%D1%8F%D0%B5%D0%B2%D0%B0-9ba9a435b/" target="_blank" rel="noopener" aria-label="LinkedIn Azaliya"><svg aria-hidden="true" viewBox="0 0 14 14"><rect x="1.5" y="1.5" width="11" height="11" rx="1"/><path d="M4 6v4M4 3.8v.4M7 10V6m0 1.3c0-1.8 3-1.8 3 0V10"/></svg></a><a class="social-mark" href="mailto:azaliaagnaeva@gmail.com" aria-label="Email Azaliya"><svg viewBox="0 0 16 16"><rect x="1" y="3" width="14" height="10" rx="1.5"/><path d="m2 4 6 5 6-5"/></svg></a></div></div></div>';page.append(about);
const contact=document.createElement('footer');contact.id='contact';contact.className='az-footer';contact.innerHTML='<div class="footer-line"></div><a class="email" href="mailto:azaliaagnaeva@gmail.com">azaliaagnaeva@gmail.com</a><span class="footer-discipline">concept art &nbsp; / &nbsp; 2d animation</span><span class="footer-credit">made with passion and love.</span>';page.append(contact);
const workNames=DATA.groups.map(g=>g.title);
document.querySelectorAll('#work .display').forEach((n,i)=>{n.textContent=workNames[i]||n.textContent;});
document.querySelectorAll('#work .mono').forEach((n,i)=>{n.textContent=DATA.groups[i]?.type||'';});
document.querySelector('#work').setAttribute('aria-label','Works');
const clamp=x=>Math.max(0,Math.min(1,x)),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let ticking=false,px=0,py=0,scrollImpulse=0,lastScroll=scrollY;
function update(){ticking=false;updateAboutTone();fluidRender();scrollImpulse*=.88;const y=scrollY,vh=innerHeight,dark=document.body.classList.contains("contact-open")||aboutDarkProgress>.55;document.querySelector('#atmosphere').classList.toggle('dark',dark);document.querySelector('#fixed-nav').classList.toggle('dark',dark);document.querySelectorAll('.light').forEach((n,i)=>{n.style.transform='translate('+Math.sin(y/900+i)*50+'px,'+Math.cos(y/1100+i)*45+'px) rotate('+y/35+'deg)'});const g=document.querySelector('#work'),p=clamp(-g.getBoundingClientRect().top/Math.max(1,g.offsetHeight-vh));updateGallery(p);document.querySelectorAll('[data-hero]').forEach((n,i)=>n.style.transform='translate('+px*(i+1)*3+'px,'+py*(i+1)*2+'px) rotate('+(-Number(n.dataset.rotation)+px*4)+'deg)')}
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const workCanvas=document.querySelector('#work .canvas');
const selectedTitle=document.createElement('div');selectedTitle.textContent='WORKS';selectedTitle.className='display selected-title';
Object.assign(selectedTitle.style,{position:'absolute',left:'0',width:'1440px',top:'0',fontSize:'156px',textAlign:'center',lineHeight:'.94',pointerEvents:'none',whiteSpace:'pre',zIndex:'300'});workCanvas.append(selectedTitle);
const categoryKeys=['p','nordy','abstract-shapes','h','mfh','kadoo'];
// The original images remain untouched. Only the gallery lettering is redrawn.
const russianProjects={
 room:{
  lines:['Концепт','комнаты'],tag:'КОНЦЕПТ-АРТ',
  description:'Миниатюрная комната с высоты птичьего полёта. Тёплые оттенки дерева, зелёный ковёр и низкий столик делят пространство на уютные уголки для работы и отдыха.'
 },
 scared:{
  lines:['Мне','страшно!'],tag:'ИЛЛЮСТРАЦИЯ',
  description:'В луче синего света одиноко стоит маленькая девочка. Рядом с ней из темноты проступает рукописное название.'
 },
 'right-place':{
  lines:['На своём','месте'],tag:'2D-АНИМАЦИЯ',
  description:'Маленький робот идёт по оранжевому каньону. Из лужицы у его ног на него смотрит ещё одна пара ярко-зелёных глаз.'
 },
 castle:{
  lines:['Забытая','крепость'],tag:'КОНЦЕПТ-АРТ',
  description:'Среди отвесных скал прячется цитадель, залитая утренним светом. Мне хотелось рассказать историю этого места через контраст между масштабом крепости и мягким освещением.'
 },
 'garden-walls':{
  lines:['За стенами','сада'],tag:'ПРЕЗЕНТАЦИЯ ПРОЕКТА',
  description:'Два персонажа встречаются на поляне. Луч дневного света пробивается сквозь деревья и соединяет их силуэты.'
 },
 lamb:{
  lines:['Ягнёнок','Эскизы персонажа'],title:'Ягнёнок. Эскизы персонажа',tag:'ДИЗАЙН ПЕРСОНАЖА',
  description:'От свободного линейного наброска до готового персонажа. Для праздничной версии я добавила хвойную веточку и красный ёлочный шар.'
 },
 ell:{
  lines:['Элл'],tag:'ДИЗАЙН ПЕРСОНАЖА',
  description:'Золотая лира и пышные фиолетовые волосы создают узнаваемый силуэт Элл. На трёх эскизах я пробовала разные костюмы и аксессуары.'
 },
 vink:{
  lines:['Винк'],tag:'ДИЗАЙН ПЕРСОНАЖА',
  description:'Воительница с раздвоенным посохом, изогнутыми рогами и мехом цвета льда. На эскизах я искала подходящую форму доспехов и оружия.'
 }
};
const russianSteps={
 'castle-sketches':'Эскизы','castle-base-form-tone':'Форма и тон',
 'castle-orthographics':'Ортогональные проекции','castle-color-keys':'Цветовые поиски',
 'castle-black-white':'Чёрно-белая версия','castle-final':'Итоговая работа'
};
function workTitle(key){
 const ru=russianProjects[key];
 return localize(DATA.works[key].title,ru.title||ru.lines.join(' '));
}
function cardDesign(key){
 const design=VORTEX_CARD_DESIGNS[key];
 return language==='ru'?{...design,...russianProjects[key]}:design;
}
// Original WebGL implementation: curved artwork sheets in a perspective helix.
function wake(){if(!ticking){ticking=true;requestAnimationFrame(update);}}
const VORTEX_CARD_DESIGNS={
 room:{rim:'#CE954E',matte:'#A47B4D',pill:'#8B592B',ink:'#FFFFFF',tag:'CONCEPT ART',lines:['Room','concept']},
 scared:{rim:'#C13967',matte:'#311C32',pill:'#A41C4C',ink:'#FFFFFF',tag:'ILLUSTRATION',lines:['I’m','Scared!']},
 'right-place':{rim:'#39C9DC',tag:'2D ANIMATION',lines:['In the','Right Place'],focus:[.5,.63,1]},
 castle:{rim:'#A4C840',matte:'#153A2B',pill:'#53791E',ink:'#FFFFFF',tag:'CONCEPT ART',lines:['The Forgotten','Keep']},
 'garden-walls':{rim:'#42B4A2',matte:'#164C46',pill:'#087361',ink:'#FFFFFF',tag:'PITCH DECK',lines:['Beyond the','Garden Walls']},
 lamb:{rim:'#16B7E1',matte:'#89DDEB',pill:'#007EAA',ink:'#FFFFFF',tag:'CHARACTER DESIGN',lines:['Lamb','character study']},
 ell:{rim:'#DC26D8',tag:'CHARACTER DESIGN',lines:['Ell'],fullSheet:true},
 vink:{rim:'#A4E2DE',tag:'CHARACTER DESIGN',lines:['Vink'],fullSheet:true}
};

// Keep every edge of the character sheets inside the rounded panel.
function drawVortexSideCover(ctx,image,d,iw,ih){
 const x=224,y=24,w=712,h=592;
 ctx.save();
 ctx.beginPath();ctx.roundRect(x,y,w,h,20);ctx.clip();
 if(d.fullSheet){
  const header=54,pad=12;
  const scale=Math.min((w-2*pad)/iw,(h-header-pad)/ih);
  const dw=iw*scale,dh=ih*scale;
  ctx.fillStyle='#fdfcfa';ctx.fillRect(x,y,w,h);
  ctx.drawImage(image,x+(w-dw)/2,y+header+(h-header-pad-dh)/2,dw,dh);
 }else{
  const [fx,fy,fraction]=d.focus||[.5,.5,1];
  const sw=Math.min(iw*fraction,ih*w/h),sh=sw*h/w;
  const sx=Math.max(0,Math.min(iw-sw,iw*fx-sw/2));
  const sy=Math.max(0,Math.min(ih-sh,ih*fy-sh/2));
  ctx.drawImage(image,sx,sy,sw,sh,x,y,w,h);
 }

 // A small dot and unboxed label sit in the top right of the illustration.
 ctx.font='700 22px Arial,sans-serif';
 ctx.textAlign='right';ctx.textBaseline='middle';
 const right=x+w-24,top=y+(d.fullSheet?28:37);
 ctx.fillStyle='#101015';
 ctx.fillText(d.tag,right,top);
 const dot=right-ctx.measureText(d.tag).width-15;
 ctx.beginPath();ctx.arc(dot,top,8,0,2*Math.PI);ctx.fill();
 ctx.fillStyle=d.rim;ctx.beginPath();ctx.arc(dot,top,3,0,2*Math.PI);ctx.fill();
 ctx.restore();

 // Baselines run from the bottom upwards, with a common start for both lines.
 ctx.save();
 ctx.translate(0,608);ctx.rotate(-Math.PI/2);
 ctx.font='128px Impact, Haettenschweiler, sans-serif';
 // Keep the lettering dense on phones without a condensed display face.
 if(ctx.measureText('H').width>80)ctx.font='900 128px "Arial Black", "Segoe UI", Arial, sans-serif';
 ctx.fillStyle='#0c0c10';
 ctx.letterSpacing='4px';
 const caps=d.lines.map(line=>line.toUpperCase());
 const metrics=ctx.measureText('H');
 const capHeight=metrics.actualBoundingBoxAscent||96;
 const size=caps.length===1?144:78,gap=13;
 const first=(x+size-(caps.length-1)*(size+gap))/2;
 const maxWidth=Math.max(...caps.map(line=>ctx.measureText(line).width));
 const stretch=Math.min(564/maxWidth,size/capHeight*.91,size*.57/metrics.width);
 caps.forEach((line,i)=>{
  ctx.save();
  ctx.translate(0,first+i*(size+gap));ctx.scale(stretch,size/capHeight);
  ctx.fillText(line,0,0);
  ctx.restore();
 });
 ctx.restore();
}
function composeVortexCard(image,key,width=960){
 const d=cardDesign(key),canvas=document.createElement('canvas');canvas.width=width;canvas.height=Math.round(width*2/3);const ctx=canvas.getContext('2d'),s=width/960,W=960,H=640;
 ctx.scale(s,s);ctx.fillStyle=d.rim;ctx.beginPath();ctx.roundRect(0,0,W,H,30);ctx.fill();
 const iw=image.naturalWidth||image.width,ih=image.naturalHeight||image.height;
 if(d.fullSheet||d.focus||iw/ih<=1.3){drawVortexSideCover(ctx,image,d,iw,ih);return canvas;}
 ctx.save();ctx.beginPath();ctx.roundRect(16,16,W-32,H-32,21);ctx.clip();ctx.fillStyle=d.matte;ctx.fillRect(16,16,W-32,H-32);
 const scale=Math.max((W-32)/iw,(H-32)/ih);
 const w=iw*scale,h=ih*scale;ctx.drawImage(image,(W-w)/2,(H-h)/2,w,h);
 const shade=ctx.createLinearGradient(0,H*.36,0,H-16);shade.addColorStop(0,'#00000000');shade.addColorStop(.48,'#00000012');shade.addColorStop(1,'#000000B8');ctx.fillStyle=shade;ctx.fillRect(16,16,W-32,H-32);
 ctx.font='700 22px Arial, sans-serif';const tagWidth=ctx.measureText(d.tag).width+48,tx=W-30-tagWidth;ctx.fillStyle=d.pill;ctx.beginPath();ctx.roundRect(tx,30,tagWidth,42,21);ctx.fill();ctx.fillStyle=d.ink;ctx.beginPath();ctx.arc(tx+19,51,4,0,Math.PI*2);ctx.fill();ctx.textBaseline='middle';ctx.fillText(d.tag,tx+31,51);
 ctx.font='900 76px "Arial Black","Segoe UI",Arial,sans-serif';ctx.fillStyle='#FFFFFF';ctx.textBaseline='alphabetic';ctx.shadowColor='#00000055';ctx.shadowBlur=12;
 ctx.letterSpacing='1.5px';
 const lineHeight=80,bottom=H-43;d.lines.forEach((line,i)=>ctx.fillText(line,42,bottom-(d.lines.length-i-1)*lineHeight,W-84));ctx.restore();return canvas;
}

// Project one bowed card into screen space. The hit shape and the transition
// to the project viewer use these very same pairs of top and bottom vertices.
const cardSlices=32;
function spiralPose(t,width,height,mouseX,mouseY,hover){
 const aspect=width/height;
 const portrait=1-smooth(.70,1.48,aspect);
 const phone=1-smooth(.47,.76,aspect);
 const angle=2.36-.49*portrait+t*.774+.36*Math.sin(t*.85)*Math.exp(-Math.max(0,t)*.28)+mouseX*.105
  +(1-portrait)*(.19*smooth(3,6,t)-.08*smooth(7,10,t));
 const near=Math.max(0,-t);
 const depth=1+.054*Math.max(t,0)+(.0105+.005*portrait)*t*t;
 const ring=Math.min(.441*height,width*(.385+phone*.084))*(1+near*.7+.078*smooth(0,1,t))/depth;
 const span=Math.min(height*.462,width*(.434+phone*.175));
 const size=span*(1+near*.76+hover*.09+.045*Math.exp(-((t-.58)**2)/.085))/(1+Math.max(t,0)*(.221+.043*portrait)+.005*t*t);
 const dx=ring*Math.cos(angle),dy=-ring*Math.sin(angle);
 const u=width*(.505+phone*.032+mouseX*.041)+dx+mouseX*size*.10;
 const v=height*(.562-.033*portrait+mouseY*.042)+dy+mouseY*size*.036-near*near*height*.21+
  height*.022*(1-portrait)*Math.exp(-t*t/.20);
 const roll=-.27*Math.sin(angle*2)+mouseX*.13;
 return {
  u,v,dx,dy,size,angle,roll,
  pitch:Math.sin(angle)*.19+mouseY*.34,
  yaw:-Math.cos(angle)*.48+mouseX*.28,
  alpha:smooth(-.58,-.2,t)*Math.pow(1-smooth(.2,12.4,t),1.18)
 };
}
function projectVortexMesh(p){
 const {u,v,dx,dy,size,roll,pitch,yaw}=p;
 const cr=Math.cos(roll),sr=Math.sin(roll),cx=Math.cos(pitch),sx=Math.sin(pitch);
 const cy=Math.cos(yaw),sy=Math.sin(yaw),points=[];
 // A cylindrical surface with a finite radius, tipped around the two local axes.
 for(let j=0;j<=cardSlices;j++){
  const a=(j/cardSlices-.5)*1.13;
  const x=Math.sin(a)/1.13,z=(Math.cos(a)-1)/1.13;
  const xx=x*cy+z*sy,zz=z*cy-x*sy;
  const bend=-Math.sin(p.angle)*size*(.035-.22*a*a);
  for(const row of [-1,1]){
   const y=row/3;
   const yy=y*cx+zz*sx,depth=zz*cx-y*sx;
   const f=1/(1-depth*.46);
   points.push([u+(xx*cr-yy*sr)*size*f+dx*(f-1)*.58,
                v+(xx*sr+yy*cr)*size*f+dy*(f-1)*.58+bend,f]);
  }
 }
 return points;
}
function vortexBounds(mesh){
 let x=Infinity,y=Infinity,r=-Infinity,b=-Infinity;
 for(const [u,v] of mesh){x=Math.min(x,u);y=Math.min(y,v);r=Math.max(r,u);b=Math.max(b,v);}
 return {x,y,w:r-x,h:b-y};
}
function cardOutline(points,box){
 const top=[],bottom=[];
 for(let j=0;j<points.length;j+=4){
  for(let k=0;k<2;k++){
   const [u,v]=points[j+k];
   (k?bottom:top).push(((u-box.x)/box.w*100).toFixed(2)+'% '+((v-box.y)/box.h*100).toFixed(2)+'%');
  }
 }
 return 'polygon('+top.concat(bottom.reverse()).join(',')+')';
}
// Software path for a canvas without WebGL. Each strip gets its own affine
// transform so the bowed surface still follows the same perspective.
function paintVortexStrips(ctx,face,mesh){
 const sw=face.width/cardSlices,sh=face.height;
 ctx.save();
 for(let i=0;i<cardSlices;i++){
  const [x,y]=mesh[i*2],[bx,by]=mesh[i*2+1],[nx,ny]=mesh[i*2+2],[nbx,nby]=mesh[i*2+3];
  const ax=(nx+nbx-x-bx)*.5,ay=(ny+nby-y-by)*.5;
  ctx.save();
  ctx.transform(ax/sw,ay/sw,(bx-x)/sh,(by-y)/sh,x,y);
  ctx.drawImage(face,i*sw,0,sw,sh,0,0,sw+Math.min(3,sw/8),sh);
  ctx.restore();
 }
 ctx.restore();
}
function makeVortexPainter(surface,software=false){
 const gl=!software&&surface.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});
 if(!gl){
  // Fade a complete card once, so the shared edges of its narrow strips
  // do not become brighter lines as the artwork recedes.
  const ctx=surface.getContext('2d'),buffer=document.createElement('canvas');
  const scratch=buffer.getContext('2d');
  let scale=1;
  return {
   clear(w,h){scale=surface.width/w;ctx.setTransform(scale,0,0,surface.height/h,0,0);ctx.clearRect(0,0,w,h);},
   paint(c,mesh,alpha){
    ctx.globalAlpha=alpha;
    if(alpha>.99){paintVortexStrips(ctx,c.face,mesh);return;}
    const {x,y,w,h}=vortexBounds(mesh);
    const bw=Math.ceil((w+8)*scale),bh=Math.ceil((h+8)*scale);
    if(buffer.width<bw)buffer.width=Math.ceil(bw/128)*128;
    if(buffer.height<bh)buffer.height=Math.ceil(bh/128)*128;
    scratch.setTransform(scale,0,0,scale,0,0);scratch.clearRect(0,0,bw/scale,bh/scale);
    scratch.translate(4-x,4-y);paintVortexStrips(scratch,c.face,mesh);
    ctx.drawImage(buffer,0,0,bw,bh,x-4,y-4,bw/scale,bh/scale);
   }
  };
 }
 const vs=`attribute vec3 point;attribute vec2 coord;varying vec2 uv;uniform vec2 viewport;
 void main(){uv=coord;vec2 p=point.xy/viewport*2.-1.;gl_Position=vec4(p.x,-p.y,0.,1.)/point.z;}`;
 const fs=`precision mediump float;varying vec2 uv;uniform sampler2D image;uniform float opacity;
 void main(){vec4 texel=texture2D(image,uv);float sheen=.956+.05*cos((uv.x-.5)*3.14159);
 gl_FragColor=vec4(texel.rgb*sheen,texel.a*opacity);}`;
 function compile(kind,source){
  const shader=gl.createShader(kind);gl.shaderSource(shader,source);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  return shader;
 }
 const program=gl.createProgram();
 gl.attachShader(program,compile(gl.VERTEX_SHADER,vs));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fs));
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const viewport=gl.getUniformLocation(program,'viewport'),opacity=gl.getUniformLocation(program,'opacity');
 const data=new Float32Array((cardSlices+1)*2*5);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);
 for(const [name,count,offset] of [['point',3,0],['coord',2,12]]){
  const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,count,gl.FLOAT,false,20,offset);
 }
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.uniform1i(gl.getUniformLocation(program,'image'),0);
 return {
  clear(w,h){
   gl.viewport(0,0,surface.width,surface.height);gl.uniform2f(viewport,w,h);
   gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  },
  invalidate(card){
   if(card.texture)gl.deleteTexture(card.texture);
   card.texture=null;
  },
  paint(card,mesh,alpha){
   const firstDraw=!card.texture;
   if(firstDraw){
    card.texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,card.texture);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    // Bypass browser-specific accelerated canvas-to-texture copies.
    const face=card.face;
    const pixels=face.getContext('2d').getImageData(0,0,face.width,face.height).data;
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,face.width,face.height,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(pixels.buffer));
    if(gl.getError()!==gl.NO_ERROR)throw Error('Artwork texture unavailable');
   }else gl.bindTexture(gl.TEXTURE_2D,card.texture);
   mesh.forEach(([x,y,f],i)=>{
    const k=i*5;data[k]=x;data[k+1]=y;data[k+2]=f;data[k+3]=(i>>1)/cardSlices;data[k+4]=i%2;
   });
   gl.bufferSubData(gl.ARRAY_BUFFER,0,data);gl.uniform1f(opacity,alpha);gl.drawArrays(gl.TRIANGLE_STRIP,0,mesh.length);
  }
 };
}

const vortexKeys=Object.keys(DATA.works),vortexMax=vortexKeys.length-1;
const vortexStage=document.querySelector('#work .stage');
const vortexLayer=document.createElement('div');
vortexLayer.className='vortex-gallery';
vortexLayer.innerHTML=`
 <div class="vortex-light" aria-hidden="true"></div>
 <canvas class="vortex-webgl" aria-hidden="true"></canvas><div class="vortex-hit-layer"></div>
 <div class="vortex-meta"><p class="vortex-counter"></p><h2></h2><p class="vortex-kind"></p>
 <p class="vortex-hint">Scroll to travel · Click a card to open</p></div>
 <nav class="vortex-progress" aria-label="Choose artwork"></nav>
 <span class="vortex-hover-label" aria-hidden="true" hidden></span>
 <span class="vortex-live" role="status" aria-live="polite"></span>`;
vortexStage.append(vortexLayer);
let vortexSurface=vortexLayer.querySelector('canvas');
const vortexHit=vortexLayer.querySelector('.vortex-hit-layer');
const vortexLight=vortexLayer.querySelector('.vortex-light');
// Paint the falloff once. The translucent middle takes its tint from the
// current artwork through the CSS background, including between projects.
function makeVortexLight(){
 const texture=document.createElement('canvas'),radius=640;
 texture.width=texture.height=2*radius;
 const g=texture.getContext('2d');
 g.translate(radius,radius);
 const halo=g.createRadialGradient(0,0,0,0,0,radius);
 for(const [r,grey,tint] of [
  [0,252,.142],[6,251,.138],[15,229,.136],[25,192,.12],[40,132,.103],
  [56,80,.085],[65,60,.08],[80,39,.071],[95,30,.062],[110,25,.056],
  [125,22,.051],[160,19,.042],[215,15,.036],[275,13,.021],[350,12,.012],
  [425,9,.005],[510,7,.004],[585,6,0],[635,5,0],[640,5,0]
 ]){
  halo.addColorStop(r/radius,'rgba('+grey+','+grey+','+(grey+1)+','+(1-tint)+')');
 }
 g.fillStyle=halo;g.fillRect(-radius,-radius,2*radius,2*radius);
 for(let r=116;r<=464;r+=116){
  const ring=g.createRadialGradient(0,0,r-4,0,0,r+4);
  ring.addColorStop(0,'#fff0');ring.addColorStop(.5,'rgba(248,237,242,'+(.036-r*.000052)+')');ring.addColorStop(1,'#fff0');
  g.strokeStyle=ring;g.lineWidth=8;g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.stroke();
 }
 if(typeof g.createConicGradient==='function'){
  const rays=document.createElement('canvas');rays.width=rays.height=radius*2;
  const b=rays.getContext('2d');b.translate(radius,radius);
  const fan=b.createConicGradient(0,0,0);
  for(const [a,strength] of [[17,1],[49,.69],[63,.36],[95,1],[127,.38],[141,.51],[173,1],[220,.68],[252,.95],[299,.86],[331,.87]]){
   for(const offset of [-6,-4,-2,0,2,4,6]){
    const alpha=.122*strength*Math.exp(-offset*offset/6);
    fan.addColorStop((a+offset)/360,'rgba(255,218,231,'+alpha+')');
   }
  }
  b.fillStyle=fan;b.fillRect(-radius,-radius,2*radius,2*radius);
  const falloff=b.createRadialGradient(0,0,0,0,0,radius);
  for(const [r,opacity] of [[0,0],[28,0],[70,.84],[120,.96],[180,.76],[340,.43],[475,.17],[595,0]]){
   falloff.addColorStop(r/radius,'rgba(0,0,0,'+opacity+')');
  }
  b.globalCompositeOperation='destination-in';b.fillStyle=falloff;b.fillRect(-radius,-radius,2*radius,2*radius);
  g.drawImage(rays,-radius,-radius);
 }
 return texture;
}
const vortexCards=[...vortexStage.querySelectorAll('[data-gallery]')].map((n,i)=>{
 const img=n.querySelector('img'),key=n.dataset.artwork;
 n.removeAttribute('style');n.classList.add('vortex-card-target');vortexHit.append(n);img.draggable=false;
 n.setAttribute('role','button');n.setAttribute('aria-haspopup','dialog');n.setAttribute('aria-label','Open '+DATA.works[key].title);
 return {n,img,key,i,texture:null,face:null,bounds:null,hover:0,mesh:null};
});
const vortexMeta=vortexLayer.querySelector('.vortex-meta'),vortexProgress=vortexLayer.querySelector('.vortex-progress');
const vortexTooltip=vortexLayer.querySelector('.vortex-hover-label');
let vortexTravel=0,vortexTarget=0,vortexIndexActive=-1,vortexLast=performance.now(),vortexPX=0,vortexPY=0,vortexHover=-1;
let vortexPainter=null,vortexAvailable=false,vortexSelected=null;
const vortexNumber=n=>String(n).padStart(2,'0');
for(const [i,key] of vortexKeys.entries()){
 const tick=document.createElement('button');
 tick.type='button';tick.setAttribute('aria-label','Go to '+DATA.works[key].title);
 tick.dataset.title=DATA.works[key].title;tick.innerHTML='<span></span>';
 tick.style.setProperty('--tick-ink',VORTEX_CARD_DESIGNS[key].rim);
 tick.addEventListener('click',()=>travelTo(i));vortexProgress.append(tick);
}
function travelTo(index,instant=false){
 const section=document.getElementById('work'),range=Math.max(1,section.offsetHeight-innerHeight);
 const fraction=clamp(index/vortexMax)*.88;
 window.scrollTo({top:scrollY+section.getBoundingClientRect().top+fraction*range,behavior:instant||reduced?'instant':'smooth'});
}
vortexStage.addEventListener('keydown',e=>{
 if(!vortexAvailable||vortexSelected)return;
 let next=null;
 if(['ArrowRight','ArrowDown'].includes(e.key))next=Math.min(vortexMax,Math.round(vortexTarget)+1);
 if(['ArrowLeft','ArrowUp'].includes(e.key))next=Math.max(0,Math.round(vortexTarget)-1);
 if(e.key==='Home')next=0;if(e.key==='End')next=vortexMax;
 if(next!==null){e.preventDefault();travelTo(next);vortexProgress.children[next].focus({preventScroll:true});}
});
function clearVortexHover(){
 vortexHover=-1;vortexTooltip.hidden=true;wake();
}
for(const c of vortexCards){
 const n=c.n;
 // The second turn of the spiral is a dimmer view of the same work.
 // Its small visible surface should open that work too.
 const echo=document.createElement('div');
 echo.className='vortex-reflection';echo.hidden=true;echo.setAttribute('aria-hidden','true');
 vortexHit.append(echo);c.echo=echo;
 function enter(e){
  if(e.pointerType==='touch'||vortexSelected||!vortexAvailable)return;
  vortexHover=c.i;vortexTooltip.textContent=workTitle(c.key);
  vortexTooltip.style.setProperty('--hover-ink',VORTEX_CARD_DESIGNS[c.key].rim);
  vortexTooltip.hidden=false;wake();
 }
 echo.addEventListener('pointerenter',enter);
 echo.addEventListener('pointerleave',clearVortexHover);
 echo.addEventListener('click',()=>openProject(c.key,n,c.echoMesh));
 n.addEventListener('pointerenter',enter);
 n.addEventListener('pointerleave',clearVortexHover);
 n.addEventListener('focus',()=>{if(n.matches(':focus-visible')){vortexHover=c.i;wake();}});
 n.addEventListener('blur',clearVortexHover);
 n.addEventListener('click',()=>openProject(c.key,n));
 n.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(c.key,n);}
 });
}
vortexLayer.addEventListener('pointermove',e=>{
 if(vortexTooltip.hidden)return;
 const r=vortexStage.getBoundingClientRect();
 vortexTooltip.style.left=Math.max(10,Math.min(r.width-vortexTooltip.offsetWidth-10,e.clientX-r.left+12))+'px';
 vortexTooltip.style.top=Math.min(r.height-40,e.clientY-r.top+15)+'px';
});
function handleGlobePointer(){/* The gallery uses the same mouse coordinates as the hero. */}
function showFlatVortexCards(){
 vortexAvailable=false;
 vortexLayer.classList.add('vortex-flat');
 vortexStage.closest('.work').classList.add('vortex-fallback');
 for(const c of vortexCards){
  c.echo.hidden=true;
  c.n.hidden=false;c.n.removeAttribute('style');c.n.tabIndex=0;
  if(c.face){c.n.append(c.face);c.img.hidden=true;}
 }
 wake();
}
function useCanvasGallery(){
 const replacement=vortexSurface.cloneNode(false);
 vortexSurface.replaceWith(replacement);
 vortexSurface=replacement;
 vortexPainter=makeVortexPainter(replacement,true);
 vortexAvailable=true;
 wake();
}
if(!reduced){
 vortexLight.append(makeVortexLight());
 try{vortexPainter=makeVortexPainter(vortexSurface,location.protocol==='file:');vortexAvailable=true;}
 catch{useCanvasGallery();}
}
for(const c of vortexCards){
 const prepare=()=>{
  if(!c.img.naturalWidth||c.face)return;
  c.face=composeVortexCard(c.img,c.key);c.face.setAttribute('aria-hidden','true');
  if(!vortexAvailable){c.n.append(c.face);c.img.hidden=true;}
  wake();
 };
 if(c.img.complete)prepare();else c.img.addEventListener('load',prepare,{once:true});
}
if(!vortexAvailable)showFlatVortexCards();
vortexSurface.addEventListener('webglcontextlost',useCanvasGallery,{once:true});
function updateVortexInfo(index){
 if(index===vortexIndexActive)return;
 const key=vortexKeys[index],name=workTitle(key),design=cardDesign(key);
 const title=vortexMeta.querySelector('h2');
 const advance=index>vortexIndexActive,initial=vortexIndexActive<0;
 vortexIndexActive=index;
 title.textContent=name;title.classList.toggle('long-work',name.length>15);
 vortexMeta.querySelector('.vortex-kind').textContent=design.tag;
 vortexMeta.querySelector('.vortex-counter').innerHTML='<b>'+vortexNumber(index+1)+'</b> / '+vortexNumber(vortexKeys.length);
 vortexLayer.style.setProperty('--work-accent',design.rim);
 vortexProgress.style.setProperty('--read',((index+1)/vortexKeys.length*100)+'%');
 vortexLayer.querySelector('.vortex-live').textContent=(index+1)+localize(' of ',' из ')+vortexKeys.length+': '+name;
 [...vortexProgress.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));
 if(!initial&&!reduced){
  for(const part of [title,vortexMeta.querySelector('.vortex-kind')]){
   part.getAnimations().forEach(a=>a.cancel());
   part.animate([{opacity:0,transform:'translateY('+(advance?'16':'-16')+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'cubic-bezier(.2,.8,.3,1)'});
  }
 }
}
function paintVortex(dt){
 const w=vortexStage.clientWidth,h=vortexStage.clientHeight;
 if(!w||!h)return;
 const ratio=Math.min(devicePixelRatio||1,2);
 if(vortexSurface.width!==Math.round(w*ratio)||vortexSurface.height!==Math.round(h*ratio)){
  vortexSurface.width=Math.round(w*ratio);vortexSurface.height=Math.round(h*ratio);
 }
 vortexPainter.clear(w,h);
 const pocket=1-smooth(.70,1.48,w/h);
 vortexLight.style.setProperty('--glow-size',Math.min(h*1.70,w*2.3)+'px');
 vortexLight.style.left=((.505+vortexPX*.041)*100)+'%';
 vortexLight.style.top=((.556-.024*pocket+vortexPY*.042)*100)+'%';
 vortexLight.style.setProperty('--vortex-turn',vortexTravel*11+vortexPX*7+'deg');
 const poses=[];
 for(const c of vortexCards){
  const hover=Number(c.i===vortexHover&&!vortexSelected);
  c.hover+=(hover-c.hover)*(1-Math.exp(-10*dt));
  if(Math.abs(c.hover-hover)>.002)wake();
  let t=c.i-vortexTravel;
  while(t<-.86)t+=vortexKeys.length;
  poses.push({c,t});
  if(t+vortexKeys.length<12.4)poses.push({c,t:t+vortexKeys.length,echo:true});
  else c.echo.hidden=true;
 }
 for(const {c,t,echo} of poses.sort((a,b)=>b.t-a.t)){
  const pose=spiralPose(t,w,h,vortexPX,vortexPY,c.hover);
  const mesh=projectVortexMesh(pose),box=vortexBounds(mesh);
  const target=echo?c.echo:c.n;
  const hidden=pose.alpha<.05||!c.face||box.x+box.w<=0||box.y+box.h<=0||box.x>=w||box.y>=h;
  target.hidden=hidden;
  if(echo)c.echoMesh=mesh;
  else{
   c.bounds=box;c.mesh=mesh;
   c.n.tabIndex=!hidden&&c.i===vortexIndexActive?0:-1;
  }
  if(hidden)continue;
  if(vortexSelected!==c.key){
   try{vortexPainter.paint(c,mesh,pose.alpha)}
   catch(error){
    if(!vortexPainter.invalidate)throw error;
    useCanvasGallery();
    return paintVortex(0);
   }
  }
  Object.assign(target.style,{left:box.x+'px',top:box.y+'px',width:box.w+'px',height:box.h+'px',
    clipPath:cardOutline(mesh,box),zIndex:String(Math.round(100-t*8))});
 }
}
function renderVortex(progress,visible,alpha){
 const now=performance.now(),dt=Math.max(.001,Math.min(.064,(now-vortexLast)/1000));vortexLast=now;
 vortexLayer.style.opacity=vortexAvailable?alpha:1;
 vortexLayer.inert=vortexAvailable&&alpha<.15;
 if(!visible||!vortexAvailable)return;
 vortexTarget=clamp(progress/.88)*vortexMax;
 vortexTravel+=(vortexTarget-vortexTravel)*(1-Math.exp(-6.8*dt));
 const targetX=vortexSelected?0:px,targetY=vortexSelected?0:py;
 vortexPX+=(targetX-vortexPX)*(1-Math.exp(-4.2*dt));vortexPY+=(targetY-vortexPY)*(1-Math.exp(-4.2*dt));
 updateVortexInfo(Math.min(vortexMax,Math.max(0,Math.round(vortexTravel))));
 paintVortex(dt);
 if(Math.abs(vortexTarget-vortexTravel)>.0005||Math.abs(targetX-vortexPX)+Math.abs(targetY-vortexPY)>.0005)wake();
}
function updateGallery(progress){
 const rect=document.querySelector('#work').getBoundingClientRect();
 const visible=rect.top<innerHeight&&rect.bottom>0,centered=rect.top<=2&&rect.bottom>=innerHeight-2;
 document.body.classList.toggle('vortex-visible',centered&&!document.body.classList.contains('contact-open'));
 const arrival=smooth(.08,.95,(innerHeight-rect.top)/innerHeight),departure=1-smooth(.94,1,progress);
 vortexLayer.classList.toggle('entering',visible&&rect.top>0&&vortexAvailable);
 if(visible&&rect.top>0)vortexLayer.style.setProperty('--entry-fade',Math.min(rect.top*.66,innerHeight*.28)+'px');
 renderVortex(progress,visible,arrival*departure);
}

// Silhouette aperture + projected light + radial God Rays, following the reference.
const fluidSurface=document.createElement('canvas');fluidSurface.setAttribute('aria-hidden','true');fluidSurface.className='emblem-rays';
Object.assign(fluidSurface.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
const atmosphere=document.querySelector('#atmosphere');
fluidSurface.hidden=true;
atmosphere.append(fluidSurface);
function pinkFallback(){
 atmosphere.style.setProperty('--ray-x',50+px*12+'%');
 atmosphere.style.setProperty('--ray-y',50+py*12+'%');
 atmosphere.style.setProperty('--ray-angle',(px*24+py*12+scrollY*.06)+'deg');
}
let fluidRender=pinkFallback,fluidTargetAngle=0,fluidAngle=0,fluidPX=0,fluidPY=0;
function disableRays(){
 fluidSurface.hidden=true;
 fluidRender=pinkFallback;
 pinkFallback();
}
fluidSurface.addEventListener('webglcontextlost',disableRays);
const fluidGL=fluidSurface.getContext('webgl',{alpha:true,antialias:false,powerPreference:'low-power'});
if(fluidGL){
 const gl=fluidGL,vertex='attribute vec2 position;varying vec2 vUv;void main(){vUv=position*.5+.5;gl_Position=vec4(position,0.,1.);}';
 const aperture=`precision highp float;varying vec2 vUv;uniform sampler2D shape;uniform float aspect;uniform vec3 camera;uniform float turn;
 mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
 float emblem(vec2 p,float size){vec2 t=rot(turn)*p/size+.5;if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)return 0.;return texture2D(shape,vec2(t.x,1.-t.y)).a;}
 void main(){vec3 f=normalize(-camera),right=normalize(cross(f,vec3(0.,1.,0.))),up=cross(right,f);vec2 xy=(vUv*2.-1.)*vec2(aspect,1.)*.3152988;vec3 ray=normalize(f+right*xy.x+up*xy.y);
 vec3 hit=camera+ray*((6.-camera.z)/ray.z);float shadow=emblem(hit.xy,1.25);vec3 lightHit=camera+ray*((-100.-camera.z)/ray.z);float lamp=emblem(lightHit.xy,20.);float light=lamp*(1.-shadow)*.267;gl_FragColor=vec4(light,shadow,0.,1.);}`;
 const rays=`precision highp float;varying vec2 vUv;uniform sampler2D source;uniform vec2 lightPosition;uniform vec2 texel;
 void main(){vec2 stepUV=(lightPosition-vUv)/80.;vec2 p=vUv;float sum=texture2D(source,p).r;for(int i=0;i<80;i++){p+=stepUV;float sampleLight=texture2D(source,p).r;sum+=sampleLight*.3;}gl_FragColor=vec4(vec3(clamp(sum*.6,0.,.95)),1.);}`;
 const blur=`precision highp float;varying vec2 vUv;uniform sampler2D source;uniform vec2 texel;void main(){gl_FragColor=(texture2D(source,vUv+texel)+texture2D(source,vUv-texel)+texture2D(source,vUv+vec2(texel.x,-texel.y))+texture2D(source,vUv+vec2(-texel.x,texel.y)))*.25;}`;
 const composite=`precision highp float;varying vec2 vUv;uniform sampler2D source;uniform sampler2D apertureMap;uniform vec2 texel;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){float light=texture2D(source,vUv).r*.2;
 light+=(texture2D(source,vUv+vec2(texel.x,0.)).r+texture2D(source,vUv-vec2(texel.x,0.)).r+texture2D(source,vUv+vec2(0.,texel.y)).r+texture2D(source,vUv-vec2(0.,texel.y)).r)*.12;
 light+=(texture2D(source,vUv+texel).r+texture2D(source,vUv-texel).r+texture2D(source,vUv+vec2(texel.x,-texel.y)).r+texture2D(source,vUv+vec2(-texel.x,texel.y)).r)*.08;
 float silhouette=texture2D(apertureMap,vUv).g;float opacity=clamp(light*.72+silhouette*.12,0.,.72);
 vec3 base=vec3(.752941,.431373,.517647),emission=vec3(.67,.28,.405);vec3 color=mix(base,emission,opacity);color+=(hash(gl_FragCoord.xy)-.5)*.012;gl_FragColor=vec4(color,1.);}`;
 function compile(type,source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
 function program(fragment){const p=gl.createProgram();gl.attachShader(p,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p}
 try{
  const programs=[program(aperture),program(rays),program(composite),program(blur)],buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  function texture(){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
  const mask=texture(),targets=[texture(),texture(),texture(),texture()],frames=[gl.createFramebuffer(),gl.createFramebuffer(),gl.createFramebuffer(),gl.createFramebuffer()];let ready=false,renderW=0,renderH=0,orbitX=0,orbitY=0,angleScroll=0,lastTime=performance.now();
  const maskImage=new Image();
  maskImage.onerror=disableRays;
  maskImage.onload=()=>{
   try{
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,mask);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,maskImage);
    if(gl.getError()!==gl.NO_ERROR)return disableRays();
    ready=true;wake();
   }catch{disableRays()}
  };
  maskImage.src='assets/ee030221d397.png';
  function activate(p){gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const a=gl.getAttribLocation(p,'position');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)}
  function bind(p,name,t,unit){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(gl.getUniformLocation(p,name),unit)}
  function two(p,name,x,y){gl.uniform2f(gl.getUniformLocation(p,name),x,y)}
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const n=Math.hypot(...a);return a.map(v=>v/n)};
  const renderRays=()=>{
   if(!ready)return;const now=performance.now(),dt=Math.min(.05,(now-lastTime)/1000);lastTime=now;const damping=1-Math.pow(1-.09,dt*60);
   const tx=reduced?0:px*2*Math.PI*.1*.15,ty=reduced?0:py*2*Math.PI*.1*.15;
   orbitX+=(tx-orbitX)*damping;orbitY+=(ty-orbitY)*damping;fluidPX=px;fluidPY=py;
   const targetTurn=reduced?0:5*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);angleScroll+=(targetTurn-angleScroll)*damping;
   const w=Math.max(1,Math.round(innerWidth*Math.min(1,600/innerHeight))),h=Math.max(1,Math.round(innerHeight*Math.min(1,600/innerHeight)));
   if(w!==renderW||h!==renderH){renderW=w;renderH=h;fluidSurface.width=w;fluidSurface.height=h;targets.forEach((t,i)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,frames[i]);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0)})}
   gl.viewport(0,0,w,h);const cam=[Math.sin(orbitX)*Math.cos(orbitY)*14,-Math.sin(orbitY)*14,Math.cos(orbitX)*Math.cos(orbitY)*14];
   const f=norm(cam.map(v=>-v)),right=norm(cross(f,[0,1,0])),up=cross(right,f),delta=[-cam[0],-cam[1],-100-cam[2]],depth=dot(delta,f);
   const lx=.5+dot(delta,right)/(depth*.3152988*(w/h)*2),ly=.5+dot(delta,up)/(depth*.3152988*2);
   let p=programs[0];activate(p);gl.bindFramebuffer(gl.FRAMEBUFFER,frames[0]);bind(p,'shape',mask,0);gl.uniform1f(gl.getUniformLocation(p,'aspect'),w/h);gl.uniform3f(gl.getUniformLocation(p,'camera'),...cam);gl.uniform1f(gl.getUniformLocation(p,'turn'),angleScroll);gl.drawArrays(gl.TRIANGLES,0,3);
   let previous=0;[0,1,1,2].forEach((kernel,i)=>{const next=i%2===0?2:3;p=programs[3];activate(p);gl.bindFramebuffer(gl.FRAMEBUFFER,frames[next]);bind(p,'source',targets[previous],0);two(p,'texel',(kernel+.5)/w,(kernel+.5)/h);gl.drawArrays(gl.TRIANGLES,0,3);previous=next});
   p=programs[1];activate(p);gl.bindFramebuffer(gl.FRAMEBUFFER,frames[1]);bind(p,'source',targets[3],0);two(p,'lightPosition',lx,ly);two(p,'texel',1.5/w,1.5/h);gl.drawArrays(gl.TRIANGLES,0,3);
   p=programs[2];activate(p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);bind(p,'source',targets[1],0);bind(p,'apertureMap',targets[3],1);two(p,'texel',3/w,3/h);gl.drawArrays(gl.TRIANGLES,0,3);
   if(fluidSurface.hidden){
    const sample=new Uint8Array(4);
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,sample);
    if(sample[0]<120||gl.getError()!==gl.NO_ERROR)return disableRays();
    fluidSurface.hidden=false;
   }
   if(!reduced&&(Math.abs(tx-orbitX)+Math.abs(ty-orbitY)>.0001||Math.abs(targetTurn-angleScroll)>.0001))wake();
  };
  fluidRender=()=>{try{renderRays()}catch{disableRays()}};
 }catch{disableRays()}
}

const aboutSection=document.querySelector('#about');
const aboutDarkLayer=document.createElement('div');
Object.assign(aboutDarkLayer.style,{position:'absolute',inset:'0',pointerEvents:'none',background:'linear-gradient(180deg,#000 0%,#080305 40%,#000 100%)',opacity:'0'});
document.querySelector('#atmosphere').append(aboutDarkLayer);
let aboutDarkProgress=0;
function updateAboutTone(){
 const progress=smooth(.08,.96,scrollY/Math.max(1,hero.offsetHeight));
 aboutDarkProgress=progress;aboutDarkLayer.style.background='#000';aboutDarkLayer.style.opacity=progress;
 document.body.classList.toggle('gallery-dark',progress>.3);
 const ink=Math.round(8+237*smooth(.12,.62,progress));hero.querySelector('h1').style.color='rgb('+ink+','+ink+','+ink+')';
 document.querySelector('#contact').style.background='#000';
}
const flipCard=document.querySelector('.about-flip-card');
function labelPortrait(){
 const flipped=flipCard.classList.contains('is-flipped');
 flipCard.setAttribute('aria-pressed',String(flipped));
 flipCard.setAttribute('aria-label',flipped?localize('Show childhood photo','Показать детское фото'):localize('Show character illustration','Показать рисунок'));
}
flipCard.addEventListener('click',()=>{
 flipCard.classList.toggle('is-flipped');
 labelPortrait();
});
// Measure the stationary button. Its inner wrapper tilts independently of the flip.
function enablePortraitTilt(card){
 const surface=card.querySelector('.about-card-tilt');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,last=0,x=0,y=0,light=0,tx=0,ty=0,active=0;
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
 function draw(now){
  frame=0;
  const dt=last?Math.min(64,now-last):16;
  last=now;
  const mix=motion.matches?1:1-Math.exp(-dt/(active?68:104));
  x+=(tx-x)*mix;y+=(ty-y)*mix;light+=(active-light)*mix;
  if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(active-light)>.001)queue();
  else{x=tx;y=ty;light=active;last=0}
  surface.style.transform=light?
   'translateZ('+light*16+'px) rotateX('+(-5*y)+'deg) rotateY('+(7*x)+'deg) rotateZ('+x+'deg)':'';
  surface.style.setProperty('--light',light.toFixed(3));
  surface.style.setProperty('--lx',(50+x*46)+'%');
  surface.style.setProperty('--ly',(50+y*46)+'%');
  surface.style.setProperty('--band',(50+x*33+y*16)+'%');
 }
 function reset(){if(active||frame){active=tx=ty=0;queue()}}
 function track(e){
  if(e.pointerType==='touch'||motion.matches)return reset();
  const rect=card.getBoundingClientRect();
  tx=clamp((e.clientX-rect.left)/rect.width)*2-1;
  ty=clamp((e.clientY-rect.top)/rect.height)*2-1;
  active=1;queue();
 }
 card.addEventListener('pointerenter',track);
 card.addEventListener('pointermove',track);
 card.addEventListener('pointerleave',reset);
 card.addEventListener('pointercancel',reset);
 window.addEventListener('blur',reset);
 window.addEventListener('scroll',reset,{passive:true});
 motion.addEventListener('change',reset);
}
enablePortraitTilt(flipCard);
const heartCanvas=document.createElement('canvas');heartCanvas.className='about-hearts';heartCanvas.setAttribute('aria-hidden','true');aboutSection.prepend(heartCanvas);
const heartCtx=heartCanvas.getContext('2d');const heartCells=new Map();
let heartFrame=0,heartLast=null,heartRatio=1;
function sizeHearts(){
 const r=aboutSection.getBoundingClientRect();heartRatio=Math.min(devicePixelRatio||1,2);
 heartCanvas.width=Math.round(r.width*heartRatio);heartCanvas.height=Math.round(r.height*heartRatio);
}
function heartPath(ctx,x,y,size){
 ctx.beginPath();ctx.moveTo(x,y+size*.27);ctx.bezierCurveTo(x-size*.8,y-size*.25,x-size*.55,y-size*.75,x,y-size*.37);ctx.bezierCurveTo(x+size*.55,y-size*.75,x+size*.8,y-size*.25,x,y+size*.27);ctx.fill();
}
function renderHearts(now){
 heartFrame=0;heartCtx.setTransform(heartRatio,0,0,heartRatio,0,0);heartCtx.clearRect(0,0,heartCanvas.width/heartRatio,heartCanvas.height/heartRatio);
 for(const [key,c] of heartCells){const age=now-c.time;if(age>4200){heartCells.delete(key);continue}const fade=age<1300?1:Math.max(0,1-(age-1300)/2900);heartCtx.globalAlpha=fade*fade*c.strength;heartCtx.fillStyle='#C06E84';heartPath(heartCtx,c.x,c.y,8.5);}
 heartCtx.globalAlpha=1;if(heartCells.size)heartFrame=requestAnimationFrame(renderHearts);
}
function stampHearts(x,y,now){
 const grid=19,gx=Math.round(x/grid),gy=Math.round(y/grid);
 for(let offset=-1;offset<=1;offset++){
  const key=(gx+offset)+','+gy;heartCells.set(key,{x:(gx+offset)*grid,y:gy*grid,time:now,strength:offset===0?.78:.52});
 }
}
aboutSection.addEventListener('pointermove',event=>{
 if(reduced||event.pointerType==='touch')return;
 const r=aboutSection.getBoundingClientRect(),x=event.clientX-r.left,y=event.clientY-r.top,now=performance.now();
 if(heartLast){const distance=Math.hypot(x-heartLast.x,y-heartLast.y),steps=Math.min(80,Math.ceil(distance/9));for(let i=1;i<=steps;i++)stampHearts(heartLast.x+(x-heartLast.x)*i/steps,heartLast.y+(y-heartLast.y)*i/steps,now);}
 else stampHearts(x,y,now);
 heartLast={x,y};if(!heartFrame)heartFrame=requestAnimationFrame(renderHearts);
});
aboutSection.addEventListener('pointerleave',()=>{heartLast=null});
window.addEventListener('resize',sizeHearts);window.addEventListener('scroll',()=>{heartLast=null},{passive:true});sizeHearts();

const projectDialog=document.createElement('dialog');
projectDialog.className='project-dialog';
projectDialog.setAttribute('aria-labelledby','project-title');
projectDialog.innerHTML=`
 <img class="project-brand" alt="Azaliya">
 <button type="button" class="project-close" aria-label="Close project">×</button>
 <div class="project-scroll">
  <section class="project-main">
   <button type="button" class="project-cover" aria-label="View full artwork"></button>
   <div class="project-copy" aria-live="polite">
    <p class="project-number"></p><h2 id="project-title"></h2>
    <p class="project-kind"></p><p class="project-description"></p>
    <dl class="project-data">
     <div><dt>Artist</dt><dd>Azaliya Yagnyaeva</dd></div>
     <div><dt>Original size</dt><dd class="project-size"></dd></div>
    </dl>
    <div class="project-actions">
     <button type="button" class="project-more"><span></span> <span aria-hidden="true">↘</span></button>
     <button type="button" data-move="-1" aria-label="Previous project">‹</button>
     <button type="button" data-move="1" aria-label="Next project">›</button>
    </div>
   </div>
  </section>
  <section class="project-full"><h2></h2><img class="project-image" alt=""></section>
  <section class="project-process" aria-label="Work process"></section>
  <button type="button" class="project-return">Back to overview ↑</button>
 </div>`;
document.body.append(projectDialog);
const projectPart=name=>projectDialog.querySelector('.project-'+name);
const projectScroll=projectPart('scroll'),projectCover=projectPart('cover');
projectPart('brand').src=document.querySelector('#fixed-nav .brand-logo-dark').src;
let projectTrigger=null,projectClosing=false,projectFrame=0,projectIndex=-1;
const projectSummary={
 room:'A miniature room seen from above. Warm wood, a green rug and a low desk divide the open space into little corners for work and rest.',
 scared:'A small figure stands alone in a beam of blue light. A handwritten title fills the darkness beside her.',
 'right-place':'A little robot crosses an orange canyon. A pool of water at its feet catches a second pair of bright green eyes.',
 'garden-walls':'Two characters meet in a clearing. A strip of daylight cuts through the trees and draws their silhouettes together.',
 lamb:'From a loose line sketch to a finished character, with a sprig of evergreen and a red ornament for the holiday version.',
 ell:'A golden lyre and a sweep of violet hair give Ell her silhouette. Three sketches explore different props and costumes.',
 vink:'A warrior with a forked staff, sweeping horns and ice-blue fur. The sketches explore different weapons and shapes for her armor.'
};
function showProjectContent(index){
 const key=vortexKeys[index],info=DATA.works[key],design=cardDesign(key),card=vortexCards[index],name=workTitle(key);
 projectIndex=index;vortexSelected=key;
 projectDialog.style.setProperty('--project-accent',design.rim);
 projectPart('number').textContent=localize('Project ','Проект ')+vortexNumber(index+1)+' / '+vortexNumber(vortexKeys.length);
 projectDialog.querySelector('#project-title').textContent=name;
 projectPart('kind').textContent=design.tag;
 projectPart('description').textContent=localize(info.description||projectSummary[key]||'',design.description);
 projectPart('size').textContent=info.width+' × '+info.height+localize(' px',' пикс.');
 const src=card.img.src,original=projectPart('image');
 original.src=src;original.alt=name;
 projectPart('full').querySelector('h2').textContent=name;
 const face=card.face?composeVortexCard(card.img,key,1440):card.img.cloneNode();
 face.setAttribute('aria-hidden','true');
 projectCover.replaceChildren(face);
 const steps=info.process||[],process=projectPart('process');
 process.hidden=!steps.length;process.replaceChildren();
 for(const step of steps){
  const section=document.createElement('section'),heading=document.createElement('h2'),image=new Image();
  section.className='project-step';heading.textContent=localize(step.title,russianSteps[step.key]||step.title);
  image.loading='lazy';image.decoding='async';
  image.src=DATA.assets[step.key];
  image.alt=name+' — '+heading.textContent;
  section.append(heading,image);process.append(section);
 }
 projectPart('more').querySelector('span').textContent=steps.length?localize('Full case study','Этапы работы'):localize('View artwork','Открыть работу');
 projectScroll.scrollTop=0;
 projectDialog.classList.remove('reading-art');
 wake();
}
function stopProjectFlight(){
 cancelAnimationFrame(projectFrame);
 projectDialog.querySelector('.project-flight')?.remove();
 projectCover.style.visibility='';
}
function flyProjectCard(card,reverse=false,from=card.mesh){
 stopProjectFlight();
 if(reduced||!vortexAvailable||!card.face||!from||(from===card.mesh&&card.n.hidden)||projectScroll.scrollTop>20)return;
 const base=projectDialog.getBoundingClientRect(),stage=vortexStage.getBoundingClientRect();
 const to=projectCover.getBoundingClientRect();
 if(!to.width||!base.width)return;
 const canvas=document.createElement('canvas'),ratio=Math.min(2,devicePixelRatio||1);
 canvas.className='project-flight';canvas.setAttribute('aria-hidden','true');
 canvas.width=Math.ceil(base.width*ratio);canvas.height=Math.ceil(base.height*ratio);
 const ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);
 projectDialog.append(canvas);projectCover.style.visibility='hidden';
 const duration=reverse?460:775,started=performance.now();
 function frame(now){
  const time=clamp((now-started)/duration);
  const p=reverse?1-time:time;
  const k=smooth(.02,.98,p),arc=Math.sin(k*Math.PI);
  const mesh=from.map(([x,y],i)=>{
   const u=(i>>1)/cardSlices,v=i%2,amount=k-.16*arc*(u-.5);
   const ax=x+stage.left-base.left,ay=y+stage.top-base.top;
   return [ax+(to.left-base.left+u*to.width-ax)*amount+arc*((u-.5)*.087-.042)*to.width,
    ay+(to.top-base.top+v*to.height-ay)*amount+arc*((u-.5)*.16-.11)*to.height];
  });
  ctx.clearRect(0,0,base.width,base.height);
  paintVortexStrips(ctx,card.face,mesh);
  if(time<1)projectFrame=requestAnimationFrame(frame);
  else stopProjectFlight();
 }
 frame(started);
}
function openProject(key,trigger,from){
 const index=vortexKeys.indexOf(key);
 if(index<0||projectDialog.open||projectClosing)return;
 projectTrigger=trigger;clearVortexHover();
 document.body.style.paddingRight=(innerWidth-document.documentElement.clientWidth)+'px';
 document.body.style.overflow='hidden';document.body.classList.add('project-open');
 showProjectContent(index);
 projectDialog.showModal();
 projectScroll.scrollTop=0;
 projectPart('close').focus({preventScroll:true});
 projectDialog.classList.add('is-open');
 flyProjectCard(vortexCards[index],false,from);
}
function closeProject(){
 if(!projectDialog.open||projectClosing)return;
 projectClosing=true;
 const card=vortexCards[projectIndex];
 projectDialog.classList.remove('is-open');
 projectCover.style.transform='';
 flyProjectCard(card,true);
 setTimeout(()=>{
  stopProjectFlight();projectDialog.close();
  document.body.style.overflow='';document.body.style.paddingRight='';
  document.body.classList.remove('project-open');
  vortexSelected=null;projectClosing=false;
  projectTrigger?.focus({preventScroll:true});wake();
 },reduced?0:465);
}
function changeProject(delta){
 if(projectClosing)return;
 stopProjectFlight();
 const index=(projectIndex+delta+vortexKeys.length)%vortexKeys.length;
 const card=vortexCards[index];
 projectTrigger=card.n;
 if(vortexAvailable)travelTo(index,true);
 else card.n.scrollIntoView({block:'center',behavior:'instant'});
 showProjectContent(index);
 if(!reduced){
  projectCover.getAnimations().forEach(a=>a.cancel());
  projectCover.animate([{opacity:0,transform:'translateX('+delta*7+'%) rotateY('+delta*14+'deg)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'});
  projectPart('copy').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'});
 }
}
function goToArtwork(){
 stopProjectFlight();
 projectScroll.scrollTo({top:projectPart('full').getBoundingClientRect().top-projectScroll.getBoundingClientRect().top+projectScroll.scrollTop,behavior:reduced?'instant':'smooth'});
}
projectCover.addEventListener('click',goToArtwork);
projectPart('more').addEventListener('click',goToArtwork);
projectPart('return').addEventListener('click',()=>{projectScroll.scrollTo({top:0,behavior:reduced?'instant':'smooth'});projectPart('more').focus({preventScroll:true});});
projectScroll.addEventListener('scroll',()=>{
 projectDialog.classList.toggle('reading-art',projectScroll.scrollTop>projectScroll.clientHeight*.55);
 if(projectScroll.scrollTop>20)stopProjectFlight();
},{passive:true});
projectDialog.querySelectorAll('[data-move]').forEach(button=>button.addEventListener('click',()=>changeProject(Number(button.dataset.move))));
projectPart('close').addEventListener('click',closeProject);
projectDialog.addEventListener('cancel',e=>{e.preventDefault();closeProject();});
projectDialog.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();changeProject(e.key==='ArrowLeft'?-1:1);}
});
projectDialog.addEventListener('pointermove',e=>{
 if(reduced||projectClosing||e.pointerType==='touch'||projectScroll.scrollTop>20)return;
 const r=projectDialog.getBoundingClientRect();
 const dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;
 projectCover.style.transform='perspective(1400px) rotateX('+(-dy*8)+'deg) rotateY('+dx*12+'deg) rotateZ('+dx*4+'deg)';
});
window.addEventListener('resize',stopProjectFlight);

const contactScreen=document.getElementById('contact');
contactScreen.className='contact-screen';contactScreen.hidden=true;contactScreen.setAttribute('aria-label','Contacts');
const contactIcons={telegram:'<path d="m2 7 10-4-3 10-3-4-4-2Zm4 2 6-6M6 9v3l2-2"/>',instagram:'<rect x="2" y="2" width="10" height="10" rx="2"/><circle cx="7" cy="7" r="2.3"/><path d="M10 4h.1"/>',email:'<rect x="1.5" y="3" width="11" height="8" rx="1"/><path d="m2 4 5 4 5-4"/>',resume:'<path d="M3 1.5h8v11H3zM5 5h4M5 7h4M5 9h3"/>'};
contactIcons.linkedin='<rect x="1.5" y="1.5" width="11" height="11" rx="1"/><path d="M4 6v4M4 3.8v.4M7 10V6m0 1.3c0-1.8 3-1.8 3 0V10"/>';
const contactIcon=name=>'<svg viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.1">'+contactIcons[name]+'</svg>';
contactScreen.innerHTML='<div class="contact-list"><a href="https://t.me/ywshrt" target="_blank" rel="noopener">'+contactIcon('telegram')+'<strong>telegram</strong><span>@ywshrt</span></a><a href="https://www.instagram.com/ywshrt/" target="_blank" rel="noopener">'+contactIcon('instagram')+'<strong>instagram</strong><span>ywshrt</span></a><button type="button" class="contact-email" aria-label="Copy email address">'+contactIcon('email')+'<strong>email</strong><span>azaliaagnaeva@gmail.com<small class="copy-status" role="status" aria-live="polite"></small></span></button><a href="https://www.linkedin.com/in/%D0%B0%D0%B7%D0%B0%D0%BB%D0%B8%D1%8F-%D1%8F%D0%B3%D0%BD%D1%8F%D0%B5%D0%B2%D0%B0-9ba9a435b/" target="_blank" rel="noopener">'+contactIcon('linkedin')+'<strong>linkedin</strong><span>Azaliya Yagnyaeva</span></a><a class="contact-resume" href="resume/Azaliya-Yagnyaeva-Resume.docx" download="Azaliya-Yagnyaeva-Resume.docx">'+contactIcon('resume')+'<strong>resume</strong><span>download</span></a></div>';
let contactReturnHash='#top',contactReturnFocus=null;
function openContacts(trigger){if(!contactScreen.hidden)return;contactReturnHash=location.hash==='#contact'?'#top':location.hash||'#top';contactReturnFocus=trigger;contactScreen.hidden=false;document.body.classList.add('contact-open');document.body.style.overflow='hidden';document.getElementById('fixed-nav').classList.add('dark');document.querySelector('.contact-list a').focus({preventScroll:true});history.pushState(null,'','#contact');}
function closeContacts(restore=false){if(contactScreen.hidden)return;contactScreen.hidden=true;document.body.classList.remove('contact-open');document.body.style.overflow='';if(restore){history.replaceState(null,'',contactReturnHash);contactReturnFocus?.focus({preventScroll:true})}update();}
document.querySelector('#fixed-nav nav a[href="#contact"]').addEventListener('click',event=>{event.preventDefault();openContacts(event.currentTarget)});
document.querySelector('.about-touch a').addEventListener('click',event=>{event.preventDefault();openContacts(event.currentTarget)});
document.getElementById('fixed-nav').addEventListener('click',event=>{const link=event.target.closest('a');if(link&&link.getAttribute('href')!=='#contact')closeContacts();},true);
window.addEventListener('keydown',event=>{if(event.key==='Escape'&&!contactScreen.hidden){event.preventDefault();closeContacts(true)}});
window.addEventListener('popstate',()=>{if(location.hash==='#contact')openContacts();else closeContacts()});

let copyFeedbackTimer;
contactScreen.querySelector('.contact-email').addEventListener('click',async()=>{
 const button=contactScreen.querySelector('.contact-email'),status=button.querySelector('.copy-status');
 try{
  if(navigator.clipboard?.writeText){await navigator.clipboard.writeText('azaliaagnaeva@gmail.com')}
  else{const field=document.createElement('textarea');field.value='azaliaagnaeva@gmail.com';field.style.cssText='position:fixed;opacity:0';document.body.append(field);field.select();const success=document.execCommand('copy');field.remove();button.focus({preventScroll:true});if(!success)throw new Error('Copy unavailable');}
  status.innerHTML='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2h6v7H4zM2 4v7h6" fill="none" stroke="currentColor" stroke-width=".8"/></svg>'+localize('copied','скопировано');button.classList.add('is-copied');
  clearTimeout(copyFeedbackTimer);copyFeedbackTimer=setTimeout(()=>{status.textContent='';button.classList.remove('is-copied')},3000);
 }catch{status.textContent=localize(' — select to copy','Скопируйте адрес вручную');}
});


let cursorReleaseTimer=0,cursorPressedAt=0;
function clearCursorPress(){clearTimeout(cursorReleaseTimer);document.documentElement.classList.remove('cursor-pressed')}
window.addEventListener('pointerdown',event=>{if(event.pointerType==='touch'||event.button!==0)return;clearTimeout(cursorReleaseTimer);cursorPressedAt=performance.now();document.documentElement.classList.add('cursor-pressed')},{capture:true,passive:true});
window.addEventListener('pointerup',()=>{cursorReleaseTimer=setTimeout(clearCursorPress,Math.max(0,130-(performance.now()-cursorPressedAt)))},{capture:true,passive:true});
window.addEventListener('pointercancel',clearCursorPress);window.addEventListener('blur',clearCursorPress);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearCursorPress()});

const heroHeading=document.querySelector('.az-hero h1');
const scrambleMedia=matchMedia('(hover:hover) and (pointer:fine)');
const scrambleMotion=matchMedia('(prefers-reduced-motion:reduce)');
const heroLines=Array.from(heroHeading.children,line=>{
 let original=line.textContent;line.setAttribute('aria-hidden','true');
 const button=document.createElement('button');button.type='button';button.className='hero-scramble';button.setAttribute('aria-label',original);button.textContent=original;line.replaceChildren(button);line.removeAttribute('aria-hidden');
 const visual=document.createElement('span');visual.setAttribute('aria-hidden','true');visual.textContent=original;button.replaceChildren(visual);
 let frame=0,start=0,lastStep=-1,symbols='';
 function reset(){cancelAnimationFrame(frame);frame=0;visual.textContent=original;lastStep=-1;button.classList.remove('is-scrambling')}
 function animate(now){const elapsed=now-start,step=Math.floor(elapsed/38);if(elapsed>=850){reset();return}if(step!==lastStep){lastStep=step;const resolved=Math.max(0,(elapsed-180)/650)*original.length;visual.textContent=Array.from(original,(char,i)=>char===' '||char==='&'?char:i<resolved?char:symbols[Math.floor(Math.random()*symbols.length)]).join('')}frame=requestAnimationFrame(animate)}
 function run(){if(scrambleMotion.matches)return;reset();start=performance.now();button.classList.add('is-scrambling');frame=requestAnimationFrame(animate)}
 button.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch'&&scrambleMedia.matches)run()});button.addEventListener('pointerleave',reset);button.addEventListener('focus',run);button.addEventListener('blur',reset);button.addEventListener('click',()=>{if(scrambleMedia.matches)run()});scrambleMotion.addEventListener('change',reset);scrambleMedia.addEventListener('change',reset);
 return text=>{
  original=text;
  symbols=localize('ABCDEFGHIJKLMNOPQRSTUVWXYZ','АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ')+'0123456789!<>/[]{}—_';
  button.setAttribute('aria-label',original);
  reset();
 };
});
// Fit the longer Russian headline and devices with a wider fallback font.
function fitHeroType(){
 heroHeading.style.fontSize='';
 const max=document.documentElement.clientWidth*.98;
 const width=Math.max(...Array.from(heroHeading.querySelectorAll('button'),b=>b.offsetWidth));
 if(width>max&&max>0)heroHeading.style.fontSize=(parseFloat(getComputedStyle(heroHeading).fontSize)*max/width)+'px';
}
window.addEventListener('resize',fitHeroType);
document.fonts?.ready.then(fitHeroType);

// Match the line weight and loose hand lettering of the original English links.
const russianNav=[
 ['работы',74,'M2 6L1 19M2 10Q9 2 11 8Q12 13 2 14 M23 7C18 3 11 12 15 14Q18 16 23 8L24 14 M36 1Q35 3 29 4C26 5 25 17 33 14C42 10 33 4 28 10 M46 6C39 5 36 15 44 14C52 14 52 5 46 6 M52 7L62 6M57 7L56 14 M64 6L64 14C76 14 68 8 64 10M73 6L73 14'],
 ['обо мне',76,'M7 6C1 5 -2 14 5 14C12 15 13 5 7 6 M22 1Q20 3 15 4C12 5 11 17 19 14C27 10 19 4 14 10 M31 6C24 6 22 15 30 14C36 14 38 5 31 6 M42 14L44 6L48 12L53 6L54 14 M57 6L57 14M57 11L64 9M65 6L65 14 M68 11Q79 8 74 6C68 4 64 18 75 13'],
 ['контакты',96,'M2 6L1 14M10 5L2 10L10 14 M18 6C12 5 9 14 16 14C23 15 24 5 18 6 M25 6L25 14M25 11L33 9M34 6L34 14 M36 7L46 6M41 7L40 14 M57 7C52 3 45 13 49 14Q52 16 57 8L58 14 M62 6L61 14M70 5L62 10L70 14 M72 7L82 6M77 7L76 14 M85 6L85 14C97 14 90 8 85 10M95 6L95 14']
];
const navLinks=[...document.querySelectorAll('#fixed-nav .nav-link')];
navLinks.forEach((link,i)=>{
 const [,w,path]=russianNav[i];
 link.insertAdjacentHTML('beforeend','<svg class="nav-cyrillic" aria-hidden="true" viewBox="0 0 '+w+' 20" width="'+w+'" height="20" stroke="currentColor" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">'+
  '<path d="'+path+'"/><g class="nav-circle" stroke-width="1.1"><path d="M'+(w*.55)+' -3 C -26 -3 -24 24 '+(w*.55)+' 22 S '+(w+16)+' -4 '+(w*.64)+' -4"/>'+
  '<path class="nav-rays" d="M-14 6l-13 -4M-14 11h-11M'+(w+12)+' 11h14m-14 4 11 3"/></g></svg>');
});
document.querySelector('.about-info h2').insertAdjacentHTML('beforeend',
 '<svg class="about-cyrillic" aria-hidden="true" viewBox="0 0 313 64" fill="none" stroke="currentColor" stroke-width="5.1" stroke-linecap="round" stroke-linejoin="round">'+
 '<path d="M25 13C5 13 -1 53 20 51C43 48 49 9 25 13 M83 9L52 14L56 48C108 43 91 19 55 32 M114 10C96 9 88 48 109 45C131 43 136 7 114 10 M151 43L157 9Q166 13 173 26L188 7L192 41 M207 10L210 41M209 27L237 19M237 6L241 39 M285 4L253 11L257 39L300 26M256 24L279 15"/></svg>');

const picker=document.querySelector('#fixed-nav .language');
const languageButton=picker.querySelector('#language-button');
const options=picker.querySelector('#language-options');
const choices=[...options.querySelectorAll('button')];
function renderLanguage(redraw){
 const ru=language==='ru';
 document.documentElement.lang=language;
 const name=localize('Azaliya Yagnyaeva','Азалия Ягняева');
 const heading=localize(['CONCEPT ARTIST &','2D ANIMATOR'],['КОНЦЕПТ-ХУДОЖНИК И','2D-АНИМАТОР']);
 document.title=localize('Azaliya — Concept Artist & 2D Animator','Азалия — концепт-художник и 2D-аниматор');
 document.querySelector('meta[name="description"]').content=localize('Azaliya — concept artist and 2D animator. Works and contact.','Азалия — концепт-художник и 2D-аниматор. Работы и контакты.');
 const label=(selector,en,translated)=>document.querySelector(selector).setAttribute('aria-label',localize(en,translated));
 const text=(selector,en,translated)=>document.querySelector(selector).textContent=localize(en,translated);
 languageButton.textContent=language.toUpperCase();
 languageButton.setAttribute('aria-label',localize('Language, EN','Язык, RU'));
 options.setAttribute('aria-label',localize('Language','Язык'));
 choices.forEach(b=>b.setAttribute('aria-pressed',String(b.lang===language)));
 label('#fixed-nav nav','Main navigation','Навигация');
 label('.az-logo','Azaliya — home','Азалия — на главную');
 navLinks.forEach((link,i)=>link.setAttribute('aria-label',localize(link.querySelector('.nav-word').textContent,russianNav[i][0])));
 heroHeading.setAttribute('aria-label',heading.join(' '));
 heroLines.forEach((setText,i)=>setText(heading[i]));
 fitHeroType();

 labelPortrait();
 document.querySelector('.about-card-front').alt=localize('Azaliya as a child in a green coat','Азалия в детстве в зелёной куртке');
 document.querySelector('.about-card-back').alt=localize('Azaliya’s red character illustration on a white background','Рисунок Азалии красным цветом на белом фоне');
 label('.about-info h2','About me','Обо мне');
 document.querySelector('.about-name').textContent=name;
 document.querySelector('.about-bio p:last-child').lastChild.textContent=localize('Tashkent, Uzbekistan','Ташкент, Узбекистан');
 text('.about-education h3','Education','Образование');
 document.querySelector('.about-education p').innerHTML=localize('Multimedia and Game Content,<br>Bucheon University','Мультимедиа и игровой контент,<br>Университет Пучон');
 text('.about-work h3','Work','Опыт работы');
 text('.about-work span','2026–now','2026 — н. в.');
 document.querySelector('.about-work p').firstChild.textContent=localize('frontend developer','фронтенд-разработчик');
 text('.about-skills h3','Skills','Навыки');
 text('.about-touch a','get in touch','связаться со мной');
 document.querySelectorAll('.social-mark').forEach((a,i)=>{
  const network=['Instagram','Telegram','LinkedIn','Email'][i];
  a.setAttribute('aria-label',localize(network+' Azaliya',i===3?'Написать Азалии':network+' Азалии'));
 });
 label('#contact','Contact','Контакты');
 label('.contact-email','Copy email address','Скопировать адрес электронной почты');
 text('.contact-email strong','email','почта');
 text('.contact-resume strong','resume','резюме');
 text('.contact-resume span','download','скачать');
 document.querySelector('.contact-list a[href*="linkedin"] span').textContent=name;
 contactScreen.querySelector('.copy-status').textContent='';
 contactScreen.querySelector('.contact-email').classList.remove('is-copied');

 label('#work','Works','Работы');
 label('.vortex-progress','Choose artwork','Выбор работы');
 text('.vortex-hint','Scroll to travel · Click a card to open','Листайте, чтобы выбрать работу · Нажмите, чтобы открыть');
 label('.project-close','Close project','Закрыть проект');
 label('.project-cover','View full artwork','Посмотреть работу целиком');
 label('.project-process','Work process','Процесс работы');
 label('.project-actions [data-move="-1"]','Previous project','Предыдущий проект');
 label('.project-actions [data-move="1"]','Next project','Следующий проект');
 text('.project-return','Back to overview ↑','К описанию ↑');
 text('.project-data div:first-child dt','Artist','Автор');
 text('.project-data div:last-child dt','Original size','Размер оригинала');
 document.querySelector('.project-data dd').textContent=name;
 for(const c of vortexCards){
  const title=workTitle(c.key),tick=vortexProgress.children[c.i];
  c.n.setAttribute('aria-label',localize('Open ','Открыть работу «')+title+(ru?'»':''));
  c.img.alt=title;
  tick.setAttribute('aria-label',localize('Go to ','Перейти к работе «')+title+(ru?'»':''));
  tick.dataset.title=title;
  if(redraw&&c.face){
   const next=composeVortexCard(c.img,c.key);
   next.setAttribute('aria-hidden','true');
   if(c.face.parentNode)c.face.replaceWith(next);
   vortexPainter?.invalidate?.(c);
   c.face=next;
  }
 }
 if(vortexIndexActive>=0){
  const index=vortexIndexActive;
  vortexIndexActive=-1;
  updateVortexInfo(index);
 }
 clearVortexHover();
 sizeHearts();
}
function setPicker(open,focus=false){
 options.hidden=!open;
 languageButton.setAttribute('aria-expanded',String(open));
 if(focus)(open?choices.find(option=>option.lang===language):languageButton).focus({preventScroll:true});
}
languageButton.addEventListener('click',e=>setPicker(options.hidden,e.detail===0));
options.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 if(button.lang!==language){
  language=button.lang;
  renderLanguage(true);
  try{localStorage.setItem('azaliya.language',language)}catch{}
 }
 setPicker(false,true);
});
picker.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!options.hidden){
  e.preventDefault();e.stopPropagation();setPicker(false,true);
 }else if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){
  e.preventDefault();
  if(options.hidden)return setPicker(true,true);
  const i=choices.indexOf(e.target);
  choices[e.key==='Home'?0:e.key==='End'?1:i<0?0:1-i].focus();
 }
});
document.addEventListener('pointerdown',e=>{if(!options.hidden&&!picker.contains(e.target))setPicker(false)});
picker.addEventListener('focusout',e=>{if(e.relatedTarget&&!picker.contains(e.relatedTarget))setPicker(false)});
renderLanguage(false);

function fit(){const scale=innerWidth/1440;for(const {canvas,p} of sections){canvas.style.transform='translateX(-50%) '+(p.cls==='hero'?'':'translateY(-50%) ')+'scale('+scale+')';if(p.cls==='work'){const designHeight=innerHeight/scale;canvas.style.height=designHeight+'px';canvas.querySelectorAll('.item').forEach(n=>n.style.top=(Number(n.dataset.baseY)*designHeight/630)+'px');}}update()}
onscroll=()=>{scrollImpulse=Math.max(-1.5,Math.min(1.5,scrollImpulse+(scrollY-lastScroll)/110));lastScroll=scrollY;if(!ticking){ticking=true;requestAnimationFrame(update)}};onresize=fit;onpointermove=e=>{const oldX=px,oldY=py;px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;fluidTargetAngle+=(px-oldX)*3+(py-oldY)*2;handleGlobePointer(e);if(!ticking){ticking=true;requestAnimationFrame(update)}};fit();
function goToRevealedWorks(behavior='instant'){
 vortexTravel=vortexTarget=0;
 const work=document.getElementById('work');
 window.scrollTo({top:scrollY+work.getBoundingClientRect().top+(work.offsetHeight-innerHeight)*.001,behavior});
}
document.querySelector('#fixed-nav nav a[href="#work"]').addEventListener('click',event=>{
 event.preventDefault();history.pushState(null,'','#work');goToRevealedWorks();
});
if(location.hash){requestAnimationFrame(()=>{if(location.hash==='#work')goToRevealedWorks();else if(location.hash==='#contact')openContacts();else{const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView({behavior:'instant'});}});}
