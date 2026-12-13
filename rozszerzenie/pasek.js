'use strict';
(() => {
  const {normalize,key,byId,icon,field,menuPosition,canAlign} = ARKGoogle;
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
    nav:not(.classic) .tray.split {width:min(100%,var(--split-width));flex:none}
    nav:not(.classic) .tray.split.no-menu {width:min(100%,calc(var(--split-width) - 48px))}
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
    .dots.is-toggle {pointer-events:auto;background:transparent;display:grid;place-items:center}
    .more-toggle,.more-arrow {appearance:none;display:grid;place-items:center;cursor:pointer;line-height:1;
      background:transparent;border:0;color:inherit;padding:0;box-sizing:border-box}
    .more-toggle {width:40px;height:40px;max-width:100%;border-radius:50%;color:var(--ink)}
    .classic .more-toggle {background:var(--paper);border:1px solid var(--rule)}
    nav:not(.classic) .dots.is-toggle .more-toggle {
      width:44px;height:44px;background:var(--base);border:1px solid var(--line);
    }
    nav:not(.classic) .dots.is-toggle .more-toggle svg {width:24px;height:24px}
    nav:not(.classic) .dots.is-toggle .more-toggle:is(:hover,[aria-expanded="true"]) {background:var(--hover)}
    .classic .dots:not(.center) .more-toggle {width:30px;height:30px}
    .more-toggle svg {width:20px;height:20px}
    .more-toggle:hover,.more-toggle[aria-expanded="true"] {background:var(--hover)}
    .more-toggle:focus-visible,.more-arrow:focus-visible {outline:2px solid currentColor;outline-offset:-2px}
    /* W trybie ARK oba rzędy dzielą jeden kontener; szerokość wyznacza pierwszy rząd. */
    .dock {width:max-content;max-width:100%;min-width:0;box-sizing:border-box}
    .classic .dock {width:100%}
    nav:not(.classic) .dock:has(>.tray.split) {width:min(100%,var(--split-width))}
    .classic .dock>.tray,nav:not(.classic) .dock>.tray.split {width:100%}
    .dock>.more-strip {contain:inline-size}
    nav:not(.classic) .dock:has(>.more-strip:not([hidden])) {
      border:1px solid var(--line);border-radius:var(--radius);
      background:var(--base);box-shadow:0 6px 22px rgb(0 0 0 / 16%);
    }
    nav:not(.classic) .dock:has(>.more-strip:not([hidden]))>.tray {
      border:0;border-radius:var(--radius) var(--radius) 0 0;
      box-shadow:none;background:transparent;
    }
    .more-strip[hidden],.more-strip [hidden]{display:none}
    .more-strip {width:100%; padding:4px clamp(4px,1vw,16px);min-height:42px;
      background:#1b222e;color:#b9d1f6;border-bottom:1px solid #364152;
      font:500 12px/1.35 "Segoe UI",Roboto,Arial,sans-serif}
    .dock>.more-strip {
      background:transparent;color:var(--ink);border:0;border-top:1px solid var(--line);
      padding:5px 6px 6px;
    }
    .classic .dock>.more-strip {
      background:var(--paper);color:var(--link);border:0;border-bottom:1px solid var(--rule);
    }
    .classic .dock:has(>.more-strip:not([hidden]))>.tray {border-bottom:1px solid var(--rule)}
    nav:not(.classic) .dock .more-strip .more-link {
      flex:0 1 88px;flex-direction:column;gap:4px;padding-block:5px;min-height:44px;
    }
    nav:not(.classic) .dock .more-strip .app-icon {
      width:min(28px,var(--size));height:min(28px,var(--size));
    }
    .dock .more-strip .more-link:is(:hover,:focus-visible),.dock .more-arrow:hover {background:var(--hover)}
    .classic .dock .more-strip .more-link:is(:hover,:focus-visible),.classic .dock .more-arrow:hover {background:var(--tint)}
    .more-rail {max-width:1536px;margin-inline:auto;display:flex;align-items:center;gap:4px}
    .more-arrow {flex:0 0 34px;height:34px;border-radius:6px;font-size:23px}
    .more-list {flex:1;min-width:0;display:flex;justify-content:center;gap:4px;touch-action:pan-y}
    .more-strip .more-link {width:auto;min-width:0;flex:0 1 122px;min-height:34px;display:flex;
      flex-direction:row;justify-content:center;gap:6px;border-radius:6px;padding:4px 6px;color:inherit;font:inherit}
    .more-strip .app-icon {flex:none;width:20px;height:20px;font-size:10px}
    .more-label {white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .more-strip .more-link:is(:hover,:focus-visible) {transform:none}
    .more-empty {display:block;text-align:center;padding:8px}
    .more-sr {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    @media(pointer:coarse){.classic a{min-height:44px}}
    @media(prefers-reduced-motion:reduce) {a{transition:none} a:is(:hover,:focus-visible){transform:none}}
  `);
  shadow.adoptedStyleSheets=[css];
  const scheme=matchMedia('(prefers-color-scheme: dark)');
  let state, tray, nav, dotSlot, wings, more, token=0;
  const headerLinks='a[href*="mail.google.com"],a[href*="gmail.com"],a[href*="/imghp"]';
  const googleHost=/^(?:www\.)?google\.(?:com|pl|de|fr|co\.uk)$/i;
  const gmailHost=/^(?:mail\.google\.com|(?:www\.)?gmail\.com)$/i;
  let hiddenItems=new Set();
  function markHeader(){
    const next=new Set();
    if(host.isConnected && state?.enabled && isHome()){
      if(state.hideHeaderLinks){
        for(const a of document.querySelectorAll(headerLinks)){
          if(a.closest('main,footer,[role="main"],[role="contentinfo"]'))continue;
          try {
            const url=new URL(a.href);
            if(url.protocol==='https:' && (gmailHost.test(url.hostname) ||
               (googleHost.test(url.hostname) && /^\/imghp\/?$/.test(url.pathname))))next.add(a);
          } catch {}
        }
      }
      if(state.hideHeaderMenu && state.menuMode==='strip'){
        const button=ARKDots.locate();
        if(button)next.add(button);
      }
    }
    for(const item of hiddenItems)if(!next.has(item))item.removeAttribute('data-ark-header-hide');
    for(const item of next)if(!item.hasAttribute('data-ark-header-hide'))item.setAttribute('data-ark-header-hide','');
    hiddenItems=next;
  }
  function refreshDots(){
    const active=host.isConnected && state.enabled && isHome();
    if(more){ARKDots.attach(null);return;}
    ARKDots.attach(active ? dotSlot : null,state.layout==='classic',nav.classList.contains('light'),
      active ? state.dotsIcon : 'dots',active && state.dots==='native', wings ?? []);
  }
  function color() {
    if (!nav) return;
    const light=state.theme==='light'||(state.theme==='auto'&&!scheme.matches);
    nav.classList.toggle('light',light);
  }
  scheme.addEventListener('change',()=>{if(state){color();refreshDots();}});

  function position() {
    if (!state?.enabled || !state.apps.length || !isHome()) {ARKDots.attach(null);more?.close();host.remove();markHeader();return;}
    const footer=document.querySelector('[role="contentinfo"],footer');
    const form=document.querySelector('form[role="search"],form[action="/search"]');
    const classic=state.layout==='classic';
    const gap=state[field(state,'gap')]+'px';
    let anchor=footer;
    if(classic){
      const header=document.querySelector('[role="navigation"],header');
      if(header && !header.contains(form)){
        anchor=header;
        while(anchor.parentElement && anchor.parentElement!==document.body &&
              !anchor.parentElement.contains(form) && !anchor.parentElement.contains(footer) &&
              getComputedStyle(anchor.parentElement).flexDirection!=='column'){
          anchor=anchor.parentElement;
        }
      }else if(form){
        let block=form;
        while(block.parentElement && block.parentElement!==document.body){
          const parent=block.parentElement;
          if((footer && parent.contains(footer)) || getComputedStyle(parent).flexDirection==='column')break;
          block=parent;
        }
        anchor=block;
      }
    }
    if(!anchor || anchor===host || host.contains(anchor))return;
    nav.style.paddingBlock=classic?gap+' 0px':'10px '+gap;
    if(anchor.previousElementSibling!==host)anchor.before(host);
    refreshDots();markHeader();
  }
  function apply(value) {
    const next=normalize(value);
    const rebuild=!state || next.apps.join()!==state.apps.join() ||
      state.language!==next.language || state.dots!==next.dots || state.menuMode!==next.menuMode || (next.menuMode==='strip' && state.dotsIcon!==next.dotsIcon) || state.layout!==next.layout || state.labels!==next.labels || state.newTab!==next.newTab;
    state=next;
    if (rebuild) {
      const prior=tray?.scrollLeft || 0;
      nav=document.createElement('nav');
      nav.setAttribute('lang',state.language);
      nav.setAttribute('aria-label',ARKLang.pick(state.language,'Ulubione aplikacje Google'));
      tray=document.createElement('div');
      tray.className='tray';
      dotSlot=null;wings=null;
      more?.destroy();more=state.menuMode==='strip'?ARKMore.create(state):null;
      const placement=menuPosition(state);
      tray.classList.toggle('split',placement==='center');
      if(placement!=='native'){
        dotSlot=document.createElement('span');
        dotSlot.className='dots '+placement+(more?' is-toggle':'');
        if(more){dotSlot.append(more.toggle);}
        else{dotSlot.setAttribute('aria-hidden','true');dotSlot.hidden=true;}
        if(placement==='start')tray.append(dotSlot);
        if(placement==='center'){
          wings=['left','right'].map(side=>{
            const wing=document.createElement('div');wing.className='wing '+side;return wing;
          });
          tray.append(wings[0],dotSlot,wings[1]);
          if(!more)tray.classList.add('no-menu');
        }
      }
      for (const [index,id] of state.apps.entries()) {
        const item=byId.get(id);
        const app={...item,name:ARKLang.pick(state.language,item.name)};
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
      if(placement==='end')tray.append(dotSlot);
      if(more){
        const dock=document.createElement('div');
        dock.className='dock';dock.append(tray,more.strip);nav.append(dock);
      }else nav.append(tray);
      shadow.replaceChildren(nav);
      tray.scrollLeft=prior;
      if(wings)requestAnimationFrame(()=>{
        const left=wings?.[0];
        if(left)left.scrollLeft=left.scrollWidth;
      });
    }
    color();
    const classic=state.layout==='classic';
    const align=canAlign(state)?state[field(state,'align')]:'center';
    nav.classList.toggle('classic',classic);
    nav.classList.toggle('underlined',classic && state.underline);
    tray.classList.toggle('wrap',state.wrap);
    tray.classList.toggle('bottom',!classic);
    for (const side of ['left','center','right']) tray.classList.toggle(side,!wings && align===side);
    nav.style.justifyContent=({left:'flex-start',center:'center',right:'flex-end'})[align];
    nav.style.setProperty('--size',(classic?state.classicSize:state.size)+'px');
    nav.style.setProperty('--text-size',state.classicFont+'px');
    nav.style.setProperty('--space',state.classicSpace+'px');
    const tileWidth=Math.max(state.size+10,state.width);
    nav.style.setProperty('--width',tileWidth+'px');
    // Equal sides keep G on the axis; cap the overall pill at the width of its shortcuts.
    const perSide=Math.ceil(state.apps.length/2);
    const splitWidth=2*(perSide*tileWidth+Math.max(0,perSide-1)*4)+44+8+14;
    nav.style.setProperty('--split-width',splitWidth+'px');
    nav.style.setProperty('--radius',state.radius+'px');
    position();
  }
  document.addEventListener('pointerdown',e=>{
    if(more&&!e.composedPath().includes(more.strip)&&!e.composedPath().includes(more.toggle))more.close();
  },true);
  let pending=false;
  const observer=new MutationObserver(()=>{
    if (pending || !state?.enabled || !state.apps.length) return;
    if(host.isConnected && isHome()){
      if(state.hideHeaderLinks || (state.hideHeaderMenu && state.menuMode==='strip')){
        pending=true;
        requestAnimationFrame(()=>{pending=false;markHeader();});
      }
      return;
    }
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
