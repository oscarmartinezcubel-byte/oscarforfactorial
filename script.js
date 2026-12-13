'use strict';

// Calculate the complete history once. Seeking to any scene is just a lookup.
function progression(entries, attributes) {
  let prev = attributes.map(() => ({xp: 0, drive: 0}));
  return entries.map(entry => {
    prev = attributes.map(({id}, i) => {
      const xp = prev[i].xp + (entry.gain[id] || 0);
      const drive = prev[i].drive + (entry.drive?.[id] || 0);
      if (xp + drive > 4 || xp < 0 || !Number.isInteger(2 * xp))
        throw new Error('Invalid skill total in ' + entry.environment);
      return {xp, drive};
    });
    return prev;
  });
}
const profiles = progression(scenes, skills);

(() => {
  const $ = sel => document.querySelector(sel);
  const el = {app: $('#app'), back: $('#back'), beats: $('#beats'), opening: $('#opening'),
    journey: $('#journey'), scene: $('#scene'), counter: $('#counter'), progress: $('#progress'),
    advance: $('#advance'), skills: $('#skills'), legend: $('#legend'), tip: $('#tooltip')};
  const pad = n => String(n).padStart(2,'0');
  const encode = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg>';
  const lightning = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14 2 4 14h7l-1 8 10-12h-7z"/></svg>';
  const info = '<svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 6v.4"/></svg>';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const last = scenes.length-1;
  let current = -1;
  let activeTip = null;

  // Pixel glyphs keep the buttons crisp without a third-party typeface.
  const glyphs={
    A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',E:'1f10101e10101f',
    K:'11121418141211',L:'1010101010101f',N:'11191915131311',P:'1e11111e101010',
    R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',X:'11110a040a1111',
    Y:'11110a04040404', '>':'10181c1e1c1810','<':'0103070f070301'
  };
  function keycap(button,word) {
    const label=word==='Back'?'< BACK':word==='Replay'?'REPLAY':word.toUpperCase()+' >';
    let d='';
    Array.from(label).forEach((letter,col)=>{
      if(letter===' ')return;
      const bits=glyphs[letter].match(/../g);
      bits.forEach((value,row)=>{
        for(let x=0;x<5;x++)if(parseInt(value,16)&(16>>x))d+='M'+(col*6+x)+' '+row+'h1v1h-1z';
      });
    });
    button.innerHTML=`<span><svg aria-hidden="true" viewBox="0 0 ${label.length*6-1} 7"><path d="${d}" fill="currentColor"/></svg></span>`;
    button.setAttribute('aria-label',word);
  }
  const glyph={
    lacontra:'<path d="M4.5 8h15l1 13h-17l1-13ZM8 10V6a4 4 0 0 1 8 0v4"/>',
    linkedin:'<path stroke="none" fill="currentColor" fill-rule="evenodd" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1.1 7.6v9.2H8V9.6H5.1ZM6.55 5a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3Zm3.65 4.6v9.2h2.87v-4.55c0-1.42.38-2.44 1.82-2.44 1.38 0 1.56 1.1 1.56 2.45v4.54h2.89v-5.22c0-2.6-.61-4.22-3.33-4.22a3.1 3.1 0 0 0-3.04 1.67V9.6H10.2Z"/>',
    cv:'<path d="M5 3a1 1 0 0 1 1-1h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1ZM14 2v6h5"/><path d="M10.8 12H8.3v5h2.5m2-5 1.65 5L16 12" stroke-width="1.45"/>',
    whatsapp:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12 1a10.83 10.83 0 0 0-9.4 16.3L1 23.1l5.96-1.55a10.84 10.84 0 0 0 5.04 1.26A10.91 10.91 0 1 0 12 1Zm0 1.99a8.91 8.91 0 1 1-4.47 16.62l-.35-.21-3.36.89.9-3.29-.23-.37A8.91 8.91 0 0 1 12 2.99Zm-3.49 3.8c.29 0 .45.04.6.43l1.07 2.5c.09.26.07.44-.12.72l-.82 1.03c-.15.17-.16.31-.04.52 1.01 1.73 2.09 2.59 3.88 3.36.23.1.4.11.54-.09l1.17-1.41c.17-.23.37-.27.64-.15l2.51 1.21c.31.15.39.21.39.42 0 .6-.19 1.5-.54 1.89-.46.55-1.49 1.15-2.45 1.15-1.06 0-2.74-.65-4.1-1.47-1.77-1.02-3.42-2.7-4.5-4.43-.7-1.14-1.06-2.06-.83-3.27.15-.78.49-1.44 1.1-2.04.25-.26.56-.37.87-.37Z"/>',
    contact:'<rect x="2" y="4.3" width="20" height="15.4" rx="2.5"/><path d="m3.3 6 8.7 7 8.7-7"/>'
  };
  function link(key,small=false) {
    let [label,url]=links[key];
    if(key==='contact'&&small)label='Email Oscar';
    const blank=!url.startsWith('mailto:')?'target="_blank" rel="noopener noreferrer"':'';
    const icon=glyph[key]?`<svg viewBox="0 0 24 24" aria-hidden="true">${glyph[key]}</svg>`:'';
    const action=key==='contact'&&!small?'Let’s talk by email':label;
    const compact=!small&&['cv','linkedin','whatsapp'].includes(key);
    const attrs=small||compact||key==='contact'?` aria-label="${action}" title="${action}"`:'';
    const end=['newsletter','anza','lacontra'].includes(key)?arrow:'';
    const caption=small?'':compact?'<span>'+label+'</span>':label;
    return `<a class="${key}" href="${url}" ${blank}${attrs}>${icon}${caption}${end}</a>`;
  }
  function bubble(item) {
    let words=encode(item.dialogue);
    for(const text of item.emphasis||[])words=words.replace(encode(text),'<strong>'+encode(text)+'</strong>');
    if(item.focus){
      const phrase=encode(item.focus);
      words=words.replace(phrase,'<mark>'+phrase+'</mark>');
    }
    const parts=words.split('\n\n');
    return `<div class="speech"><p>${parts.join('</p> <p>')}</p>${item.link?link(item.link):''}</div>`;
  }
  function story(item) {
    const env = item.environment;
    if(env==='venture')return `<div class="venture-panel">
      <h2 class="event">${lightning}${item.achievement}</h2>
      <img src="assets/logos/anza30-banner.webp" alt="Anza30">
      <p>Built to back the ambitious.</p>
      <dl>${item.metrics.map(([label,number])=>'<div><dt>'+label+'</dt><dd>'+number+'</dd></div>').join('')}</dl>
      ${link(item.link)}</div>`;
    if(env==='closing')return `<div class="finish"><h2>Ready for the next mission.</h2>${link('job')}
      ${Art.vignette(item)}
      <nav aria-label="Get in touch">${link('contact')+link('cv')+link('linkedin')+link('whatsapp')}</nav></div>`;
    const heading=env==='drive'?
      `<p class="event">${lightning}${item.achievement}</p><h2>Hardworking. Humble. Ambitious.</h2>`:
      `<p class="place">${encode(item.location)}</p><h2>${chapters[item.chapter-1]}.</h2>`;
    return `<div class="narration">${heading}${bubble(item)}</div>${Art.vignette(item)}`;
  }

  // The skill names are also tap targets, including on narrow screens.
  function hideTip() {
    if(!activeTip)return;
    activeTip.setAttribute('aria-expanded','false');
    activeTip.removeAttribute('aria-describedby');
    activeTip=null;
    el.tip.hidden=true;
  }
  function showTip(button,i) {
    hideTip();
    activeTip=button;
    button.setAttribute('aria-expanded','true');
    button.setAttribute('aria-describedby','tooltip');
    el.tip.querySelector('p').textContent=skills[i].explanation;
    el.tip.hidden=false;
    const r=button.getBoundingClientRect(),t=el.tip.getBoundingClientRect();
    el.tip.style.left=Math.max(12,Math.min(innerWidth-t.width-12,r.right-t.width/2))+'px';
    el.tip.style.top=Math.max(8,r.top>t.height+12?r.top-t.height-8:r.bottom+8)+'px';
  }
  function makePanel() {
    el.progress.innerHTML=chapters.map(()=>'<i></i>').join('');
    el.skills.innerHTML=skills.map(({name})=>`<div class="skill">
      <button class="info" type="button" aria-expanded="false">${encode(name)}${info}</button>
      <div class="score"><span class="gain"></span><span class="total"></span></div>
      <div class="bar" aria-hidden="true">${'<i><b></b><em></em></i>'.repeat(4)}</div></div>`).join('');
    return Array.from(el.skills.children,(row,i)=>{
      const button=row.querySelector('button');
      let pinned=false, touched=false;
      button.addEventListener('pointerenter',e=>{
        if(e.pointerType==='mouse'){pinned=false;showTip(button,i);}
      });
      button.addEventListener('pointerleave',e=>{
        if(e.pointerType==='mouse'&&!pinned&&activeTip===button&& !button.matches(':focus-visible'))hideTip();
      });
      button.addEventListener('pointerdown',e=>{touched=e.pointerType!=='mouse';});
      button.addEventListener('focus',()=>{ if(!touched && button.matches(':focus-visible'))showTip(button,i); });
      button.addEventListener('blur',()=>{pinned=false;touched=false;if(activeTip===button)hideTip();});
      button.addEventListener('click',()=>{
        if(activeTip===button && (pinned||touched)) {hideTip();pinned=false;}
        else {showTip(button,i);pinned=true;}
        touched=false;
      });
      return {row,total:row.querySelector('.total'),gain:row.querySelector('.gain'),segments:row.querySelectorAll('i')};
    });
  }
  const rows=makePanel();
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.info, #tooltip'))hideTip();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip();});
  // Feedback follows the specific phrase and the midpoint of the new bar segment.
  // Time only controls the artwork. Scores are always the exact saved snapshot.
  const flights = new Set();
  function clearFlights() {
    flights.forEach(node=>{node.getAnimations().forEach(a=>a.cancel());node.remove();});
    flights.clear();
  }
  function sendPoints(index) {
    const mark=el.scene.querySelector('mark');
    if(!mark||motion.matches||!Element.prototype.animate)return;
    const rects=Array.from(mark.getClientRects());
    const from=rects[rects.length-1];
    if(!from)return;
    const x0=from.right-4, y0=from.bottom-1;
    const speech=el.scene.querySelector('.speech').getBoundingClientRect();
    const card=$('aside').getBoundingClientRect();
    const mobile=card.top>=speech.bottom;
    let group=0;
    rows.forEach(({segments},i)=>{
      const {id}=skills[i], points=scenes[index].gain[id]||scenes[index].drive?.[id];
      if(!points)return;
      const value=profiles[index][i].xp+profiles[index][i].drive-points/2;
      const box=segments[Math.floor(value)].getBoundingClientRect();
      const x1=box.left+box.width*(value%1),y1=box.top+box.height/2;
      const a=mobile?speech.right+10:(speech.right+card.left)/2;
      const b=mobile?speech.bottom+12:y0;
      const c=mobile?card.right+12:a;
      const d=y1;
      const frames=Array.from({length:25},(_,frame)=>{
        const t=frame/24,s=1-t;
        const x=s*s*s*x0+3*s*s*t*a+3*s*t*t*c+t*t*t*x1;
        const y=s*s*s*y0+3*s*s*t*b+3*s*t*t*d+t*t*t*y1;
        return {transform:`translate3d(${x}px,${y}px,0) scale(${.75+Math.sin(Math.PI*t)*.38})`,
          opacity:Math.min(1,frame/2,(24-frame)/2)};
      });
      const lag=group++*74;
      for(let k=0;k<3;k++){
        const star=document.createElement('span');
        star.className='particle p'+k;
        star.setAttribute('aria-hidden','true');
        if(scenes[index].drive)star.style.background='var(--gold)';
        document.body.append(star);
        flights.add(star);
        star.animate(frames,{duration:560,delay:170+lag+k*47,easing:'ease-in-out'})
          .finished.then(()=>{star.remove();flights.delete(star);},()=>{});
      }
    });
  }
  function paintScores(index,animate) {
    const entry=scenes[index];
    const boosted=profiles[index].some(s=>s.drive);
    el.legend.classList.toggle('boost',boosted);
    const key=el.legend.lastElementChild;
    key.title=boosted?'Drive to learn':'New points earned in this scene';
    key.querySelector('.long').textContent=boosted?'Drive to learn':'New points';
    key.querySelector('.short').textContent=boosted?'Drive':'New';
    let wave=0;
    rows.forEach(({row,total,gain,segments},i)=>{
      const {xp,drive}=profiles[index][i];
      const id=skills[i].id;
      const delta=entry.gain[id]||entry.drive?.[id]||0;
      const previous=xp-(entry.gain[id]||0);
      row.classList.toggle('driven',!!drive);
      row.classList.toggle('earned',delta>0);
      row.style.setProperty('--arrival',(610+wave*74)+'ms');
      if(delta)wave++;
      total.innerHTML=drive?`${xp}<span class="gold"> +1</span><small> / 4</small>`:`${xp}<small> / 4</small>`;
      total.setAttribute('aria-label',drive?xp+' experience points plus '+drive+' Drive point out of 4':xp+' out of 4');
      gain.innerHTML=delta&&!drive?`<span>+${delta}</span>`:'';
      segments.forEach((s,j)=>{
        const portion=n=>Math.min(1,Math.max(0,n-j));
        const start=portion(previous);
        s.style.setProperty('--fill', portion(xp));
        s.style.setProperty('--start', start);
        s.style.setProperty('--drive',drive&&j===3?1:0);
        s.classList.toggle('fresh',!!delta&&portion(xp)>start);
      });
    });
    // Restart the short highlight even for consecutive gains on the same row.
    if(animate&&entry.focus) {
      void el.skills.offsetWidth;
      el.skills.classList.add('receiving');
      sendPoints(index);
    }
  }

  const lengths=chapters.map((_,i)=>scenes.filter(s=>s.chapter===i+1).length);
  function render(index,initial=false) {
    if(index===current||index<0||index>last)return;
    const entry=scenes[index];
    const forward=!initial&&index===current+1&&!motion.matches;
    const opening=index===0;
    hideTip();
    clearFlights();
    el.skills.classList.remove('receiving');
    el.app.dataset.scene=entry.environment;
    el.app.classList.toggle('step',forward);
    el.opening.hidden=!opening;
    el.journey.hidden=opening;
    el.back.hidden=el.progress.hidden=el.counter.hidden=el.beats.hidden=opening;
    $('.duration').hidden=!opening;
    keycap(el.advance,opening?'Start':index===last?'Replay':'Next');
    if(!opening){
      el.counter.innerHTML=`<span>Chapter </span>${pad(entry.chapter)} / ${pad(chapters.length)}`;
      el.counter.setAttribute('aria-label','Chapter '+entry.chapter+' of '+chapters.length);
      Array.from(el.progress.children).forEach((seg,i)=>{
        seg.classList.toggle('active',i<entry.chapter);
        seg.classList.toggle('now',i===entry.chapter-1);
      });
      el.beats.innerHTML=Array.from({length:lengths[entry.chapter-1]},(_,i)=>
        `<i class="${i===entry.scene-1?'now':i<entry.scene-1?'done':''}"></i>`).join('');
      el.scene.innerHTML=story(entry);
      $('.job')?.setAttribute('title','Read the job description');
    }else{
      el.scene.replaceChildren();
      if(!initial)el.advance.focus({preventScroll:true});
    }
    window.scrollTo(0,0);
    paintScores(index,forward);
    current=index;
    // Keep progress on reload, but keep the URL clean for sharing.
    try {history.replaceState({...history.state,oscarScene:index,oscarChapterRevision:6,oscarEnvironment:entry.environment},'');} catch{}
  }
  const next=()=>render(current===last?0:current+1);
  const back=()=>render(current-1);
  el.back.addEventListener('click',back);
  el.advance.addEventListener('click',next);
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented)return;
    const control=e.target.closest('button,a');
    const left=['ArrowLeft','PageUp'].includes(e.key);
    const right=['ArrowRight','PageDown'].includes(e.key);
    const activate=['Enter',' '].includes(e.key);
    if(e.repeat&&(left||right||activate)){e.preventDefault();return;}
    if(left||right||(!control&&activate)){
      e.preventDefault();
      if(left)back();
      else if(current!==last)next();
      else if(activate)render(0);
    }
  });
  $('#contacts').innerHTML=['linkedin','cv','contact'].map(k=>link(k,true)).join('');
  keycap(el.back,'Back');
  $('#intro-art').innerHTML=Art.start();
  for(const name of ['built-in-europe','anza30','anza30-banner']){
    const img=new Image();
    img.src='assets/logos/'+name+'.webp';
  }
  addEventListener('resize',()=>{hideTip();clearFlights()});
  addEventListener('scroll',hideTip,{passive:true});
  motion.addEventListener?.('change',()=>{clearFlights();el.skills.classList.remove('receiving')});
  // Prefer a stable scene name. Earlier versions counted the two merged scenes separately.
  const saved=history.state;
  let restored=saved?.oscarScene;
  if(saved?.oscarEnvironment) {
    restored=scenes.findIndex(s=>s.environment===saved.oscarEnvironment);
  }else if(Number.isInteger(restored)){
    if(!saved.oscarChapterRevision && restored>=22)restored--;
    if((saved.oscarChapterRevision||0)<4 && restored>=6)restored--;
  }
  render(Number.isInteger(restored)&&scenes[restored]?restored:0,true);
})();
