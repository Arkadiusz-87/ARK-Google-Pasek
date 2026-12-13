'use strict';
(() => {
  const {normalize,key,byId,icon} = ARKGoogle;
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
    @media(prefers-reduced-motion:reduce) {a{transition:none} a:is(:hover,:focus-visible){transform:none}}
  `);
  shadow.adoptedStyleSheets=[css];
  const scheme=matchMedia('(prefers-color-scheme: dark)');
  let state, tray, nav, token=0;
  function color() {
    if (!nav) return;
    nav.classList.toggle('light',state.theme==='light'||(state.theme==='auto'&&!scheme.matches));
  }
  scheme.addEventListener('change',color);

  function position() {
    if (!state?.enabled || !state.apps.length || !isHome()) {host.remove();return;}
    const footer=document.querySelector('[role="contentinfo"],footer');
    const form=document.querySelector('form[role="search"],form[action="/search"]');
    let anchor=footer, after=false;
    if (state.place!=='bottom') {
      // Znajdź zewnętrzny blok wyszukiwarki, by nie wsunąć paska do pola tekstowego.
      let block=form;
      while (block && block.parentElement && block.parentElement!==document.body) {
        const parent=block.parentElement;
        if ((footer && parent.contains(footer)) || getComputedStyle(parent).flexDirection==='column') break;
        block=parent;
      }
      if (state.place==='middle' && block && block.parentElement!==document.body) {
        anchor=block; after=true;
      }
      if (state.place==='top') {
        const header=document.querySelector('[role="navigation"],header');
        if (header && !header.contains(form)) {anchor=header;after=true;}
        else if (block && block.parentElement!==document.body) anchor=block;
      }
    }
    if (!anchor || anchor===host || host.contains(anchor)) return;
    nav.style.paddingBlock=after ? state.gap+'px 10px' : '10px '+state.gap+'px';
    if (after && anchor.nextElementSibling!==host) anchor.after(host);
    if (!after && anchor.previousElementSibling!==host) anchor.before(host);
  }
  function apply(value) {
    const next=normalize(value);
    const rebuild=!state || next.apps.join()!==state.apps.join() ||
      state.labels!==next.labels || state.newTab!==next.newTab;
    state=next;
    if (rebuild) {
      const prior=tray?.scrollLeft || 0;
      nav=document.createElement('nav');
      nav.setAttribute('aria-label','Ulubione aplikacje Google');
      tray=document.createElement('div');
      tray.className='tray';
      for (const id of state.apps) {
        const app=byId.get(id);
        const a=document.createElement('a');
        a.href=app.url;
        a.title=app.name;
        a.setAttribute('aria-label',app.name);
        if (state.newTab) {a.target='_blank';a.rel='noopener noreferrer';}
        a.append(icon(app));
        if (state.labels) {
          const label=document.createElement('span');
          label.className='label';
          label.textContent=app.name;
          a.append(label);
        }
        tray.append(a);
      }
      nav.append(tray);
      shadow.replaceChildren(nav);
      tray.scrollLeft=prior;
    }
    color();
    tray.classList.toggle('wrap',state.wrap);
    nav.style.justifyContent=({left:'flex-start',center:'center',right:'flex-end'})[state.align];
    nav.style.setProperty('--size',state.size+'px');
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
