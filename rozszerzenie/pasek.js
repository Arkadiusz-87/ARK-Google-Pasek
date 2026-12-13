'use strict';
(() => {
  const {normalize,key,byId,icon,field} = ARKGoogle;
  const isHome = () => ['/', '/webhp'].includes(location.pathname) &&
    !new URLSearchParams(location.search).has('q') && !document.body.classList.contains('srp');
  if (!isHome()) return;
  const host = document.createElement('div');
  host.id = 'ark-google-pasek-v2';
  const shadow=host.attachShadow({mode:'open'});
  const css = new CSSStyleSheet();
  css.replaceSync(`
    :host {all:initial; display:block; min-width:0; width:100%; flex:none; box-sizing:border-box}
    * {box-sizing:border-box}
    nav {display:flex; width:100%; padding-inline:clamp(8px,2vw,28px);
      font:500 12px/16px Arial,sans-serif; direction:ltr;
      --base:#1a1e26; --ink:#e8ecf4; --hover:#2b3443; --line:#363f4e; --ring:#9cc5ff}
    nav.light {--base:#fff;--ink:#202124;--hover:#edf3ff;--line:#d7dce4;--ring:#235bc7}
    .tray {display:flex; width:max-content; max-width:100%; gap:4px; padding:6px;
      background:var(--base); border:1px solid var(--line); border-radius:var(--radius);
      box-shadow:0 6px 22px rgb(0 0 0 / 16%); overflow-x:auto; scrollbar-width:thin;
      scrollbar-color:var(--line) transparent; overscroll-behavior-x:contain; scroll-snap-type:x proximity}
    .wrap {flex-wrap:wrap;justify-content:center;max-height:55vh;overflow-y:auto}
    a {display:flex; flex:none; flex-direction:column; align-items:center; justify-content:center;
      padding:9px 3px; gap:6px; width:var(--width); min-height:44px; scroll-snap-align:start;
      border-radius:min(18px,var(--radius)); text-decoration:none; text-align:center;
      color:var(--ink); transition:background .15s,transform .15s}
    a:is(:hover,:focus-visible) {background:var(--hover);transform:translateY(-2px)}
    a:focus-visible {outline:2px solid var(--ring);outline-offset:-1px}
    .app-icon {display:grid;place-items:center;width:var(--size);height:var(--size);
      font-size:calc(var(--size) * .45);font-weight:bold;background-repeat:no-repeat}
    .label {white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
    /* Niski, pełnej szerokości wiersz odnośników w stylu Google z 2011 roku. */
    nav.classic {padding-inline:0; --link:#a7c9ff;--paper:#1c212b;--rule:#364152;
      --active:#e3efff;--tint:#29384e;--accent:#729fea;
      font:500 var(--text-size)/1.35 "Segoe UI",Roboto,Arial,sans-serif}
    nav.classic.light {--link:#174ea6;--paper:#f8faff;--rule:#d8e2f2;
      --active:#0b419a;--tint:#e7effe;--accent:#7199df}
    .classic .tray {width:100%;padding:2px clamp(4px,1vw,16px);gap:2px var(--space);
      border:none;border-bottom:1px solid var(--rule);border-radius:0;box-shadow:none;
      background:var(--paper);justify-content:flex-start;align-items:center;
      scroll-padding-inline:12px;scrollbar-color:var(--accent) transparent}
    .classic .tray.bottom {border-top:1px solid var(--rule);border-bottom:0}
    /* Marginesy automatyczne nie chowają początku listy przy przewijaniu. */
    .classic .tray:not(.wrap):is(.center,.right) > :first-child {margin-inline-start:auto}
    .classic .tray:not(.wrap).center > :last-child {margin-inline-end:auto}
    .classic .tray.wrap.center {justify-content:center}
    .classic .tray.wrap.right {justify-content:flex-end}
    .classic a {width:auto;max-width:100%;flex-direction:row;gap:6px;min-height:30px;
      padding:5px 8px; border-radius:6px;color:var(--link);font:inherit}
    .classic .app-icon {flex:none;transform:scale(1.25);line-height:1}
    .classic .label {min-width:0;text-underline-offset:3px;text-decoration-thickness:1px}
    .classic.underlined .label {text-decoration-line:underline;text-decoration-color:var(--accent)}
    .classic a:is(:hover,:focus-visible) {background:var(--tint);color:var(--active);transform:none}
    .classic a:is(:hover,:focus-visible) .label {text-decoration:underline}
    .dots {flex:none;align-self:center;position:sticky;z-index:2;width:44px;height:44px;
      background:var(--base);border-radius:8px;pointer-events:none}
    .dots[hidden]{display:none}
    .classic .dots {width:34px;height:30px;background:var(--paper);border-radius:0}
    .tray:not(.wrap) .dots.start{left:0}
    .tray:not(.wrap) .dots.end{right:0}
    .tray.wrap .dots.start{top:0}
    .tray.wrap .dots.end{bottom:0}
    .tray.split {display:grid;grid-template-columns:minmax(0,1fr) 44px minmax(0,1fr);
      width:100%; align-items:center;overflow:visible;scroll-snap-type:none}
    .classic .tray.split {column-gap:var(--space);row-gap:0;padding-block:0;min-height:42px}
    .split .dots.center {width:44px;height:44px;background:transparent}
    .wing {display:flex; min-width:0; gap:inherit; align-items:center;
      overflow-x:auto; scrollbar-width:thin; scrollbar-color:var(--line) transparent;
      overscroll-behavior-x:contain}
    .classic .wing {gap:var(--space)}
    .wing.left > :first-child {margin-inline-start:auto}
    .split.wrap .wing {flex-wrap:wrap;max-height:42vh;overflow-y:auto}
    .split.wrap .wing.left {justify-content:flex-end}
    .split.wrap .wing.left > :first-child {margin-inline-start:0}
    .tray.split.no-menu {grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
    @media(pointer:coarse){.classic a{min-height:44px}}
    @media(prefers-reduced-motion:reduce) {a{transition:none} a:is(:hover,:focus-visible){transform:none}}
  `);
  shadow.adoptedStyleSheets=[css];
  const scheme=matchMedia('(prefers-color-scheme: dark)');
  let state, tray, nav, dotSlot, wings, token=0;
  function refreshDots(){
    const active=host.isConnected && state.enabled && isHome();
    ARKDots.attach(active ? dotSlot : null,state.layout==='classic',nav.classList.contains('light'),
      active ? state.dotsIcon : 'dots',active && state.dots==='native', wings ?? []);
  }
  function color() {
    if (!nav) return;
    nav.classList.toggle('light',state.theme==='light'||(state.theme==='auto'&&!scheme.matches));
  }
  scheme.addEventListener('change',()=>{if(state){color();refreshDots();}});

  function position() {
    if (!state?.enabled || !state.apps.length || !isHome()) {ARKDots.attach(null);host.remove();return;}
    const footer=document.querySelector('[role="contentinfo"],footer');
    const form=document.querySelector('form[role="search"],form[action="/search"]');
    let anchor=footer, after=false;
    const place=state[field(state,'place')];
    const gap=state[field(state,'gap')]+'px';
    if (place!=='bottom') {
      // Znajdź zewnętrzny blok wyszukiwarki, by nie wsunąć paska do pola tekstowego.
      let block=form;
      while (block && block.parentElement && block.parentElement!==document.body) {
        const parent=block.parentElement;
        if ((footer && parent.contains(footer)) || getComputedStyle(parent).flexDirection==='column') break;
        block=parent;
      }
      if (place==='middle' && block && block.parentElement!==document.body) {
        anchor=block; after=true;
      }
      if (place==='top' || place==='above') {
        const header=document.querySelector('[role="navigation"],header');
        if (header && !header.contains(form)) {
          anchor=header;after=place==='top';
          // Przy zagnieżdżonym nagłówku wstaw pasek obok całego wiersza.
          while (anchor.parentElement && anchor.parentElement!==document.body &&
                 !anchor.parentElement.contains(form) && !anchor.parentElement.contains(footer) &&
                 getComputedStyle(anchor.parentElement).flexDirection!=='column') {
            anchor=anchor.parentElement;
          }
        }
        else if (block && block.parentElement!==document.body) anchor=block;
      }
    }
    if (!anchor || anchor===host || host.contains(anchor)) return;
    const edge=state.layout==='classic'?'0px':'10px';
    nav.style.paddingBlock=place==='above' ? gap+' 0px' : after ? gap+' '+edge : edge+' '+gap;
    if (after && anchor.nextElementSibling!==host) anchor.after(host);
    if (!after && anchor.previousElementSibling!==host) anchor.before(host);
    refreshDots();
  }
  function apply(value) {
    const next=normalize(value);
    const rebuild=!state || next.apps.join()!==state.apps.join() ||
      state.dots!==next.dots || state.layout!==next.layout || state.labels!==next.labels || state.newTab!==next.newTab;
    state=next;
    if (rebuild) {
      const prior=tray?.scrollLeft || 0;
      nav=document.createElement('nav');
      nav.setAttribute('aria-label','Ulubione aplikacje Google');
      tray=document.createElement('div');
      tray.className='tray';
      dotSlot=null;wings=null;
      tray.classList.toggle('split',state.dots==='center');
      if(state.dots!=='native'){
        dotSlot=document.createElement('span');
        dotSlot.className='dots '+state.dots;
        dotSlot.setAttribute('aria-hidden','true');
        dotSlot.hidden=true;
        if(state.dots==='start')tray.append(dotSlot);
        if(state.dots==='center'){
          wings=['left','right'].map(side=>{
            const wing=document.createElement('div');wing.className='wing '+side;return wing;
          });
          tray.append(wings[0],dotSlot,wings[1]);
          tray.classList.add('no-menu');
        }
      }
      for (const [index,id] of state.apps.entries()) {
        const app=byId.get(id);
        const a=document.createElement('a');
        a.href=app.url;
        a.title=app.name;
        a.setAttribute('aria-label',app.name);
        if (state.newTab) {a.target='_blank';a.rel='noopener noreferrer';}
        a.append(icon(app));
        if (state.layout==='classic' || state.labels) {
          const label=document.createElement('span');
          label.className='label';
          label.textContent=app.name;
          a.append(label);
        }
        (wings ? wings[index<Math.ceil(state.apps.length/2)?0:1] : tray).append(a);
      }
      if(state.dots==='end')tray.append(dotSlot);
      nav.append(tray);
      shadow.replaceChildren(nav);
      tray.scrollLeft=prior;
      if(wings)requestAnimationFrame(()=>{
        const left=wings?.[0];
        if(left)left.scrollLeft=left.scrollWidth;
      });
    }
    color();
    const classic=state.layout==='classic';
    const align=state[field(state,'align')];
    nav.classList.toggle('classic',classic);
    nav.classList.toggle('underlined',classic && state.underline);
    tray.classList.toggle('wrap',state.wrap);
    tray.classList.toggle('bottom',state[field(state,'place')]==='bottom');
    for (const side of ['left','center','right']) tray.classList.toggle(side,!wings && align===side);
    nav.style.justifyContent=({left:'flex-start',center:'center',right:'flex-end'})[align];
    nav.style.setProperty('--size',(classic?state.classicSize:state.size)+'px');
    nav.style.setProperty('--text-size',state.classicFont+'px');
    nav.style.setProperty('--space',state.classicSpace+'px');
    nav.style.setProperty('--width',Math.max(state.size+10,state.width)+'px');
    nav.style.setProperty('--radius',state.radius+'px');
    position();
  }
  let pending=false;
  const observer=new MutationObserver(()=>{
    if (pending || !state?.enabled || !state.apps.length) return;
    if (host.isConnected && isHome()) return;
    pending=true;
    requestAnimationFrame(()=>{pending=false; position();});
  });
  observer.observe(document.body,{subtree:true,childList:true});
  window.addEventListener('pageshow',position);
  window.addEventListener('popstate',position);
  chrome.storage.onChanged.addListener((changes,area)=>{
    if (area==='local' && changes[key]) {token++; apply(changes[key].newValue);}
  });
  chrome.storage.local.get(key).then(data=>{if (!token) apply(data[key]);})
    .catch(()=>{if (!token) apply();});
})();
