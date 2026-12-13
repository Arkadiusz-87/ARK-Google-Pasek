'use strict';
const ARKMore=(()=>{
  const googlePaths=[["M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027","#4285F4"],["M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1","#34A853"],["M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782","#FBBC05"],["M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251","#EB4335"]];
  const svgNS='http://www.w3.org/2000/svg';
  function glyph(google){
    const svg=document.createElementNS(svgNS,'svg');
    svg.setAttribute('viewBox',google?'-3 0 262 262':'0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    if(google){
      for(const [d,fill] of googlePaths){
        const path=document.createElementNS(svgNS,'path');
        path.setAttribute('d',d);path.setAttribute('fill',fill);svg.append(path);
      }
    }else{
      for(const y of [5,12,19]) for(const x of [5,12,19]){
        const d=document.createElementNS(svgNS,'circle');
        d.setAttribute('cx',x);d.setAttribute('cy',y);d.setAttribute('r','2');d.setAttribute('fill','currentColor');svg.append(d);
      }
    }
    return svg;
  }
  const cycle=(index,count)=>count?((index%count)+count)%count:0;
  const windowOf=(apps,start,count)=>Array.from({length:Math.min(count,apps.length)},(_,i)=>apps[cycle(start+i,apps.length)]);
  function create(state){
    const {catalog,icon}=ARKGoogle;
    const t=(key,args)=>ARKLang.pick(state.language,key,args);
    const pinned=new Set(state.apps);
    const apps=catalog.filter(app=>!pinned.has(app.id)).map(app=>({...app,name:t(app.name)})).sort((a,b)=>a.name.localeCompare(b.name,state.language));
    const node=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
    const toggle=node('button','more-toggle');
    toggle.type='button';toggle.title=t('Więcej aplikacji');
    toggle.setAttribute('aria-label',t('Więcej aplikacji'));
    toggle.setAttribute('aria-controls','ark-more-apps');
    toggle.setAttribute('aria-expanded','false');
    toggle.append(glyph(state.dotsIcon==='google'));
    const strip=node('section','more-strip');
    strip.id='ark-more-apps';strip.hidden=true;
    strip.setAttribute('lang',state.language);
    strip.setAttribute('aria-label',t('Pozostałe aplikacje Google (A–Z)'));
    const rail=node('div','more-rail');
    const list=node('div','more-list');
    const empty=node('span','more-empty');
    empty.textContent=t('Wszystkie aplikacje z listy są już na górnym pasku.');
    const live=node('span','more-sr');
    live.setAttribute('aria-live','polite');
    const stepWidth=state.layout==='classic'?126:92;
    let start=0, shown=0, touch=null, wheel=0, lastWheel=0;
    function control(text,title,step){
      const b=node('button','more-arrow'); b.type='button';b.textContent=text;
      b.title=t(title);b.setAttribute('aria-label',t(title));
      b.addEventListener('click',()=>shift(step,true));return b;
    }
    const prev=control('‹','Poprzednie aplikacje',-1),next=control('›','Następne aplikacje',1);
    rail.append(prev,list,next); strip.append(rail,empty,live);
    const links=new Map(apps.map(app=>{
      const a=node('a','more-link');
      a.href=app.url; a.title=app.name; a.dataset.app=app.id;
      if(state.newTab){a.target='_blank';a.rel='noopener noreferrer';}
      const label=node('span','more-label');label.textContent=app.name;
      a.append(icon(app),label);return [app.id,a];
    }));
    function render(announce=false){
      if(strip.hidden)return;
      const n=apps.length, width=rail.clientWidth;
      const fit=Math.max(1,Math.floor(width/stepWidth));
      const scrolling=n>fit;
      const available=scrolling?Math.max(1,Math.floor((width-76)/stepWidth)):fit;
      shown=Math.min(n,available);
      prev.hidden=next.hidden=!scrolling;empty.hidden=n!==0;rail.hidden=n===0;
      if(!scrolling)start=0;
      const visible=windowOf(apps,start,shown);
      const old=strip.getRootNode().activeElement;
      const oldId=old?.dataset?.app;
      list.replaceChildren(...visible.map(app=>links.get(app.id)));
      if(oldId){const replacement=visible.find(app=>app.id===oldId)??visible[0];links.get(replacement?.id)?.focus({preventScroll:true});}
      if(announce && visible.length)live.textContent=t('Pierwsza widoczna aplikacja: {app}',{app:visible[0].name});
    }
    function shift(step,announce=false){
      if(strip.hidden || shown>=apps.length)return;
      start=cycle(start+step,apps.length);render(announce);
    }
    function close(refocus=false){
      if(strip.hidden)return;
      strip.hidden=true;toggle.setAttribute('aria-expanded','false');
      if(refocus)toggle.focus({preventScroll:true});
    }
    toggle.addEventListener('click',()=>{
      if(!strip.hidden){close();return;}
      strip.hidden=false;toggle.setAttribute('aria-expanded','true');render();
    });
    function keys(e){
      if(strip.hidden)return;
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true);return;}
      if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
      e.preventDefault();shift(e.key==='ArrowRight'?1:-1,true);
    }
    toggle.addEventListener('keydown',keys);
    strip.addEventListener('keydown',keys);
    list.addEventListener('wheel',e=>{
      if(shown>=apps.length||e.ctrlKey||e.metaKey)return;
      const horizontal=Math.abs(e.deltaX)>=Math.abs(e.deltaY);
      if(!horizontal&&!e.shiftKey)return;
      const d=horizontal?e.deltaX:e.deltaY;if(!d)return;
      e.preventDefault();
      wheel+=d*(e.deltaMode===1?20:e.deltaMode===2?120:1);
      const now=performance.now();
      if(Math.abs(wheel)>=28 && now-lastWheel>=65){shift(Math.sign(wheel));wheel=0;lastWheel=now;}
    },{passive:false});
    list.addEventListener('touchstart',e=>{touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;},{passive:true});
    list.addEventListener('touchend',e=>{
      if(!touch||!e.changedTouches.length)return;
      const x=e.changedTouches[0].clientX-touch[0], y=e.changedTouches[0].clientY-touch[1];touch=null;
      if(Math.abs(x)>36&&Math.abs(x)>Math.abs(y)*1.3){if(e.cancelable)e.preventDefault();shift(x<0?1:-1);}
    },{passive:false});
    list.addEventListener('touchcancel',()=>{touch=null;},{passive:true});
    const size=new ResizeObserver(()=>render());
    size.observe(strip);
    return {toggle,strip,close,destroy:()=>size.disconnect()};
  }
  return {create,cycle,windowOf};
})();
