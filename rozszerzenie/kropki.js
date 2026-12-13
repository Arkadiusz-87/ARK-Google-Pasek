'use strict';
// Zachowaj element <a>, nasłuchiwanie Google, aria-expanded i zarządzanie fokusem.
// Współrzędne liczymy względem okna. Przesunięcie nie wymaga dostępu do zawartości ramki.
const ARKDots=(()=>{
  const buttonAttr='data-ark-google-dots', boxAttr='data-ark-google-box';
  const selector=[
    'a[role="button"][aria-label="Aplikacje Google"]',
    'a[role="button"][aria-label="Google apps"]',
    'button[aria-label="Aplikacje Google"]',
    'button[aria-label="Google apps"]',
    '[aria-label="Google-Apps"][role="button"]','button[aria-label="Google-Apps"]',
    '[aria-label="Applications Google"][role="button"]','button[aria-label="Applications Google"]',
    'a[role="button"][href*="/about/products"]'
  ].join(',');
  const px=n=>Math.round(n)+'px';
  const variable=(el,key,val)=>{
    const property='--ark-'+key;
    if(el.style.getPropertyValue(property)!==val)el.style.setProperty(property,val);
  };
  function reset(el,attr,keys) {
    if(!el)return;
    el.removeAttribute(attr);
    for(const key of keys) el.style.removeProperty('--ark-'+key);
  }
  function geometry(rect,w,h,menuWidth,center=false) {
    const below=h-rect.bottom-14, above=rect.top-14;
    const up=below<Math.min(570,above);
    const space=up?above:below;
    const width=Math.min(menuWidth||370,w-16);
    return {
      left:Math.max(8,Math.min(w-8-width,center ? (rect.left+rect.right-width)/2 : rect.right-width)),
      top:up?null:rect.bottom+6,
      bottom:up?h-rect.top+6:null,
      room:Math.max(1,space)
    };
  }
  let slot=null,button=null,box=null,frameId=0;
  let compact=false,light=false,scroller=null,wings=[],native=false,icon='dots',logo=null;
  const svgNS='http://www.w3.org/2000/svg';
  function paintIcon(){
    if(!button || icon!=='google'){
      logo?.remove();logo=null;button?.removeAttribute('data-ark-google-icon');return;
    }
    const kind=native && getComputedStyle(button).position==='static'?'google-static':'google';
    if(button.getAttribute('data-ark-google-icon')!==kind && button.getAttribute('data-ark-google-icon')!=='google-static')
      button.setAttribute('data-ark-google-icon',kind);
    if(logo?.parentNode===button)return;
    logo=document.createElementNS(svgNS,'svg');
    logo.setAttribute('data-ark-google-logo','');
    logo.setAttribute('viewBox','-3 0 262 262');
    logo.setAttribute('aria-hidden','true');
    logo.setAttribute('focusable','false');
    for(const [d,fill] of [["M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027","#4285F4"],["M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1","#34A853"],["M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782","#FBBC05"],["M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251","#EB4335"]]){
      const path=document.createElementNS(svgNS,'path');
      path.setAttribute('d',d);path.setAttribute('style','fill:'+fill+' !important');
      logo.append(path);
    }
    button.append(logo);
  }
  function clearBox(){
    reset(box,boxAttr,['left','top','bottom','room']);box=null;
  }
  function release(){
    clearBox();
    reset(button,buttonAttr,['x','y','ink','scale','disc','rim']);
    button?.removeAttribute('data-ark-menu-shape');
    button?.removeAttribute('data-ark-google-icon');logo?.remove();logo=null;button=null;
  }
  function schedule(){
    if((slot || native) && !frameId)frameId=requestAnimationFrame(()=>{frameId=0;sync();});
  }
  const expanded=new MutationObserver(schedule);
  const resize=new ResizeObserver(schedule);
  const watch=new MutationObserver(schedule);
  const locate=()=>document.querySelector(selector);
  function sync(){
    if(!native && !slot?.isConnected){release();return;}
    const current=button?.isConnected?button:locate();
    if(current!==button){
      expanded.disconnect();release();button=current;
      if(button)expanded.observe(button,{attributes:true,attributeFilter:['aria-expanded']});
    }
    if(native){paintIcon();return;}
    const centered=slot.classList.contains('center');
    if(centered)scroller.classList.toggle('no-menu',!button);
    if(!button){slot.hidden=true;return;}
    if(slot.hidden)slot.hidden=false;
    paintIcon();
    const rect=slot.getBoundingClientRect();
    const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;
    if(!rect.width || !rect.height || !w || !h){release();return;}
    const x=rect.left+rect.width/2,y=rect.top+rect.height/2;
    variable(button,'x',px(x-20));variable(button,'y',px(y-20));
    variable(button,'scale',compact&&!centered?'0.76':'1');
    variable(button,'ink',light?'#3c506e':'#c7dafa');
    if(!button.hasAttribute(buttonAttr))button.setAttribute(buttonAttr,'on');
    const badge=centered?'circle':'plain';
    if(button.getAttribute('data-ark-menu-shape')!==badge)button.setAttribute('data-ark-menu-shape',badge);
    variable(button,'disc', light?'#f8faff':'#1c212b');
    variable(button,'rim', light?'#d8e2f2':'#364152');
    if(button.getAttribute('aria-expanded')!=='true'){clearBox();return;}
    const f=document.querySelector('iframe[name="app"][src^="https://ogs.google.com/"],iframe[name="app"][src^="//ogs.google.com/"]');
    const parent=f?.parentElement;
    if(!parent || parent===document.body || parent===document.documentElement ||
       !['absolute','fixed'].includes(getComputedStyle(parent).position)){clearBox();return;}
    if(parent!==box){clearBox();box=parent;}
    const geo=geometry(rect,w,h,box.getBoundingClientRect().width,centered);
    variable(box,'left',px(geo.left));
    variable(box,'top',geo.top===null?'auto':px(geo.top));
    variable(box,'bottom',geo.bottom===null?'auto':px(geo.bottom));
    variable(box,'room',px(geo.room));
    if(!box.hasAttribute(boxAttr))box.setAttribute(boxAttr,'on');
  }
  function attach(next,isCompact,isLight,chosen='dots',isNative=false,nextWings=[]) {
    compact=isCompact;light=isLight;icon=chosen;
    const watchNative=isNative && chosen==='google';
    if(next!==slot || watchNative!==native) {
      watch.disconnect();expanded.disconnect();resize.disconnect();
      scroller?.removeEventListener('scroll',schedule);
      for(const wing of wings)wing.removeEventListener('scroll',schedule);
      release();slot=next;scroller=slot?.parentElement;native=watchNative;wings=nextWings;
      if(slot || native){
        watch.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src','name']});
        if(slot){
          resize.observe(slot);resize.observe(scroller);resize.observe(document.body);
          scroller.addEventListener('scroll',schedule,{passive:true});
          for(const wing of wings)wing.addEventListener('scroll',schedule,{passive:true});
        }
      }
    }
    if(slot || native)sync();
  }
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('scroll',schedule,{capture:true,passive:true});
  window.addEventListener('pageshow',schedule);
  window.addEventListener('pagehide',release);
  return {attach,geometry,locate};
})();
