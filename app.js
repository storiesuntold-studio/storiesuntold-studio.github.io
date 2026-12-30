// Demonstration covers, not released games. Replace images, text and href for real works.
const projects = [
  { id:'the-course-game', name:'The Course Game', brief:'Build a timetable. Survive the regulations.', art:'course', href:'games/the-course-game/' }
];
const main = document.getElementById('content');
const frame = (p,kind,extra='') => '<img class="frame '+extra+'" src="assets/covers/'+p.art+'-'+kind+'.webp" alt="'+(extra?'':kind==='main'?p.name+' concept illustration':'Alternative view of '+p.name)+'" width="800" height="500" decoding="async">';
const card = p => '<a class="tile" href="'+p.href+'" aria-label="Open '+p.name+' game"><div class="cover">'+frame(p,'main','frame-main')+ '<div class="reveal" aria-hidden="true">'+frame(p,'alt','frame-alt')+'</div><span class="reveal-shadow" aria-hidden="true"></span><span class="reveal-edge" aria-hidden="true"></span><span class="gloss" aria-hidden="true"></span></div><div class="caption"><h2>'+p.name+'</h2><p>'+p.brief+'</p></div></a>';
function initMotion(){
  if(!matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return;
  for(const tile of main.querySelectorAll('.tile')){
    const cover=tile.querySelector('.cover');
    let raf=0, mouse=null;
    function draw(){
      raf=0;if(!mouse)return;
      const r=cover.getBoundingClientRect();
      const x=Math.max(-1,Math.min(1,(mouse.clientX-r.left)/r.width*2-1));
      const y=Math.max(-1,Math.min(1,(mouse.clientY-r.top)/r.height*2-1));
      cover.style.setProperty('--rx',(-y*3.5).toFixed(2)+'deg');
      cover.style.setProperty('--ry',(x*4.8).toFixed(2)+'deg');
      cover.style.setProperty('--peek',(54-x*19).toFixed(1)+'%');
      cover.style.setProperty('--px',(-x*1.8).toFixed(2)+'%');
      cover.style.setProperty('--py',(-y*1.4).toFixed(2)+'%');
      cover.style.setProperty('--gx',((x+1)*50).toFixed(1)+'%');
      cover.style.setProperty('--gy',((y+1)*50).toFixed(1)+'%');
    }
    cover.addEventListener('pointermove', e=>{mouse=e;if(!raf)raf=requestAnimationFrame(draw)});
    cover.addEventListener('pointerleave',()=>{mouse=null;if(raf)cancelAnimationFrame(raf);raf=0;cover.style.setProperty('--rx','0deg');cover.style.setProperty('--ry','0deg');cover.style.removeProperty('--peek');cover.style.setProperty('--px','0%');cover.style.setProperty('--py','0%')});
  }
}
function route() {
  const value = location.hash.slice(1) || 'home';
  if(value === 'content') return;
  const p = projects.find(x => value === 'project/'+x.id);const about=value==='about';
  main.dataset.view = p ? 'detail' : about ? 'about':'home';
  const nav = document.querySelector('[data-nav="about"]');
  nav.textContent = about ? 'Back' : 'About';
  nav.setAttribute('href', about ? '#home' : '#about');
  if (about) nav.setAttribute('aria-label', 'Back to works');
  else nav.removeAttribute('aria-label');
  if(p) {
    main.innerHTML='<section class="detail"><div class="detail-head"><h1>'+p.name+'</h1><a class="back" href="#home">All works</a></div><p class="single-brief">'+p.brief+' <span>Free browser game.</span></p><div class="detail-frames">'+frame(p,'main')+frame(p,'alt')+'</div></section>';
    document.title=p.name+' · Stories Untold';
  } else if(about) {
    main.innerHTML='<section class="about"><img class="about-mark" src="assets/moon-ink.svg" alt="" width="96" height="96"><h1>Stories Untold</h1><p>Games and experiments by Shijun Zhou.</p></section>';
    document.title='About · Stories Untold';
  } else {
    main.innerHTML='<section class="gallery" aria-label="Works"><h1 class="sr-only">Stories Untold works</h1><div class="grid">'+projects.map(card).join('')+'</div></section>';
    document.title='Stories Untold';initMotion();
  }
  window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',()=>{route();main.focus({preventScroll:true})});
route();
